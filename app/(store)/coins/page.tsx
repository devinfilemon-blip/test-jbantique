import CategoryPage from "@/components/CategoryPage";

export default function CoinsPage({
  searchParams,
}: {
  searchParams: Promise<{ subcategory?: string; country?: string }>;
}) {
  return (
    <CategoryPage
      category="coins"
      title="World Coins"
      description="Browse ancient coins, British India coins, commemorative issues, gold coins, and world collections."
      searchParams={searchParams}
    />
  );
}
