<script setup lang="ts">
import { Order } from '@/Order';

defineProps<{ order: Order }>();
defineEmits<{ accept: [number], decline: [number] }>();

</script>

<template>
    <tr>
        <td>{{ order.id }}</td>
        <td>{{ order.baguetteAmount }}</td>
        <td>{{ order.pricePerBaguette }}</td>
        <td>{{ order.totalCost }}</td>
        <td>{{ order.timeLeft }}</td>
        <td>
            <template v-if="order.state === 'pending'">
                <button @click="$emit('accept', order.id)">Y</button>
                <button @click="$emit('decline', order.id)">N</button>
            </template>
            <template v-if="order.state === 'accepted'">
                <progress min="0" :max="order.baguetteAmount" :value="order.progress"></progress>
                {{ order.progress }}/{{ order.baguetteAmount }}
            </template>
        </td>
        <!-- {{ order.state }}
        {{ order.progress }} -->
    </tr>
</template>

<style scoped>
td {
    padding: 8px;

    &:not(:last-child) {
        text-align: center;
    }
}

tr:nth-child(even) {
    background-color: var(--surface-color);
}

progress {
    --bg: #006400;
    --prog: #adff2f;

    -webkit-appearance: none;
    appearance: none;
    border: none;
    height: 1em;
    width: 70%;
    background-color: var(--bg);
}

progress::-moz-progress-bar {
    background-color: var(--prog);
}

progress::-webkit-progress-bar {
    background-color: var(--bg);
}

progress::-webkit-progress-value {
    background-color: var(--prog);
}
</style>