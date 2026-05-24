<script setup lang="ts">
import LoginPage from './Pages/LoginPage.vue';
import DashboardPage from './Pages/DashboardPage.vue';
import { isAuthenticated } from './auth';
</script>

<template>
  <div id="app">
    <template v-if="isAuthenticated">
      <DashboardPage />
    </template>
    <template v-else>
      <LoginPage />
    </template>
  </div>
</template>

<style>
html, body {
  margin: 0;
  min-height: 100%;
}

body {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  background: #f3f4f6;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
