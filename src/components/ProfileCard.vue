<template>
    <div class="profile-card" v-if="profile">
        <h2>Profile</h2>
        <p><strong>Name:</strong> {{ profile.name }}</p>
        <p><strong>Role:</strong> {{ profile.role }}</p>
        <p><strong>Description:</strong> {{ profile.description }}</p>
    </div>
    <div v-else>
        <p>Loading profile...</p>
    </div>
</template>

<script setup lang="ts">
import type { Profile } from '../types'

defineProps<{
    profile: Profile | null
}>()
</script>

<style scoped>
.profile-card {
    border: 1px solid #444;
    border-radius: 8px;
    padding: 1rem;
    background-color: gainsboro;
    height: 100%;
    display: flex;
    flex-direction: column;
}
</style>
