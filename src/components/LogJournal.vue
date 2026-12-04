<script setup lang="ts">
import type { Log } from '@/interfaces';

defineProps<{
    logs: Log[]
}>();
</script>

<template>
    <div>
        <p v-for="log in logs">
            <time :datetime="log.time">{{ log.time }}</time>
            : {{ log.message }}
        </p>
    </div>
</template>

<style scoped></style>