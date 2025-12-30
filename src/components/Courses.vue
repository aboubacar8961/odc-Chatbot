<template>
  <section id="services" class="bg-gray-50 py-20">
    <div class="max-w-7xl mx-auto px-4">

      <!-- Title -->
      <div class="text-center mb-14">
        <h2 class="text-3xl md:text-4xl font-bold">
          Our <span class="text-orange-500">Services & Trainings</span>
        </h2>
        <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
          Inspired by the Orange Digital Center model, our programs focus on
          practical skills, creativity, and innovation for young learners.
        </p>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        <!-- Service Card -->
        <div
          v-for="(service, index) in services"
          :key="index"
          class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
        >
          <!-- Image Slideshow -->
          <div class="h-40 bg-gray-200 relative">
            <img
              :src="service.images[service.current]"
              class="w-full h-full object-cover"
              alt="service image"
            />
          </div>

          <!-- Content -->
          <div class="p-6">
            <h3 class="text-xl font-semibold text-orange-500 mb-2">
              {{ service.title }}
            </h3>

            <p class="text-gray-700 text-sm mb-4">
              {{ service.description }}
            </p>

            <ul class="text-sm text-gray-600 space-y-1">
              <li v-for="(item, i) in service.features" :key="i">
                • {{ item }}
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, onMounted } from 'vue'

const services = reactive([
  {
    title: 'Code Class',
    description:
      'Learn how to build websites and applications from scratch using modern programming tools.',
    features: [
      'HTML, CSS, JavaScript',
      'Vue.js basics',
      'Git & GitHub',
      'Project-based learning'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Coding+Class',
      'https://via.placeholder.com/400x250?text=Web+Development',
      'https://via.placeholder.com/400x250?text=Programming'
    ],
    current: 0
  },
  {
    title: 'Fab Lab',
    description:
      'A creative space where students design, build, and experiment using technology.',
    features: [
      'Basic electronics',
      '3D design & prototyping',
      'Hands-on innovation',
      'Team collaboration'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Fab+Lab',
      'https://via.placeholder.com/400x250?text=Innovation',
      'https://via.placeholder.com/400x250?text=Prototyping'
    ],
    current: 0
  },
  {
    title: 'Digital Skills',
    description:
      'Essential digital knowledge for everyday use, work, and online opportunities.',
    features: [
      'Computer fundamentals',
      'Internet & email usage',
      'Online safety',
      'Productivity tools'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Digital+Skills',
      'https://via.placeholder.com/400x250?text=Technology',
      'https://via.placeholder.com/400x250?text=Learning'
    ],
    current: 0
  },
  {
    title: 'Entrepreneurship',
    description:
      'Helping students turn ideas into small digital or physical businesses.',
    features: [
      'Business basics',
      'Idea development',
      'Problem solving',
      'Presentation skills'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Entrepreneurship',
      'https://via.placeholder.com/400x250?text=Startup',
      'https://via.placeholder.com/400x250?text=Ideas'
    ],
    current: 0
  },
  {
    title: 'Mobile & Media',
    description:
      'Learn how to create digital content and understand mobile technology.',
    features: [
      'Basic graphic design',
      'Social media skills',
      'Mobile applications overview',
      'Creative projects'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Media+Training',
      'https://via.placeholder.com/400x250?text=Design',
      'https://via.placeholder.com/400x250?text=Content'
    ],
    current: 0
  },
  {
    title: 'Career Support',
    description:
      'Guidance to help students prepare for jobs, internships, and future learning.',
    features: [
      'CV basics',
      'Interview preparation',
      'Career guidance',
      'Soft skills'
    ],
    images: [
      'https://via.placeholder.com/400x250?text=Career+Support',
      'https://via.placeholder.com/400x250?text=Skills',
      'https://via.placeholder.com/400x250?text=Future'
    ],
    current: 0
  }
])

onMounted(() => {
  setInterval(() => {
    services.forEach(service => {
      service.current =
        (service.current + 1) % service.images.length
    })
  }, 3000)
})
</script>
