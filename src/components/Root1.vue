<template>
  <h3>
    父组件传值给子组件：props属性
  </h3>
  <div style="background-color:cyan;
   width: 200px;height: 200px;">
    <input type="color" v-model="selectedColor">选择颜色
    <br>

    <Box1 :color="selectedColor"></Box1>
  </div>
</template>

<script>
import Box1 from "@/components/Box1.vue";
export default {
  name: "Root1",
  components: {
    Box1,
  },
  data(){
    return{
      selectedColor:"green"
    }
  }
}
</script>


<style scoped>

</style>