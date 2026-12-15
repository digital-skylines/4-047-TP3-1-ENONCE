<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <h1>Réservation de salles</h1>
    <p>Consultez la liste des salles de réunion et ajoutez vos préférées en favori.</p>
    <RouterLink :to="{ name: 'rooms' }" class="btn">Voir les salles</RouterLink>
</template>
