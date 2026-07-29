import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import PolicyMeta from "@/components/PolicyMeta";
import ShopLayout from "@/components/ShopLayout";

export default function ShippingPage() {
  return (
    <ShopLayout title="Shipping Policy" description="Delivery information for India and worldwide">
      <PolicyMeta />

      <h2>Domestic Shipping (India)</h2>
      <ul>
        <li>Orders within India are shipped via registered post or trusted courier partners.</li>
        <li>Typical delivery time is 3–7 business days depending on location.</li>
        <li>Shipping charges apply as shown at checkout. Free shipping may apply on select order values.</li>
      </ul>

      <h2>International Shipping</h2>
      <ul>
        <li>We ship worldwide to collectors across the globe.</li>
        <li>
          International orders typically arrive within 10–21 business days depending on
          destination and customs processing.
        </li>
        <li>International shipping charges and duties vary by country.</li>
      </ul>

      <h2>Packaging</h2>
      <p>
        All banknotes and coins are packed in protective sleeves, rigid mailers, and secure
        outer packaging to prevent damage during transit. Collectible items are handled with
        extra care.
      </p>

      <h2>Order Tracking</h2>
      <p>
        Tracking details are shared via email or WhatsApp once your order has been dispatched.
        Please ensure your contact details are correct at checkout.
      </p>

      <h2>Delivery Issues</h2>
      <p>
        If your package is delayed, lost, or arrives damaged, contact us within 3 days of
        delivery with photos. We will work with the courier partner to resolve the issue.
      </p>

      <h2>Contact</h2>
      <CompanyContact showSocial={false} />
    </ShopLayout>
  );
}
