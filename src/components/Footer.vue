<script lang="ts" setup>
const links = {
  Nerfies: 'https://github.com/nerfies/nerfies.github.io',
  Vue: 'https://vuejs.org/',
  Vite: 'https://vitejs.dev/',
  ElementPlus: 'https://element-plus.org/',
  template: 'https://github.com/JunyaoHu/academic-project-page-template-vue',
}
</script>

<template>
  <div class="bg">
    <el-row justify="center">
      <p class="footer">
        This website is adapted from
        <a :href="links.template" target="_blank" rel="noopener">academic-project-page-template-vue</a>
        (inspired by <a :href="links.Nerfies" target="_blank" rel="noopener">Nerfies</a>),<br />
        powered by
        <a :href="links.Vue" target="_blank" rel="noopener">Vue</a>,
        <a :href="links.Vite" target="_blank" rel="noopener">Vite</a>, and
        <a :href="links.ElementPlus" target="_blank" rel="noopener">Element Plus</a>.
      </p>
    </el-row>
  </div>
</template>

<style scoped>
.bg {
  background-color: rgb(235, 235, 235);
  margin-top: 40px;
}

.footer {
  text-align: center;
  margin: 20px;
  font-size: 14px;
  color: #4b5563;
}
</style>
