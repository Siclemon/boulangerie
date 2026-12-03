<script setup lang="ts">
defineProps<{
    label: string,
    value: number,
}>();
</script>

<template>
    <div>
        <span>{{ label }}</span>
        <output>{{ value }}</output>
    </div>
</template>

<style scoped>
div {
    display: flex;
    flex-direction: column;
}

span,
output {
    display: block;
    /* height: 40px; */
    padding: 10px 15px;
    text-align: center;
    font-size: 0.9rem;
}

span {
    background-color: var(--header-color-2);
    font-weight: 600;
}

output {
    background-color: var(--surface-color);
}
</style>