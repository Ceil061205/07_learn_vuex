<template>
  <div class="">
    <h2>{{ $store.state.name }}</h2>
    <button @click="changeName('xyz111')">Change Name</button>

    <h2>{{ $store.state.count }}</h2>
    <button @click="increment">+</button>

    <h2>{{ $store.state.level }}</h2>
    <button @click="changeInfo({ name: 'Alice', age: 30 })">Change Info</button>
  </div>
</template>

<!-- <script>
import { mapMutations } from 'vuex';
import { CHANGE_INFO } from '../store/mutation_types'
export default {
  methods: {
    ...mapMutations(['increment', 'changeName', CHANGE_INFO])
  }
}
</script> -->

<script setup>
import { CHANGE_INFO } from '../store/mutation_types'
import { mapMutations, useStore } from 'vuex'

const mutations = mapMutations(['increment', 'changeName', CHANGE_INFO]);
const store = useStore();
Object.keys(mutations).forEach(key => {
  mutations[key] = mutations[key].bind({ $store: store });
});
const { increment, changeName, changeInfo } = mutations;
</script>

<style scoped>
</style>