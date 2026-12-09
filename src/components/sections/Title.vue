<script lang="ts" setup>
import { ElIcon } from 'element-plus'
import { Document, Notebook, Files } from '@element-plus/icons-vue'

// 标题
const title = 'Progressive 4D Gaussian Splatting for Dynamic Scene Rendering'
const title_color = '#000000'
const btn_color = '#444444'

// 顶部录用提示（可按实际录用会议/日期修改）
const news = '🔥 This paper has been accepted by AAAI 2027.'

// 强调信息（可按需修改，如 Poster / Oral / Highlight）
const emphases = [
  '🎉 [AAAI 2027]',
]

// 作者名单（与论文正文第一页完全一致）
const authors = [
  { name: 'Jiacong Chen', address_flag: '1,3*' },
  { name: 'Xipeng Fan', address_flag: '2*' },
  { name: 'Qingyu Mao', address_flag: '2' },
  { name: 'Shuai Liu', address_flag: '1,3' },
  { name: 'Xiandong Meng', address_flag: '4' },
  { name: 'Fanyang Meng', address_flag: '4' },
  { name: 'Youneng Bao', address_flag: '2†' },
  { name: 'Yongsheng Liang', address_flag: '1,2,3' },
]

// 单位名单
const addresses = [
  { address_flag: '1', name: 'College of Applied Technology, Shenzhen University' },
  { address_flag: '2', name: 'College of Electronics and Information Engineering, Shenzhen University' },
  { address_flag: '3', name: 'GuangDong Engineering Technology Research Center of Edge Intelligence, Shenzhen Technology University' },
  { address_flag: '4', name: 'Pengcheng Laboratory' },
]

// 共一和通讯说明
const con_and_corresponding_author = '*: These authors contributed equally.   †: Corresponding author.'

// 仅保留 Paper / Appendix / Code 三个快速跳转按钮（目前均先空出，准备好后填入 link 并将 disabled 改为 false）
const buttons = [
  {
    disabled: true,
    name: 'Paper',
    link: './docs/paper.pdf',
    component: Document,
  },
  {
    disabled: true,
    name: 'Appendix',
    link: './docs/appendix.pdf',
    component: Notebook,
  },
  {
    disabled: true,
    name: 'Code (Coming soon)',
    link: 'https://github.com/your-username/Prog4DGS',
    component: Files,
  },
]
</script>

<template>
  <div>
    <!-- 最新消息提示 -->
    <el-row justify="center">
      <el-col :span="24">
        <el-alert :title="news" type="success" :closable="false" />
      </el-col>
    </el-row>

    <!-- 论文标题 -->
    <el-row justify="center">
      <el-col :xs="24" :sm="22" :md="20" :lg="18" :xl="16">
        <h1 class="paper-title">
          <span :style="{ color: title_color }">{{ title }}</span>
        </h1>
      </el-col>
    </el-row>

    <!-- 作者名单 -->
    <el-row justify="center" class="author-row">
      <el-col :xs="24" :sm="22" :md="18" :lg="16" :xl="14" class="center-wrap">
        <el-button
          v-for="author in authors"
          :key="author.name"
          class="title-button"
          type="primary"
          text
        >
          <span class="author">
            {{ author.name }}<sup v-if="author.address_flag" class="name_sup">{{ author.address_flag }}</sup>
          </span>
        </el-button>
      </el-col>
    </el-row>

    <!-- 单位名单 -->
    <el-row justify="center" class="address-row">
      <el-col :xs="24" :sm="22" :md="18" :lg="16" :xl="14" class="center-wrap">
        <span
          v-for="address in addresses"
          :key="address.address_flag"
          class="address-item"
        >
          <sup class="address_sup">{{ address.address_flag }}</sup>{{ address.name }}
        </span>
      </el-col>
    </el-row>

    <!-- 共一和通讯提示 -->
    <el-row justify="center" class="con-cor">
      {{ con_and_corresponding_author }}
    </el-row>

    <!-- 会议强调信息 -->
    <el-row justify="center" class="emphasis" v-for="emphasis in emphases" :key="emphasis">
      {{ emphasis }}
    </el-row>

    <!-- 三个快速跳转按钮：Paper / Appendix / Code -->
    <el-row justify="center" style="margin: 16px 0 28px 0;">
      <el-col :span="20">
        <el-row justify="center">
          <template v-for="button in buttons" :key="button.name">
            <a
              v-if="!button.disabled"
              :href="button.link"
              target="_blank"
              rel="noopener"
              class="btn-link"
            >
              <el-button class="guidance-button" size="large" :color="btn_color" round>
                <el-icon :size="18"><component :is="button.component" /></el-icon>
                <span class="btn-text">{{ button.name }}</span>
              </el-button>
            </a>
            <span v-else class="btn-link">
              <el-button class="guidance-button" size="large" :color="btn_color" disabled round>
                <el-icon :size="18"><component :is="button.component" /></el-icon>
                <span class="btn-text">{{ button.name }}</span>
              </el-button>
            </span>
          </template>
        </el-row>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.paper-title {
  font-family: "MyFont", Verdana, sans-serif;
  letter-spacing: 1.5px;
  font-size: 40px;
  line-height: 1.25;
  margin: 30px 16px 20px 16px;
  text-align: center;
}

@media (max-width: 768px) {
  .paper-title {
    font-size: 28px;
  }
}

.center-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
}

.title-button {
  margin: 4px 2px;
}

.author {
  font-size: 20px;
  color: #2563eb;
}

.name_sup {
  color: #606266;
  margin-left: 2px;
  font-size: 13px;
}

.address-row {
  margin-top: 8px;
}

.address-item {
  font-size: 16px;
  color: #444444;
  margin: 4px 12px;
  text-align: center;
}

.address_sup {
  color: #606266;
  margin-right: 3px;
  font-size: 12px;
}

.con-cor {
  font-family: Arial, sans-serif;
  font-size: 14px;
  color: #606266;
  margin: 14px 0 8px 0;
  text-align: center;
}

.emphasis {
  color: chocolate;
  font-weight: bold;
  margin: 8px 0;
  font-size: 21px;
  text-align: center;
}

.btn-link {
  margin: 6px 8px;
  text-decoration: none;
  color: inherit;
}

.guidance-button {
  box-shadow: #d8d8d8 1px 1px 2px 1px;
}

.btn-text {
  font-size: 17px;
  margin-left: 6px;
  color: #ffffff;
}

a {
  text-decoration: none;
  color: inherit;
}

a:hover {
  color: inherit;
  border-bottom: none;
}
</style>
