<script setup lang="ts">
import BakeryDataResource from './BakeryDataResource.vue';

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
        <BakeryDataResource :label :value :valueIcon />
        <div class="buy">
            <button @click="$emit('purchase')">+</button>
            <span>{{ cost }}💰</span>
        </div>
    </div>
</template>

<style scoped>
.jsp {
    display: flex;
    justify-content: space-between;
    width: 350px;



    .buy {
        display: flex;
        justify-content: space-between;

        span {
            display: inline-block;
            width: 10ch;
            text-align: end;
        }
    }
}
</style>