import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'

import VueSocialChat from 'vue-social-chat'
import 'vue-social-chat/dist/style.css'

createApp(App) 
 .use(VueSocialChat)
.mount('#app')
