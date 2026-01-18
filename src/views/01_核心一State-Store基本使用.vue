<template>
  <div class="">
    <h2>{{ storeCount }}</h2>
    app
    <h2>{{ $store.state.count }}</h2>
    <button @click="Add">+</button>
  </div>
</template>

<script>
export default {
 computed: {
    storeCount() {
      return this.$store.state.count;
    }
 }  
};
</script>

<script setup>
import { useStore } from 'vuex'
const store = useStore();
function Add() {
  store.commit('increment')
}
// 修改可以成功,但是最好不要直接修改state数据
// function Add() {
//   store.state.count++
// }
</script>

<style scoped lang="scss">
</style>