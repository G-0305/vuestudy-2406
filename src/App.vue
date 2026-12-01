<!--.vue:单文件组件，一个vue文件就是一个组件-->
<!--组件模板-->
<template>
  <h3>使用vue-router管理vue组件</h3>

  <!--定义超接-->
  <router-link to="/main1">组件1</router-link>
  &nbsp;
  <router-link to="/main2">组件2</router-link>

  <br>
  <!--使用router—view定义路由窗口-->
  <router-view></router-view>


  <hr>
  <h1>你好,{{msg}}</h1>
  <!--使用组件-->
  <!--驼峰命名-->
  <!--  <MyFirst/>-->
  <!--短横线命名-->
  <my-first></my-first>
  <hr>
  <MySecond></MySecond>
  <hr>
  <VText/>
  <hr>
  <VHtml/>
  <hr>
  <VOn/>
  <hr>
  <VShow/>
  <hr>
  <VIf/>
  <hr>
  <VBind/>
  <hr>
  <VFor/>
  <hr>
  <VModel/>

  <hr>
  <Root1></Root1>
  <hr>
  <Root2></Root2>
  <hr>
  <Slot1></Slot1>
  <hr>
  <SlotLayout>
    的客户电话就飞了过来看隔离开关的开关
    <template v-slot:footer>
      的版权所有@zhangsan
    </template>
    <template v-slot:header>
      xxxx系统
    </template>
  </SlotLayout>

</template>


<!--组件对象-->
<script>
//导入外部组件
import MyFirst from "@/components/MyFirst.vue";
import VText from "@/components/VText.vue";
import VHtml from "@/components/VHtml.vue";
import VOn from "@/components/VOn.vue";
import VShow from "@/components/VShow.vue";
import VIf from "@/components/Vif.vue";
import VBind from "@/components/VBind.vue";
import VFor from "@/components/VFor.vue";
import VModel from "@/components/VModel.vue";
import Root1 from "@/components/Root1.vue";
import Root2 from "@/components/Root2.vue";
import Slot1 from "@/components/Slot1.vue";
//import SlotBotton from "@/components/SlotBotton.vue";
import SlotLayout from "@/components/SlotLayout.vue";
export default {
  //组件名称，如果不定义名称，组件名称默认为文件名称
  name: "App",
  //组件注册：局部注册，在当前组件里注册外部组件
  components: {
    SlotLayout,
    Slot1,
    Root1,
    // SlotBotton,
    MyFirst,VText,VHtml,
    VOn,VShow,VIf,VBind,
    VFor,VModel,Root2,
  },

  //数据属性
  data(){
    return {
      msg: 'hello'
    }
  }
  //方法属性
  //。。。。
}
</script>

<!--组件样式-->
<style scoped></style>