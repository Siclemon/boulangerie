<script setup lang="ts">
import { Bakery } from '@/Bakery';
import BakeryDataResource from './BakeryDataResource.vue';
import BakeryDataUpgrade from './BakeryDataUpgrade.vue';

defineProps<{
    bakery: Bakery,
    levelUpCost: number,
    millCost: number,
}>();

defineEmits<{ purchase: [string] }>();

</script>

<template>
    <div class="data">
        <img src="" alt="">
        <div>
            <BakeryDataUpgrade :value="bakery.level" label="Niveau" valueIcon="⚡" :cost="levelUpCost"
                @purchase="$emit('purchase', 'levelUp')" />
            <BakeryDataUpgrade :value="bakery.mills" label="Moulins" valueIcon="💨" :cost="millCost"
                @purchase="$emit('purchase', 'purchaseMill')" />
            <BakeryDataResource label="Or" :value="bakery.gold" valueIcon="💰" />
            <BakeryDataResource label="Farine" :value="bakery.flour" valueIcon="💰" />
            <BakeryDataResource label="Baguettes" :value="bakery.baguettes" valueIcon="🥖" />
        </div>
    </div>
</template>

<style scoped>
.data {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
</style>