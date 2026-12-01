<template>
<h3>{{count}}</h3>
</template>

<script setup>
 //组合式API：使用script（）函数组织代码
 //简化setup（）函数的写法
 //vue提供了一套组合式api
 //定义响应式数据
 import { ref,reactive } from 'vue';
 //ref（）接受一个基本类型，返回一个响应式对象
 let count = ref(0);
 //在js代码里面，，使用ref定义的响应式数据，需要.value引用
 count.value = 2;
 console.log(count.value);
 //reactive()接收一个对象,返回一个响应式对象
 let obj = reactive({
   a: 123,
   b:'abc',
   c:{
     c1:1,
     c2:2,
   },
   d:[1,2,3]
 });
 //在js里面，可以直接操作reactive定义的对象的属性
 obj.a = 345
 //但是不能直接操作对象
 //obj = {
 // 定义方法/函数
 function fn1(){
   console.log(count.value)
 }
 const fn2 = () => {
   console.log(obj.a)
 }
 //定义方法/函数
 //计算属性
 import {computed} from 'vue';
 let com1 = computed({
   get(){
     return count.value;
   },
   set(val){
     count.value = count.value;
   }
 })
 //监听属性
 import {watch} from 'vue'
 watch(count.value,(newvalue, oldValue) =>{

 });
 //生命周期钩子
import {onMounted} from "vue";
onMounted(() => {

})
 //props属性
 import {defineProps} from 'vue';
defineProps({
  color:{
    type:String,
  }
})

 //===============a功能的属性方法=================



 //============================================



 //不需要再return
</script>


<style scoped>

</style>