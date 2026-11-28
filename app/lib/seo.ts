import type { Metadata } from "next";

export const siteUrl = "https://www.islamoradacoastaladventures.com";

export function pageMetadata(title: string, description: string, path: string, image = "/hero-boat.webp", imageAlt = "Islamorada Coastal Adventures charter boat"): Metadata {
  const url = new URL(path, siteUrl).toString();
  const images = [{ url: new URL(image, siteUrl).toString(), alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Islamorada Coastal Adventures", locale: "en_US", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
