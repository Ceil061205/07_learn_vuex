const counter = {
  namespaced: true,// 开启命名空间,防止命名冲突
  state: () => ({
    count: 99
  }),
  // 模块里面的mutations、getters、actions都被合并到全局的命名空间中,而state是独立的，不会被合并。
  mutations: {
    increment(state) {
      state.count++
    }
  },
  getters: {
    doubleCount(state, getters, rootState) {
      return state.count + rootState.count
    }
  },
  actions: {
    incrementAction({ commit }) {
      commit('increment')
    }
  }
}
export default counter