<template>
    <div class="log-container">
        <h2>WebSocket Change Log</h2>
        <div class="logs">
            <div v-for="(log, index) in logs.slice().reverse()" :key="index" class="log-entry">
                {{ log }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    logs: string[]
}>()
</script>

<style scoped>
.log-container {
    margin-top: 2rem;
    text-align: left;
    border: 1px solid #444;
    border-radius: 8px;
    padding: 1rem;
    background-color: gainsboro;
}
.logs {
    height: 200px;
    overflow-y: auto;
    font-family: monospace;
    font-size: 0.85em;
    background-color: gainsboro;
    padding: 0.5rem;
    border-radius: 4px;
}
.log-entry {
    padding: 0.2rem 0;
    border-bottom: 1px solid #333;
}
</style>
