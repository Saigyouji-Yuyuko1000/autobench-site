<script setup lang="ts">
import TaskBoard from "../components/TaskBoard.vue";
import HomeArchitecture from "../components/HomeArchitecture.vue";
import UpdatesList from "../components/UpdatesList.vue";
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
    <TaskBoard />
    <HomeArchitecture />
    <UpdatesList />
  </div>
</template>
