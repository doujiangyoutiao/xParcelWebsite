<template>
  <section id="pricing" class="pricing-section">
    <div class="container">
      <div class="section-header">
        <h2>{{ $t('pricing.title') }}</h2>
        <p>{{ $t('pricing.subtitle') }}</p>
      </div>

      <div class="pricing-grid">
        <div class="pricing-card">
          <div class="card-header">
            <h3>{{ $t('pricing.free.name') }}</h3>
            <div class="price">¥<span>{{ $t('pricing.free.price') }}</span>/月</div>
            <p class="desc">{{ $t('pricing.free.desc') }}</p>
          </div>
          <ul class="feat-list">
            <li v-for="item in $tm('pricing.free.features')" :key="item">
              <span class="icon">✓</span> {{ item }}
            </li>
          </ul>
          <button class="btn-outline">{{ $t('pricing.btn') }}</button>
        </div>

        <div class="pricing-card featured">
          <div class="popular-tag">Most Popular</div>
          <div class="card-header">
            <h3>{{ $t('pricing.pro.name') }}</h3>
            <div class="price">¥<span>{{ $t('pricing.pro.price') }}</span>/月</div>
            <p class="desc">{{ $t('pricing.pro.desc') }}</p>
          </div>
          <ul class="feat-list">
            <li v-for="item in $tm('pricing.pro.features')" :key="item">
              <span class="icon">✓</span> {{ item }}
            </li>
          </ul>
          <button class="btn-primary">{{ $t('pricing.btn') }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing-section {
  padding: 120px 0;
  background: #ffffff; /* 夹在灰色和黑色之间，使用纯白 */
}
.section-header { text-align: center; margin-bottom: 60px; }
.section-header h2 { font-size: 36px; font-weight: 800; margin-bottom: 15px; }
.section-header p { color: #64748b; font-size: 18px; }

.pricing-grid {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  max-width: 900px;
  margin: 0 auto;
}

.pricing-card {
  flex: 1;
  padding: 40px;
  border-radius: 24px;
  border: 1px solid #e2e8f0;
  background: white;
  transition: all 0.3s ease;
  position: relative;
}

/* 专业版突出显示 */
.featured {
  border: 2px solid #2563eb;
  transform: scale(1.05);
  box-shadow: 0 20px 40px rgba(37, 99, 235, 0.1);
}

.popular-tag {
  position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
  background: #2563eb; color: white; padding: 4px 12px;
  border-radius: 20px; font-size: 12px; font-weight: 700;
}

.card-header h3 { font-size: 20px; margin-bottom: 20px; }
.price { font-size: 18px; font-weight: 600; margin-bottom: 10px; }
.price span { font-size: 48px; font-weight: 800; color: #1e293b; }
.desc { color: #64748b; font-size: 14px; margin-bottom: 30px; }

.feat-list { list-style: none; padding: 0; margin-bottom: 40px; text-align: left; }
.feat-list li { margin-bottom: 12px; font-size: 15px; color: #475569; display: flex; gap: 10px; }
.icon { color: #2563eb; font-weight: bold; }

.btn-primary { width: 100%; padding: 14px; background: #2563eb; color: white; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; }
.btn-outline { width: 100%; padding: 14px; background: white; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 12px; font-weight: 600; cursor: pointer; }
.btn-outline:hover { background: #f8fafc; }

@media (max-width: 768px) {
  .pricing-grid { flex-direction: column; }
  .featured { transform: scale(1); }
}
</style>