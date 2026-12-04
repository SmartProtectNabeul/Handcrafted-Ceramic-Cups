import { storeConfig } from '../data/storeConfig.js';

/**
 * Formats a numeric price cleanly in Tunisian Dinars (DT).
 */
export function formatPrice(value) {
  const num = Number(value) || 0;
  const formatted = Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, '');
  return `${formatted} DT`;
}

/**
 * Builds the formatted WhatsApp order message dynamically from live cart items.
 * Never hardcodes product names, prices, or totals.
 */
export function buildWhatsAppOrderMessage(cartItems, total) {
  const lines = [
    'Hello! I would like to place an order:',
    '',
    'Order details:',
  ];

  cartItems.forEach((item, index) => {
    const unitPrice = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 1;
    const subtotal = unitPrice * quantity;

    lines.push(`- ${item.name}`);
    lines.push(`  Unit price: ${formatPrice(unitPrice)}`);
    lines.push(`  Quantity: ${quantity}`);
    lines.push(`  Subtotal: ${formatPrice(subtotal)}`);

    if (index < cartItems.length - 1) {
      lines.push('');
    }
  });

  lines.push('');
  lines.push('----------------------');
  lines.push(`Total: ${formatPrice(total)}`);
  lines.push('');
  lines.push('Please confirm my order. Thank you!');

  return lines.join('\n');
}

/**
 * Generates a universal WhatsApp Click-to-Chat URL (works on mobile & desktop).
 */
export function buildWhatsAppOrderUrl(cartItems, total, phoneDigits = storeConfig.whatsappDigits) {
  const message = buildWhatsAppOrderMessage(cartItems, total);
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a direct WhatsApp Click-to-Chat URL for general inquiries.
 */
export function buildWhatsAppContactUrl(
  message = storeConfig.whatsappDefaultGreeting,
  phoneDigits = storeConfig.whatsappDigits
) {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
