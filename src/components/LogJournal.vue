<script setup lang="ts">
import type { Log } from '@/interfaces';
import { nextTick, useTemplateRef, watch } from 'vue';

const props = defineProps<{
    logs: Log[]
}>();

const logBox = useTemplateRef('logBox');

function scrollToBottom() {
    logBox.value!.scrollTop = logBox.value!.scrollHeight;
}

watch(props.logs, () => {
    const atBottom = Math.abs(logBox.value!.scrollHeight - logBox.value!.clientHeight - logBox.value!.scrollTop) <= 1;
    if (atBottom) nextTick(scrollToBottom);
})

</script>

<template>
    <div class="logs" ref="logBox" @click="scrollToBottom">
        <p v-for="(log, index) in logs" :key="index">
            <time :datetime="log.time">{{ log.time }}</time>: {{ log.message }}
        </p>
    </div>
</template>

<style scoped>
p {
    margin: 2px;
}

.logs {
    height: 150px;
    overflow-y: scroll;
}
</style>