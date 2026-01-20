<script setup>
import { useI18n } from 'vue-i18n';
import NavBar from './components/NavBar.vue';
import Hero from './components/Hero.vue';
import ProductSection from './components/ProductSection.vue';
import ContactSection from './components/ContactSection.vue';
import PricingSection from './components/PricingSection.Vue'
const { locale } = useI18n();
</script>

<template>
  <div class="app-container">
    <NavBar />
    <main>
      <Hero id="hero" />
      <ProductSection id="product" class="bg-alt" /> 
      <PricingSection id="pricing" />
      <ContactSection id="contact" />
    </main>
    <footer>© 2026 LogiFlow Studio</footer>
  </div>
</template>

<style>
/* 全局背景色交替逻辑 */
.bg-alt { background-color: #f8fafc; }
main { padding-top: 70px; }
footer { padding: 40px; text-align: center; color: #94a3b8; border-top: 1px solid #eee; }
</style>