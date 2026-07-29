import CategoryPage from "@/components/CategoryPage";

export default function AccessoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ subcategory?: string; country?: string }>;
}) {
  return (
    <CategoryPage
      category="accessories"
      title="Accessories"
      description="Albums, folders, holders, magnifiers, and display frames for your collection."
      searchParams={searchParams}
    />
  );
}
