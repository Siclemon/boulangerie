<script setup lang="ts">
defineProps<{
    label: string,
    value: number,
    valueIcon: string,
}>();
</script>

<template>
    <div>
        <span>{{ label }}</span><span>{{ value }}{{ valueIcon }}</span>
    </div>
</template>

<style scoped>
div {
    display: flex;
    justify-content: space-between;
    width: 220px;
}
</style>