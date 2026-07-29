import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import PolicyMeta from "@/components/PolicyMeta";
import ShopLayout from "@/components/ShopLayout";

export default function TermsPage() {
  return (
    <ShopLayout title="Terms of Service" description="Terms governing use of our website">
      <PolicyMeta />
      <p>
        Welcome to {COMPANY.name} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;). These
        Terms of Service (&quot;Terms&quot;) govern your use of our website {COMPANY.website}{" "}
        and all related services (collectively, the &quot;Service&quot;).
      </p>
      <p>
        By accessing or using our website, you agree to be bound by these Terms. If you do not
        agree with any part of these Terms, you must not use our Service.
      </p>

      <h2>1. Use of the Website</h2>
      <ul>
        <li>You must be at least 18 years old or accessing the Service under adult supervision.</li>
        <li>
          You agree not to use the Service for any unlawful purpose or in violation of
          applicable laws.
        </li>
      </ul>

      <h2>2. Account Registration</h2>
      <ul>
        <li>
          You may be required to register an account to place orders or access certain features.
        </li>
        <li>You are responsible for keeping your account details secure.</li>
        <li>Any activity under your account is your responsibility.</li>
      </ul>

      <h2>3. Products and Orders</h2>
      <ul>
        <li>All products displayed on the site are subject to availability.</li>
        <li>
          We try to ensure all product descriptions are accurate, but colors, condition, and
          appearance may vary slightly.
        </li>
        <li>All antique, coin, and banknote items are sold as collectible items.</li>
        <li>
          We reserve the right to refuse or cancel orders without prior notice for any reason,
          including suspected fraud.
        </li>
      </ul>

      <h2>4. Pricing</h2>
      <ul>
        <li>Prices are listed in Indian Rupees (₹) unless otherwise stated.</li>
        <li>All prices exclude shipping charges, taxes, or duties unless stated.</li>
        <li>We may change prices at any time without notice.</li>
      </ul>

      <h2>5. Payments</h2>
      <ul>
        <li>All payments must be made through the payment methods offered on the website.</li>
        <li>You agree to pay all fees and applicable charges associated with your order.</li>
      </ul>

      <h2>6. Shipping</h2>
      <p>
        Shipping timelines and charges are governed by our{" "}
        <a href="/about/shipping">Shipping Policy</a>. We are not responsible for delivery
        delays caused by courier partners or customs clearance.
      </p>

      <h2>7. Copyright and Intellectual Property</h2>
      <ul>
        <li>
          All content on {COMPANY.website}, including text, images, graphics, and logos, is
          owned by {COMPANY.name} or its licensors.
        </li>
        <li>
          You may not copy, modify, or distribute any content without written permission.
        </li>
      </ul>

      <h2>8. Disclaimers and Limitations</h2>
      <p>
        <strong>No Warranty:</strong> The Service is provided &quot;as is&quot; and without
        any warranties, express or implied. We do not guarantee the accuracy or reliability
        of product descriptions or website content.
      </p>
      <p>
        <strong>Liability Limitation:</strong> To the maximum extent permitted by law,{" "}
        {COMPANY.name} is not liable for any indirect, incidental, or consequential damages
        arising from your use of the Service.
      </p>

      <h2>9. Governing Law</h2>
      <p>
        These Terms and your use of the Service are governed by the laws of India. Any dispute
        shall be resolved under the exclusive jurisdiction of courts in Kolhapur, Maharashtra,
        India.
      </p>

      <h2>10. Changes to These Terms</h2>
      <p>
        We reserve the right to update or modify these Terms at any time without prior notice.
        Updated Terms will be effective immediately upon posting.
      </p>

      <h2>11. Contact Information</h2>
      <CompanyContact showSocial={false} />
    </ShopLayout>
  );
}
