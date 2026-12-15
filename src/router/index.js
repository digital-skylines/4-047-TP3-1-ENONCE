import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/pages/HomePage.vue';
import RoomsPage from '@/pages/RoomsPage.vue';
import RoomDetailPage from '@/pages/RoomDetailPage.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/salles', name: 'rooms', component: RoomsPage },
        { path: '/salles/:id', name: 'room-detail', component: RoomDetailPage },
    ],
});

export default router;
