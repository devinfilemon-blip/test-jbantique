import { COMPANY } from "@/lib/company";
import CompanyContact from "@/components/CompanyContact";
import PolicyMeta from "@/components/PolicyMeta";
import ShopLayout from "@/components/ShopLayout";

export default function PaymentPage() {
  return (
    <ShopLayout title="Payment Options" description="Secure and convenient payment methods">
      <PolicyMeta />
      <p>
        Thank you for choosing {COMPANY.name}. We offer multiple secure payment options to
        make your shopping experience safe and convenient.
      </p>

      <h2>Accepted Payment Methods</h2>
      <p>You can pay for your orders using the following payment methods:</p>

      <h3>1. Online Payments</h3>
      <p>We accept secure online payments through:</p>
      <ul>
        <li>Credit Cards – Visa, MasterCard, RuPay</li>
        <li>Debit Cards – All major bank debit cards</li>
        <li>UPI Payments – Google Pay, PhonePe, Paytm, BHIM, etc.</li>
        <li>Net Banking – Major Indian banks supported</li>
      </ul>
      <p>All online payments are securely processed through trusted payment gateways.</p>

      <h3>2. Wallet Payments</h3>
      <p>You can also pay via popular mobile wallets:</p>
      <ul>
        <li>Paytm Wallet</li>
        <li>PhonePe Wallet</li>
        <li>Google Pay Wallet</li>
        <li>MobiKwik</li>
      </ul>

      <h3>3. Cash on Delivery (COD)</h3>
      <ul>
        <li>Cash on Delivery may be available for select orders within India.</li>
        <li>COD service charges may apply as per courier partner policies.</li>
        <li>COD availability depends on delivery location and product weight/value.</li>
      </ul>

      <h2>Security &amp; Encryption</h2>
      <ul>
        <li>All online payments are encrypted with secure SSL technology.</li>
        <li>Your card details are never stored on our servers.</li>
        <li>Payment processing is handled by PCI-compliant partners.</li>
      </ul>

      <h2>Order Confirmation</h2>
      <ul>
        <li>
          You will receive an order confirmation email once your payment is successfully
          processed.
        </li>
        <li>For COD, confirmation will be sent after order placement.</li>
      </ul>

      <h2>Payment Issues</h2>
      <p>If you face any issues while making payment, contact our support team:</p>
      <CompanyContact showSocial={false} />
    </ShopLayout>
  );
}
