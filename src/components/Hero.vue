<template>
  <section id="hero" class="hero">
    <div class="hero-glow"></div>
    <div class="container">
      <div class="badge">{{ $t('hero.tag') }}</div>
      <h1>{{ $t('hero.title') }} <span class="accent">{{ $t('hero.titleAccent') }}</span></h1>
      <p class="subtitle">{{ $t('hero.subtitle') }}</p>
      
      <div class="cta">
        <button class="btn-primary">{{ $t('hero.btnMain') }}</button>
        <a href="#product" class="btn-link">{{ $t('hero.btnSecondary') }}</a>
      </div>

      <div class="mockup-wrap">
        <div class="browser-window">
          <div class="window-bar"><i></i><i></i><i></i></div>
          <img src="https://picsum.photos/id/20/1200/800" alt="UI">
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { text-align: center; padding: 80px 0 160px; position: relative; overflow: hidden; }
.hero-glow {
  position: absolute; top: 30%; left: 50%; transform: translate(-50%, -50%);
  width: 600px; height: 600px; background: radial-gradient(circle, rgba(37,99,235,0.1), transparent 70%);
}
h1 { font-size: 56px; font-weight: 800; letter-spacing: -2px; line-height: 1.1; margin: 20px 0; }
.accent { display: block; color: var(--primary); }
.subtitle { font-size: 18px; color: var(--text-muted); max-width: 600px; margin: 0 auto 40px; }
.badge { display: inline-block; padding: 4px 12px; background: #eff6ff; color: var(--primary); border-radius: 20px; font-size: 12px; font-weight: 700; }
.cta { display: flex; gap: 15px; justify-content: center; margin-bottom: 60px; }
.btn-primary { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; cursor: pointer; }
.btn-link { color: var(--text-main); text-decoration: none; padding: 12px; font-weight: 600; }

.mockup-wrap { perspective: 1000px; max-width: 900px; margin: 0 auto; }
.browser-window { 
  background: white; border: 1px solid var(--border); border-radius: 12px; 
  box-shadow: 0 30px 60px rgba(0,0,0,0.1); transform: rotateX(5deg); overflow: hidden;
}
.window-bar { background: #f8fafc; padding: 10px; display: flex; gap: 5px; border-bottom: 1px solid var(--border); }
.window-bar i { width: 6px; height: 6px; background: #e2e8f0; border-radius: 50%; }
</style>