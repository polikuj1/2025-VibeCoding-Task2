import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

// FontAwesome imports
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faMoon, faSun, faExternalLinkAlt, faCode, faMapMarkerAlt, faClock, faCheckCircle, faPaperPlane, faSpinner, faArrowUp, faEdit } from '@fortawesome/free-solid-svg-icons'

// AOS animations
import AOS from 'aos'
import 'aos/dist/aos.css'

// Tailwind CSS
import './assets/styles/index.css'

// Add icons to library
library.add(faGithub, faLinkedin, faTwitter, faEnvelope, faMoon, faSun, faExternalLinkAlt, faCode, faMapMarkerAlt, faClock, faCheckCircle, faPaperPlane, faSpinner, faArrowUp, faEdit)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('FontAwesomeIcon', FontAwesomeIcon)

// Initialize AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out-cubic',
  once: true,
  mirror: false
})

app.mount('#app')