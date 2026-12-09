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
      <el-col :xs="24" :sm="22" :md="18" :lg="14" :xl="12">
        <div class="image-container">
          <img
            :src="'./figures/fig3_rd_curves.png'"
            alt="Rate-distortion curves on N3DV, MeetRoom, and D-NeRF"
            class="responsive-img"
          />
          <p class="caption">
            <strong>Rate-distortion curves on N3DV, MeetRoom, and D-NeRF.</strong>
            Solid curves denote Prog4DGS results obtained by progressively decoding successive levels from a single
            compressed model, achieving substantial storage reduction (up to 70×–130× vs. uncompressed sources) while
            preserving competitive rendering quality across operating points.
          </p>
        </div>
      </el-col>
    </el-row>

    <!-- Qualitative Results -->
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Qualitative Results</h1>
    </el-row>

    <el-row justify="center">
      <el-col :xs="24" :sm="22" :md="18" :lg="14" :xl="12">
        <div class="image-container">
          <img
            :src="'./figures/fig4_qualitative.png'"
            alt="Qualitative comparison on N3DV and MeetRoom"
            class="responsive-img"
          />
          <p class="caption">
            <strong>Qualitative comparison on N3DV and MeetRoom.</strong>
            Under matched Gaussian budgets, Prog4DGS Level 0 preserves sharper structures and dynamic details than
            independently trained compact 3D-4DGS baselines while requiring ~7× less storage, and decoding enhancement
            layers up to Level 7 further recovers fine visual fidelity.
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
