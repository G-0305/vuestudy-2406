<template>
  <h3>匿名插槽：每个组件只有一个匿名插槽</h3>
  <h4>没有传数据，用插槽默认值</h4>
  <SoltBotton></SoltBotton>
  <h4>传数据</h4>
  <SoltBotton>保存</SoltBotton>
</template>

<script>
import SoltBotton from "@/components/SoltBotton.vue";
export default {
  name: "Slot1",
  components: {
    SoltBotton
  }
}
</script>



<style scoped>

</style>