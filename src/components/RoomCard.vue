<script setup>
import { RouterLink } from 'vue-router';

defineProps({
    room: { type: Object, required: true },
    capacity: { type: Number, required: true },
    favorite: { type: Boolean, default: false },
});

const emit = defineEmits(["toggle-favorite"]);
</script>

<template>
    <article class="room-card">
        <h2 class="room-card__name">
            <span v-if="favorite" class="room-card__star">★</span>
            <RouterLink :to="{ name: 'room-detail', params: { id: room.id } }">{{ room.name }}</RouterLink>
        </h2>
        <p class="room-card__meta">Bâtiment {{ room.building }}, étage {{ room.floor }}, {{ capacity }} places</p>

        <button type="button" class="btn btn--light" @click="emit('toggle-favorite', room.id)">
            {{ favorite ? "Retirer des favoris" : "Ajouter aux favoris" }}
        </button>
    </article>
</template>

<style scoped>
.room-card {
    padding: 1rem 1.25rem;
    background: #fff;
    border: 2px solid var(--border);
    border-radius: 10px;
}

.room-card__name {
    font-size: 1.1rem;
}

.room-card__name a {
    text-decoration: none;
}

.room-card__star {
    color: var(--yellow);
}

.room-card__meta {
    margin: 0 0 0.75rem;
    color: var(--muted);
}
</style>
