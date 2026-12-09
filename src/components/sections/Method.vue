<script setup>
</script>

<template>
  <div>
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Method Overview</h1>
    </el-row>

    <el-row justify="center">
      <el-col :xs="24" :sm="22" :md="18" :lg="14" :xl="12">
        <div class="image-container">
          <img
            :src="'./figures/fig2_pipeline.png'"
            alt="Overview of the proposed Prog4DGS pipeline"
            class="responsive-img"
          />
          <p class="caption">
            <strong>Overview of the proposed Prog4DGS pipeline.</strong>
            Given a pretrained dynamic Gaussian model, Prog4DGS first estimates spatio-temporal Gaussian importance
            and constructs a progressive hierarchy with a compact base layer and successive enhancement layers.
            Stochastic level distillation refines early decoded levels by aligning them with the complete Gaussian model,
            and progressive Gaussian layer compression compacts each layer for efficient progressive transmission.
          </p>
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
  height: auto;
  object-fit: contain;
  border-radius: 8px;
}

.caption {
  margin-top: 12px;
  font-size: 14.5px;
  color: #4b5563;
  text-align: justify;
  line-height: 1.65;
}
</style>
