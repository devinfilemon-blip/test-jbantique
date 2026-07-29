import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SiteContainer from "@/components/SiteContainer";
import { getBlogPostBySlug } from "@/lib/blogs";
import { formatDate } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, { publishedOnly: true });

  if (!post) {
    return { title: "Post Not Found | JB Antique" };
  }

  return {
    title: `${post.title} | JB Antique Blog`,
    description: post.excerpt,
  };
}

function renderContent(content: string) {
  return content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, { publishedOnly: true });

  if (!post) {
    notFound();
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <div className="banknote-section-bg min-h-[60vh] py-8 sm:py-10 md:py-12">
        <SiteContainer>
          <article className="mx-auto max-w-4xl">
            <div className="about-prose overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-5 backdrop-blur-sm sm:p-8 md:p-10">
              <div className="mb-6 border-b border-white/10 pb-6">
                <p className="text-sm font-medium uppercase tracking-wide text-[#FFD700]/80">
                  {formatDate(post.createdAt)}
                </p>
                <h1 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                  {post.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-white/75">{post.excerpt}</p>
              </div>

              {post.image && (
                <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl bg-white/5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 896px) 100vw, 896px"
                    priority
                  />
                </div>
              )}

              <div className="space-y-4 text-white/90">{renderContent(post.content)}</div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD700] transition-colors hover:text-white"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  Back to Blog
                </Link>
              </div>
            </div>
          </article>
        </SiteContainer>
      </div>
    </>
  );
}
