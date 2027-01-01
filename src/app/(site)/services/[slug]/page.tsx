import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/pages/ServicePage";
import { findService, gtmServices, serviceHref } from "@/lib/gtm-services";

/** Every service page is built ahead of time, so there is nothing to wait for and no placeholder to show. */
export const instant = false;

export const generateStaticParams = () => gtmServices.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const found = findService((await params).slug);
  if (!found) return { title: "Page not found" };
  const { service } = found;
  return {
    title: { absolute: service.seoTitle },
    description: service.description,
    alternates: { canonical: serviceHref(service) },
    openGraph: { siteName: "iPolygon", locale: "en_IN", title: service.seoTitle, description: service.description },
  };
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const found = findService((await params).slug);
  if (!found) notFound();
  return <ServicePage {...found} />;
}
