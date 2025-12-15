## SEO implementation notes

This project uses **react-helmet-async** and a reusable `Seo` component to manage page-level SEO metadata.

### Seo component

- Location: `src/components/Seo.tsx`
- Responsibilities:
  - Set `<title>` and `<meta name="description">`
  - Set `<link rel="canonical">`
  - Emit Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`)
  - Emit Twitter card tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`)
  - Optionally emit JSON-LD structured data via `<script type="application/ld+json">`

**Props:**

- `title: string` – required, keep it human-readable and specific
- `description?: string` – 1–2 sentence summary; if omitted, a global default is used
-- `canonical?: string` – full URL (e.g. `https://houseofcompanies.io/services`); if omitted, a best-effort URL is built from the current route
- `noindex?: boolean` – when `true`, sets `meta name="robots" content="noindex,nofollow"`
- `type?: "website" | "article"` – `website` for regular pages, `article` for blog posts
- `publishedTime?: string` – ISO date string, used for articles
- `modifiedTime?: string` – ISO date string, used for articles
- `ogImageUrl?: string` – full image URL; a default logo is used if omitted
- `jsonLd?: object` – arbitrary JSON-LD object (e.g. `Article` or `BlogPosting` schema)

### How to add SEO for a new page

1. **Import Seo in the page component:**

```ts
import { Seo } from "../components/Seo";
```

2. **Render Seo near the top of the JSX (inside the component, before the main layout):**

```tsx
export function NewPage() {
  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Seo
        title="Descriptive page title | House of Companies"
        description="Short, human readable summary of what this page offers."
        canonical="https://houseofcompanies.io/new-page-path"
        type="website"
      />
      {/* rest of the page */}
    </div>
  );
}
```

3. For **blog posts**, use `type="article"` and pass JSON-LD if available.
   - See `src/pages/blog/BlogPostBySlug.tsx` for an example of how we build `Article` schema.

### Where to configure SEO for blogs

- File: `src/pages/blog/BlogPostBySlug.tsx`
- There is a `blogSeoConfig` map: `slug -> { title, description, canonical? }`
  - Use it to override titles/descriptions for important posts from Search Console.
  - If a slug is not in the map, the code falls back to:
    - the Supabase `title`
    - the first part of the blog content (plain text) as description.

To add a new hand-tuned SEO entry for a blog:

```ts
const blogSeoConfig = {
  "my-new-blog-slug": {
    title: "My New Blog Post Title",
    description: "Short description of what this blog post covers.",
    // optional canonical override
    // canonical: "https://houseofcompanies.io/post/my-new-blog-slug",
  },
  // ...existing entries
};
```

### Robots and sitemap

- `public/robots.txt`
  - Allows all crawling and points to the primary sitemap:
  - `Sitemap: https://houseofcompanies.io/sitemap.xml`
- `public/sitemap.xml`
  - Static sitemap including:
    - Home and key marketing/service pages
    - Legacy high-value URLs with backlinks
    - Top-performing blog posts (from Search Console list)

When the Vite app is built, files in `public/` are copied to the root of the build output, so:

- `public/robots.txt` → `/robots.txt`
- `public/sitemap.xml` → `/sitemap.xml`

### Redirect configuration (for ops/DevOps)

- File: `src/seo/redirects.ts`
- Defines an array of `{ from, to, note? }` objects documenting legacy URLs and their intended targets.
- **Important:** This file does *not* perform redirects in the SPA. It is documentation for whoever configures redirects at:
  - Nginx
  - Vercel / Netlify
  - Any other reverse proxy / hosting layer

Example entry:

```ts
{
  from: "/netherlands/business-registration",
  to: "/netherlands-branch",
  note: "Legacy NL business registration URL to the new Netherlands branch configuration page.",
}
```

### Performance & Core Web Vitals tweaks

- Many non-critical images use `loading="lazy"` to avoid blocking the initial render.
- Some key hero/featured images include explicit `width` and `height` attributes to help the browser reserve space and reduce layout shift.
- If you add new images:
  - Use `loading="lazy"` for anything below the fold.
  - Provide `width` and `height` where practical.

### How to extend SEO in the future

- For **new marketing or product pages**:
  - Add `<Seo>` with a unique title/description and a canonical URL using the production domain.
- For **new blog types or structured data**:
  - Extend the `jsonLd` object in `Seo` calls to emit additional schema types (e.g. `FAQPage`, `HowTo`) as needed.
- For **new high-value posts**:
  - Add them to `blogSeoConfig` and include them in `public/sitemap.xml`.


