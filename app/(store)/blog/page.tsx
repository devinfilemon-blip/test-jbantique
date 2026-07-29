import Breadcrumb from "@/components/Breadcrumb";
import BlogGrid from "@/components/blog/BlogGrid";
import SiteContainer from "@/components/SiteContainer";
import { getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "Blog | JB Antique",
  description: "Collector stories, numismatic insights, and updates from JB Antique.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts({ publishedOnly: true });

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />
      <div className="banknote-section-bg min-h-[60vh] py-10 sm:py-12 md:py-16">
        <SiteContainer>
          <div className="mb-8 text-center md:mb-10">
            <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl md:text-4xl">
              Blog
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70 md:text-base">
              Stories, tips, and updates from the world of rare coins and banknotes.
            </p>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#FFD700]" />
          </div>

          <BlogGrid posts={posts} />
        </SiteContainer>
      </div>
    </>
  );
}
