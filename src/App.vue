<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import type { Stats } from './interfaces.ts';
import Purchasable from './components/Purchasable.vue';
import Resource from './components/Resource.vue';
import Stat from './components/Stat.vue';
import { Order } from './Order.ts';
import { Bakery } from './Bakery.ts';

const default_state = {
	level: 1,
	mills: 1,
	gold: 5000,
	flour: 50,
	baguettes: 0,
};

const default_stats: Stats = {
	goldEarned: 0,
	goldSpent: 0,
	flourProduced: 0,
	baguettesProduced: 0,
}

const bakery = ref<Bakery>(new Bakery(default_state));
const stats = ref<Stats>(default_stats);
const orders = ref<Order[]>([]);
const levelUpCost = computed(() => +(1.5 ** (bakery.value.level - 1) * 100).toFixed(2));
const millCost = computed(() => +(1.5 ** (bakery.value.mills - 1) * 80).toFixed(2));



onMounted(() => {
	setInterval(gameTick, 1000);
	orders.value.push(new Order(bakery.value.level))
});

function gameTick() {
	bakery.value.gold += 5;
	bakery.value.maintenace(stats.value);
	bakery.value.produceFlour(stats.value);
	bakery.value.produceBaguettes(stats.value);
}

function levelUp() {
	bakery.value.levelUp(levelUpCost.value, stats.value);
}

function purchaseMill() {
	bakery.value.purchaseMill(millCost.value, stats.value);
}



</script>

<template>
	<header>
		<h1>Le Boulanger</h1>
		<div>
			<Stat :value="stats.goldEarned" label="Or gagné"></Stat>
			<Stat :value="stats.goldSpent" label="Or dépensé"></Stat>
			<Stat :value="stats.flourProduced" label="Farine produite"></Stat>
			<Stat :value="stats.baguettesProduced" label="Baguettes produites"></Stat>
		</div>
	</header>
	<section>
		<header>Boulangerie <button>Ouvrir/Fermer la boulangerie</button></header>
		<img src="" alt="">
		<div>
			<Purchasable :value="bakery.level" label="Niveau" valueIcon="⚡" :level-up-cost="levelUpCost"
				@purchase="levelUp()">
			</Purchasable>
			<Purchasable :value="bakery.mills" label="Moulins " valueIcon="💨" :level-up-cost="millCost"
				@purchase="purchaseMill()">
			</Purchasable>
			<Resource label="Or" :value="bakery.gold" valueIcon="💰"></Resource>
			<Resource label="Farine" :value="bakery.flour" valueIcon="💰"></Resource>
			<Resource label="Baguettes" :value="bakery.baguettes" valueIcon="🥖"></Resource>
		</div>
	</section>
	<button @click="bakery.gold += 1000">cheat</button>
</template>

<style scoped>
@import url('./assets/variables.css');

header {
	display: flex;
	justify-content: space-between;

	h1 {
		font-size: 1.7rem;
	}

	div {
		display: flex;

		Stat {
			display: inline;
		}
	}
}

section {
	border: 2px solid black;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;

	header {
		background-color: var(--header-color);
		font-size: 1.3rem;
		padding: 5px;
		border-bottom: 2px solid black;
		width: 100%;
	}

}
</style>
