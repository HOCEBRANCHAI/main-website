import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import DOMPurify from "dompurify";
import {
  ArrowLeftIcon,
  CalendarIcon,
  MapPinIcon,
  ShareIcon,
  TagIcon,
} from "lucide-react";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { createClient } from "@supabase/supabase-js";
import { createSlug } from "../../utils/slugUtils";
import "./BlogPage.css";
import { Seo } from "../../components/Seo";

const supabaseUrl = 'https://ioztpmluibvrvkvywvnp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvenRwbWx1aWJ2cnZrdnl3dm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcxMzY0OTQsImV4cCI6MjA2MjcxMjQ5NH0.E3ktAWoXBGSpb1NIEaj070ZY6LfngvLUXhZ3iNsH-eg';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface BlogPost {
  id: number;
  title: string;
  country: string;
  blog_content: string;
  image_url: string;
  created_at?: string;
  author?: string;
  category?: string;
  read_time?: number;
}

const blogSeoConfig: Record<
  string,
  {
    title: string;
    description: string;
    canonical?: string;
  }
> = {
  "can-i-open-a-bank-account-in-germany-as-a-non-resident": {
    title: "Can I Open a Bank Account in Germany as a Non‑Resident?",
    description:
      "Learn the requirements, documents and best banking options to open a German bank account as a non‑resident founder or foreign company.",
  },
  "dutch-tax-id-numbers-for-individuals": {
    title: "Dutch Tax ID Numbers for Individuals (BSN & Tax IDs) Explained",
    description:
      "Understand Dutch BSN and other tax ID numbers for individuals, and how they are used for working, living and doing business in the Netherlands.",
  },
  "what-does-branch-name-mean": {
    title: "What Does a Branch Name Mean for Your International Business?",
    description:
      "Discover how branch names work in international company structures and what they mean for branding, registration and legal compliance.",
  },
  "which-bank-is-best-in-belgium-for-foreigners": {
    title: "Which Bank Is Best in Belgium for Foreigners?",
    description:
      "Compare Belgian banks for foreign entrepreneurs and non‑residents, and learn what to prepare before opening a Belgian bank account.",
  },
  "what-are-steps-of-financial-reporting": {
    title: "What Are the Steps of Financial Reporting in Europe?",
    description:
      "Walk through the key steps of financial reporting for European companies, from bookkeeping and trial balance to statutory accounts and tax filings.",
  },
  "what-is-cheapest-eu-country-to-start-business": {
    title: "What Is the Cheapest EU Country to Start a Business?",
    description:
      "Compare setup costs, corporate tax and compliance requirements to find the cheapest EU country to start and register your business.",
  },
  "how-much-does-cost-to-start-business-in-netherlands": {
    title: "How Much Does It Cost to Start a Business in the Netherlands?",
    description:
      "See the one‑off and recurring costs of starting and running a Dutch BV or branch in the Netherlands, including notary, KVK, VAT and accounting.",
  },
  "best-bank-options-in-netherlands": {
    title: "Best Bank Options in the Netherlands for Foreign Entrepreneurs",
    description:
      "Review the best Dutch banks and fintechs for foreign founders and non‑resident companies expanding into the Netherlands.",
  },
  "faq-dutch-tax-id-numbers": {
    title: "FAQ: Dutch Tax ID Numbers Explained",
    description:
      "Frequently asked questions about Dutch tax ID numbers for individuals and companies, including BSN, RSIN and VAT IDs, and how to obtain them.",
  },
};

export function BlogPostBySlug() {
  const { slug } = useParams<{ slug: string }>();
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPostBySlug = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        
        // First, get all blog posts to find the one with matching slug
        const { data: allPosts, error: fetchError } = await supabase
          .from("blog_posts")
          .select("*")
          .order("created_at", { ascending: false });

        if (fetchError || !allPosts) {
          setError("Failed to load blog posts");
          return;
        }

        // Find the post with matching slug
        const matchingPost = allPosts.find(post => 
          createSlug(post.title) === slug
        );

        if (!matchingPost) {
          setError("Blog post not found");
          return;
        }

        const transformed: BlogPost = {
          ...matchingPost,
          author: matchingPost.author || "Business Team",
          category: matchingPost.category || "Business",
          read_time:
            matchingPost.read_time || Math.ceil(matchingPost.blog_content.length / 200),
        };

        setBlogPost(transformed);
      } catch {
        setError("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPostBySlug();
  }, [slug]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const sharePost = () => {
    if (navigator.share) {
      navigator.share({
        title: blogPost?.title,
        text: blogPost?.blog_content.substring(0, 100),
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0B1F] flex items-center justify-center text-white">
        Loading blog post...
      </div>
    );
  }

  if (error || !blogPost) {
    return (
      <div className="min-h-screen bg-[#0F0B1F]">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Blog Not Found</h1>
          <p className="text-gray-400 mb-6">{error}</p>
          <Link
            to="/blog"
            className="inline-flex items-center px-6 py-3 bg-[#EA3A70] text-white rounded-lg"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const currentSlug = slug || createSlug(blogPost.title);
  const override = blogSeoConfig[currentSlug];

  const plainText = blogPost.blog_content.replace(/<[^>]+>/g, "");
  const fallbackDescription =
    plainText.length > 160 ? `${plainText.slice(0, 157)}...` : plainText;

  const canonical =
    override?.canonical ||
    `https://houseofcompanies.io/post/${currentSlug}`;

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: override?.title || blogPost.title,
    description: override?.description || fallbackDescription,
    image: blogPost.image_url,
    author: {
      "@type": "Organization",
      name: "House of Companies",
    },
    datePublished: blogPost.created_at,
    dateModified: blogPost.created_at,
    mainEntityOfPage: canonical,
  };

  return (
    <div className="min-h-screen bg-[#0F0B1F] text-white">
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-50 bg-[#0F0B1F]">
        <Header />
      </div>

      <Seo
        title={override?.title || blogPost.title}
        description={override?.description || fallbackDescription}
        canonical={canonical}
        type="article"
        publishedTime={blogPost.created_at}
        ogImageUrl={blogPost.image_url}
        jsonLd={jsonLdArticle}
      />

      {/* Main Content */}
      <main className="px-4 py-12 max-w-4xl mx-auto">
        {/* Title & Metadata */}
        <div className="text-center px-4 py-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-md mb-4 leading-tight max-w-3xl mx-auto">
            {blogPost.title}
          </h1>
          <div className="text-sm text-gray-200 flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-4 w-4" />
              {blogPost.created_at && formatDate(blogPost.created_at)}
            </div>
            <div className="flex items-center gap-1">
              <MapPinIcon className="h-4 w-4" />
              {blogPost.country}
            </div>
            <div className="flex items-center gap-1">
              <TagIcon className="h-4 w-4" />
              {blogPost.category}
            </div>
          </div>
        </div>

        {/* Hero Image - Simple & Vibrant */}
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
          <img
            src={blogPost.image_url}
            alt={blogPost.title}
            className="absolute inset-0 w-full h-full object-cover object-center brightness-90 hover:brightness-100 transition-all duration-300 ease-in-out rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            loading="eager"
            width={1200}
            height={630}
          />
        </div>

        {/* Back & Share (Moved Below Image) */}
        <div className="flex justify-between my-6">
          <Link
            to="/blog"
            className="inline-flex items-center text-[#EA3A70] hover:underline"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back
          </Link>
          <button onClick={sharePost} className="text-gray-300 hover:text-white">
            <ShareIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex justify-center">
          <article
            className="blog-content max-w-3xl"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(blogPost.blog_content),
            }}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}



