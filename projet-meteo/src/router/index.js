import { createRouter, createWebHistory } from 'vue-router'
import CitiesList from '../views/CitiesList.vue'
import City from '../views/City.vue'

// Import de tes pages
// import Home from '../views/Home.vue'
// import About from '../views/About.vue'

// Définition des routes
const routes = [
    // { path: '/', name: 'Home', component: Home },
    { path: '/villes', name: 'Villes', component: CitiesList },
    { path: '/ville', name: 'Ville', component: City }
    // { path: '/about', name: 'About', component: About }
]

// Création du routeur
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router