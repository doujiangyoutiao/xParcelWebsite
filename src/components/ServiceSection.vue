<template>
  <section id="services" class="section">
    <h2>{{ $t('services.title') }}</h2>
    <div class="services">
      <div class="service-card">
        <img src="https://source.unsplash.com/300x200/?cargo,plane" alt="Air Freight"/>
        <h3>{{ $t('services.air') }}</h3>
        <p>{{ $t('services.desc') }}</p>
      </div>
      <div class="service-card">
        <img src="https://source.unsplash.com/300x200/?cargo,ship" alt="Sea Freight"/>
        <h3>{{ $t('services.sea') }}</h3>
        <p>{{ $t('services.desc') }}</p>
      </div>
      <div class="service-card">
        <img src="https://source.unsplash.com/300x200/?courier,delivery" alt="Express"/>
        <h3>{{ $t('services.express') }}</h3>
        <p>{{ $t('services.desc') }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {}
</script>
