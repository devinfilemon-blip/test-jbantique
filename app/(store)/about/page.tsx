import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import ShopLayout from "@/components/ShopLayout";

export default function AboutPage() {
  return (
    <ShopLayout
      title="About Us"
      description={`${COMPANY.name} — trusted collectibles since ${COMPANY.foundedYear}`}
    >
      <AboutContent />
    </ShopLayout>
  );
}

function AboutContent() {
  return (
    <div>
      <p>
        Welcome to <strong>{COMPANY.name}</strong>, your trusted destination for rare
        coins, banknotes, and historical collectibles.
      </p>
      <p>
        Established in 2018, {COMPANY.name} was founded with a deep passion for
        numismatics and historical currency collection. What started as a personal interest
        has now grown into a trusted platform for collectors across India and beyond.
      </p>
      <p>
        Located in Ichalkaranji, Kolhapur, Maharashtra, we specialize in providing authentic
        and carefully curated collectible coins and banknotes. Over the years, we have built
        strong knowledge and expertise in identifying genuine pieces and understanding their
        historical value.
      </p>

      <h2>Our Expertise</h2>
      <p>
        We are especially known for our expertise in foreign currency collections. From rare
        international banknotes to collectible global coins, we carefully source and verify
        unique pieces for serious collectors.
      </p>
      <p>Our experience since 2018 allows us to:</p>
      <ul>
        <li>Identify authentic collectible items</li>
        <li>Understand historical and market value</li>
        <li>Guide collectors with transparency</li>
        <li>Provide rare foreign collection pieces</li>
      </ul>

      <h2>Our Mission</h2>
      <p>
        Our mission is to preserve history and connect collectors with genuine currency
        artifacts while maintaining honesty, integrity, and customer trust.
      </p>

      <h2>What We Offer</h2>
      <ul>
        <li>Rare Indian Coins</li>
        <li>Old &amp; Collectible Indian Banknotes</li>
        <li>Foreign Currency Collections</li>
        <li>Limited Edition Numismatic Items</li>
      </ul>
      <p>All items sold are strictly for collection purposes only.</p>
      <p>
        At {COMPANY.name}, we believe every coin and banknote carries a story from the
        past — and we are proud to help collectors preserve that legacy.
      </p>

      <h2>Contact Us</h2>
      <CompanyContact />
    </div>
  );
}
