import { createApp } from 'vue'
import App from './App.vue'
import confetti from "canvas-confetti";
import "./style.scss"
import "./hello.js"

createApp(App).mount('#app')

confetti()