<template>
  <div class="">
    <template v-for="items in $store.state.banners" :key="items.id">
      <!-- <h2>{{ items }}</h2> -->
    </template>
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
// 告诉vuex发起网络请求
const store = useStore();
// 这样可以知道数据请求完成了
store.dispatch('fetchHomeMultiDataAction').then(() => {
  console.log('数据请求完成');
});
</script>

<style scoped>
</style>