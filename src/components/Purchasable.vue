<script setup lang="ts">

defineProps<{
    label: string,
    value: number,
    valueIcon: string,
    levelUpCost: number,
}>();

defineEmits<{ purchase: [] }>();

</script>

<template>
    <div class="jsp">
        <div>
            <span>{{ label }} {{ value }}{{ valueIcon }}</span>
            <button @click="$emit('purchase')">+</button>
        </div>
        <span>{{ levelUpCost }}💰</span>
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