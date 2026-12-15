import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useFavoritesStore = defineStore('favorites', () => {

    // States
    const ids = ref([]);

    // Getters
    const count = computed(() => ids.value.length);

    // Actions
    function toggle(id) {
        if (ids.value.includes(id)) {
            ids.value = ids.value.filter(item => item !== id);
        } else {
            ids.value.push(id);
        }
    }

    function isFavorite(id) {
        return ids.value.includes(id);
    }

    return { ids, count, toggle, isFavorite };
});
