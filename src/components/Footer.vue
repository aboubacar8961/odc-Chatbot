<template>
  <footer class="bg-black text-gray-400 border-t border-gray-800 mt-24">
    <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

      <div>
        <h3 class="text-orange-500 font-bold text-lg mb-2">Orange GSM</h3>
        <p class="text-sm">
          Building digital skills and intelligent learning tools for Liberian youth.
        </p>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-3">Navigation</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="#about" class="hover:text-orange-500">About</a></li>
          <li><a href="#services" class="hover:text-orange-500">Services</a></li>
          <li><a href="#faq" class="hover:text-orange-500">FAQ</a></li>
          <li><a href="#contact" class="hover:text-orange-500">Contact</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-3">Programs</h4>
        <ul class="space-y-2 text-sm">
          <li>Web Development</li>
          <li>Mobile Apps</li>
          <li>Cybersecurity</li>
          <li>Digital Literacy</li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-3">Contact</h4>
        <ul class="space-y-2 text-sm">
          <li>Monrovia, Liberia</li>
          <li>info@orangegsm.org</li>
          <li>+231 XXX XXX XXX</li>
        </ul>
      </div>
    </div>

    <div class="text-center text-sm py-4 border-t border-gray-800">
      © {{ year }} Orange GSM. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
