<template>
  <h3>具名插槽：有名字的插槽，通过名字把数据放到指定位置</h3>
  <header style="background-color: cyan">
    <slot name="header"></slot>
  </header>
  <main style="background-color: darkmagenta">
    <slot></slot>
  </main>
  <footer style="background-color: orange">
    <slot name="footer"></slot>
  </footer>
</template>

<script>
export default {
  name: "SlotLayout"
}
</script>



<style scoped>

</style>