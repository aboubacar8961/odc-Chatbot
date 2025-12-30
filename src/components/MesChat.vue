<template>
  <SocialChat
    icon
    position="right"
    :attendants="attendants"
  />
</template>

<script setup>
import { SocialChat } from 'vue-social-chat'
import img from'@/assets/ost/img.jpeg'

const attendants = [
  {
    app: 'messenger',
    label: 'Chat with PrimeT',
    name: 'PrimeT',
    url: 'https://m.me/114286387086456',
    avatar: {
        src: img,
        alt: 'PrimeT Avatar'
    },
    icon: 'fa-brands fa-facebook-messenger',
    color: 'blue',
    background: 'blue'
  }
]
</script>