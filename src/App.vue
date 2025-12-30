<template>
  <Navbar />
  <HeroSection />
  <MesChat />
  <Courses />
  <About />
  <FAQs />
  <Contact />


  <main class="pt-16">
    <!-- <section id="about" class="min-h-screen px-4 py-20">About Section</section>
    <section id="services" class="min-h-screen px-4 py-20">Services Section</section>
    <section id="faq" class="min-h-screen px-4 py-20">FAQ Section</section>
    <section id="contact" class="min-h-screen px-4 py-20">Contact Section</section> -->
  </main>

  <Footer />
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import HeroSection from './components/HeroSection.vue'
import MesChat from './components/MesChat.vue'
import About from './components/About.vue';
import Courses from './components/Courses.vue';
import FAQs from './components/FAQs.vue';
import Contact from './components/Contact.vue';
</script>
