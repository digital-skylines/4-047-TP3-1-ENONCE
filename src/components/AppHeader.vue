<script setup>
import { RouterLink } from 'vue-router';
import { useFavoritesStore } from '@/stores/favorites.js';

const { count } = useFavoritesStore();
</script>

<template>
    <header class="header">
        <nav class="header__nav">
            <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
            <RouterLink :to="{ name: 'rooms' }">Salles</RouterLink>
        </nav>

        <p class="header__favorites">Favoris : {{ count }}</p>
    </header>
</template>

<style scoped>
.header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    padding: 1rem;
    background: #fff;
    border-bottom: 1px solid var(--border);
}

.header__nav {
    display: flex;
    gap: 1rem;
}

.header__nav a {
    font-weight: 600;
    text-decoration: none;
}

.header__nav a.router-link-exact-active {
    text-decoration: underline;
}

.header__favorites {
    margin: 0;
    padding: 0.1rem 0.75rem;
    border-radius: 999px;
    background: var(--bg);
    font-weight: 600;
}

@media (min-width: 640px) {
    .header {
        padding: 1rem 2rem;
    }
}
</style>
