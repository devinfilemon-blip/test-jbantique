"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COMPANY } from "@/lib/company";
import { formatPrice } from "@/lib/format";
import { formatOrderDate } from "@/lib/order-utils";
import { getWhatsAppUrl } from "@/lib/site";
import type { Order } from "@/lib/types";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="payment-copy-btn"
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

export default function PaymentDetails({ order }: { order: Order }) {
  const phone = COMPANY.phoneDisplay;
  const whatsappMessage = `Hello, I have placed Order #${order.orderNumber} for ${formatPrice(order.total)}. Payment screenshot attached.`;
  const hasBankDetails = COMPANY.payment.accountNumber && COMPANY.payment.ifsc;

  return (
    <div className="payment-page-wrap">
      <div className="payment-success-header">
        <div className="payment-success-icon" aria-hidden>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h2 className="payment-success-title">Order Placed Successfully!</h2>
          <p className="payment-success-sub">
            Complete your payment below to confirm your order.
          </p>
        </div>
      </div>

      <div className="payment-steps">
        <div className="payment-step payment-step-done">
          <span className="payment-step-num">1</span>
          <span>Cart</span>
        </div>
        <div className="payment-step-line payment-step-line-done" />
        <div className="payment-step payment-step-done">
          <span className="payment-step-num">2</span>
          <span>Checkout</span>
        </div>
        <div className="payment-step-line payment-step-line-done" />
        <div className="payment-step payment-step-active">
          <span className="payment-step-num">3</span>
          <span>Payment</span>
        </div>
      </div>

      <div className="payment-order-grid">
        <div className="payment-stat-card">
          <div className="payment-stat-icon payment-stat-icon-order" aria-hidden>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <p className="payment-stat-label">Order Number</p>
          <p className="payment-stat-value">#{order.orderNumber}</p>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon payment-stat-icon-date" aria-hidden>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p className="payment-stat-label">Date</p>
          <p className="payment-stat-value">{formatOrderDate(order.createdAt)}</p>
        </div>

        <div className="payment-stat-card payment-stat-card-total">
          <div className="payment-stat-icon payment-stat-icon-total" aria-hidden>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="payment-stat-label">Amount to Pay</p>
          <p className="payment-stat-value payment-stat-value-total">{formatPrice(order.total)}</p>
        </div>
      </div>

      {order.items.length > 0 && (
        <div className="payment-items-card">
          <h3 className="payment-section-title">Order Summary</h3>
          <ul className="payment-items-list">
            {order.items.map((item) => (
              <li key={item.productId} className="payment-item-row">
                <div className="payment-item-thumb">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="payment-item-placeholder" />
                  )}
                </div>
                <div className="payment-item-info">
                  <p className="payment-item-name">{item.name}</p>
                  <p className="payment-item-meta">
                    Qty: {item.quantity} &times; {formatPrice(item.price)}
                  </p>
                </div>
                <p className="payment-item-price">{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="payment-items-totals">
            <div className="payment-items-total-row">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="payment-items-total-row">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
            </div>
            <div className="payment-items-total-row payment-items-grand-total">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      )}

      <div className="payment-methods-grid">
        <div className="payment-method-card payment-method-upi">
          <div className="payment-method-header">
            <div className="payment-method-icon" aria-hidden>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="payment-method-title">Pay via UPI</h3>
              <p className="payment-method-desc">Google Pay, PhonePe, Paytm &amp; more</p>
            </div>
          </div>

          <div className="payment-upi-box">
            <div className="payment-upi-row">
              <div>
                <p className="payment-upi-label">UPI ID</p>
                <p className="payment-upi-value">{COMPANY.payment.upiId}</p>
              </div>
              <CopyButton text={COMPANY.payment.upiId} label="UPI ID" />
            </div>
            <div className="payment-upi-row">
              <div>
                <p className="payment-upi-label">Phone Number</p>
                <p className="payment-upi-value">{phone}</p>
              </div>
              <CopyButton text={phone} label="phone number" />
            </div>
          </div>

          <div className="payment-wallet-badges">
            <span className="payment-wallet-badge">Google Pay</span>
            <span className="payment-wallet-badge">PhonePe</span>
            <span className="payment-wallet-badge">Paytm</span>
            <span className="payment-wallet-badge">BHIM UPI</span>
          </div>
        </div>

        {hasBankDetails ? (
          <div className="payment-method-card payment-method-bank">
            <div className="payment-method-header">
              <div className="payment-method-icon" aria-hidden>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h3 className="payment-method-title">Bank Transfer</h3>
                <p className="payment-method-desc">{COMPANY.payment.accountHolder}</p>
              </div>
            </div>

            <div className="payment-bank-grid">
              <div className="payment-bank-item">
                <p className="payment-bank-label">Bank</p>
                <p className="payment-bank-value">{COMPANY.payment.bankName}</p>
                <p className="payment-bank-sub">{COMPANY.payment.bankBranch}</p>
              </div>
              <div className="payment-bank-item payment-bank-item-copy">
                <div>
                  <p className="payment-bank-label">Account Number</p>
                  <p className="payment-bank-value">{COMPANY.payment.accountNumber}</p>
                </div>
                <CopyButton text={COMPANY.payment.accountNumber} label="account number" />
              </div>
              <div className="payment-bank-item payment-bank-item-copy">
                <div>
                  <p className="payment-bank-label">IFSC Code</p>
                  <p className="payment-bank-value">{COMPANY.payment.ifsc}</p>
                </div>
                <CopyButton text={COMPANY.payment.ifsc} label="IFSC code" />
              </div>
            </div>
          </div>
        ) : (
          <div className="payment-method-card payment-method-bank">
            <div className="payment-method-header">
              <div className="payment-method-icon" aria-hidden>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h3 className="payment-method-title">Bank Transfer</h3>
                <p className="payment-method-desc">Contact us for bank details</p>
              </div>
            </div>
            <p className="payment-bank-note">
              For bank transfer details, please message us on WhatsApp after placing your order.
            </p>
          </div>
        )}
      </div>

      <div className="payment-instructions">
        <h3 className="payment-section-title">How to Complete Payment</h3>
        <ol className="payment-instruction-steps">
          <li className="payment-instruction-step">
            <span className="payment-instruction-num">1</span>
            <div>
              <p className="payment-instruction-title">Transfer the amount</p>
              <p className="payment-instruction-text">
                Pay <strong>{formatPrice(order.total)}</strong> using UPI or bank transfer using
                the details above.
              </p>
            </div>
          </li>
          <li className="payment-instruction-step">
            <span className="payment-instruction-num">2</span>
            <div>
              <p className="payment-instruction-title">Send payment screenshot</p>
              <p className="payment-instruction-text">
                Share your payment screenshot on WhatsApp at{" "}
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="payment-whatsapp-link"
                >
                  {phone}
                </a>{" "}
                with your order number <strong>#{order.orderNumber}</strong>.
              </p>
            </div>
          </li>
          <li className="payment-instruction-step">
            <span className="payment-instruction-num">3</span>
            <div>
              <p className="payment-instruction-title">Order confirmation</p>
              <p className="payment-instruction-text">
                We will verify your payment and confirm your order within 24 hours.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <div className="payment-alert">
        <svg className="payment-alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p>
          Your order is reserved. Please complete payment and send confirmation on WhatsApp to
          process your order.
        </p>
      </div>

      <div className="payment-actions">
        <a
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="payment-btn-whatsapp"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Send Payment on WhatsApp
        </a>
        <Link href="/" className="payment-btn-secondary">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
