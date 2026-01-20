<template>
  <section id="hero" class="hero">
    <div class="hero-content">
      <h1>{{ $t('hero.title') }}</h1>
      <p>{{ $t('hero.desc') }}</p>
      <button @click="scrollToOrder">{{ $t('hero.button') }}</button>
    </div>
  </section>
</template>

<script>
export default {
  methods: {
    scrollToOrder() {
      const el = document.getElementById('order')
      if(el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>
