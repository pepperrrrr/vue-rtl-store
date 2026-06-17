<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatPrice } from '../utils/format'

const props = defineProps({ product: { type: Object, required: true } })
defineEmits(['add'])

const { t, locale } = useI18n()

// The product name comes from the locale-keyed field on the product itself.
const name = computed(() => props.product[locale.value])
const price = computed(() => formatPrice(props.product.price, locale.value))
</script>

<template>
  <article class="card">
    <div class="thumb">{{ product.emoji }}</div>
    <h3 class="name">{{ name }}</h3>
    <p class="price">{{ price }}</p>
    <button class="add" @click="$emit('add', product)">{{ t('addToCart') }}</button>
  </article>
</template>
