<script setup lang="ts">
import { Order } from '@/Order';
import OrderRow from './OrderRow.vue';

defineProps<{ orders: Order[] }>();
defineEmits<{ accept: [number], decline: [number] }>();

</script>

<template>
    <table>
        <thead>
            <tr>
                <th scope="col">📲</th>
                <th scope="col">🥖</th>
                <th scope="col">💰/🥖</th>
                <th scope="col">💰💰💰</th>
                <th scope="col">⌚</th>
                <th scope="col">🗣️</th>
            </tr>
        </thead>
        <tbody>
            <order-row v-for="order in orders" :key="order.id" :order @accept="$emit('accept', order.id)"
                @decline="$emit('decline', order.id)"></order-row>
        </tbody>
    </table>
</template>

<style scoped>
table {
    width: 100%;
    border-collapse: collapse;

    thead {
        background-color: var(--header-color-2);
    }

    th:not(:last-child) {
        width: 13%;
    }

    th {
        padding: 8px;
    }
}
</style>