<template>
  <section class="bg-gray-900 min-h-screen flex items-center justify-center px-4">
    <div class="max-w-3xl w-full text-center">
      <!-- Main Title -->
      <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
        {{ title }}
      </h1>

      <!-- Subtitle -->
      <p class="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed">
        {{ subtitle }}
      </p>

      <!-- CTA Button -->
      <div class="mb-16">
        <slot name="cta">
          <Button variant="primary" size="lg" @click="$emit('ctaClick')">
            {{ ctaText }}
          </Button>
        </slot>
      </div>

      <!-- Features Grid -->
      <div class="grid md:grid-cols-2 gap-6 mt-16">
        <slot name="features" />
      </div>
    </div>
  </section>
</template>

<script setup>
import Button from './Button.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  ctaText: {
    type: String,
    default: 'Get Started'
  }
})

defineEmits(['ctaClick'])
</script>
