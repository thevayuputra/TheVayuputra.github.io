<template>
  <div class="footer">
    <div class="footer-inner">
      <div class="left">The Vayuputra · Games in your pocket</div>
      <div class="right">
        Reach me at
        <a href="mailto:vayuputra.developer@gmail.com">vayuputra.developer@gmail.com</a>
        or
        <router-link to="/contact">Contact Me</router-link>
        ·
        <router-link to="/privacy-policy">Privacy Policy</router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">

import { defineComponent } from "vue";

export default defineComponent({
  name: "AppFooter"
});

</script>

<style scoped lang="less">

@import '../css/variables.less';

.footer {
  background: @accentDark;
  width: 100%;
  font-size: 0.85em;
  color: #ffffff;
  margin-top: 60px;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.left, .right {
  padding-top: 10px;
  text-align: center;
  opacity: 0.9;
}

.right a {
  color: #ffffff;
  opacity: 0.9;
}
.right a:hover {
  opacity: 1;
}

@media only screen and (min-width: 620px){

  .footer-inner {
    padding: 20px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .left, .right {
    padding: 0;
    text-align: left;
  }
}
</style>
