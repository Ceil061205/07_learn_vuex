// 把一个页面相关的数据和操作放在一个模块中进行管理，便于管理

export default {
  namespaced: true,
  state: () => ({
    // 把项目都要用到的数据都放在store的state中进行管理
    banners: []
  }),
  mutations: {
    changeBanner(state, payload) {
      state.banners = payload
    }
  },
  actions: {
    async fetchHomeMultiDataAction(context) {
      const res = await fetch('https://api.example.com/home/multidata')
      const data = await res.json()
      console.log(data);
      context.commit('changeBanner', data.data.bannerList)
    }
  }
}