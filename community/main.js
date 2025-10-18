import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import { setupErrorHandler } from './utils/errorHandler'

export function createApp() {
  const app = createSSRApp(App)
  
  // 设置全局错误处理
  setupErrorHandler()
  
  return {
    app
  }
}
// #endif