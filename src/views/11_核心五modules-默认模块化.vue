<template>
  <div class="">
    <h2>{{ $store.state.counter.count }}</h2>
    <button @click=" $store.commit('increment1') ">+</button>
    <h2>{{ $store.getters.doubleCount1 }}</h2>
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

</script>

<style scoped>
</style>