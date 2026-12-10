<script setup>
</script>

<template>
  <div>
    <!-- Quantitative Results -->
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Quantitative Results</h1>
    </el-row>

    <el-row justify="center">
      <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="12">
        <div class="image-container">
          <img
            :src="'./figures/fig3_rd_curves.png'"
            alt="Quantitative Results"
            class="responsive-img"
          />
        </div>
      </el-col>
    </el-row>

    <!-- Qualitative Results -->
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Qualitative Results</h1>
    </el-row>

    <el-row justify="center">
      <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="12">
        <div class="image-container">
          <img
            :src="'./figures/fig4_qualitative.png'"
            alt="Qualitative Results"
            class="responsive-img"
          />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.image-container {
  margin-top: 20px;
  text-align: center;
}

.responsive-img {
  width: 100%;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
}
</style>
