import { backfillProductSlugs } from "../lib/products";

async function main() {
  const updated = await backfillProductSlugs();
  console.log(`Backfilled slugs for ${updated} product(s).`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
