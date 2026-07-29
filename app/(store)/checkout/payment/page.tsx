import { Suspense } from "react";
import PaymentPageContent from "@/components/checkout/PaymentPageContent";

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="payment-page-bg min-h-[60vh] flex items-center justify-center">
          <p className="text-gray-500">Loading order details...</p>
        </div>
      }
    >
      <PaymentPageContent />
    </Suspense>
  );
}
