<script setup lang="ts">
import { ref, onMounted, computed, watch, watchEffect } from 'vue';
import type { Log, Stats } from './interfaces.ts';
import { Order } from './Order.ts';
import { Bakery } from './Bakery.ts';
import { round } from './utils.ts';
import Stat from './components/Stat.vue';
import OrderTable from './components/OrderTable.vue';
import AppSection from './components/AppSection.vue';
import BakeryData from './components/BakeryData.vue';
import LogJournal from './components/LogJournal.vue';

const default_stats: Stats = {
	goldEarned: 0,
	goldSpent: 0,
	flourProduced: 0,
	baguettesProduced: 0,
};

const default_state = {
	level: 1,
	mills: 1,
	gold: 50,
	flour: 50,
	baguettes: 0,
	stats: default_stats,
};

let gameLoopId: number;
const bakery = ref<Bakery>(new Bakery(default_state));
const orders = ref<Order[]>([]);
const acceptedOrders = ref<Order[]>([]);
const logs = ref<Log[]>([]);
const running = ref<boolean>(false);
const levelUpCost = computed(() => round(1.5 ** (bakery.value.level - 1) * 100));
const millCost = computed(() => round(1.5 ** (bakery.value.mills - 1) * 80));

onMounted(() => {
	loadData();
});

watch(running, () => {
	if (running.value) {
		gameLoopId = setInterval(gameTick, 1000);
	}
	else {
		clearInterval(gameLoopId);
	}
});

function gameTick() {
	bakery.value.maintenance();
	bakery.value.produceFlour();
	bakery.value.produceBaguettes();
	acceptedOrdersTick();
	ordersTick();
	saveData();
}

function ordersTick() {
	orders.value.forEach((order, index) => {
		order.tick();
		if (order.state === 'expired') replaceOrder(index);
	});
	acceptedOrders.value = acceptedOrders.value.filter(order => order.state === 'accepted');
}

function acceptedOrdersTick() {
	let availableBaguettes = bakery.value.baguettes;
	acceptedOrders.value.forEach(order => {
		const wanted = Math.min(availableBaguettes, order.baguetteAmount);
		order.progress = wanted;
		availableBaguettes -= wanted;
		if (order.progress === order.baguetteAmount) deliver(order);
	});
}

function deliver(order: Order) {
	order.deliver();
	newLog('delivery', order.baguetteAmount);
	bakery.value.baguettes -= order.baguetteAmount;
	winMoney(order.totalCost);
	replaceOrder(orders.value.indexOf(order));
}

function winMoney(amount: number) {
	bakery.value.getPaid(amount);
	newLog('money', amount);
}

function levelUp() {
	bakery.value.levelUp(levelUpCost.value);
}

function purchaseMill() {
	bakery.value.purchaseMill(millCost.value);
}

function acceptOrder(id: number) {
	const order = orders.value.find(order => order.id === id);
	if (!order) return console.error('Order not found')
	order.accept();
	acceptedOrders.value.push(order);
	newLog('accept', id);
}

function declineOrder(id: number) {
	const index = orders.value.findIndex(order => order.id === id);
	if (index === -1) return;
	orders.value[index]!.decline();
	replaceOrder(index);
}

function replaceOrder(index: number) {
	orders.value.splice(index, 1, new Order(bakery.value.level));
}

function newLog(type: 'money' | 'delivery' | 'accept', value: number) {
	const time = (new Date()).toLocaleTimeString();
	let msg;
	switch (type) {
		case 'money':
			msg = `La boulangerie a gagné ${value} Or`;
			break;
		case 'delivery':
			msg = `La boulangerie a livré ${value} baguettes`;
			break;
		case 'accept':
			msg = `La commande ${value} a été acceptée`;
			break;
	}
	logs.value.push({
		time: time,
		message: msg,
	});
}

function saveData() {
	const data = {
		bakeryData: bakery.value,
		ordersData: orders.value,
		ordersIDCounter: Order.counter,
	}
	localStorage.setItem('bakery', JSON.stringify(data));
}

function loadData() {
	const data = JSON.parse(localStorage.getItem('bakery') ?? 'null');
	if (!data) return initOrders();
	const { bakeryData, ordersData, ordersIDCounter } = data;
	bakery.value = new Bakery(bakeryData);
	for (const order in ordersData) orders.value.push(Order.reBuildOrder(ordersData[order]));
	acceptedOrders.value = orders.value.filter(order => order.state === 'accepted').sort((a, b) => a.timeLeft - b.timeLeft);
	Order.counter = ordersIDCounter;
}

function initOrders() {
	for (let i = 0; i < 10; i++) orders.value.push(new Order(bakery.value.level));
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

	<AppSection>
		<template #name>Boulangerie</template>
		<template #headerButton>
			<button @click="running = !running">{{ running ? 'Fermer' : 'Ouvrir' }} la boulangerie</button>
		</template>
		<template #content>
			<BakeryData :bakery="bakery" :levelUpCost="levelUpCost" :millCost="millCost" @levelUp="levelUp"
				@purchaseMill="purchaseMill" />
		</template>
	</AppSection>

	<AppSection>
		<template #name>Commandes</template>
		<template #content>
			<OrderTable :orders @accept="acceptOrder" @decline="declineOrder"></OrderTable>
		</template>
	</AppSection>
	<button @click="bakery.gold += 1000">cheat</button>

	<AppSection>
		<template #name>Log</template>
		<template #content>
			<LogJournal :logs />
		</template>

	</AppSection>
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
</style>
