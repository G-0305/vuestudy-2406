//导入createAPP函数
import { createApp } from 'vue'
//导入自定义组件
import App from './App.vue'
import MySecond from "@/components/MySecond.vue";

//导入自定义路由对象
import router from "./router/router.js";

//创建vue实例
//createApp()接收一个vue组件
//vue组件包含三个部分
//第一部分组件模板：<tamplate></tamplate>
//2组件对象：<script>{}</script>
//3.css:<style></style>
//createApp函数接收一个vue组件对象
const myapp = createApp(App)
//组件注册的方式：全局注册--.把组件注册到Vue实例里
//全局注册的组件可以在任意位置使用
myapp.component('MySecond', MySecond)
//注册路由对象
myapp.use(router)

//把vue实例挂载到div容器
myapp.mount('#app')