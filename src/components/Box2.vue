<template>
  <div style="background-color:cyan;width: 100px;height: 100px;">
    <input type="color" v-model="selectedColor">选择颜色
    <br>
    <button @click="sendData">发送数据</button>
  </div>
</template>

<script>
export default {
  name: "Box2",
  data(){
    return {
      selectedColor: "red"
    }
  },
  methods:{
    //定义一个函数，触发自定义事件
    sendData(){
      //使用this.
      this.$emit('ChildTOParent',this.selectedColor);
    }
  }
}
</script>



<style scoped>

</style>