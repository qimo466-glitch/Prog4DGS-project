<script>
export default {
  data() {
    return {
      // 论文正式发表/上线 arXiv 后，将下方数组取消注释并填入最终 BibTeX 即可自动启用一键复制
      bibtex: [
        // '@inproceedings{chen2027prog4dgs,',
        // '    title={Progressive 4D Gaussian Splatting for Dynamic Scene Rendering},',
        // '    author={Chen, Jiacong and Fan, Xipeng and Mao, Qingyu and Liu, Shuai and Meng, Xiandong and Meng, Fanyang and Bao, Youneng and Liang, Yongsheng},',
        // '    booktitle={...},',
        // '    year={2027}',
        // '}',
      ],
    }
  },
  methods: {
    async copyVal() {
      if (!this.bibtex.length) return
      const text = this.bibtex.join('\n')
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const oInput = document.createElement('textarea')
        oInput.value = text
        document.body.appendChild(oInput)
        oInput.select()
        document.execCommand('Copy')
        oInput.remove()
      }
      this.$message.success('Copy Successfully')
    },
  },
}
</script>

<template>
  <div>
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Citation</h1>
    </el-row>

    <el-row justify="center">
      <el-col
        class="bibtex"
        :class="{ 'is-clickable': bibtex.length > 0 }"
        :xs="24"
        :sm="20"
        :md="16"
        :lg="12"
        :xl="12"
        @click="copyVal"
      >
        <template v-if="bibtex.length">
          <div style="text-align: center; color: var(--el-text-color-secondary); margin-top: 18px;">
            🖱️ Click here to copy BibTeX.
          </div>
          <el-row>
            <el-scrollbar style="margin: 0px 20px 10px 20px; width: 100%;">
              <pre id="bibtex"><code v-for="b in bibtex" :key="b">{{ b }}<br /></code></pre>
            </el-scrollbar>
          </el-row>
        </template>
        <div v-else class="bibtex-empty">
          Coming soon.
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.bibtex {
  margin: 20px 0px;
  padding-top: 5px;
  box-shadow: var(--el-box-shadow-light);
  border-radius: 10px;
}

.bibtex.is-clickable {
  cursor: pointer;
}

.bibtex.is-clickable:hover {
  box-shadow: var(--el-box-shadow);
}

.bibtex-empty {
  text-align: center;
  color: var(--el-text-color-secondary);
  padding: 24px 16px 28px 16px;
  font-size: 15px;
}

pre {
  border: none;
  border-radius: 0px;
  padding: 10px;
  background: none;
}

pre code {
  font-size: 16px;
  background: #ffffff;
}
</style>
