<template>
  <div class="">
    <h2>{{ $store.state.counter.count }}</h2>
    <button @click="increment">+</button>
    <!-- 有了命名空间后 -->
    <h2>{{ $store.getters['counter/doubleCount'] }}</h2>
  </div>
</template>

<script>
export default {
  methods: {

  }
}
</script>

<script setup>
import { useStore } from 'vuex'
const store = useStore();
function increment() {
  store.commit('counter/increment');
}

</script>

<style scoped>
</style>