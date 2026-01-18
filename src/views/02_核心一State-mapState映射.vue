<template>
  <div class="">
    <!-- 在模版中直接使用多个状态 -->
    <!-- <h2>{{ $store.state.count }}</h2>
    <h2>{{ $store.state.name }}</h2>
    <h2>{{ $store.state.level }}</h2>
    <img :src="$store.state.avatorUrl" alt="Avatar"> -->

    <!-- 计算属性 数组写法 -->
    <!-- <h2>{{ count }}</h2>
    <h2>{{ name }}</h2>
    <h2>{{ level }}</h2>
    <img :src="avatorUrl" alt="Avatar"> -->

    <!-- 对象写法 为了解决命名冲突 -->
    <!-- <h2>{{ sName }}</h2>
    <h2>{{ sLevel }}</h2> -->

    <!-- 计算属性写法 -->
    <h2>{{ cName }}</h2>
    <h2>{{ cLevel }}</h2>

  </div>
</template>

<script>
import { mapState } from 'vuex';
export default {
  data() {
    return {
      // 有冲突
      // name: 'localname'
    }
  },
  computed: {
    // 也可以通过计算属性来使用状态,不过这样写比较繁琐
    // storeCount() {
    //   return this.$store.state.count;
    // },
    // storeName() {
    //   return this.$store.state.name;
    // },
    // storeLevel() {
    //   return this.$store.state.level;
    // }
    ...mapState([
      'count',
      'name',
      'level',
      'avatorUrl'
    ]),
    ...mapState({
      sName: state => state.name,
      sLevel: state => state.level
    })
  }
};
</script>

<script setup>
import { computed, toRefs } from 'vue';
import { mapState } from 'vuex'
import { useStore } from 'vuex'
// 拿到的是一个函数
// const { count, name, level } = mapState(['count', 'name', 'level'])

// const store = useStore();
// const cName = computed(name.bind({ $store: store }));
// const cLevel = computed(level.bind({ $store: store }));

// 用这种方式更简洁
const store = useStore();
const { name: cName, level: cLevel } = toRefs(store.state);
</script>

<style scoped>
</style>