<template>
    <div class="user-list">
        <h2>User List</h2>
        <ul v-if="users">
            <li v-for="user in users" :key="user.id" :class="user.status">
                {{ user.name }} - <span class="status">{{ user.status }}</span>
            </li>
        </ul>
        <p v-else>Loading users...</p>
    </div>
</template>

<script setup lang="ts">
import type { User } from '../types'

defineProps<{
    users: User[] | null
}>()
</script>

<style scoped>
.user-list {
    border: 1px solid #444;
    border-radius: 8px;
    padding: 1rem;
    background-color: gainsboro;
    height: 100%;
    display: flex;
    flex-direction: column;
}
ul {
    list-style: none;
    padding: 0;
}
li {
    padding: 0.5rem;
    border-bottom: 1px solid #333;
}
li:last-child {
    border-bottom: none;
}
.status {
    font-style: italic;
}
.online .status {
    color: #42b883;
}
.offline .status {
    color: #888;
}
</style>
