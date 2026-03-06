<script setup>
defineProps({
  title: String,
  description: String
})
</script>

<template>
  <div class="bg-[#111111] border border-[#262626] rounded-xl p-6 text-left w-full">
    <h3 class="text-white font-semibold text-[15px] mb-2">{{ title }}</h3>
    <p class="text-[#a1a1aa] text-[14px] leading-relaxed">{{ description }}</p>
  </div>
</template>
