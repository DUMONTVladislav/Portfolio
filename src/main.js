/**
 * Point d'entrée de l'application Vue 3.
 * Enregistre la directive globale `v-reveal` et charge la feuille de styles globale.
 */
import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/reveal.js'
import './assets/style.css'

const app = createApp(App)

app.directive('reveal', vReveal)

app.mount('#app')
