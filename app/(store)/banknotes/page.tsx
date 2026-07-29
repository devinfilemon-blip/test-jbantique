import CategoryPage from "@/components/CategoryPage";

export default function BanknotesPage({
  searchParams,
}: {
  searchParams: Promise<{ subcategory?: string; country?: string }>;
}) {
  return (
    <CategoryPage
      category="banknotes"
      title="World Banknotes"
      description="Explore our collection of Indian and world banknotes, from British India pre-1947 to modern polymer notes."
      searchParams={searchParams}
    />
  );
}
