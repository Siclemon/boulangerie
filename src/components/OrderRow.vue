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
        </td>
        {{ order.state }}
    </tr>
</template>

<style scoped></style>