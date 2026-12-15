<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { rooms } from '@/data/rooms.js';

const route = useRoute();

const room = computed(() => rooms.find(item => item.id === route.params.id));
</script>

<template>
    <RouterLink :to="{ name: 'rooms' }" class="back-link">Retour aux salles</RouterLink>

    <article v-if="room" class="room-detail">
        <h1>{{ room.name }}</h1>
        <p>Bâtiment {{ room.building }}, étage {{ room.floor }}</p>
        <p>Capacité : {{ room.capacity }} personnes</p>
        <h2>Équipements</h2>
        <ul>
            <li v-for="item in room.equipment" :key="item">{{ item }}</li>
        </ul>
    </article>
    <p v-else class="error">Cette salle n'existe pas.</p>
</template>

<style scoped>
.back-link {
    display: inline-block;
    margin-bottom: 1rem;
}

.room-detail {
    padding: 1.25rem;
    background: #fff;
    border: 2px solid var(--border);
    border-radius: 10px;
}

.room-detail h2 {
    margin-top: 1rem;
    font-size: 1.1rem;
}
</style>
