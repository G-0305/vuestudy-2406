//导入vue-router的函数
import {createRouter,createWebHistory} from "vue-router";
import Main2 from "@/components/Main2.vue";
import Main1 from "@/components/Main1.vue";
//创建路由对象
const router = createRouter(
    {history: createWebHistory(),
        //定义路由表：定义url地址与vue组件之间的关系
        routes:[
            //路由
            {
                path:'/main1',
                component:Main1,
            },
            {
                path:'/main2',
                component:Main2,
            }
        ]

})
export default router;