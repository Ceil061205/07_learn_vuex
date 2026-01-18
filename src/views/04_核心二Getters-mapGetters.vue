<template>
  <div class="">
    <h2>{{ $store.getters.doubleCount }}</h2>
    <h2>{{ $store.getters.totalAge }}</h2>
    <h2>{{ $store.getters.message }}</h2>

    <!-- 根据id获取朋友信息 -->
    <!-- <h2>{{ $store.getters.getFriendById }}</h2> -->
    <h2>{{ $store.getters.getFriendById(1) }}</h2>

    <!-- 映射 -->
    <h2>{{ doubleCount }}</h2>
    <h2>{{ totalAge }}</h2>
    <h2>{{ message }}</h2>
    <h2>{{ getFriendById(1) }}</h2>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';
// export default {
//   computed: {
//     ...mapGetters(['doubleCount', 'totalAge', 'message', 'getFriendById'])
//   }
// };
</script>

<script setup>
import { mapGetters, toRefs, computed } from 'vue';
import { useStore } from 'vuex'
const store = useStore();
// const { doubleCount, totalAge, message } = toRefs(store.getters);
const message = computed(() => store.getters.message);
</script>

<style scoped>
</style>