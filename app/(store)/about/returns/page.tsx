import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import PolicyMeta from "@/components/PolicyMeta";
import ShopLayout from "@/components/ShopLayout";

export default function ReturnsPage() {
  return (
    <ShopLayout title="Return & Refund Policy" description="Cancellation and refund guidelines">
      <PolicyMeta />

      <h2>1. Cancellation Policy</h2>
      <ul>
        <li>Order cancellations can be requested only within 24 hours of placing the order.</li>
        <li>
          Once the order has been processed or shipped, cancellations will not be accepted.
        </li>
        <li>
          We encourage customers to review order details carefully before placing the order.
        </li>
      </ul>

      <h2>2. Refund Policy</h2>
      <h3>Eligibility for Refunds</h3>
      <p>Refunds are provided only if:</p>
      <ul>
        <li>
          The item received is damaged, defective, or different from what was ordered.
        </li>
        <li>
          Claims must be submitted with photo or video evidence within 3 days of delivery.
        </li>
        <li>No refunds for change of mind or buyer&apos;s remorse.</li>
      </ul>

      <h3>How Refunds Are Processed</h3>
      <ul>
        <li>
          After we receive your return request and verify the issue, we will notify you of
          approval or rejection.
        </li>
        <li>
          Approved refunds will be processed within 7–15 working days through the original
          payment method.
        </li>
      </ul>

      <h3>Return Shipping</h3>
      <ul>
        <li>
          For damaged/incorrect items, we may provide a prepaid return label or ask you to
          ship the item back securely.
        </li>
        <li>
          If the return is due to customer mistake, return shipping charges may be deducted
          from the refund.
        </li>
      </ul>

      <h2>3. Special Conditions for Antique &amp; Collectible Items</h2>
      <ul>
        <li>
          Due to the nature of antique, coins, and banknotes, only items that are truly
          damaged or incorrectly delivered are eligible for refunds.
        </li>
        <li>&quot;Used or opened&quot; collectibles will not be accepted for refund.</li>
      </ul>

      <h2>4. Contact for Claims</h2>
      <p>To request a refund or cancellation:</p>
      <CompanyContact showSocial={false} />

      <h2>5. Final Notes</h2>
      <ul>
        <li>All cancellation and refund rules are governed under the applicable laws of India.</li>
        <li>
          We reserve the right to modify this policy at any time; updates will be posted on
          this page.
        </li>
      </ul>
    </ShopLayout>
  );
}
