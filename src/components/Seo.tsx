import React from "react";
import { Helmet } from "react-helmet-async";

type SeoProps = {
  title: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  ogImageUrl?: string;
  jsonLd?: Record<string, unknown>;
};

const BASE_URL = "https://houseofcompanies.io";

export const Seo: React.FC<SeoProps> = ({
  title,
  description,
  canonical,
  noindex,
  type = "website",
  publishedTime,
  modifiedTime,
  ogImageUrl,
  jsonLd,
}) => {
  // Fallback canonical: best-effort for SPA; SSR/prerender can override later
  let canonicalUrl = canonical;

  if (!canonicalUrl) {
    let path = "/";
    if (typeof window !== "undefined" && window.location?.pathname) {
      path = window.location.pathname || "/";
    }
    canonicalUrl = `${BASE_URL}${path}`;
  }

  const effectiveDescription =
    description ||
    "House of Companies helps you register, manage, and expand your business across Europe with streamlined branch registration, banking support, and compliance tools.";

  const imageUrl =
    ogImageUrl || `${BASE_URL}/hoclogo.png`;

  const robotsContent = noindex ? "noindex,nofollow" : "index,follow";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={effectiveDescription} />
      <meta name="robots" content={robotsContent} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={effectiveDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="House of Companies" />

      {publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={effectiveDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};


