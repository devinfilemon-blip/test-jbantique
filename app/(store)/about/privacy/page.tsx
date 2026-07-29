import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import PolicyMeta from "@/components/PolicyMeta";
import ShopLayout from "@/components/ShopLayout";

export default function PrivacyPage() {
  return (
    <ShopLayout title="Privacy Policy" description="How we collect and protect your data">
      <PolicyMeta />

      <h2>1. Introduction</h2>
      <p>
        At {COMPANY.name}, we respect your privacy and are committed to protecting your
        personal data. This Privacy Policy explains how we collect, use, disclose, and
        safeguard your information when you visit our website {COMPANY.website} and interact
        with our services.
      </p>

      <h2>2. What Information We Collect</h2>
      <p>We may collect the following information directly or indirectly:</p>
      <ul>
        <li>
          <strong>Personal Data:</strong> Name, email, phone, billing &amp; shipping addresses,
          order history, payment details (securely processed).
        </li>
        <li>
          <strong>Device &amp; Usage Data:</strong> IP address, browser type, time zone, pages
          viewed, cookies, and other tracking technologies.
        </li>
      </ul>

      <h2>3. How We Use Your Data</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Process &amp; fulfill orders</li>
        <li>Communicate order status and support</li>
        <li>Improve website &amp; services</li>
        <li>Prevent fraud and protect security</li>
        <li>Personalize user experience</li>
      </ul>

      <h2>4. Cookies &amp; Tracking Technologies</h2>
      <p>We use cookies, beacons, and similar technologies to:</p>
      <ul>
        <li>Recognize your device on return visits</li>
        <li>Store preferences</li>
        <li>Analyze site performance</li>
      </ul>
      <p>You can manage or disable cookies in your browser settings.</p>

      <h2>5. Sharing Your Information</h2>
      <p>We share personal data only when required for:</p>
      <ul>
        <li>Payment processors</li>
        <li>Shipping partners</li>
        <li>Legal compliance</li>
        <li>Fraud prevention</li>
      </ul>
      <p>We do not sell your data to third-party advertisers.</p>

      <h2>6. Data Protection &amp; Security</h2>
      <p>
        We implement appropriate technical measures to protect your information. However, no
        transmission over the Internet is completely secure.
      </p>

      <h2>7. International Transfers</h2>
      <p>
        If you access our site from outside India, your data may be transferred to servers
        located outside your country.
      </p>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        Our website is not intended for children under 18. We do not knowingly collect data
        from minors.
      </p>

      <h2>9. Your Rights</h2>
      <p>Depending on your region, you may have rights to:</p>
      <ul>
        <li>Access, correct or delete your personal information</li>
        <li>Withdraw consent for processing</li>
        <li>Request data export</li>
      </ul>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this policy occasionally. Updated versions will have a revised
        &quot;Last Updated&quot; date.
      </p>

      <h2>Contact Us</h2>
      <CompanyContact showSocial={false} />
    </ShopLayout>
  );
}
