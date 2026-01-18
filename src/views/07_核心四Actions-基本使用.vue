<template>
  <div class="">
    <h2>{{ $store.state.count }}</h2>
    <button @click="actionBtnClick">+</button>
    <h2>{{ $store.state.name }}</h2>
    <button @click="changeName">Change Name</button>
  </div>
</template>

<script>
export default {
  methods: {
    actionBtnClick() {
      this.$store.dispatch('incrementAction');
    },
    changeName() {
      this.$store.dispatch('changeNameAction', 'lisi');
    }
  }
}
</script>

<script setup>
import { useStore } from 'vuex'
const store = useStore();
function actionBtnClick() {
  store.dispatch('incrementAction');
}
function changeName() {
  store.dispatch('changeNameAction', 'lisi');
}

</script>

<style scoped>
</style>