<template>
  <section id="contact" class="contact-section">
    <div class="container">
      <div class="contact-card">
        <div class="contact-info">
          <h2>{{ $t('contact.title') }}</h2>
          <p>{{ $t('contact.subtitle') }}</p>
          
          <div class="info-list">
            <div class="info-item">
              <span class="label">{{ $t('contact.wechat') }}:</span>
              <span class="value">LogiFlow_Support</span>
            </div>
            <div class="info-item">
              <span class="label">{{ $t('contact.email') }}:</span>
              <span class="value">hello@logiflow.studio</span>
            </div>
          </div>
        </div>

        <div class="contact-action">
          <div class="qr-code">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=LogiFlow" alt="QR Code">
            <p>扫码添加企业微信</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: 120px 0;
  background-color: #0f172a; /* 深蓝黑色背景，产生极强的层次对比 */
  color: #ffffff;
  position: relative;
}

.contact-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  padding: 60px;
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  gap: 40px;
}

.contact-info { flex: 1; }
.contact-info h2 { font-size: 32px; margin-bottom: 20px; font-weight: 800; }
.contact-info p { color: #94a3b8; font-size: 18px; margin-bottom: 40px; line-height: 1.6; }

.info-list { display: flex; flex-direction: column; gap: 15px; }
.info-item { display: flex; gap: 10px; font-size: 16px; }
.info-item .label { color: #64748b; }
.info-item .value { color: #3b82f6; font-weight: 600; }

.contact-action {
  flex-shrink: 0;
  text-align: center;
}

.qr-code {
  background: white;
  padding: 20px;
  border-radius: 20px;
  color: #0f172a;
}
.qr-code img { width: 140px; height: 140px; margin-bottom: 10px; display: block; }
.qr-code p { font-size: 12px; font-weight: 700; margin: 0; color: #64748b; }

/* 响应式 */
@media (max-width: 992px) {
  .contact-card { flex-direction: column; text-align: center; padding: 40px 20px; }
  .info-item { justify-content: center; }
}
</style>