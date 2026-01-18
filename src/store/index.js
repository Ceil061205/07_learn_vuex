import { createStore } from 'vuex'
import { CHANGE_INFO, CHANGE_NAME, INCREMENT } from './mutation_types'
import homeModules from './modules/home'
import counter from './modules/counter'

// vuex store里面的state数据是响应式的，可以直接在组件中使用
// 如果自己在组件中定义数据，不是响应式的
const store = createStore({
  state: () => ({
    count: 10,
    name: 'zhangsan',
    level: 18,
    avatorUrl: 'http://www.example.com/avatar.png',
    friends: [
      { id: 1, name: 'Alice', age: 25 },
      { id: 2, name: 'Bob', age: 30 },
      { id: 3, name: 'Charlie', age: 35 }
    ],
    // 把项目都要用到的数据都放在store的state中进行管理
    // banners: []
  }),
  // 类似于计算属性
  getters: {
    doubleCount(state) {
      return state.count * 2
    },
    totalAge(state) {
      return state.friends.reduce((preVal, item) => preVal + item.age, 0)
    },
    message(state, getters) {
      // 在getter里面可以访问到其他getters，类似于computed里面的计算属性嵌套使用
      return `Name: ${state.name}, Level: ${state.level}, Total Age: ${getters.totalAge}`
    },
    getFriendById(state) {
      // return state.friends.find(friend => friend.id === 2)
      // 返回一个函数，调用这个函数时传入id参数，返回对应的friend对象
      return function(id) {
        return state.friends.find(friend => friend.id === id)
      }
    }
  },
  // 类似于methods，用于改变state中的数据, 只能做同步操作，不能做异步操作(比如定时器，ajax请求等)
  mutations: {
    increment(state) {
      state.count++
    },
    changeName(state, payload) {
      state.name = payload
    },
    [CHANGE_INFO](state, payload) {
      state.name = payload.name
      state.level = payload.age
    },
    // changeBanner(state, payload) {
    //   state.banners = payload
    // }
  },
  // muations和actions区别: mutations是同步操作，actions可以做任意异步操作,action提交的是muations，而不是直接变更状态。
  // actions中的context和store实例具有相同的方法和属性，可以调用context.commit提交一个mutation，调用context.state获取state等
  actions: {
    incrementAction(context) {
      // console.log(context.commit);//用于提交mutation的方法
      // console.log(context.state);//当前仓库的状态对象
      // console.log(context.getters);//当前仓库的getter计算属性对象
      // console.log(context.dispatch);//用于提交action的方法

      context.commit('increment')
    },
    changeNameAction(context, payload) {
      // 第一个参数要写成字符串，如果要写成常量，需要用方括号括起来
      context.commit('changeName', payload)
      // console.log(payload);
    },
    // 异步函数自动返回一个promise对象
    // async fetchHomeMultiDataAction(context) {
    //   // fetch('https://api.example.com/home/multidata').then(res => {
    //   //   res.json().then(data => {
    //   //     console.log(data);
    //   //   })
    //   // })

    //   // return new Promise((resolve, reject) => {
    //   //   setTimeout(() => {
    //   //     console.log('模拟异步操作完成');
    //   //     resolve('异步操作完成')
    //   //   }, 1000)
    //   // })
      
    //   const res = await fetch('https://api.example.com/home/multidata')
    //   const data = await res.json()
    //   console.log(data);
    //   context.commit('changeBanners', data.data.bannerList)
    // }
  },
  modules: {
    home: homeModules,
    counter: counter
  }
})

export default store