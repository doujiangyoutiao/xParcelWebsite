<template>
  <section id="product" class="product-section">
    <div class="container">
      <div class="header">
        <h2>{{ $t('product.title') }}</h2>
        <p>{{ $t('product.subtitle') }}</p>
      </div>

      <div class="feat" v-for="i in 2" :key="i" :class="{ rev: i===2 }">
        <div class="info">
          <h3>{{ $t(`product.f${i}.t`) }}</h3>
          <p>{{ $t(`product.f${i}.d`) }}</p>
        </div>
        <div class="img-box">
          <img :src="`https://picsum.photos/id/${i+10}/800/500`" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-section {
  background: var(--bg-soft);
  margin-top: -100px; /* 关键：向上吃掉 Hero 的底部 */
  border-radius: 60px 60px 0 0;
  padding: 120px 0;
  position: relative; z-index: 10;
  box-shadow: 0 -20px 40px rgba(0,0,0,0.02);
}
.header { text-align: center; margin-bottom: 80px; }
.header h2 { font-size: 32px; font-weight: 800; }
.feat { display: flex; align-items: center; gap: 60px; margin-bottom: 80px; }
.feat.rev { flex-direction: row-reverse; }
.info { flex: 1; }
.img-box { flex: 1.2; background: white; padding: 10px; border-radius: 12px; border: 1px solid var(--border); }
</style>