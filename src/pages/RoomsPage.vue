<script setup>
import { ref } from 'vue';
import RoomCard from '@/components/RoomCard.vue';
import ClockWidget from '@/components/ClockWidget.vue';
import { rooms } from '@/data/rooms.js';
import { useFavoritesStore } from '@/stores/favorites.js';

const favorites = useFavoritesStore();

const search = ref("");
const building = ref("");

function filteredRooms() {
    console.log("Filtrage des salles");
    return rooms.filter(room => {
        if (building.value && room.building !== building.value) return false;
        return room.name.toLowerCase().includes(search.value.toLowerCase());
    });
}
</script>

<template>
    <h1>Les salles</h1>

    <ClockWidget />

    <div class="filters">
        <input v-model="search" type="search" placeholder="Rechercher une salle">
        <select v-model="building">
            <option value="">Tous les bâtiments</option>
            <option value="A">Bâtiment A</option>
            <option value="B">Bâtiment B</option>
            <option value="C">Bâtiment C</option>
        </select>
    </div>

    <p>{{ filteredRooms().length }} salle(s)</p>

    <div class="room-list">
        <RoomCard
            v-for="room in filteredRooms()"
            :key="room.floor"
            :room="room"
            :capacity="room.capacity"
            :favorite="favorites.isFavorite(room.id)"
            @toggle-favorite="favorites.toggle"
        />
    </div>
</template>

<style scoped>
.filters {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.room-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
}

@media (min-width: 640px) {
    .filters {
        flex-direction: row;
    }

    .room-list {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 960px) {
    .room-list {
        grid-template-columns: repeat(3, 1fr);
    }
}
</style>
