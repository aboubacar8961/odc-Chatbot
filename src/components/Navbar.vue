<template>
  <nav class="bg-black text-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex h-16 items-center justify-between">

        <!-- Logo -->
        <div class="text-orange-500 font-bold text-xl">
          Orange GSM
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-6">
          <a href="#about" class="hover:text-orange-500">About</a>
          <a href="#services" class="hover:text-orange-500">Services</a>
          <a href="#faq" class="hover:text-orange-500">FAQ</a>
          <a href="#contact" class="hover:text-orange-500">Contact</a>
        </div>

        <!-- Mobile Button -->
        <button
          @click="open = !open"
          class="md:hidden focus:outline-none"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="open" class="md:hidden bg-black px-4 pb-4 space-y-3">
      <a href="#about" class="block hover:text-orange-500">About</a>
      <a href="#services" class="block hover:text-orange-500">Services</a>
      <a href="#faq" class="block hover:text-orange-500">FAQ</a>
      <a href="#contact" class="block hover:text-orange-500">Contact</a>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>
