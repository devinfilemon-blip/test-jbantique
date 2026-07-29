export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "917083968018";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello, I would like to know more about your banknotes and coins from JB Antique.";

export function getWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE): string {
  if (!WHATSAPP_NUMBER) {
    return "https://wa.me/";
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
