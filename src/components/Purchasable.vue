<script setup lang="ts">
import Resource from './Resource.vue';

defineProps<{
    label: string,
    value: number,
    valueIcon: string,
    cost: number,
}>();

defineEmits<{ purchase: [] }>();

</script>

<template>
    <div class="jsp">
        <div>
            <Resource :label :value :valueIcon></Resource>
            <button @click="$emit('purchase')">+</button>
        </div>
        <span>{{ cost }}💰</span>
    </div>
</template>

<style scoped>
.jsp {
    display: flex;
    justify-content: space-between;
    width: 320px;

    div {
        display: flex;
        justify-content: space-between;
        width: 220px;
    }
}
</style>