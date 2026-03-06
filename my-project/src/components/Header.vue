<template>
  <header class="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div class="flex items-center space-x-2">
        <span class="text-2xl">📚</span>
        <span class="text-white font-bold text-xl">{{ brandName }}</span>
      </div>
      <div class="hidden md:flex items-center space-x-8">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="link.href"
          class="text-gray-300 hover:text-white transition-colors"
        >
          {{ link.label }}
        </a>
      </div>
      <slot name="actions" />
    </nav>
  </header>
</template>

<script setup>
defineProps({
  brandName: {
    type: String,
    default: 'Coding Gita'
  },
  navLinks: {
    type: Array,
    default: () => [
      { id: 1, label: 'Features', href: '#features' },
      { id: 2, label: 'About', href: '#about' },
      { id: 3, label: 'Contact', href: '#contact' }
    ]
  }
})
</script>
