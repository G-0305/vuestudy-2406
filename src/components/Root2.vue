<template>
  <h3>子组件传值给父组件：监听自定义事件</h3>
  <div :style="{background: color,width:'200px',height:'200px'}">
    <Box2 @child-to-parent="getData"></Box2>
  </div>
</template>

<script>
import Box2 from "@/components/Box2.vue";
export default {
  name: "Root2",
  components: {
    Box2
  },
  data() {
    return {
      color: "red",
    }
  },
  methods:{
    //定义一个回调函数，绑定自定义事件，接收子组件传递过来的事件
    getData(val){
      this.color = val
    }
  }
}
</script>



<style scoped>

</style>