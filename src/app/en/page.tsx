import type { Metadata } from "next";

import { SiteHome } from "@/components/site-home";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Custom Software & Workflow Automation",
  description:
    "Spintsoft builds custom websites, business tools, and workflow automations for organizations of all sizes. Based in Argentina, we work with clients in English and Spanish.",
  alternates: {
    canonical: "/en",
    languages: { en: "/en", es: "/" },
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/en`,
    siteName: siteConfig.name,
    title: "Spintsoft — Custom Software & Workflow Automation",
    description:
      "Websites, business tools, and workflow automation designed around the way your organization works.",
  },
};

export default function EnglishPage() {
  return <SiteHome locale="en" />;
}
