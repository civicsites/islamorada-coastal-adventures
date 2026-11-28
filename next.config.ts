import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/fishing-faq",
        destination: "/fishing",
        permanent: true,
      },
      {
        source: "/snorkeling-faq",
        destination: "/snorkeling",
        permanent: true,
      },
      {
        source: "/general-faq",
        destination: "/custom-adventure",
        permanent: true,
      },
      {
        source: "/build-your-own-adventure",
        destination: "/custom-adventure",
        permanent: true,
      },
      {
        source: "/sandbar-excursions",
        destination: "/sandbar",
        permanent: true,
      },
      {
        source: "/charters",
        destination: "/",
        permanent: true,
      },
      {
        source: "/booking",
        destination: "https://www.mycaptain.com/booking/islamoradacoastaladventures",
        permanent: true,
      },
      {
        source: "/charters-deposit/:path*",
        destination: "https://www.mycaptain.com/booking/islamoradacoastaladventures",
        permanent: true,
      },
      {
        source: "/home-banner-gallery",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home-page-gallery",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/fishing-gallery/:path*",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/snorkeling-gallery/:path*",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/mobile-home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/favicon.ico",
        destination: "/icon.jpg",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;