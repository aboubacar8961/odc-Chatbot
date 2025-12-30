<template>
  <section id="faq" class="bg-white py-20">
    <div class="max-w-4xl mx-auto px-4">

      <!-- Title -->
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold">
          Frequently Asked <span class="text-orange-500">Questions</span>
        </h2>
        <p class="mt-4 text-gray-600">
          Answers to common questions about our trainings and programs.
        </p>
      </div>

      <!-- FAQ Items -->
      <div class="space-y-4">
        <div
          v-for="(item, index) in faqs"
          :key="index"
          class="border border-gray-200 rounded-lg"
        >
          <!-- Question -->
          <button
            @click="toggle(index)"
            class="w-full flex justify-between items-center p-4 text-left"
          >
            <span class="font-medium text-gray-800">
              {{ item.question }}
            </span>

            <span
              class="text-orange-500 text-xl font-bold transition-transform"
              :class="{ 'rotate-45': active === index }"
            >
              +
            </span>
          </button>

          <!-- Answer -->
          <div
            v-if="active === index"
            class="px-4 pb-4 text-gray-700 leading-relaxed"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(null)

const toggle = (index) => {
  active.value = active.value === index ? null : index
}

const faqs = [
  {
    question: 'Who can join Orange GSM trainings?',
    answer:
      'Our programs are open to students, beginners, and young people who are interested in learning digital and technical skills. No advanced experience is required.'
  },
  {
    question: 'Do I need prior knowledge to start coding?',
    answer:
      'No. Our Code Class is designed for beginners. We start from the basics and guide learners step by step through practical exercises.'
  },
  {
    question: 'What is a Fab Lab?',
    answer:
      'A Fab Lab is a creative space where students can design, build, and experiment using technology such as basic electronics, digital tools, and hands-on projects.'
  },
  {
    question: 'Are the trainings free or paid?',
    answer:
      'Some trainings are free while others may require a small fee. This depends on the program, materials used, and duration of the training.'
  },
  {
    question: 'Do you provide certificates?',
    answer:
      'Yes. Students who complete a training program and participate actively receive a certificate of completion.'
  },
  {
    question: 'How long do the programs last?',
    answer:
      'Program duration varies. Some courses last a few weeks, while others may run for several months depending on the subject and level.'
  },
  {
    question: 'Can I combine more than one training?',
    answer:
      'Yes. Learners are encouraged to combine programs when possible, such as Code Class with Digital Skills or Entrepreneurship.'
  }
]
</script>
