// Small path tracer that renders the original studio scenes used on the iPolygon site.
// Usage: tracer <scene> <width> <height> <samples> <u 0..1> <out.bin> [threads]
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <thread>
#include <vector>
using namespace std;
const float PI = 3.14159265f, INF = 1e9f;

struct V { float x = 0, y = 0, z = 0; };
inline V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
inline V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
inline V operator*(V a, V b) { return {a.x * b.x, a.y * b.y, a.z * b.z}; }
inline V operator*(V a, float s) { return {a.x * s, a.y * s, a.z * s}; }
inline V operator-(V a) { return {-a.x, -a.y, -a.z}; }
inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
inline float len(V a) { return sqrtf(dot(a, a)); }
inline V norm(V a) { return a * (1.f / max(len(a), 1e-12f)); }
inline V mixv(V a, V b, float t) { return a * (1 - t) + b * t; }
inline float clamp01(float x) { return min(1.f, max(0.f, x)); }
inline float smooth(float a, float b, float x) { x = clamp01((x - a) / (b - a)); return x * x * (3 - 2 * x); }
inline float lum(V c) { return .2126f * c.x + .7152f * c.y + .0722f * c.z; }

struct Rng {
  uint64_t s;
  float operator()() {
    s ^= s << 13; s ^= s >> 7; s ^= s << 17;
    return float((s * 0x2545F4914F6CDD1DULL) >> 40) * (1.f / 16777216.f);
  }
};
V ball(Rng& r) {
  float z = 1 - 2 * r(), a = 2 * PI * r(), q = sqrtf(max(0.f, 1 - z * z)), k = cbrtf(r());
  return V{q * cosf(a), q * sinf(a), z} * k;
}

// ---- noise
inline float h3(int x, int y, int z) {
  uint32_t n = uint32_t(x) * 73856093u ^ uint32_t(y) * 19349663u ^ uint32_t(z) * 83492791u;
  n = (n ^ (n >> 13)) * 1274126177u;
  return float((n ^ (n >> 16)) & 0xffffff) / 16777216.f;
}
float noise(V p) {
  int X = (int)floorf(p.x), Y = (int)floorf(p.y), Z = (int)floorf(p.z);
  float x = p.x - X, y = p.y - Y, z = p.z - Z;
  x = x * x * (3 - 2 * x); y = y * y * (3 - 2 * y); z = z * z * (3 - 2 * z);
  auto m = [](float a, float b, float t) { return a + (b - a) * t; };
  return m(m(m(h3(X, Y, Z), h3(X + 1, Y, Z), x), m(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), x), y),
           m(m(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), x), m(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), x), y), z);
}
float fbm(V p) { return .5f * noise(p) + .27f * noise(p * 2.1f) + .15f * noise(p * 4.3f) + .08f * noise(p * 8.9f); }

// ---- scene
enum Tex { PLAIN, STONE, WOOD, CONCRETE, BRUSHED, PAPER };
struct Mat {
  V col{.5f, .5f, .5f};
  float rough = .5f, f0 = .04f;
  bool metal = false, glass = false;
  V absorb{0, 0, 0};
  float scatter = 0;           // milky glass: how often light changes direction inside
  float bump = 0, bumpFreq = 20;
  int tex = PLAIN;
  float ripple = 0;
};
enum Shape { BOX, CYL, PRISM, BALL, LENS, PLANE, RING };
struct Prim {
  int type; V c; V h; float r; int mat;
  V ax{1, 0, 0}, ay{0, 1, 0}, az{0, 0, 1};
  float flute = 0, freq = 0;   // ribs along local x
  float bound = 0;
  V local(V p) const { p = p - c; return {dot(p, ax), dot(p, ay), dot(p, az)}; }
  V ldir(V d) const { return {dot(d, ax), dot(d, ay), dot(d, az)}; }
  V world(V d) const { return ax * d.x + ay * d.y + az * d.z; }
};
struct Light { V c, u, v, n, e; float area; bool seen; };
struct Sun { V d{0, 1, 0}, e{0, 0, 0}; float size = .02f; int gobo = 0; };
struct Scene {
  vector<Prim> p; vector<Mat> m; vector<Light> l; Sun sun;
  V eye{0, 1, 6}, at{0, 1, 0}, skyA{.01f, .012f, .016f}, skyB{.01f, .012f, .016f};
  float fov = 35, aperture = 0, focus = 6, fog = 0; float time = 0;
  int mat(Mat a) { m.push_back(a); return (int)m.size() - 1; }
  Prim& add(int type, V c, V h, float r, int mt, float yaw = 0, float pitch = 0, float roll = 0) {
    Prim q; q.type = type; q.c = c; q.h = h; q.r = r; q.mat = mt;
    auto D = PI / 180; float a = yaw * D, b = pitch * D, g = roll * D;
    auto rot = [&](V v) {
      v = {v.x * cosf(g) - v.y * sinf(g), v.x * sinf(g) + v.y * cosf(g), v.z};
      v = {v.x, v.y * cosf(b) - v.z * sinf(b), v.y * sinf(b) + v.z * cosf(b)};
      return V{v.x * cosf(a) + v.z * sinf(a), v.y, -v.x * sinf(a) + v.z * cosf(a)};
    };
    q.ax = rot({1, 0, 0}); q.ay = rot({0, 1, 0}); q.az = rot({0, 0, 1});
    q.bound = len(h) * 1.001f + .01f;
    if (type == CYL || type == PRISM || type == RING) q.bound = sqrtf(2 * h.x * h.x + h.y * h.y) + .01f;
    p.push_back(q); return p.back();
  }
  // Rectangle light, w by hgt, facing `to`.
  void light(V c, V to, float w, float hgt, V e, bool seen = false) {
    Light L; L.c = c; L.n = norm(to - c);
    V up = fabsf(L.n.y) > .95f ? V{0, 0, 1} : V{0, 1, 0};
    L.u = norm(cross(up, L.n)) * (w / 2); L.v = norm(cross(L.n, L.u)) * (hgt / 2);
    L.e = e; L.area = w * hgt; L.seen = seen; l.push_back(L);
  }
};

float sdf(const Prim& q, V p) {
  switch (q.type) {
    case BOX: {
      float w = q.flute ? q.flute * (.5f + .5f * cosf(p.x * q.freq)) : 0;
      V d{fabsf(p.x) - q.h.x + q.r, fabsf(p.y) - q.h.y + q.r, fabsf(p.z) - q.h.z + q.r + w};
      V o{max(d.x, 0.f), max(d.y, 0.f), max(d.z, 0.f)};
      return (len(o) + min(max(d.x, max(d.y, d.z)), 0.f) - q.r) * (q.flute ? .75f : 1.f);
    }
    case CYL: {
      float a = sqrtf(p.x * p.x + p.z * p.z) - q.h.x + q.r, b = fabsf(p.y) - q.h.y + q.r;
      float x = max(a, 0.f), y = max(b, 0.f);
      return sqrtf(x * x + y * y) + min(max(a, b), 0.f) - q.r;
    }
    case RING: {  // open tube: h.x outer radius, h.z wall
      float a = fabsf(sqrtf(p.x * p.x + p.z * p.z) - q.h.x + q.h.z) - q.h.z + q.r, b = fabsf(p.y) - q.h.y + q.r;
      float x = max(a, 0.f), y = max(b, 0.f);
      return sqrtf(x * x + y * y) + min(max(a, b), 0.f) - q.r;
    }
    case PRISM: {
      float in = q.h.x * .5f - q.r;
      float a = max(max(p.z, p.x * .8660254f - p.z * .5f), -p.x * .8660254f - p.z * .5f) - in;
      float b = fabsf(p.y) - q.h.y + q.r, x = max(a, 0.f), y = max(b, 0.f);
      return sqrtf(x * x + y * y) + min(max(a, b), 0.f) - q.r;
    }
    case BALL: return len(p) - q.h.x;
    case LENS: {  // disc of radius h.x and half thickness h.z, axis z
      float a = q.h.x, t = q.h.z, R = (a * a + t * t) / (2 * t), o = R - t;
      return max(max(len(p - V{0, 0, -o}) - R, len(p - V{0, 0, o}) - R), sqrtf(p.x * p.x + p.y * p.y) - a * .97f);
    }
  }
  return INF;
}
V sdfN(const Prim& q, V p) {
  const float e = 2e-4f;
  V a{1, -1, -1}, b{-1, -1, 1}, c{-1, 1, -1}, d{1, 1, 1};
  return norm(a * sdf(q, p + a * e) + b * sdf(q, p + b * e) + c * sdf(q, p + c * e) + d * sdf(q, p + d * e));
}
// Nearest crossing of one shape's surface, from outside or inside.
float cast(const Prim& q, V o, V d, float tmax) {
  if (q.type == PLANE) {
    float k = dot(d, q.ay), t = dot(q.c - o, q.ay) / k;
    return (fabsf(k) > 1e-6f && t > 1e-4f && t < tmax) ? t : INF;
  }
  V oc = o - q.c; float b = dot(oc, d), c = dot(oc, oc) - q.bound * q.bound, D = b * b - c;
  if (D < 0) return INF;
  D = sqrtf(D); if (-b + D < 0 || -b - D > tmax) return INF;
  V p = q.local(o), l = q.ldir(d);
  V h = q.h; if (q.type == CYL || q.type == RING) h = {q.h.x, q.h.y, q.h.x}; if (q.type == PRISM) h = {q.h.x, q.h.y, q.h.x};
  if (q.type == BALL) h = {q.h.x, q.h.x, q.h.x}; if (q.type == LENS) h = {q.h.x, q.h.x, q.h.z};
  float t0 = 0, t1 = tmax;
  auto slab = [&](float po, float di, float hh) {
    if (fabsf(di) < 1e-9f) { if (fabsf(po) > hh) t1 = -1; return; }
    float i = 1 / di, a = (-hh - po) * i, e = (hh - po) * i; if (a > e) swap(a, e);
    t0 = max(t0, a); t1 = min(t1, e);
  };
  slab(p.x, l.x, h.x + 1e-4f); slab(p.y, l.y, h.y + 1e-4f); slab(p.z, l.z, h.z + 1e-4f);
  if (t0 > t1) return INF;
  float s = sdf(q, p + l * t0) < 0 ? -1.f : 1.f, t = t0;
  for (int i = 0; i < 90; i++) {
    float v = s * sdf(q, p + l * t);
    if (v < 6e-5f) return t > 3e-4f ? t : INF;
    t += v; if (t > t1 + 1e-3f) return INF;
  }
  return t;
}
struct Hit { float t = INF; int i = -1; };
Hit trace(const Scene& s, V o, V d, float tmax = INF) {
  Hit h; h.t = tmax;
  for (int i = 0; i < (int)s.p.size(); i++) { float t = cast(s.p[i], o, d, h.t); if (t < h.t) { h.t = t; h.i = i; } }
  return h;
}
// Light that gets through to a point. Glass lets most of it pass.
V through(const Scene& s, V o, V d, float tmax) {
  V k{1, 1, 1};
  for (auto& q : s.p) {
    float t = cast(q, o, d, tmax); if (t >= tmax) continue;
    const Mat& m = s.m[q.mat]; if (!m.glass) return {0, 0, 0};
    float th = min(q.h.x, q.h.z) * 1.6f;
    k = k * V{expf(-m.absorb.x * th), expf(-m.absorb.y * th), expf(-m.absorb.z * th)} * .8f;
  }
  return k;
}
float gobo(int id, V p) {
  if (id == 1) {  // light narrowing to a point on the stone at x = 1.15
    float w = max(.012f, (1.15f - p.x) * .30f);
    if (p.x > -.05f) return smooth(w * 1.05f, w * .92f, fabsf(p.z)) * smooth(1.45f, 1.3f, p.x);
    return smooth(.36f, .33f, fabsf(p.z));
  }
  if (id == 2) return smooth(.0f, .02f, sinf(p.x * 5.2f + p.z * .4f) - .55f);
  return 1;
}

void basis(V n, V& a, V& b) { a = norm(fabsf(n.x) > .5f ? cross(n, {0, 1, 0}) : cross(n, {1, 0, 0})); b = cross(n, a); }

inline float ggxD(float nh, float a) { float k = nh * nh * (a * a - 1) + 1; return a * a / (PI * k * k + 1e-12f); }
inline float ggxG(float nv, float nl, float a) { auto g = [&](float c) { return 2 * c / (c + sqrtf(a * a + (1 - a * a) * c * c)); }; return g(nv) * g(nl); }
V sphere(Rng& r) { float z = 1 - 2 * r(), a = 2 * PI * r(), q = sqrtf(max(0.f, 1 - z * z)); return {q * cosf(a), q * sinf(a), z}; }

struct Out { V c, n, a; };
Out path(const Scene& s, V o, V d, Rng& r) {
  Out out; V L{0, 0, 0}, T{1, 1, 1}; bool gotAlbedo = false, diffused = false;
  int see = 1; float pdf = 0;  // how a light that is hit counts: 0 no, 1 fully, 2 shared with direct sampling
  for (int depth = 0; depth < 16; depth++) {
    Hit h = trace(s, o, d);
    // lights
    float lt = h.t; int li = -1;
    if (see) for (int i = 0; i < (int)s.l.size(); i++) {
      auto& q = s.l[i]; if (depth == 0 && !q.seen) continue;
      float k = dot(d, q.n); if (k >= 0) continue;
      float t = dot(q.c - o, q.n) / k; if (t <= 0 || t >= lt) continue;
      V w = o + d * t - q.c;
      if (fabsf(dot(w, q.u)) < dot(q.u, q.u) && fabsf(dot(w, q.v)) < dot(q.v, q.v)) { lt = t; li = i; }
    }
    // haze: one scattering point on the first stretch
    if (depth == 0 && s.fog > 0) {
      float far = min(h.t, 14.f), t = far * r(); V p = o + d * t;
      for (auto& q : s.l) {
        V x = q.c + q.u * (2 * r() - 1) + q.v * (2 * r() - 1), w = x - p; float D2 = dot(w, w), D = sqrtf(D2); w = w * (1 / D);
        float k = -dot(w, q.n); if (k <= 0) continue;
        L = L + q.e * V{.5f, .74f, 1.f} * through(s, p, w, D - 1e-3f) * (k * q.area / D2 * s.fog * far / (4 * PI));
      }
      if (lum(s.sun.e) > 0) L = L + s.sun.e * through(s, p, norm(s.sun.d + ball(r) * s.sun.size), INF) * (gobo(s.sun.gobo, p) * s.fog * far * .25f);
    }
    if (li >= 0) {
      float w = 1; auto& q = s.l[li];
      if (see == 2) { float pl = lt * lt / (max(1e-5f, -dot(d, q.n)) * q.area); w = pdf * pdf / (pdf * pdf + pl * pl); }
      L = L + T * q.e * w; if (!depth) out.a = {1, 1, 1}; break; }
    if (h.i < 0) { L = L + T * mixv(s.skyA, s.skyB, clamp01(d.y * .5f + .5f)); break; }

    const Prim& q = s.p[h.i]; const Mat& m = s.m[q.mat];
    V p = o + d * h.t, lp = q.local(p);
    V n = q.type == PLANE ? q.ay : q.world(sdfN(q, lp));
    bool inside = dot(d, n) > 0 && q.type != PLANE; if (dot(d, n) > 0) n = -n;
    V g = n, col = m.col; float rough = m.rough;
    V tp = q.type == PLANE ? p : lp;
    if (m.tex == STONE) { float f = fbm(tp * 5.f + V{3, 1, 7}); float v = fbm(tp * 38.f); col = col * (.62f + .7f * f + .22f * (v - .5f)); rough = clamp01(rough + .3f * (f - .5f)); }
    if (m.tex == CONCRETE) { float f = fbm(tp * 2.2f), v = noise(tp * 60.f); col = col * (.86f + .28f * (f - .1f) * .9f + .05f * (v - .5f)); }
    if (m.tex == WOOD) { float f = noise({tp.x * 1.1f, tp.y * 34.f, tp.z * 34.f}), g2 = noise({tp.x * 3.f, tp.y * 120.f, tp.z * 120.f}); col = col * (.72f + .36f * f + .16f * g2); }
    if (m.tex == PAPER) { float f = noise(tp * 150.f), g2 = fbm(tp * 24.f); col = col * (.96f + .05f * f + .04f * (g2 - .5f)); }
    if (m.bump > 0) {
      V f = tp * m.bumpFreq; if (m.tex == BRUSHED) f = {tp.x * m.bumpFreq, tp.y * m.bumpFreq * .03f, tp.z * m.bumpFreq};
      const float e = .08f; float b0 = fbm(f);
      V gr{fbm(f + V{e, 0, 0}) - b0, fbm(f + V{0, e, 0}) - b0, fbm(f + V{0, 0, e}) - b0};
      if (q.type != PLANE) gr = q.world(gr);
      n = norm(n - (gr - n * dot(gr, n)) * (m.bump / e));
    }
    if (m.ripple > 0) {  // rings spreading from three drops
      static const float cx[3] = {-1.35f, 1.55f, .35f}, cz[3] = {-.35f, .55f, -2.3f}, wl[3] = {.46f, .38f, .52f};
      float gx = 0, gz = 0;
      for (int i = 0; i < 3; i++) {
        float dx = p.x - cx[i], dz = p.z - cz[i], R = sqrtf(dx * dx + dz * dz) + 1e-4f;
        float amp = m.ripple * expf(-R * .55f) * smooth(.02f, .3f, R);
        float k = cosf(2 * PI * (R / wl[i] - s.time)) * amp;
        gx += k * dx / R; gz += k * dz / R;
      }
      n = norm(n - V{gx, 0, gz});
    }
    if (depth == 0) out.n = m.ripple > 0 ? n : g;
    if (!gotAlbedo && (!m.glass || m.scatter > 0)) { out.a = m.glass ? V{1, 1, 1} : col; gotAlbedo = true; }

    if (m.glass) {
      if (inside && m.scatter > 0) {
        float t = -logf(max(1e-7f, 1 - r())) / m.scatter;
        if (t < h.t) {
          T = T * V{expf(-m.absorb.x * t), expf(-m.absorb.y * t), expf(-m.absorb.z * t)}; V x = o + d * t;
          for (auto& q2 : s.l) {
            V y = q2.c + q2.u * (2 * r() - 1) + q2.v * (2 * r() - 1), w = y - x; float D2 = max(dot(w, w), .004f), D = sqrtf(D2); w = w * (1 / D);
            float b = -dot(w, q2.n); if (b > 0) L = L + T * q2.e * through(s, x, w, D - 1e-3f) * (b * q2.area / (D2 * 4 * PI));
          }
          if (lum(s.sun.e) > 0) L = L + T * s.sun.e * through(s, x, norm(s.sun.d + ball(r) * s.sun.size), INF) * .25f;
          o = x; d = sphere(r); see = 0; diffused = true;
          if (depth > 4) { float k = min(.9f, max(T.x, max(T.y, T.z))); if (r() >= k) break; T = T * (1 / k); }
          continue;
        }
      }
      if (inside) T = T * V{expf(-m.absorb.x * h.t), expf(-m.absorb.y * h.t), expf(-m.absorb.z * h.t)};
      V k = rough > 0 ? norm(n + ball(r) * (rough * rough)) : n; if (dot(k, d) > -1e-3f) k = n;
      float eta = inside ? 1.5f : 1 / 1.5f, ci = -dot(d, k), s2 = eta * eta * (1 - ci * ci), F = 1, ct = 0;
      if (s2 < 1) {
        ct = sqrtf(1 - s2); float a = (ci - eta * ct) / (ci + eta * ct), b = (eta * ci - ct) / (eta * ci + ct);
        F = clamp01(.5f * (a * a + b * b));
      }
      if (r() < F) { d = norm(d + k * (2 * ci)); o = p + g * 6e-4f; }
      else { d = norm(d * eta + k * (eta * ci - ct)); o = p - g * 6e-4f; }
      see = (see == 1 && !diffused) ? 1 : 0; continue;
    }
    float c = clamp01(-dot(d, n));
    float F = m.f0 + (1 - m.f0) * powf(1 - c, 5) * (1 - rough * .75f);
    if (m.metal || r() < F) {
      float al = max(.012f, rough * rough), nv = max(.02f, c); V v = -d;
      if (m.metal) T = T * col;
      for (auto& q2 : s.l) {
        V x = q2.c + q2.u * (2 * r() - 1) + q2.v * (2 * r() - 1), w = x - p; float D2 = dot(w, w), D = sqrtf(D2); w = w * (1 / D);
        float nl = dot(n, w), b = -dot(w, q2.n); if (nl <= 0 || b <= 0 || dot(w, g) <= 0) continue;
        V hv = norm(w + v); float nh = clamp01(dot(n, hv)), vh = max(1e-3f, dot(v, hv)), De = ggxD(nh, al);
        float pl = D2 / (b * q2.area), pb = De * nh / (4 * vh), w2 = diffused ? 1.f : pl * pl / (pl * pl + pb * pb);
        L = L + T * q2.e * through(s, p + g * 6e-4f, w, D - 1e-3f) * (De * ggxG(nv, nl, al) / (4 * nv) / pl * w2);
      }
      if (lum(s.sun.e) > 0) {
        V w = norm(s.sun.d + ball(r) * s.sun.size); float nl = dot(n, w);
        if (nl > 0 && dot(w, g) > 0) { V hv = norm(w + v); float a2 = max(al, .05f); L = L + T * s.sun.e * through(s, p + g * 6e-4f, w, INF) * (min(6.f, ggxD(clamp01(dot(n, hv)), a2) * ggxG(nv, nl, a2) / (4 * nv)) * gobo(s.sun.gobo, p) / PI); }
      }
      V a, b; basis(n, a, b); float u1 = r(), f1 = 2 * PI * r(), ct = sqrtf((1 - u1) / (1 + (al * al - 1) * u1)), st = sqrtf(max(0.f, 1 - ct * ct));
      V k = a * (st * cosf(f1)) + b * (st * sinf(f1)) + n * ct; float vh = dot(v, k);
      if (vh <= 0) break;
      d = norm(k * (2 * vh) - v); float nl = dot(d, n); if (nl <= 0 || dot(d, g) <= 0) break;
      T = T * min(4.f, ggxG(nv, nl, al) * vh / (nv * max(ct, 1e-4f)));
      pdf = ggxD(ct, al) * ct / (4 * vh); see = diffused ? 0 : 2;
      o = p + g * 6e-4f;
    } else {
      T = T * col; o = p + g * 6e-4f;
      for (auto& q2 : s.l) {
        V x = q2.c + q2.u * (2 * r() - 1) + q2.v * (2 * r() - 1), w = x - o; float D2 = dot(w, w), D = sqrtf(D2); w = w * (1 / D);
        float a = dot(n, w), b = -dot(w, q2.n); if (a <= 0 || b <= 0 || dot(w, g) <= 0) continue;
        L = L + T * q2.e * through(s, o, w, D - 1e-3f) * (a * b * q2.area / (D2 * PI));
      }
      if (lum(s.sun.e) > 0) {
        V w = norm(s.sun.d + ball(r) * s.sun.size); float a = dot(n, w);
        if (a > 0 && dot(w, g) > 0) { float k = gobo(s.sun.gobo, p); if (k > 0) L = L + T * s.sun.e * through(s, o, w, INF) * (a * k); }
      }
      V a, b; basis(n, a, b); float u = r(), f = 2 * PI * r(), R = sqrtf(u);
      d = norm(a * (R * cosf(f)) + b * (R * sinf(f)) + n * sqrtf(1 - u)); if (dot(d, g) <= 0) break;
      see = 0; diffused = true;
    }
    if (depth > 3) { float k = min(.95f, max(T.x, max(T.y, T.z))); if (!(k > 1e-6f) || r() >= k) break; T = T * (1 / k); }
  }
  float k = lum(L); if (!(k >= 0 && k < 1e6f) || L.x < 0 || L.y < 0 || L.z < 0) L = {0, 0, 0}, k = 0;
  if (!isfinite(out.n.x + out.n.y + out.n.z)) out.n = {0, 0, 0};
  if (!isfinite(out.a.x + out.a.y + out.a.z)) out.a = {1, 1, 1};
  if (k > 9) L = L * (9 / k);
  out.c = L; return out;
}

#include "scenes.h"

int main(int c, char** v) {
  if (c < 7) return puts("scene w h spp u out [threads]"), 1;
  int W = atoi(v[2]), H = atoi(v[3]), N = atoi(v[4]); float u = (float)atof(v[5]); int threads = c > 7 ? atoi(v[7]) : 4;
  Scene s = build(v[1], u);
  if (s.p.empty()) return puts("unknown scene"), 1;
  vector<V> C(W * H), Nn(W * H), A(W * H); vector<float> S(W * H);
  V f = norm(s.at - s.eye), rt = norm(cross(f, {0, 1, 0})), up = cross(rt, f);
  if (fabsf(f.y) > .999f) { rt = {1, 0, 0}; up = cross(rt, f); }
  float th = tanf(s.fov * PI / 360), as = float(W) / H;
  atomic<int> row{0}; vector<thread> pool; vector<char> edge(W * H, 1); const int first = N;
  // Round 0 covers the whole picture. Round 1 goes back over the edges with three times the samples.
  for (int round = 0; round < 2; round++) { row = 0; N = round ? first * 3 : first;
  for (int k = 0; k < threads; k++) pool.emplace_back([&] {
    for (int y; (y = row++) < H;) for (int x = 0; x < W; x++) {
      // Same dice for every light position, so blended frames never shimmer.
      if (!edge[y * W + x]) continue;
      Rng r{(uint64_t(y + round * H) * 2654435761u + x) * 0x9E3779B97F4A7C15ULL | 1}; for (int i = 0; i < 6; i++) r();
      int i = y * W + x; V sum{}, sn{}, sa{}; float sq = 0;
      int G = max(1, (int)sqrtf((float)N));
      for (int j = 0; j < N; j++) {
        float jx = ((j % G) + r()) / G, jy = ((j / G % G) + r()) / G;
        float px = ((x + jx) / W * 2 - 1) * th * as, py = (1 - (y + jy) / H * 2) * th;
        V d = norm(f + rt * px + up * py), o = s.eye;
        if (s.aperture > 0) {
          V foc = o + d * (s.focus / dot(d, f)); float a = 2 * PI * r(), R = sqrtf(r()) * s.aperture;
          o = o + rt * (R * cosf(a)) + up * (R * sinf(a)); d = norm(foc - o);
        }
        Out q = path(s, o, d, r); sum = sum + q.c; sn = sn + q.n; sa = sa + q.a; float l = lum(q.c); sq += l * l;
      }
      float k2 = 1.f / N; C[i] = sum * k2; Nn[i] = sn * k2; A[i] = sa * k2;
      float m = lum(C[i]); S[i] = max(0.f, sq * k2 - m * m) / max(1, N - 1);
    }
  });
  for (auto& t : pool) t.join(); pool.clear();
  if (!round) for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
    int i = y * W + x; float m = 0;
    for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { int X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; V dn = Nn[Y * W + X] - Nn[i], da = A[Y * W + X] - A[i]; m = max(m, dot(dn, dn) + 3 * dot(da, da)); }
    edge[i] = m > .02f;
  }
  }

  // Pull lone bright specks down to the level of their neighbours.
  { vector<V> D = C; for (int y = 1; y < H - 1; y++) for (int x = 1; x < W - 1; x++) {
      float l[8]; int k = 0; for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) if (a || b) l[k++] = lum(D[(y + b) * W + x + a]);
      sort(l, l + 8); int i = y * W + x; float m = lum(D[i]), top = l[5] * 1.25f + 1e-4f; if (m > top && !edge[i]) { C[i] = D[i] * (top / m); S[i] = min(S[i], top * top * .05f); } } }

  // Edge-aware smoothing guided by surface direction, material colour and measured noise.
  vector<V> B(W * H); vector<float> S2(W * H);
  for (int i = 0; i < W * H; i++) { float q = 1 / (lum(A[i]) + .03f); C[i] = C[i] * q; S[i] *= q * q; }
  const float kern[3] = {.375f, .25f, .0625f};
  for (int pass = 0; pass < 5; pass++) {
    int st = 1 << pass; row = 0;
    for (int k = 0; k < threads; k++) pool.emplace_back([&] {
      for (int y; (y = row++) < H;) for (int x = 0; x < W; x++) {
        int i = y * W + x; float var = 0, vw = 0;
        for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { int X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; var += S[Y * W + X]; vw++; }
        float sd = 3.2f * sqrtf(var / vw) + 1e-4f, l0 = lum(C[i]); V sum{}; float w = 0, sv = 0;
        for (int b = -2; b <= 2; b++) for (int a = -2; a <= 2; a++) {
          int X = x + a * st, Y = y + b * st; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; int j = Y * W + X;
          V dn = Nn[i] - Nn[j], da = A[i] - A[j];
          float k3 = kern[abs(a)] * kern[abs(b)] * expf(-dot(dn, dn) * 60 - dot(da, da) * 260 - fabsf(lum(C[j]) - l0) / sd);
          sum = sum + C[j] * k3; w += k3; sv += S[j] * k3 * k3;
        }
        B[i] = sum * (1 / w); S2[i] = sv / (w * w);
      }
    });
    for (auto& t : pool) t.join(); pool.clear(); swap(B, C); swap(S, S2);
  }
  for (int i = 0; i < W * H; i++) C[i] = C[i] * (lum(A[i]) + .03f);
  FILE* fp = fopen(v[6], "wb"); fwrite(C.data(), sizeof(V), C.size(), fp); fclose(fp);
}
