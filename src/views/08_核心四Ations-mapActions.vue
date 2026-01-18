<template>
  <div class="">
    <h2>{{ $store.state.count }}</h2>
    <button @click="incrementAction">+</button>
    <h2>{{ $store.state.name }}</h2>
    <button @click="changeNameAction('lisi')">Change Name</button>
  </div>
</template>

<script>
import { mapActions } from 'vuex';
export default {
  methods: {
    // actionBtnClick() {
    //   this.$store.dispatch('incrementAction');
    // },
    // changeName() {
    //   this.$store.dispatch('changeNameAction', 'lisi');
    // }
    // ...mapActions(['incrementAction', 'changeNameAction']),
  }
}
</script>

<script setup>
import { useStore, mapActions } from 'vuex'
const store = useStore();

const actions = mapActions(['incrementAction', 'changeNameAction']);
Object.keys(actions).forEach(key => {
  actions[key] = actions[key].bind({ $store: store });
});
const { incrementAction, changeNameAction } = actions;
</script>

<style scoped>
</style>