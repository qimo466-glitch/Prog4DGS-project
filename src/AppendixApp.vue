<script lang="ts" setup>
import { ref } from 'vue'
import { ElIcon } from 'element-plus'
import { Back, Document, Download, Reading } from '@element-plus/icons-vue'
import Footer from './components/Footer.vue'
import {
  authors,
  addresses,
  table1N3DV,
  table2MeetRoom,
  table3DNeRF,
  table4LongSeq,
  table5Radius,
  table5Opacity,
  table5Visibility,
  table6SpatialWeight,
  table7KDWeight,
  table8Morton,
  table9Vs4DGCPro,
  table10Runtime,
  algorithms,
  references,
} from './data/appendixData.js'

const viewMode = ref<'web' | 'pdf'>('web')
const rowClassName = ({ row }: { row: { ours?: boolean } }) => (row.ours ? 'ours-row' : '')

const navLinks = [
  { label: 'A. Setup', href: '#sec-a' },
  { label: 'B. Results', href: '#sec-b' },
  { label: 'C. Ablations', href: '#sec-c' },
  { label: 'D. Analyses', href: '#sec-d' },
  { label: 'E. Qualitative', href: '#sec-e' },
  { label: 'References', href: '#sec-refs' },
]
</script>

<template>
  <div id="top" class="appendix-root">
    <!-- Sticky Top Bar -->
    <el-affix :offset="0" :style="{ width: '100%' }">
      <div class="top-bar">
        <div class="top-bar-inner">
          <a href="./index.html" class="back-link">
            <el-icon :size="16"><Back /></el-icon>
            <span>Back to Project Page</span>
          </a>

          <nav v-if="viewMode === 'web'" class="section-nav">
            <a v-for="item in navLinks" :key="item.href" :href="item.href" class="nav-anchor">
              {{ item.label }}
            </a>
          </nav>

          <div class="top-actions">
            <a href="./docs/appendix.pdf" target="_blank" rel="noopener" class="action-anchor">
              <el-button size="small" plain>
                <el-icon><Document /></el-icon>
                <span style="margin-left: 4px;">Open PDF</span>
              </el-button>
            </a>
            <a href="./docs/appendix.pdf" download="Prog4DGS_Appendix.pdf" class="action-anchor">
              <el-button size="small" type="primary">
                <el-icon><Download /></el-icon>
                <span style="margin-left: 4px;">Download PDF</span>
              </el-button>
            </a>
          </div>
        </div>
      </div>
    </el-affix>

    <!-- Header / Hero -->
    <div class="hero">
      <div class="hero-inner">
        <div class="badge-wrap">
          <span class="appendix-badge">Supplementary Material · Appendix</span>
        </div>
        <h1 class="paper-title">Progressive 4D Gaussian Splatting for Dynamic Scene Rendering</h1>

        <div class="authors-wrap">
          <span v-for="a in authors" :key="a.name" class="author-item">
            {{ a.name }}<sup>{{ a.flag }}</sup>
          </span>
        </div>
        <div class="addresses-wrap">
          <span v-for="addr in addresses" :key="addr.flag" class="address-item">
            <sup>{{ addr.flag }}</sup>{{ addr.name }}
          </span>
        </div>
        <p class="footnote">*: These authors contributed equally. &nbsp;&nbsp; †: Corresponding author.</p>

        <!-- Dual-Mode Switcher -->
        <div class="mode-bar">
          <el-radio-group v-model="viewMode" size="large">
            <el-radio-button value="web">
              <el-icon style="vertical-align: -2px; margin-right: 5px;"><Reading /></el-icon>
              Web Version (HTML)
            </el-radio-button>
            <el-radio-button value="pdf">
              <el-icon style="vertical-align: -2px; margin-right: 5px;"><Document /></el-icon>
              Original PDF Reader
            </el-radio-button>
          </el-radio-group>
        </div>
      </div>
    </div>

    <!-- Mode 1: Original PDF Embedded Reader -->
    <div v-if="viewMode === 'pdf'" class="pdf-section">
      <div class="container">
        <div class="pdf-toolbar">
          <span>Viewing original compiled <code>Appendix.pdf</code> (11 pages).</span>
          <div class="pdf-toolbar-btns">
            <a href="./docs/appendix.pdf" target="_blank" rel="noopener">
              <el-button size="small" plain>Open in New Tab</el-button>
            </a>
            <a href="./docs/appendix.pdf" download="Prog4DGS_Appendix.pdf">
              <el-button size="small" type="primary">Download PDF</el-button>
            </a>
          </div>
        </div>
        <iframe
          src="./docs/appendix.pdf"
          class="pdf-frame"
          title="Prog4DGS Appendix PDF"
        />
      </div>
    </div>

    <!-- Mode 2: Full Formatted Web Appendix -->
    <main v-else class="container web-content">
      <!-- Intro -->
      <section class="paper-section intro-box">
        <p>
          This Appendix provides additional implementation and evaluation details for <strong>Prog4DGS</strong>.
          We first describe the datasets, metrics, preprocessing protocols, and training settings used in the experiments (Section A).
          We then present extended quantitative results on N3DV, MeetRoom, D-NeRF, and the 40-second long-sequence setting (Section B).
          We further provide additional ablation studies for spatio-temporal importance-guided layering, stochastic level distillation,
          and progressive Gaussian layer compression, including the hyper-parameter sensitivity analyses used to determine the default configuration (Section C).
          We also present per-level decoding latency breakdowns, controlled progressive baseline and 4DGCPro comparisons on N3DV,
          distillation weight sensitivity, an independent Level-7 teacher comparison, and per-stage conversion runtimes (Section D).
          The appendix concludes with additional qualitative comparisons (Section E).
        </p>
      </section>

      <!-- Section A -->
      <section id="sec-a" class="paper-section">
        <h2>A &nbsp; Additional Experimental Setup</h2>

        <h3>A.1 Datasets and Metrics</h3>
        <p>
          <strong>Benchmarks and evaluation splits.</strong> We evaluate Prog4DGS on real-world N3DV and MeetRoom videos and synthetic D-NeRF scenes.
          On N3DV and MeetRoom, Prog4DGS compresses source representations from 3D-4DGS (Oh et al. 2025), Real-4DGS (Yang et al. 2024),
          and Ex4DGS (Lee et al. 2024a); on D-NeRF, it uses Real-4DGS as the source. We follow each source method's preprocessing and evaluation
          split whenever applicable. N3DV uses six 10-second, 300-frame sequences at <code>1352 × 1014</code> resolution with the middle-view camera
          held out for testing; Ex4DGS uses the same scenes and held-out view under its per-camera setting. MeetRoom uses three 10-second, 300-frame
          sequences at <code>1280 × 720</code> resolution with the middle viewpoint reserved for testing. D-NeRF follows the official splits on eight
          <code>800 × 800</code> scenes, with 20 test frames per scene.
        </p>
        <p>
          <strong>Long-sequence setting and metrics.</strong> To evaluate long-sequence scalability, we use a 40-second <code>flame_salmon</code>
          sequence with 1,200 frames at <code>1352 × 1014</code> resolution and the same middle-view test split as N3DV. The source 3D-4DGS model is
          trained for 20,000 iterations over the full sequence, with densification temporal-gradient threshold <code>5 × 10⁻⁶</code> and temporal scale
          threshold <code>6.0</code>. Prog4DGS then uses the default hierarchy, distillation, learning-rate schedule, and layer-adaptive quantization
          settings. We report PSNR, SSIM, LPIPS, model size including decoder side information, and FPS averaged over per-frame render timings.
        </p>

        <h3>A.2 Implementation Details</h3>
        <p>
          <strong>Source-model preparation.</strong> 3D-4DGS is trained for 6,000 iterations on N3DV, 8,000 iterations on MeetRoom
          <code>discussion</code> and <code>vrheadset</code>, and 10,000 iterations on MeetRoom <code>trimming</code>. For Ex4DGS, we use the
          iteration-40,000 models and convert its native static and explicit motion parameters into the static/dynamic parameterization used by Prog4DGS.
        </p>
        <p>
          <strong>Progressive optimization.</strong> Given a source representation with <em>N</em> Gaussians, Prog4DGS builds <code>L = 8</code>
          progressive levels with base-layer size <code>n₀ = 0.1N</code>, using spatio-temporal importance-guided layering weights of
          <code>0.5</code>, <code>0.25</code>, and <code>0.25</code> for coverage (visibility), projected radius, and opacity. Stochastic level
          distillation optimizes Levels 0–7 with <code>λ_kd = 0.5</code> after an 800-iteration warm-up. The default setting uses 10,000 iterations
          and batch size 4, except for Real-4DGS on MeetRoom with batch size 1 and D-NeRF with 4,000 iterations and batch size 4. Learning rates are
          <code>10⁻⁵</code> for position and scaling, <code>2 × 10⁻⁴</code> for features, <code>2 × 10⁻²</code> for opacity, and
          <code>5 × 10⁻⁴</code> for rotation, with decay rate 0.1 starting at iteration 3,000.
        </p>
        <p>
          <strong>Layer-adaptive coding.</strong> Layer-adaptive quantization follows the progressive hierarchy. Level 0 is stored in <code>FP16</code>.
          Levels 1–3 keep geometry- and motion-related parameters in <code>FP16</code> and quantize opacity and SH appearance features to <code>INT8</code>.
          Levels 4–7 additionally quantize rotations, scales, and DC SH features to <code>INT8</code>. The remaining SH coefficients are encoded by
          K-means vector quantization with <code>K_c = 128</code> codewords. The serialized progressive layers are entropy-coded with <code>LZMA</code>.
        </p>
      </section>

      <!-- Section B -->
      <section id="sec-b" class="paper-section">
        <h2>B &nbsp; Additional Quantitative Results</h2>
        <p>
          <strong>Baselines.</strong> Tables 1–4 provide the complete rate–distortion results corresponding to the main paper and organize the
          evaluation by dataset. For each Prog4DGS stream, we report Level 0, Level 2, and Level 7 as low-, intermediate-, and high-rate decoded
          models from a single progressive representation.
        </p>

        <!-- Table 1 -->
        <div class="table-block">
          <el-table :data="table1N3DV" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR ↑" align="center" width="95" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="95" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="95" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="110" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="90" />
          </el-table>
          <p class="caption">
            <strong>Table 1: Main results on N3DV.</strong> Each Ours group reports Level 0, Level 2, and Level 7 decoded from one progressive stream
            for the corresponding source representation.
          </p>
        </div>

        <p>
          <strong>N3DV.</strong> Prog4DGS consistently provides multiple rate–quality operating points from a single progressive stream.
          The Real-4DGS stream reaches <strong>32.85 dB at 53.1 MB</strong> at Level 7, compared with 32.94 dB and 3,750.0 MB for the source Real-4DGS
          model. The 3D-4DGS and Ex4DGS streams recover source-level PSNR with 30.7 MB and 34.9 MB at Level 7, while Level 2 already provides
          intermediate operating points with 32.13 dB and 31.70 dB.
        </p>

        <!-- Table 2 -->
        <div class="table-block">
          <el-table :data="table2MeetRoom" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR ↑" align="center" width="105" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="105" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="120" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="95" />
          </el-table>
          <p class="caption">
            <strong>Table 2: Main results on MeetRoom.</strong> Each Ours group reports Level 0, Level 2, and Level 7 decoded from one progressive
            stream for the corresponding source representation.
          </p>
        </div>

        <p>
          <strong>MeetRoom.</strong> Prog4DGS applied to Real-4DGS reaches <strong>28.38 dB and 0.928 SSIM at 93.4 MB</strong>, while the source
          Real-4DGS model uses 12,310.0 MB. Level 2 already reaches 28.25 dB at 36.0 MB, close to source quality and higher than reported compact
          baselines in PSNR. For the more compact Ex4DGS source, Prog4DGS still provides a 6.0 MB Level-2 model and a 19.5 MB Level-7 model.
        </p>

        <!-- Table 3 & Table 4 -->
        <div class="table-block">
          <el-table :data="table3DNeRF" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR ↑" align="center" width="95" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="95" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="95" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="110" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="90" />
          </el-table>
          <p class="caption">
            <strong>Table 3: Main results on D-NeRF.</strong> Prog4DGS is applied to the Real-4DGS source representation; Ours rows correspond to
            Level 0, Level 2, and Level 7 decoded from one stream.
          </p>
        </div>

        <div class="table-block">
          <el-table :data="table4LongSeq" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR ↑" align="center" width="95" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="95" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="95" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="110" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="90" />
          </el-table>
          <p class="caption">
            <strong>Table 4: Main results on the 40-second <code>flame_salmon</code> sequence (1,200 frames).</strong> Ours rows correspond to
            Level 0, Level 2, and Level 7 decoded from one progressive 3D-4DGS stream.
          </p>
        </div>

        <p>
          <strong>D-NeRF and long-sequence results.</strong> On D-NeRF, Level 7 matches the Real-4DGS source (34.09 dB at 8.7 MB vs. 34.08 dB at
          350.0 MB), while Level 2 achieves 33.39 dB at 3.6 MB and the highest FPS (1,408 FPS). On the 40-second <code>flame_salmon</code> sequence,
          Level 7 reaches 29.19 dB and 0.121 LPIPS at 128.4 MB compared with 29.00 dB and 2,764.8 MB for the source 3D-4DGS model.
        </p>
      </section>

      <!-- Section C -->
      <section id="sec-c" class="paper-section">
        <h2>C &nbsp; Additional Ablation Studies</h2>
        <p>
          This section provides finer-grained analyses of the design choices in spatio-temporal importance-guided layering, stochastic level
          distillation, and progressive Gaussian layer compression. Unless otherwise specified, all ablations follow the N3DV / 3D-4DGS setting.
        </p>

        <h3>C.1 Spatio-Temporal Importance-Guided Layering</h3>
        <div class="alg-box">
          <div class="alg-title">Algorithm 1: Spatio-Temporal Importance-Guided Layering</div>
          <pre><code>{{ algorithms.alg1 }}</code></pre>
        </div>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig1_ablations.png'" alt="Appendix Figure 1: Ablation curves on N3DV" class="fig-img" />
          <p class="caption">
            <strong>Figure 1: Ablation curves on N3DV.</strong> (a) Comparison of hierarchy construction strategies.
            (b) Ablation of the number of progressive levels <em>L</em>. (c) Layer-wise compression sensitivity, reported as ΔPSNR relative to the
            all-FP16 reference under high-compression variants applied to different layer groups.
          </p>
        </div>

        <p>
          <strong>Hierarchy construction strategy &amp; number of levels.</strong> Fig. 1(a) shows that Prog4DGS provides a smoother and higher
          rate–quality trajectory than both independently trained single-rate 3D-4DGS models and sequential frozen progressive training. Fig. 1(b)
          confirms that <code>L = 8</code> balances rate granularity and reconstruction quality better than <code>L = 4</code> (too coarse) or
          <code>L = 12, 16</code> (weaker early decodes).
        </p>

        <!-- Table 5 -->
        <div class="table-block">
          <el-row :gutter="14">
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Radius γ_r, (γ_α, β) = (0.25, 0.50)</div>
              <el-table :data="table5Radius" size="small" border>
                <el-table-column prop="level" label="Level" width="70" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.10" align="center" />
                <el-table-column prop="v2" label="0.15" align="center" />
                <el-table-column prop="v3" label="0.25*" align="center" />
                <el-table-column prop="v4" label="0.40" align="center" />
              </el-table>
            </el-col>
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Opacity γ_α, (γ_r, β) = (0.25, 0.50)</div>
              <el-table :data="table5Opacity" size="small" border>
                <el-table-column prop="level" label="Level" width="70" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.10" align="center" />
                <el-table-column prop="v2" label="0.15" align="center" />
                <el-table-column prop="v3" label="0.25*" align="center" />
                <el-table-column prop="v4" label="0.35" align="center" />
              </el-table>
            </el-col>
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Visibility β, (γ_r, γ_α) = (0.25, 0.25)</div>
              <el-table :data="table5Visibility" size="small" border>
                <el-table-column prop="level" label="Level" width="70" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.25" align="center" />
                <el-table-column prop="v2" label="0.50*" align="center" />
                <el-table-column prop="v3" label="0.75" align="center" />
                <el-table-column prop="v4" label="1.00" align="center" />
              </el-table>
            </el-col>
          </el-row>
          <p class="caption">
            <strong>Table 5: Rendering-aware factor weight sensitivity analysis on N3DV (PSNR).</strong> Default configuration
            <code>(γ_r, γ_α, β) = (0.25, 0.25, 0.50)</code> is marked with <code>*</code>.
          </p>
        </div>

        <!-- Table 6 -->
        <div class="table-block">
          <el-table :data="table6SpatialWeight" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="val" label="λ_μ" min-width="115" fixed />
            <el-table-column v-for="i in 8" :key="i" :prop="'l' + (i - 1)" :label="'L' + (i - 1)" align="center" />
          </el-table>
          <p class="caption">
            <strong>Table 6: Spatial-gradient weight sensitivity analysis for importance scoring on N3DV (PSNR).</strong>
            Columns L0–L7 correspond to decoded levels 0–7.
          </p>
        </div>

        <h3>C.2 Stochastic Level Distillation</h3>
        <div class="alg-box">
          <div class="alg-title">Algorithm 2: Stochastic Level Distillation</div>
          <pre><code>{{ algorithms.alg2 }}</code></pre>
        </div>

        <div class="table-block">
          <el-table :data="table7KDWeight" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="val" label="λ_kd" min-width="115" fixed />
            <el-table-column v-for="i in 8" :key="i" :prop="'l' + (i - 1)" :label="'L' + (i - 1)" align="center" />
          </el-table>
          <p class="caption">
            <strong>Table 7: KD weight sensitivity analysis in stochastic level distillation on N3DV (PSNR).</strong>
            <code>λ_kd = 0.50</code> balances teacher-guided rendering consistency with direct ground-truth supervision.
          </p>
        </div>

        <h3>C.3 Progressive Gaussian Layer Compression</h3>
        <div class="alg-box">
          <div class="alg-title">Algorithm 3: Progressive Gaussian Layer Compression</div>
          <pre><code>{{ algorithms.alg3 }}</code></pre>
        </div>

        <p>
          <strong>Layer compression sensitivity &amp; Morton reordering.</strong> Fig. 1(c) shows that compressing the base layer introduces
          persistent error propagation across all subsequent levels, justifying conservative precision for base/early layers and stronger
          compression for later refinement layers. Table 8 isolates Morton reordering: it preserves PSNR (≤ 0.01 dB variation) while shrinking
          the cumulative bitstream by 2.0% at Level 0 up to <strong>6.5% at Level 7</strong> (32.79 MB → 30.67 MB).
        </p>

        <div class="table-block">
          <el-table :data="table8Morton" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="metric" label="Metric" width="110" fixed />
            <el-table-column prop="setting" label="Setting" width="105" />
            <el-table-column v-for="i in 8" :key="i" :prop="'l' + (i - 1)" :label="'L' + (i - 1)" align="center" />
          </el-table>
          <p class="caption">
            <strong>Table 8: Ablation of Morton reordering on N3DV.</strong> Size reduction is computed relative to the setting without Morton reordering.
          </p>
        </div>
      </section>

      <!-- Section D -->
      <section id="sec-d" class="paper-section">
        <h2>D &nbsp; Additional Empirical Analyses</h2>
        <p>
          Unless otherwise noted, model sizes, PSNR, LPIPS, and per-stage training times report six-scene N3DV means, while per-level decoding
          latencies report six-scene medians on a single NVIDIA A10 GPU.
        </p>

        <h3>D.1 Progressive Decoding Latency Breakdown</h3>
        <div class="figure-block narrow-fig">
          <img :src="'./figures/appendix/app_fig2_ttff.png'" alt="Appendix Figure 2: Per-level 100 Mbps TTFF breakdown" class="fig-img" />
          <p class="caption">
            <strong>Figure 2: Per-level 100 Mbps TTFF breakdown on 3D-4DGS across Levels 0–7 (N3DV six-scene median)</strong>,
            separating I/O + LZMA + load, remaining local preparation plus first render, and 100 Mbps transfer. Over a 100 Mbps link, Level 0
            achieves a <strong>1,165 ms (1.17 s)</strong> TTFF and each subsequent enhancement layer integrates in <strong>under 600 ms</strong>.
          </p>
        </div>

        <h3>D.2 Matched Progressive Baselines and 4DGCPro Comparison</h3>
        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig3_rd_controls.png'" alt="Appendix Figure 3: Rate-distortion comparisons on N3DV" class="fig-img" />
          <p class="caption">
            <strong>Figure 3: Rate–distortion comparisons on N3DV.</strong> (a) Controlled 3D-4DGS comparison across Levels 0–7 under matched
            checkpoint, budgets, schedule, and split (GoDe-style also shares quantization and entropy coding). (b) Full 300-frame RD comparing
            Prog4DGS (Level 0, Level 2, and Level 7 across three backbones) against 4DGCPro (Low, Mid, High).
          </p>
        </div>

        <p>
          Under identical 3D-4DGS checkpoints, budgets, schedules, and splits (Fig. 3(a)), Prog4DGS gains <strong>over +1.0 dB</strong> in 8-level mean
          PSNR over GoDe-style and PCGS-style baselines while remaining <strong>3.55× smaller</strong> than PCGS-style at Level 7. Against 4DGCPro
          on 300-frame N3DV sequences (Fig. 3(b) and Table 9), Prog4DGS reduces full-sequence storage by <strong>3.6×–6.3×</strong> relative to
          4DGCPro-High with higher Level-7 PSNR across all three backbones.
        </p>

        <div class="table-block">
          <el-table :data="table9Vs4DGCPro" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="150" />
            <el-table-column prop="tier" label="Backbone / Tier" align="center" min-width="120" />
            <el-table-column prop="startup" label="Startup (MiB)" align="center" width="120" />
            <el-table-column prop="mibf" label="MiB / f ↓" align="center" width="105" />
            <el-table-column prop="total" label="Total (MiB) ↓" align="center" width="115" />
            <el-table-column prop="psnr" label="PSNR ↑" align="center" width="100" />
          </el-table>
          <p class="caption">
            <strong>Table 9: Comparison with 4DGCPro on 300-frame N3DV sequences.</strong> Prog4DGS reports global Level-0 Startup and Level-7
            MiB/f, Total size, and PSNR.
          </p>
        </div>

        <h3>D.3 Distillation Sensitivity and Independent Level-7 Teacher Comparison</h3>
        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig4_distill_teacher.png'" alt="Appendix Figure 4: Distillation sensitivity and independent Level-7 teacher comparison" class="fig-img" />
          <p class="caption">
            <strong>Figure 4: Distillation sensitivity and independent Level-7 teacher comparison across Levels 0–7 on 3D-4DGS.</strong>
            (a) Sensitivity of 8-level PSNR and LPIPS to λ_kd (pre-compression), peaking at λ_kd = 0.5.
            (b) Prog4DGS outperforms distillation using an independently trained Level-7 teacher across Levels 1–7 with only a 0.22 dB trade-off at Level 0.
          </p>
        </div>

        <h3>D.4 Per-Stage Conversion Runtime</h3>
        <div class="table-block">
          <el-table :data="table10Runtime" size="small" border>
            <el-table-column prop="scope" label="Training Stage" min-width="200" />
            <el-table-column prop="layering" label="Importance Layering" align="center" />
            <el-table-column prop="distillation" label="Stochastic Distillation" align="center" />
            <el-table-column prop="compression" label="Layer Compression" align="center" />
            <el-table-column prop="total" label="Total Runtime" align="center" />
          </el-table>
          <p class="caption">
            <strong>Table 10: Six-scene mean three-stage conversion runtime on 3D-4DGS across N3DV</strong>, excluding startup and backbone pretraining.
            Progressive Gaussian Layer Compression takes only 34.2 s (&lt; 1% of total conversion time).
          </p>
        </div>
      </section>

      <!-- Section E -->
      <section id="sec-e" class="paper-section">
        <h2>E &nbsp; Additional Qualitative Results</h2>
        <p>
          <strong>Static and dynamic allocation.</strong> Fig. 5 illustrates static and dynamic Gaussian allocation on <code>sear_steak</code>.
          Persistently visible static primitives concentrate in early layers to preserve stable background geometry and appearance, while dynamic
          primitives with visible motion span multiple enhancement layers to progressively refine motion-dependent appearance.
        </p>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig5_static_dynamic.png'" alt="Appendix Figure 5: Static and dynamic Gaussian distributions on sear_steak" class="fig-img" />
          <p class="caption">
            <strong>Figure 5: Static and dynamic Gaussian distributions on <code>sear_steak</code>.</strong> Prog4DGS places high-importance Gaussians
            in lower layers and reserves detail-refinement Gaussians for higher layers.
          </p>
        </div>

        <p>
          <strong>Visual comparisons.</strong> Figs. 6 and 7 present additional qualitative comparisons on synthetic D-NeRF and real-world N3DV /
          MeetRoom scenes. Early levels preserve dominant scene layout and coarse appearance under matched Gaussian budgets, while higher levels
          recover sharper textures, thin structures, and local motion details.
        </p>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig6_dnerf_qual.png'" alt="Appendix Figure 6: Qualitative comparison on D-NeRF" class="fig-img" />
          <p class="caption">
            <strong>Figure 6: Qualitative comparison on D-NeRF.</strong> The Real-4DGS baseline is evaluated under a matched Gaussian budget for
            comparison with early progressive levels.
          </p>
        </div>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig7_n3dv_meetroom_qual.png'" alt="Appendix Figure 7: Qualitative comparison on N3DV and MeetRoom" class="fig-img" />
          <p class="caption">
            <strong>Figure 7: Qualitative comparison on N3DV and MeetRoom.</strong> The 3D-4DGS baseline is evaluated under a matched Gaussian budget
            for comparison with early progressive levels.
          </p>
        </div>
      </section>

      <!-- References -->
      <section id="sec-refs" class="paper-section">
        <h2>References</h2>
        <ol class="ref-list">
          <li v-for="(refItem, idx) in references" :key="idx">{{ refItem }}</li>
        </ol>
      </section>
    </main>

    <Footer />
    <el-backtop :right="32" :bottom="56" />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #ffffff;
  color: #1f2937;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
</style>

<style scoped>
.top-bar {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 6px rgba(15, 23, 42, 0.06);
}

.top-bar-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: 14.5px;
  color: #1f2937;
  text-decoration: none;
}

.back-link:hover {
  color: #2563eb;
}

.section-nav {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.nav-anchor {
  font-size: 13.5px;
  color: #4b5563;
  text-decoration: none;
  font-weight: 500;
}

.nav-anchor:hover {
  color: #2563eb;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-anchor {
  text-decoration: none;
}

.hero {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-bottom: 1px solid #e5e7eb;
  padding: 32px 20px 26px 20px;
}

.hero-inner {
  max-width: 980px;
  margin: 0 auto;
  text-align: center;
}

.badge-wrap {
  margin-bottom: 12px;
}

.appendix-badge {
  display: inline-block;
  padding: 4px 14px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  font-size: 13px;
  font-weight: 600;
}

.paper-title {
  font-family: "MyFont", Verdana, sans-serif;
  font-size: 32px;
  line-height: 1.28;
  color: #0f172a;
  margin: 0 0 14px 0;
}

@media (max-width: 768px) {
  .paper-title {
    font-size: 24px;
  }
}

.authors-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 16px;
  margin-bottom: 8px;
}

.author-item {
  font-size: 16px;
  color: #2563eb;
  font-weight: 500;
}

.addresses-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 14px;
  font-size: 13.5px;
  color: #4b5563;
}

.footnote {
  margin: 8px 0 18px 0;
  font-size: 12.5px;
  color: #6b7280;
}

.mode-bar {
  margin-top: 8px;
}

.container {
  max-width: 1020px;
  margin: 0 auto;
  padding: 24px 20px;
}

.pdf-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-bottom: none;
  border-radius: 10px 10px 0 0;
  font-size: 14px;
  color: #334155;
}

.pdf-toolbar-btns {
  display: flex;
  gap: 8px;
}

.pdf-frame {
  width: 100%;
  height: 82vh;
  min-height: 680px;
  border: 1px solid #e2e8f0;
  border-radius: 0 0 10px 10px;
  background: #f1f5f9;
}

.paper-section {
  scroll-margin-top: 72px;
  margin-bottom: 36px;
}

.intro-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 22px;
}

.intro-box p {
  margin: 0;
}

h2 {
  font-family: "MyFont", Verdana, sans-serif;
  font-size: 23px;
  color: #0f172a;
  padding-bottom: 8px;
  border-bottom: 2px solid #e5e7eb;
  margin: 0 0 16px 0;
}

h3 {
  font-family: "MyFont", Verdana, sans-serif;
  font-size: 17.5px;
  color: #1e293b;
  margin: 22px 0 10px 0;
}

p {
  font-size: 15px;
  line-height: 1.78;
  color: #374151;
  text-align: justify;
  margin: 0 0 12px 0;
}

code {
  font-family: "SFMono-Regular", Consolas, Menlo, monospace;
  font-size: 0.9em;
  background: #f1f5f9;
  color: #0f172a;
  padding: 1px 5px;
  border-radius: 4px;
}

.table-block {
  margin: 18px 0 22px 0;
}

.subtable-title {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 6px;
  text-align: center;
}

.figure-block {
  margin: 20px 0 24px 0;
  padding: 14px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #ffffff;
}

.narrow-fig {
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}

.fig-img {
  width: 100%;
  display: block;
  border-radius: 6px;
}

.caption {
  margin: 10px 0 0 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #4b5563;
  text-align: justify;
}

.alg-box {
  margin: 16px 0 20px 0;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  overflow: hidden;
  background: #f8fafc;
}

.alg-title {
  padding: 9px 14px;
  background: #e2e8f0;
  font-weight: 700;
  font-size: 14px;
  color: #0f172a;
}

.alg-box pre {
  margin: 0;
  padding: 12px 16px;
  overflow-x: auto;
  background: #f8fafc;
}

.alg-box pre code {
  background: transparent;
  padding: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #1e293b;
}

.ref-list {
  padding-left: 22px;
  margin: 0;
}

.ref-list li {
  font-size: 13.5px;
  line-height: 1.68;
  color: #374151;
  margin-bottom: 8px;
}

:deep(.ours-row) {
  background-color: #eff6ff !important;
  font-weight: 600;
}
</style>
