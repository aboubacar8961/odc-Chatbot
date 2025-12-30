<template>
  <section id="contact" class="bg-gray-50 py-20">
    <div class="max-w-4xl mx-auto px-4">

      <!-- Title -->
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold">
          Get in <span class="text-orange-500">Touch</span>
        </h2>
        <p class="mt-4 text-gray-600">
          Reach out to us for questions, suggestions, or collaboration.
        </p>
      </div>

      <!-- Contact Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">

        <!-- Form -->
        <form
          @submit.prevent="submitForm"
          class="bg-white p-6 rounded-lg shadow space-y-4"
        >
          <div>
            <label class="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              v-model="form.name"
              placeholder="Your Name"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              v-model="form.email"
              placeholder="you@example.com"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              v-model="form.message"
              placeholder="Your message..."
              rows="4"
              class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            class="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded transition"
          >
            Send Message
          </button>

          <p v-if="success" class="text-green-500 mt-2">Message sent! Thank you 😊</p>
        </form>

        <!-- Contact Info / Social Links -->
        <div class="space-y-6 flex flex-col justify-center">
          <div>
            <h3 class="text-xl font-semibold text-orange-500 mb-2">Contact Info</h3>
            <p class="text-gray-700">📍 Monrovia, Liberia</p>
            <p class="text-gray-700">📧 info@orangegsm.org</p>
            <p class="text-gray-700">📞 +231 XXX XXX XXX</p>
          </div>

          <div>
            <h3 class="text-xl font-semibold text-orange-500 mb-2">Follow Us</h3>
            <div class="flex space-x-4">
              <a href="https://facebook.com" target="_blank" class="text-blue-600 text-2xl" title="Facebook">
                👍
              </a>
              <a href="https://instagram.com" target="_blank" class="text-pink-500 text-2xl" title="Instagram">
                📸
              </a>
              <a href="https://wa.me/123456789" target="_blank" class="text-green-500 text-2xl" title="WhatsApp">
                💬
              </a>
              <a href="mailto:info@orangegsm.org" class="text-gray-700 text-2xl" title="Email">
                ✉️
              </a>
            </div>
          </div>

          <div>
            <p class="text-gray-500 text-sm">
              This website was built by students as part of a learning project.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const success = ref(false)

const submitForm = () => {
  // For student project, just show success
  console.log('Form submitted', form)
  success.value = true

  // Reset form after submit
  form.name = ''
  form.email = ''
  form.message = ''

  setTimeout(() => (success.value = false), 4000)
}
</script>
