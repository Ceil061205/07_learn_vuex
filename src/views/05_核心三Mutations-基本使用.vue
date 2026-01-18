<template>
  <div class="">
    <h2>{{ $store.state.name }}</h2>
    <button @click="changeName">Change Name</button>

    <h2>{{ $store.state.count }}</h2>
    <button @click="$store.commit('increment')">+</button>

    <h2>{{ $store.state.level }}</h2>
    <button @click="changeInfo">Change Info</button>
  </div>
</template>

<script>
import { CHANGE_INFO } from '../store/mutation_types'
export default {
  methods: {
    // changeName() {
    //   this.$store.commit('changeName', 'xyz111');
    // }
    changeInfo() {
      this.$store.commit(CHANGE_INFO, { name: 'Alice', age: 30 });
    }
  }
};
</script>

<script setup>
import { useStore } from 'vuex'
const store = useStore();
function changeName() {
  store.commit('changeName', 'xyz111');
}
</script>

<style scoped>
</style>