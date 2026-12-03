<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import type { Stats } from './interfaces.ts';
import { Order } from './Order.ts';
import { Bakery } from './Bakery.ts';
import Purchasable from './components/Purchasable.vue';
import Resource from './components/Resource.vue';
import Stat from './components/Stat.vue';
import { round } from './utils.ts';
import OrderTable from './components/OrderTable.vue';

const default_stats: Stats = {
	goldEarned: 0,
	goldSpent: 0,
	flourProduced: 0,
	baguettesProduced: 0,
}

const default_state = {
	level: 1,
	mills: 1,
	gold: 5000,
	flour: 50,
	baguettes: 0,
	stats: default_stats,
};

const bakery = ref<Bakery>(new Bakery(default_state));
const orders = ref<Order[]>([]);
const levelUpCost = computed(() => round(1.5 ** (bakery.value.level - 1) * 100));
const millCost = computed(() => round(1.5 ** (bakery.value.mills - 1) * 80));

onMounted(() => {
	setInterval(gameTick, 1000);
	for (let i = 0; i < 10; i++) {
		orders.value.push(new Order(bakery.value.level));
	}
});

function gameTick() {
	// bakery.value.gold += 5;
	bakery.value.maintenance();
	bakery.value.produceFlour();
	bakery.value.produceBaguettes();
	orders.value.forEach(order => order.tick());
}

function levelUp() {
	bakery.value.levelUp(levelUpCost.value);
}

function purchaseMill() {
	bakery.value.purchaseMill(millCost.value);
}

function acceptOrder(id: number) {
	orders.value.find(order => order.id === id)?.accept();
}

function declineOrder(id: number) {
	const index = orders.value.findIndex(order => order.id === id);
	if (index === -1) return;
	orders.value[index]!.decline;
	orders.value.splice(index, 1, new Order(bakery.value.level));
}

</script>

<template>
	<header>
		<h1>Le Boulanger</h1>
		<div>
			<Stat :value="bakery.stats.goldEarned" label="Or gagné"></Stat>
			<Stat :value="bakery.stats.goldSpent" label="Or dépensé"></Stat>
			<Stat :value="bakery.stats.flourProduced" label="Farine produite"></Stat>
			<Stat :value="bakery.stats.baguettesProduced" label="Baguettes produites"></Stat>
		</div>
	</header>
	<section>
		<header>
			<h2>Boulangerie</h2><button>Ouvrir/Fermer la boulangerie</button>
		</header>
		<img src="" alt="">
		<div>
			<Purchasable :value="bakery.level" label="Niveau" valueIcon="⚡" :cost="levelUpCost" @purchase="levelUp()">
			</Purchasable>
			<Purchasable :value="bakery.mills" label="Moulins " valueIcon="💨" :cost="millCost"
				@purchase="purchaseMill()">
			</Purchasable>
			<Resource label="Or" :value="bakery.gold" valueIcon="💰"></Resource>
			<Resource label="Farine" :value="bakery.flour" valueIcon="💰"></Resource>
			<Resource label="Baguettes" :value="bakery.baguettes" valueIcon="🥖"></Resource>
		</div>
	</section>
	<OrderTable :orders @accept="acceptOrder" @decline="declineOrder"></OrderTable>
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
		border-bottom: 2px solid black;
		width: 100%;

		h2 {
			font-size: 1.3rem;
			padding: 5px;
		}
	}

}
</style>
