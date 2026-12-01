<template>
  <div :style="{background: color,width:'100px',height:'100px'}">
    自组件
  </div>
</template>

<script>
export default {
  name: "Box1",
  //props相当于组件的形参
  props: {
    //定义一个props属性
    color: {
      type: String,//color这个变量值的类型
      required: false,//是否必须要传递值
      validate: (value) => {
        //自定义校验规则
        return true
      },
      default(){
        return "red"
      }
    }
  }
}
</script>



<style scoped>

</style>