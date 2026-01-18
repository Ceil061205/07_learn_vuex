<template>
  <div class="">
    <h2>{{ $store.getters.doubleCount }}</h2>
    <h2>{{ $store.getters.totalAge }}</h2>
    <h2>{{ $store.getters.message }}</h2>

    <!-- 根据id获取朋友信息 -->
    <!-- <h2>{{ $store.getters.getFriendById }}</h2> -->
    <h2>{{ $store.getters.getFriendById(1) }}</h2>
  </div>
</template>


<script setup>
import { computed, toRefs } from 'vue';
</script>

<style scoped>
</style>