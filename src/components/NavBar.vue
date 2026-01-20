<template>
  <nav class="navbar">
    <div class="container nav-content">
     <div class="logo">
  <span class="brand-x">x</span>Parcel
</div>
      <div class="nav-links">
        <a href="#hero">{{ $t('nav.hero') }}</a>
        <a href="#product">{{ $t('nav.product') }}</a>
       <a href="#pricing">{{ $t('nav.pricing') }}</a> 
        <a href="#contact">{{ $t('nav.contact') }}</a>
        <button @click="toggleLang" class="lang-btn">{{ $t('nav.lang') }}</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
const toggleLang = () => { locale.value = locale.value === 'zh' ? 'en' : 'zh'; };
</script>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0;
  height: 70px; background: rgba(255,255,255,0.9);
  backdrop-filter: blur(10px); border-bottom: 1px solid var(--border);
  z-index: 1000; display: flex; align-items: center;
}
.nav-content { display: flex; justify-content: space-between; align-items: center; width: 100%; }
.logo { font-size: 22px; font-weight: 800; color: var(--primary); }
.nav-links { display: flex; gap: 30px; align-items: center; }
.nav-links a { color: var(--text-muted); font-size: 15px; font-weight: 500; }
.nav-links a:hover { color: var(--primary); }
.lang-btn { 
  background: none; border: 1px solid var(--border); 
  padding: 5px 12px; border-radius: 6px; cursor: pointer; 
}
</style>