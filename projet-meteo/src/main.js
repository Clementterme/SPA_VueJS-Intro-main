// import './assets/main.css'
// import router from './router'
//
// import { createApp } from 'vue'
// import App from './App.vue'
//
// createApp(App).mount('#app')
// app.use(router)

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)
app.mount('#app')