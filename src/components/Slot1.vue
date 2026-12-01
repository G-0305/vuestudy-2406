<template>
  <h3>匿名插槽：每个组件只有一个匿名插槽</h3>
  <h4>没有传数据，用插槽默认值</h4>
  <SlotBotton></SlotBotton>
  <h4>传数据</h4>
  <SlotBotton>保存</SlotBotton>
</template>

<script>
import SlotBotton from "@/components/SlotBotton.vue";
export default {
  name: "Slot1",
  components: {
    SlotBotton
  }
}
</script>



<style scoped>

</style>