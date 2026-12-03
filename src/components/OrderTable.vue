<script setup lang="ts">
import { Order } from '@/Order';
import OrderRow from './OrderRow.vue';

defineProps<{ orders: Order[] }>();
defineEmits<{ accept: [number], decline: [number] }>();

</script>

<template>
    <section>
        <header><h2>Commandes</h2></header>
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
                <order-row 
                v-for="order in orders" 
                :key="order.id" 
                :order 
                @accept="$emit('accept', order.id)"
                @decline="$emit('decline', order.id)"
                ></order-row>
            </tbody>
        </table>
    </section>
</template>

<style scoped></style>