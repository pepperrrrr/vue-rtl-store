<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { products } from './data/products'
import { formatPrice } from './utils/format'
import ProductCard from './components/ProductCard.vue'

const { t, locale } = useI18n()

// Flip the entire document direction (and lang) whenever the locale changes.
// Because the layout is built with CSS logical properties, the whole UI mirrors
// automatically — no separate RTL stylesheet needed.
watchEffect(() => {
  document.documentElement.lang = locale.value
  document.documentElement.dir = locale.value === 'ar' ? 'rtl' : 'ltr'
})

function toggleLocale() {
  locale.value = locale.value === 'en' ? 'ar' : 'en'
}

const cart = ref([]) // [{ id, qty }]

function addToCart(product) {
  const line = cart.value.find((l) => l.id === product.id)
  if (line) line.qty += 1
  else cart.value.push({ id: product.id, qty: 1 })
}

const cartCount = computed(() => cart.value.reduce((n, l) => n + l.qty, 0))
const cartTotalUsd = computed(() =>
  cart.value.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.id)
    return sum + p.price * l.qty
  }, 0),
)
</script>

<template>
  <div class="store">
    <header class="bar">
      <h1 class="brand">🦅 {{ t('brand') }}</h1>
      <div class="actions">
        <button class="lang" @click="toggleLocale">🌐 {{ t('switchTo') }}</button>
        <span class="cart-pill">🛒 {{ cartCount }}</span>
      </div>
    </header>

    <p class="tagline">{{ t('tagline') }}</p>

    <main class="grid">
      <ProductCard v-for="p in products" :key="p.id" :product="p" @add="addToCart" />
    </main>

    <transition name="slide">
      <aside class="cart" v-if="cartCount">
        <span class="cart-title">{{ t('cart') }} · {{ cartCount }} {{ t('items') }}</span>
        <div class="cart-foot">
          <span class="cart-total">
            {{ t('total') }}: <strong>{{ formatPrice(cartTotalUsd, locale) }}</strong>
          </span>
          <button class="checkout">{{ t('checkout') }}</button>
        </div>
      </aside>
    </transition>

    <footer class="note">
      Vue 3 · vue-i18n · English / العربية with full RTL mirroring and locale-aware pricing.
    </footer>
  </div>
</template>
