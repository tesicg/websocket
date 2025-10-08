<template>
    <h1>The Real-time Dashboard</h1>
    <p>Edit <code>db.json</code> to see live updates.</p>
    <div class="dashboard">
        <div class="dashboard-item">
            <ProfileCard :profile="profile" />
        </div>
        <div class="dashboard-item">
            <UserList :users="users" />
        </div>
        <div class="dashboard-item span-two">
            <ChangeLog :logs="logs" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useWebSocket } from './composables/useWebSocket'
import type { DatabaseState } from './types'
import ProfileCard from './components/ProfileCard.vue'
import UserList from './components/UserList.vue'
import ChangeLog from './components/ChangeLog.vue'

const { data, logs } = useWebSocket<DatabaseState>('/ws')

const profile = computed(() => data.value?.profile || null)
const users = computed(() => data.value?.users || null)
</script>

<style scoped>
.dashboard {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    max-width: 800px;
    margin: 0 auto;
    align-items: stretch;
}

.dashboard-item {
    display: flex;
    flex-direction: column;
}

.span-two {
    grid-column: span 2;
}
</style>
