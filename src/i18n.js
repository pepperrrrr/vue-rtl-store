import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    brand: 'Falcon Store',
    tagline: 'Premium gear, shipped across the Gulf and worldwide.',
    addToCart: 'Add to cart',
    cart: 'Cart',
    items: 'items',
    total: 'Total',
    checkout: 'Checkout',
    switchTo: 'العربية', // label shows the language you'll switch TO
  },
  ar: {
    brand: 'متجر الصقر',
    tagline: 'منتجات فاخرة، تُشحن إلى دول الخليج والعالم.',
    addToCart: 'أضف إلى السلة',
    cart: 'السلة',
    items: 'منتجات',
    total: 'الإجمالي',
    checkout: 'إتمام الشراء',
    switchTo: 'English',
  },
}

// Allow ?lang=ar to open straight into Arabic (handy for sharing / screenshots).
const fromUrl = new URLSearchParams(window.location.search).get('lang')
const initial = fromUrl === 'ar' ? 'ar' : 'en'

export const i18n = createI18n({
  legacy: false,
  locale: initial,
  fallbackLocale: 'en',
  messages,
})
