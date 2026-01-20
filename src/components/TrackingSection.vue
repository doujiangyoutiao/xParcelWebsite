<template>
  <section class="section-py bg-soft">
    <div class="container">
      <div class="card tracking-card">
        <h2 class="text-center">{{ $t('tracking.title') }}</h2>
        <div class="search-box">
          <input type="text" :placeholder="$t('tracking.placeholder')">
          <button class="btn btn-primary">{{ $t('tracking.btn') }}</button>
        </div>
        <div class="track-steps">
          <div class="step active"><span>{{ $t('tracking.step1') }}</span></div>
          <div class="line active"></div>
          <div class="step active"><span>{{ $t('tracking.step2') }}</span></div>
          <div class="line"></div>
          <div class="step"><span>{{ $t('tracking.step3') }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tracking-card { max-width: 800px; margin: 0 auto; padding: 60px; }
.search-box { display: flex; gap: 12px; background: #fff; padding: 8px; border: 1px solid var(--border); border-radius: 12px; margin: 32px 0; }
.search-box input { flex: 1; border: none; outline: none; padding-left: 16px; font-size: 16px; }
.track-steps { display: flex; align-items: center; justify-content: center; margin-top: 48px; }
.step { width: 14px; height: 14px; background: #e2e8f0; border-radius: 50%; position: relative; }
.step.active { background: var(--primary); box-shadow: 0 0 0 4px #dbeafe; }
.step span { position: absolute; top: 24px; left: 50%; transform: translateX(-50%); white-space: nowrap; font-size: 14px; color: var(--text-muted); }
.line { width: 100px; height: 2px; background: #e2e8f0; margin-bottom: 0; }
.line.active { background: var(--primary); }
</style>