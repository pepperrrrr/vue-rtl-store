// Locale-aware currency formatting.
//   English -> USD, Western digits      ($120.00)
//   Arabic  -> SAR, Arabic-Indic digits (٤٥٠٫٠٠ ر.س.‏)
// The Arabic price is converted from USD at a fixed demo rate so the numbers
// look realistic for the market.
const USD_TO_SAR = 3.75

export function formatPrice(usd, locale) {
  if (locale === 'ar') {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
    }).format(usd * USD_TO_SAR)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(usd)
}
