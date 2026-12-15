<script setup>
import { ref, onMounted } from 'vue';

const now = ref(new Date());

onMounted(() => {
    setInterval(() => {
        now.value = new Date();
        console.log("Mise à jour de l'horloge");
    }, 1000);
});
</script>

<template>
    <p class="muted">Il est {{ now.toLocaleTimeString("fr-FR") }}</p>
</template>
