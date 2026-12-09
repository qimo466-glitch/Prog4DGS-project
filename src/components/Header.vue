<script lang="ts" setup>
import { ElIcon } from 'element-plus'
import { HomeFilled, SuccessFilled } from '@element-plus/icons-vue'

// 个人/课题组 GitHub 主页链接（按需修改为你的 GitHub 主页）
const home = {
  name: 'GitHub',
  link: 'https://github.com/',
}

// 项目主页标题
const logo = {
  name: 'Prog4DGS',
  link: '#top',
}
</script>

<template>
  <el-affix :offset="0" :style="{ width: '100%' }">
    <el-menu
      default-active="1"
      class="el-menu-demo"
      mode="horizontal"
      :ellipsis="false"
    >
      <el-menu-item index="0">
        <el-icon :size="18"><HomeFilled /></el-icon>
        <a :href="home.link" target="_blank" rel="noopener">{{ home.name }}</a>
      </el-menu-item>

      <el-menu-item index="1">
        <el-icon :size="18"><SuccessFilled /></el-icon>
        <a :href="logo.link">{{ logo.name }}</a>
      </el-menu-item>
    </el-menu>
  </el-affix>
</template>

<style>
.el-menu {
  background: none;
}

.el-affix--fixed {
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
  background-image: radial-gradient(#ffffffca 1px, #ffffff 1px);
  background-size: 3px 3px;
}

.el-header {
  --el-header-height: 50px;
}
</style>

<style scoped>
.el-menu--horizontal > .el-menu-item:nth-child(2) {
  margin-right: auto;
}

.el-menu--horizontal {
  --el-menu-horizontal-height: 50px;
}

a:hover {
  color: inherit;
  border-bottom: none;
}

a {
  text-decoration: none;
  color: inherit;
}
</style>
