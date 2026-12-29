// Original compositions. `u` runs 0..1 and moves the light (or, for the ripples, time).
Mat matte(V c, float rough = .6f, int tex = PLAIN, float bump = 0, float f = 20, float f0 = .04f) {
  Mat m; m.col = c; m.rough = rough; m.tex = tex; m.bump = bump; m.bumpFreq = f; m.f0 = f0; return m;
}
Mat clearGlass(float rough, V absorb, float scatter = 0) { Mat m; m.glass = true; m.rough = rough; m.absorb = absorb; m.scatter = scatter; return m; }
Mat metal(V c, float rough) { Mat m; m.metal = true; m.col = c; m.rough = rough; return m; }

// iPolygon palette in linear light
const V DEEP{.0080f, .0137f, .0222f}, NAVY{.0168f, .0307f, .0513f}, SLATE{.0648f, .1119f, .1779f}, MIST{.397f, .491f, .597f};
const V SAND{.70f, .655f, .585f}, CREAM{.88f, .86f, .82f}, RED{.60f, .040f, .017f};
const V WARM{1.f, .80f, .58f}, COOL{.72f, .86f, 1.f}, WHITE{1.f, .97f, .93f};

Scene build(string n, float u) {
  Scene s; const V steel{1.5f, .9f, .55f};
  auto floorY = [&](int m, float y = 0) { s.add(PLANE, {0, y, 0}, {}, 0, m); };
  auto wall = [&](int m, float z) { Prim& q = s.add(PLANE, {0, 0, z}, {}, 0, m); q.ay = {0, 0, 1}; };

  if (n == "hero") {
    int st = s.mat(matte(NAVY * 1.3f, .42f, STONE, .05f, 9)), wl = s.mat(matte(NAVY * 1.5f, .8f, STONE, .10f, 7));
    int gl = s.mat(clearGlass(.34f, steel * .6f, 4.f)), rd = s.mat(matte(RED, .35f));
    floorY(st); wall(wl, -3.4f);
    for (int side = -1; side <= 1; side += 2) for (int i = 0; i < 7; i++) {
      Prim& q = s.add(BOX, {side * (1.75f + i * .52f), 1.75f, -.9f + i * .30f}, {.30f, 1.75f, .035f}, .015f, side > 0 && i == 2 ? rd : gl, side * -62.f);
      if (q.mat == gl) { q.flute = .012f; q.freq = 75; }
    }
    float x = -4.6f + 9.2f * u;
    s.light({x, 4.6f, -2.2f}, {x * .55f, .2f, -1.2f}, .5f, 1.6f, COOL * 90.f);
    s.light({-x * .8f, 3.6f, 3.4f}, {-x * .5f, .6f, -1.f}, .6f, 2.2f, WHITE * 16.f);
    s.eye = {0, 1.35f, 6.4f}; s.at = {0, 1.42f, 0}; s.fov = 34; s.aperture = .03f; s.focus = 6.6f; s.fog = .016f;
  } else if (n == "marketing" || n == "marketing-wide") {
    int st = s.mat(matte(NAVY * 1.5f, .3f, STONE, .03f, 10)), wl = s.mat(matte(NAVY * 1.6f, .85f, STONE, .05f, 6));
    int g1 = s.mat(clearGlass(.0f, steel * .35f)), g2 = s.mat(clearGlass(.3f, steel * .5f, 3.f)), rd = s.mat(matte(RED, .3f)), sl = s.mat(matte(SLATE * .7f, .35f));
    floorY(st); wall(wl, -3.f); bool w = n != "marketing"; float k = w ? 1.55f : 1.f;
    s.add(PRISM, {-1.35f * k, .95f, .1f}, {.62f, .95f, 0}, .02f, g1, 18); s.add(PRISM, {-2.15f * k, .62f, -.7f}, {.6f, .62f, 0}, .02f, g2, -28);
    s.add(PRISM, {1.42f * k, 1.2f, -.35f}, {.66f, 1.2f, 0}, .02f, g1, 41); s.add(PRISM, {2.2f * k, .7f, .25f}, {.56f, .7f, 0}, .02f, g2, 5);
    s.add(PRISM, {-.75f * k, .36f, .95f}, {.42f, .36f, 0}, .015f, g2, 52); s.add(PRISM, {.86f * k, .3f, 1.05f}, {.36f, .3f, 0}, .015f, g1, 12);
    s.add(BALL, {0, .3f, -.55f}, {.3f, 0, 0}, 0, rd); s.add(BOX, {0, 1.5f, -2.3f}, {.5f, 1.5f, .12f}, .02f, sl);
    float a = -1 + 2 * u;
    s.light({a * 2.8f - 1.f, 3.4f, -2.2f}, {0, .3f, -.4f}, .5f, 1.3f, WHITE * 95.f); s.light({3.2f - a * 1.4f, 2.6f, 2.6f}, {0, .5f, 0}, .5f, 2.f, COOL * 30.f);
    s.light({-3.6f, 2.f, 1.6f + a}, {0, .5f, 0}, .3f, 2.4f, COOL * 34.f);
    s.eye = {0, 1.55f, 5.3f}; s.at = {0, .92f, 0}; s.fov = w ? 35 : 34; s.aperture = .035f; s.focus = 5.f; s.fog = .012f;
  } else if (n == "social") {
    Mat f = matte(SLATE * .75f, .44f, PLAIN, 0, 20, .09f); f.ripple = .30f; int fl = s.mat(f);
    int pr = s.mat(matte(CREAM * .92f, .22f, PLAIN, 0, 20, .07f)), rd = s.mat(matte(RED, .22f, PLAIN, 0, 20, .06f));
    floorY(fl); s.time = u;
    s.add(BALL, {-1.35f, .27f, -.35f}, {.27f, 0, 0}, 0, pr); s.add(BALL, {1.55f, .2f, .55f}, {.2f, 0, 0}, 0, rd); s.add(BALL, {.35f, .36f, -2.3f}, {.36f, 0, 0}, 0, pr);
    s.light({-3.4f, 3.2f, -3.6f}, {0, 0, 0}, 3.f, 1.4f, WHITE * 8.f); s.light({3.8f, 2.6f, -2.f}, {0, 0, 0}, 1.4f, 2.4f, V{1, .72f, .5f} * 4.f);
    s.light({0, 5.f, 3.f}, {0, 0, 0}, 3.f, 1.f, COOL * 1.6f);
    s.eye = {0, 3.6f, 4.1f}; s.at = {0, 0, -.35f}; s.fov = 36; s.aperture = .03f; s.focus = 5.2f; s.skyA = s.skyB = COOL * .035f;
  } else if (n == "design" || n == "design-wide") {
    int fl = s.mat(matte(SAND * 1.05f, .8f, PAPER, .015f, 30)), wl = s.mat(matte(SAND * .98f, .9f, CONCRETE, .03f, 8));
    int ce = s.mat(matte(CREAM, .5f, CONCRETE, .02f, 26)), pa = s.mat(matte(CREAM * 1.02f, .9f, PAPER, .02f, 60)), sl = s.mat(matte(NAVY * 1.25f, .5f, STONE, .05f, 12)), rd = s.mat(matte(RED, .8f, PAPER, .02f, 60)), ms = s.mat(matte(SLATE * 1.1f, .8f, PAPER, .02f, 60));
    floorY(fl); wall(wl, -1.9f); float k = n == "design" ? 1.f : 1.5f;
    s.add(BOX, {-1.72f * k, 1.15f, -.8f}, {.34f, 1.15f, .26f}, .025f, sl, 14); s.add(BOX, {-1.02f * k, .55f, -.35f}, {.26f, .55f, .26f}, .03f, ce, -12);
    s.add(CYL, {1.55f * k, .62f, -.75f}, {.46f, .62f, 0}, .05f, ce); s.add(RING, {1.55f * k, 1.52f, -.75f}, {.42f, .10f, .10f}, .04f, ce, 0, 90, 0);
    int ps[7] = {pa, ms, pa, rd, pa, pa, ms};
    for (int i = 0; i < 7; i++) s.add(BOX, {1.3f * k - i * .012f, .022f + i * .042f, .72f + i * .012f}, {.62f - i * .02f, .02f, .44f - i * .015f}, .006f, ps[i], -16.f + i * 5.5f);
    s.add(CYL, {-1.5f * k, .11f, .72f}, {.4f, .11f, 0}, .04f, ce); s.add(BALL, {-1.5f * k, .40f, .72f}, {.18f, 0, 0}, 0, rd);
    float a = -1 + 2 * u; s.sun.d = norm({-1.15f + .5f * a, 1.05f + .1f * a, .95f}); s.sun.e = V{1.f, .86f, .70f} * 1.25f; s.sun.size = .055f;
    s.light({1.5f, 4.5f, 4.f}, {0, .5f, 0}, 4.f, 3.f, COOL * .55f); s.skyA = s.skyB = V{.8f, .88f, 1.f} * .10f;
    s.eye = {0, 1.5f, 5.3f}; s.at = {0, .88f, 0}; s.fov = n == "design" ? 34 : 36; s.aperture = .03f; s.focus = 5.2f;
  } else if (n == "cta") {
    int st = s.mat(matte(NAVY, .4f, STONE, .03f, 9)), gl = s.mat(matte(NAVY * 1.1f, .24f, PLAIN, 0, 20, .10f));
    floorY(st, -1.4f);
    for (int i = -22; i <= 22; i++) s.add(CYL, {i * .30f, 1.f, -1.6f + .0022f * i * i}, {.148f, 2.6f, 0}, .02f, gl);
    float x = -5.2f + 10.4f * u;
    s.light({x, 1.6f, 1.4f}, {x * .9f, .8f, -1.6f}, .30f, 3.6f, COOL * 34.f); s.light({-x, 2.4f, 1.f}, {-x * .9f, .4f, -1.6f}, .16f, 2.4f, V{1, .50f, .32f} * 20.f);
    s.eye = {0, .7f, 5.6f}; s.at = {0, .72f, 0}; s.fov = 33; s.fog = .008f;
  } else if (n == "orbit-reach") {
    int st = s.mat(matte(NAVY * 1.6f, .35f, STONE, .04f, 12)), gl = s.mat(clearGlass(.05f, steel * .5f, .25f)); floorY(st);
    for (int i = 0; i < 9; i++) s.add(CYL, {-.92f + i * .23f, .62f, .02f * (i - 4) * (i - 4) * .3f}, {.118f, .62f, 0}, .02f, gl);
    s.sun.d = norm({.12f, .62f, -1.f}); s.sun.e = WHITE * 1.5f; s.sun.size = .03f; s.sun.gobo = 0;
    s.light({0, 1.5f, -2.8f}, {0, .5f, 0}, 1.8f, 1.6f, COOL * 2.6f); s.light({2.5f, 2.5f, 2.f}, {0, .4f, 0}, .4f, 2.f, COOL * 4.f);
    s.eye = {1.5f, 1.85f, 3.f}; s.at = {0, .42f, .28f}; s.fov = 36; s.aperture = .02f; s.focus = 3.2f;
  } else if (n == "orbit-clients") {
    int fl = s.mat(matte(NAVY * 1.8f, .7f, CONCRETE, .02f, 14)), a = s.mat(matte(CREAM * .95f, .6f, CONCRETE, .02f, 24)), b = s.mat(matte(NAVY * 1.4f, .45f, STONE, .05f, 14)), rd = s.mat(matte(RED, .5f, CONCRETE, .02f, 24)); floorY(fl); wall(fl, -1.8f);
    s.add(BOX, {-.52f, .28f, 0}, {.62f, .28f, .3f}, .02f, a); s.add(BOX, {.52f, .28f, .02f}, {.38f, .28f, .3f}, .02f, b);
    s.add(BOX, {-.86f, .86f, 0}, {.28f, .3f, .3f}, .02f, b); s.add(BOX, {.14f, .86f, 0}, {.70f, .3f, .3f}, .02f, a);
    s.add(BOX, {-.42f, 1.42f, 0}, {.72f, .26f, .3f}, .02f, b); s.add(BOX, {.56f, 1.42f, 0}, {.24f, .26f, .3f}, .02f, rd);
    s.sun.d = norm({-1.f, .85f, .75f}); s.sun.e = WHITE * 1.5f; s.sun.size = .07f; s.skyA = s.skyB = COOL * .07f;
    s.eye = {1.7f, 1.45f, 4.f}; s.at = {-.02f, .78f, 0}; s.fov = 34; s.aperture = .02f; s.focus = 4.1f;
  } else if (n == "orbit-growth") {
    int fl = s.mat(matte(NAVY * 1.5f, .4f, STONE, .03f, 12)), a = s.mat(matte(CREAM * .95f, .55f, CONCRETE, .02f, 22)), b = s.mat(matte(SLATE * .6f, .4f, STONE, .04f, 14)), rd = s.mat(matte(RED, .35f)); floorY(fl); wall(fl, -2.4f);
    for (int i = 0; i < 6; i++) { float h = .16f + i * .2f; s.add(BOX, {-1.15f + i * .44f, h, -.1f * i}, {.215f, h, .55f}, .018f, i % 2 ? b : a); }
    s.add(BALL, {1.05f, 2.32f + .16f, -.5f}, {.16f, 0, 0}, 0, rd);
    s.light({-2.4f, .5f, 2.2f}, {.4f, 1.f, 0}, 1.2f, .7f, WHITE * 20.f); s.light({2.4f, 3.4f, -1.6f}, {0, 1.f, 0}, .5f, 1.8f, COOL * 18.f); s.skyA = s.skyB = COOL * .03f;
    s.eye = {-1.2f, 1.5f, 5.f}; s.at = {.0f, 1.12f, 0}; s.fov = 35; s.aperture = .02f; s.focus = 5.1f;
  } else if (n == "orbit-team") {
    int fl = s.mat(matte(SAND * 1.08f, .6f, STONE, .015f, 12)), nb = s.mat(matte(NAVY * 1.1f, .6f, PAPER, .02f, 50)), pg = s.mat(matte(CREAM, .9f, PAPER, .01f, 60)), pen = s.mat(metal({.60f, .64f, .70f}, .32f)), ac = s.mat(clearGlass(.3f, {.8f, .45f, .25f})), rd = s.mat(matte(RED, .5f, CONCRETE)); floorY(fl);
    s.add(BOX, {-.62f, .05f, .06f}, {.62f, .045f, .84f}, .02f, pg, 9); s.add(BOX, {-.63f, .105f, .06f}, {.65f, .016f, .87f}, .012f, nb, 9);
    s.add(CYL, {.42f, .045f, .2f}, {.042f, .62f, 0}, .03f, pen, 24, 90, 0); s.add(BOX, {.92f, .16f, -.42f}, {.27f, .16f, .27f}, .02f, ac, 31); s.add(CYL, {1.02f, .05f, .55f}, {.17f, .05f, 0}, .02f, rd);
    s.sun.d = norm({-.9f, .9f, -.55f}); s.sun.e = WHITE * 1.35f; s.sun.size = .06f; s.skyA = s.skyB = COOL * .12f;
    s.eye = {.12f, 4.f, .72f}; s.at = {.12f, 0, .08f}; s.fov = 33; s.aperture = .015f; s.focus = 3.95f;
  } else if (n == "about") {
    int fl = s.mat(matte(V{.42f, .40f, .37f}, .4f, CONCRETE, .015f, 10)), wl = s.mat(matte(V{.66f, .63f, .58f}, .9f, CONCRETE, .025f, 7)), wd = s.mat(matte({.42f, .235f, .115f}, .5f, WOOD, .01f, 20)), dk = s.mat(matte(NAVY * 1.4f, .5f, STONE, .02f, 14)), gl = s.mat(clearGlass(.02f, steel * .12f)), ce = s.mat(matte(CREAM, .5f)), rd = s.mat(matte(RED, .6f, PAPER));
    floorY(fl); wall(wl, -4.f); s.add(BOX, {6.7f, 3.35f, 0}, {10.f, .15f, 12.f}, 0, wl);
    { Prim& q = s.add(PLANE, {3.6f, 0, 0}, {}, 0, wl); q.ay = {-1, 0, 0}; }
    for (int i = 0; i < 6; i++) s.add(BOX, {-3.2f, 1.6f, -3.9f + i * 1.5f}, {.14f, 1.6f, .13f}, .01f, dk);
    s.add(BOX, {-3.2f, 3.1f, 0}, {.14f, .12f, 5.f}, .01f, dk); s.add(BOX, {-3.2f, .06f, 0}, {.14f, .08f, 5.f}, .01f, dk);
    s.add(BOX, {.5f, .74f, -1.7f}, {1.35f, .035f, .5f}, .01f, wd); s.add(BOX, {-.6f, .36f, -1.7f}, {.04f, .36f, .42f}, .01f, wd); s.add(BOX, {1.6f, .36f, -1.7f}, {.04f, .36f, .42f}, .01f, wd);
    s.add(BOX, {.45f, .42f, -.75f}, {1.05f, .03f, .17f}, .01f, wd); s.add(BOX, {-.4f, .2f, -.75f}, {.03f, .2f, .15f}, .005f, dk); s.add(BOX, {1.3f, .2f, -.75f}, {.03f, .2f, .15f}, .005f, dk);
    s.add(CYL, {1.15f, .92f, -1.72f}, {.1f, .15f, 0}, .04f, ce); s.add(BOX, {.1f, .795f, -1.7f}, {.24f, .02f, .17f}, .004f, ce, 12); s.add(BOX, {.1f, .828f, -1.7f}, {.2f, .012f, .15f}, .004f, rd, 5);
    s.add(BOX, {2.55f, 1.3f, -3.1f}, {.03f, 1.3f, .75f}, .008f, gl); for (int i = 0; i < 9; i++) s.add(BOX, {1.35f + i * .22f, 1.6f, -3.93f}, {.05f, 1.6f, .05f}, .008f, wd);
    s.sun.d = norm({-1.f, .62f, .22f}); s.sun.e = V{1.f, .87f, .72f} * 4.6f; s.sun.size = .02f; s.skyA = V{.7f, .82f, 1.f} * 1.0f; s.skyB = V{.7f, .85f, 1.f} * 1.8f;
    s.eye = {-.35f, 1.4f, 4.1f}; s.at = {.12f, 1.22f, -1.5f}; s.fov = 43;
  } else if (n == "approach-1") {
    int fl = s.mat(matte(NAVY * .9f, .3f, STONE, .03f, 10)), mo = s.mat(matte(DEEP * 1.8f, .34f, STONE, .035f, 10, .06f)); floorY(fl); wall(fl, -4.f);
    s.add(BOX, {0, 1.12f, 0}, {.46f, 1.12f, .30f}, .012f, mo, 33); s.add(BOX, {.98f, .2f, .5f}, {.2f, .2f, .2f}, .012f, mo, 12);
    s.light({-2.f, 2.6f, -1.9f}, {0, 1.1f, 0}, .28f, 3.2f, WHITE * 80.f); s.light({2.6f, 2.2f, -1.6f}, {0, 1.f, 0}, .16f, 2.6f, V{1, .36f, .20f} * 48.f); s.light({1.5f, 3.4f, 3.4f}, {0, 1.f, 0}, 1.4f, 1.f, COOL * 3.f);
    s.eye = {0, 1.15f, 5.3f}; s.at = {.1f, 1.f, 0}; s.fov = 34; s.aperture = .02f; s.focus = 5.2f; s.fog = .010f;
  } else if (n == "approach-2") {
    int fl = s.mat(matte(NAVY * 1.6f, .55f, STONE, .02f, 14)), ln = s.mat(clearGlass(0, steel * .10f)), rm = s.mat(metal({.35f, .38f, .42f}, .3f)), st = s.mat(matte(RED, .4f, CONCRETE)), bl = s.mat(matte(DEEP * 1.5f, .4f, STONE, .03f, 12)); floorY(fl); wall(fl, -2.6f);
    s.add(LENS, {-.05f, .52f, 0}, {.48f, .48f, .13f}, 0, ln, 90); { s.add(RING, {-.05f, .52f, 0}, {.52f, .05f, .025f}, .012f, rm, 0, 0, 90); }
    s.add(BOX, {-.05f, .02f, 0}, {.10f, .025f, .22f}, .01f, rm); s.add(BALL, {1.18f, .13f, 0}, {.13f, 0, 0}, 0, st);
    s.add(BOX, {-1.95f, .48f, 0}, {.12f, .48f, .62f}, .012f, bl);
    s.sun.d = norm({-.35f, 1.f, .12f}); s.sun.e = WHITE * 2.6f; s.sun.size = .01f; s.sun.gobo = 1;
    s.light({-1.4f, 2.2f, -2.f}, {0, .5f, 0}, .5f, 1.6f, COOL * 26.f); s.light({2.4f, 2.2f, 2.f}, {.4f, .3f, 0}, .5f, 1.4f, COOL * 7.f);
    s.eye = {.35f, 1.62f, 3.7f}; s.at = {-.05f, .36f, -.05f}; s.fov = 34; s.aperture = .012f; s.focus = 3.9f; s.fog = .01f;
  } else if (n == "approach-3") {
    int fl = s.mat(matte(NAVY * .9f, .28f, STONE, .03f, 10)), gl = s.mat(clearGlass(.42f, steel * .45f, 3.2f)), ga = s.mat(clearGlass(.42f, {.15f, 1.5f, 2.1f}, 3.2f)); floorY(fl); wall(fl, -3.2f);
    for (int i = 0; i < 6; i++) { float h = .28f + i * .17f, x = -1.45f + i * .56f; s.add(BOX, {x, h + .03f, 0}, {.205f, h, .10f}, .014f, i == 5 ? ga : gl, -18); s.light({x, .012f, 0}, {x, 1.f, 0}, .30f, .14f, (i == 5 ? V{1, .5f, .34f} : COOL) * (22.f + i * 9.f)); }
    s.light({-1.f, 3.2f, -2.4f}, {0, .8f, 0}, 2.2f, .5f, COOL * 12.f);
    s.eye = {-.5f, 1.3f, 5.2f}; s.at = {0, .98f, 0}; s.fov = 37; s.aperture = .02f; s.focus = 4.9f; s.fog = .012f;
  }
  return s;
}
