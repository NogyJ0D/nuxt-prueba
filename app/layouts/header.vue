<template>
  <header>
    <p>Hospital: {{ runtimeConfig.hospital }}</p>

    <NavBar />
  </header>

  <slot />
</template>

<script setup lang="ts">
  const { public: runtimeConfig } = useRuntimeConfig();
</script>
