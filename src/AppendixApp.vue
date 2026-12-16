<script lang="ts" setup>
import { ref } from 'vue'
import { ElIcon } from 'element-plus'
import { Back, Document, Download, Reading } from '@element-plus/icons-vue'
import Footer from './components/Footer.vue'
import {
  authors,
  addresses,
  table1N3DV,
  table2LongSeq,
  table3MeetRoom,
  table4DNeRF,
  table5Vs4DGCPro,
  table6Runtime,
  table7Radius,
  table7Opacity,
  table7Visibility,
  table8SpatialWeight,
  table9KDWeight,
  table10Morton,
  references,
} from './data/appendixData.js'

const viewMode = ref<'web' | 'pdf'>('web')
const rowClassName = ({ row }: { row: { ours?: boolean } }) => (row.ours ? 'ours-row' : '')

const navLinks = [
  { label: 'A. Setup', href: '#sec-a' },
  { label: 'B. Results', href: '#sec-b' },
  { label: 'C. Ablations', href: '#sec-c' },
  { label: 'D. Qualitative', href: '#sec-d' },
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
          <span>Viewing original compiled <code>Appendix.pdf</code> (8 pages).</span>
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

    <!-- Mode 2: Full Formatted Web Appendix (Synced to 8-page PDF) -->
    <main v-else class="container web-content">
      <!-- Intro -->
      <section class="paper-section intro-box">
        <p>
          This appendix provides supplementary implementation details and experimental results for <strong>Prog4DGS</strong>.
          Specifically, we begin with the experimental setup and extended quantitative results, followed by further ablation
          studies on each core component and additional qualitative comparisons.
        </p>
      </section>

      <!-- Section A -->
      <section id="sec-a" class="paper-section">
        <h2>A &nbsp; Additional Experimental Setup</h2>

        <h3>A.1 Datasets and Metrics</h3>
        <p>
          <strong>Datasets.</strong> We evaluate Prog4DGS on real-world multi-view videos from N3DV (Li et al. 2022b) and
          MeetRoom (Li et al. 2022a), as well as synthetic dynamic scenes from D-NeRF (Pumarola et al. 2021). N3DV consists
          of six 10-second, 300-frame sequences at <code>1352 × 1014</code> resolution with the middle-view camera held out
          for testing. To evaluate long-sequence scalability, we additionally include a 40-second, 1,200-frame
          <code>flame_salmon</code> sequence under the same resolution and split. MeetRoom provides three 10-second,
          300-frame sequences at <code>1280 × 720</code> resolution, also reserving the middle viewpoint for testing. D-NeRF
          comprises eight <code>800 × 800</code> scenes following the official splits, with 20 test frames per scene.
        </p>
        <p>
          <strong>Metrics.</strong> We report PSNR, SSIM, LPIPS, compressed model size (including decoder side information),
          and per-frame rendering FPS. Per-level time-to-first-frame decoding latencies are reported as six-scene medians,
          whereas all other metrics are computed as multi-scene means.
        </p>

        <h3>A.2 Implementation Details</h3>
        <p>
          <strong>Pretrained 4DGS models.</strong> We apply Prog4DGS to pretrained models trained with 3D-4DGS (Oh et al. 2025),
          Real-4DGS (Yang et al. 2024), and Ex4DGS (Lee et al. 2024a), following each method's official preprocessing.
          Specifically, 3D-4DGS is trained for 6,000 iterations on N3DV, 8,000 on MeetRoom, and 20,000 on the 40-second
          <code>flame_salmon</code> sequence, whereas Real-4DGS follows its official training schedules on N3DV and D-NeRF
          and runs for 20,000 iterations on MeetRoom. Ex4DGS is trained for 40,000 iterations, with its static and explicit
          motion parameters converted into the unified representation of Prog4DGS.
        </p>
        <p>
          <strong>Progressive optimization.</strong> Given a source representation with <em>N</em> Gaussians, Prog4DGS
          constructs <code>L = 8</code> progressive levels with base-layer size <code>n₀ = 0.1N</code> and layering weights
          of <code>0.5</code> for visibility, <code>0.25</code> for projected radius, and <code>0.25</code> for opacity.
          Distillation optimizes Levels 0–7 for 10,000 iterations with batch size 4 by default, enabling
          <code>λ_kd = 0.5</code> after an 800-iteration warm-up. As the only exceptions, Real-4DGS on MeetRoom uses batch
          size 1 and D-NeRF runs for 4,000 iterations. Learning rates are set to <code>1 × 10⁻⁵</code> for position and
          scaling, <code>2 × 10⁻⁴</code> for features, <code>2 × 10⁻²</code> for opacity, and <code>5 × 10⁻⁴</code> for
          rotation, with a 0.1 decay rate starting at iteration 3,000. All experiments are conducted on a single NVIDIA RTX 3090 GPU.
        </p>
        <p>
          <strong>Layer-adaptive coding.</strong> Quantization precision decreases progressively across the hierarchy, with
          Level 0 stored entirely in <code>FP16</code>. Levels 1–3 retain geometric and motion parameters in <code>FP16</code>
          while quantizing opacity and SH coefficients to <code>INT8</code>. Levels 4–7 retain only positions and timestamps
          in <code>FP16</code>, encode higher-order SH coefficients via K-means vector quantization with
          <code>K_c = 128</code> codewords, and quantize the remaining attributes to <code>INT8</code>.
        </p>
      </section>

      <!-- Section B -->
      <section id="sec-b" class="paper-section">
        <h2>B &nbsp; Additional Quantitative Results</h2>

        <h3>B.1 Main Benchmark Results</h3>
        <p>
          Tables 1–4 report the complete quantitative results on N3DV, MeetRoom, and D-NeRF against dynamic Gaussian rendering,
          compact 4DGS, and streaming or long-sequence baselines. Across diverse benchmarks and 4DGS baselines, Prog4DGS serves
          as a backbone-agnostic progressive framework that converts each pretrained model into a single stream, where early
          levels yield compact representations with faster rendering, whereas the full stream preserves the visual fidelity of
          the complete model. In addition, Prog4DGS reduces model size by <strong>11.3× to 131.8×</strong> while remaining
          competitive with existing single-rate compact and streaming baselines. On the longer 40-second <code>flame_salmon</code>
          sequence, Prog4DGS maintains high reconstruction quality and supports progressive decoding across multiple operating points.
        </p>

        <!-- Table 1: N3DV -->
        <div class="table-block">
          <el-table :data="table1N3DV" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR (dB) ↑" align="center" width="105" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="90" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="90" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="105" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="85" />
          </el-table>
          <p class="caption">
            <strong>Table 1: Main results on N3DV.</strong> For each “Our” group, the three rows from top to bottom report
            Levels 0, 2, and 7 decoded from a single progressive stream.
          </p>
        </div>

        <!-- Table 2: 40-second flame_salmon -->
        <div class="table-block">
          <el-table :data="table2LongSeq" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR (dB) ↑" align="center" width="105" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="90" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="90" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="105" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="85" />
          </el-table>
          <p class="caption">
            <strong>Table 2: Main results on the 40-second <code>flame_salmon</code> sequence.</strong> Formatting and level
            ordering follow Table 1.
          </p>
        </div>

        <!-- Table 3: MeetRoom -->
        <div class="table-block">
          <el-table :data="table3MeetRoom" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR (dB) ↑" align="center" width="110" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="100" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="115" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="95" />
          </el-table>
          <p class="caption">
            <strong>Table 3: Main results on MeetRoom.</strong> Formatting and level ordering follow Table 1.
          </p>
        </div>

        <!-- Table 4: D-NeRF -->
        <div class="table-block">
          <el-table :data="table4DNeRF" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="220" fixed />
            <el-table-column prop="psnr" label="PSNR (dB) ↑" align="center" width="105" />
            <el-table-column prop="ssim" label="SSIM ↑" align="center" width="90" />
            <el-table-column prop="lpips" label="LPIPS ↓" align="center" width="90" />
            <el-table-column prop="size" label="Size (MB) ↓" align="center" width="105" />
            <el-table-column prop="fps" label="FPS ↑" align="center" width="85" />
          </el-table>
          <p class="caption">
            <strong>Table 4: Main results on D-NeRF.</strong> Formatting and level ordering follow Table 1.
          </p>
        </div>

        <h3>B.2 Comparison with Progressive Baselines</h3>
        <p>
          Fig. 1 compares Prog4DGS on N3DV against two static progressive 3DGS methods adapted to dynamic scenes, GoDe
          (Di Sario et al. 2025) and PCGS (Chen et al. 2026), using the same pretrained 3D-4DGS models under identical
          primitive budgets, training schedules, and evaluation splits. Across Levels 0–7, Prog4DGS achieves a superior
          rate–distortion trade-off, maintaining higher PSNR than GoDe at comparable storage while outperforming PCGS in both
          quality and compactness. Table 5 further compares Prog4DGS on the same N3DV benchmark against 4DGCPro (Zheng et al. 2026),
          a representative progressive 4DGS streaming method. Prog4DGS consistently outperforms all operating points of 4DGCPro
          in both visual fidelity and overall storage efficiency, with a larger startup size as its base layer covers the entire sequence.
        </p>

        <div class="figure-block narrow-fig">
          <img :src="'./figures/appendix/app_fig1_progressive_baselines.png'" alt="Figure 1: Rate-distortion comparison against adapted GoDe and PCGS" class="fig-img" />
          <p class="caption">
            <strong>Figure 1: Rate–distortion comparison against adapted GoDe and PCGS on N3DV using 3D-4DGS.</strong>
          </p>
        </div>

        <!-- Table 5: vs 4DGCPro -->
        <div class="table-block">
          <el-table :data="table5Vs4DGCPro" :row-class-name="rowClassName" size="small" border stripe>
            <el-table-column prop="method" label="Method" min-width="140" />
            <el-table-column prop="config" label="Config." align="center" min-width="115" />
            <el-table-column prop="startup" label="Startup (MB)" align="center" width="115" />
            <el-table-column prop="mbf" label="MB/f" align="center" width="95" />
            <el-table-column prop="total" label="Total (MB)" align="center" width="110" />
            <el-table-column prop="psnr" label="PSNR (dB) ↑" align="center" width="110" />
          </el-table>
          <p class="caption">
            <strong>Table 5: Comparison with 4DGCPro on N3DV.</strong> For Prog4DGS, Startup denotes Level 0 and the remaining
            metrics report Level 7.
          </p>
        </div>

        <h3>B.3 Runtime and Latency Analysis</h3>
        <p>
          <strong>Offline runtime.</strong> Table 6 reports the per-stage runtime of Prog4DGS on N3DV using 3D-4DGS. The full
          pipeline averages 65.0 min per scene and is dominated by stochastic level distillation, whereas layer-adaptive
          compression adds only 0.6 min (0.88%).
        </p>

        <div class="table-block narrow-table">
          <el-table :data="table6Runtime" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="stage" label="Stage" min-width="150" />
            <el-table-column prop="runtime" label="Runtime (min)" align="center" width="140" />
            <el-table-column prop="share" label="Share (%)" align="center" width="120" />
          </el-table>
          <p class="caption">
            <strong>Table 6: Per-stage runtime breakdown on N3DV using 3D-4DGS</strong>, excluding model pretraining.
          </p>
        </div>

        <p>
          <strong>Time-to-first-frame latency.</strong> Under an assumed bandwidth of 100 Mbps, Fig. 2 reports the per-level
          time-to-first-frame latency of 3D-4DGS on N3DV. Level 0 begins playback in <strong>1,165 ms</strong> and each
          enhancement layer integrates within <strong>600 ms</strong> with negligible local preparation and rendering overhead,
          enabling fast startup and responsive progressive refinement.
        </p>

        <div class="figure-block narrow-fig">
          <img :src="'./figures/appendix/app_fig2_ttff.png'" alt="Figure 2: Time-to-first-frame latency breakdown on N3DV using 3D-4DGS" class="fig-img" />
          <p class="caption">
            <strong>Figure 2: Time-to-first-frame latency breakdown on N3DV using 3D-4DGS.</strong>
          </p>
        </div>
      </section>

      <!-- Section C -->
      <section id="sec-c" class="paper-section">
        <h2>C &nbsp; Additional Ablation Studies</h2>
        <p>
          This section supplements the ablation studies in the main paper, with all experiments conducted on N3DV using 3D-4DGS.
        </p>

        <h3>C.1 Importance-Guided Layering</h3>
        <p>
          <strong>Hierarchy construction strategy.</strong> Under matched per-level Gaussian budgets, Fig. 3(a) compares
          Prog4DGS against two baselines built directly on 3D-4DGS, namely <code>Ind. 3D-4DGS</code> optimized separately per
          level and <code>Seq.3D-4DGS-Frozen</code> trained sequentially by freezing earlier Gaussians and adding new ones up
          to each budget. Prog4DGS consistently outperforms both baselines across all levels in a single progressive stream,
          maintaining high early-level quality while matching the complete model at Level 7.
        </p>
        <p>
          <strong>Number of progressive levels.</strong> Fig. 3(b) evaluates our method under varying level counts <em>L</em>.
          In all cases, PSNR improves steadily across levels and reaches similar final quality, while finer partitions provide
          denser intermediate operating points. Prog4DGS thus adapts reliably to different granularities without compromising
          overall fidelity.
        </p>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig3_ablations.png'" alt="Figure 3: Ablation curves on N3DV" class="fig-img" />
          <p class="caption">
            <strong>Figure 3: Ablation curves on N3DV.</strong> (a) Comparison of hierarchy construction strategies.
            (b) Ablation of the number of progressive levels <em>L</em>. (c) Layer-wise compression sensitivity in ΔPSNR
            relative to all-FP16.
          </p>
        </div>

        <p>
          <strong>Rendering-aware factor weights.</strong> Table 7 evaluates sensitivity to the projected radius (<code>γ_r</code>),
          opacity (<code>γ_α</code>), and visibility (<code>β</code>) weights. For projected radius and opacity, setting weights
          below or above 0.25 reduces overall PSNR. For visibility, increasing <code>β</code> above 0.50 degrades early levels,
          whereas smaller values lower base-layer PSNR. We therefore adopt <code>(γ_r, γ_α, β) = (0.25, 0.25, 0.50)</code>.
        </p>

        <!-- Table 7 -->
        <div class="table-block">
          <el-row :gutter="14">
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Radius γ_r, (γ_α, β) = (0.25, 0.50)</div>
              <el-table :data="table7Radius" size="small" border>
                <el-table-column prop="level" label="Level" width="58" align="center" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.10" align="center" />
                <el-table-column prop="v2" label="0.15" align="center" />
                <el-table-column prop="v3" label="0.25*" align="center" />
                <el-table-column prop="v4" label="0.40" align="center" />
              </el-table>
            </el-col>
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Opacity γ_α, (γ_r, β) = (0.25, 0.50)</div>
              <el-table :data="table7Opacity" size="small" border>
                <el-table-column prop="level" label="Level" width="58" align="center" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.10" align="center" />
                <el-table-column prop="v2" label="0.15" align="center" />
                <el-table-column prop="v3" label="0.25*" align="center" />
                <el-table-column prop="v4" label="0.35" align="center" />
              </el-table>
            </el-col>
            <el-col :xs="24" :lg="8" style="margin-bottom: 12px;">
              <div class="subtable-title">Visibility β, (γ_r, γ_α) = (0.25, 0.25)</div>
              <el-table :data="table7Visibility" size="small" border>
                <el-table-column prop="level" label="Level" width="58" align="center" />
                <el-table-column prop="v0" label="0.00" align="center" />
                <el-table-column prop="v1" label="0.25" align="center" />
                <el-table-column prop="v2" label="0.50*" align="center" />
                <el-table-column prop="v3" label="0.75" align="center" />
                <el-table-column prop="v4" label="1.00" align="center" />
              </el-table>
            </el-col>
          </el-row>
          <p class="caption">
            <strong>Table 7: Sensitivity analysis of rendering-aware factor weights on N3DV in PSNR (dB).</strong> Each group
            varies one weight with the remaining two fixed; adopted weights are marked with <code>*</code>.
          </p>
        </div>

        <p>
          <strong>Spatial-gradient weight.</strong> We further examine the spatial-gradient weight <code>λ_μ</code> in Table 8.
          When <code>λ_μ &lt; 0.2</code>, insufficient spatial weighting lowers early-level PSNR. Conversely, values above 0.2
          favor spatial gradients at the expense of temporal cues, degrading overall quality. We thus set <code>λ_μ = 0.2</code>
          to obtain the best PSNR across all levels (8-level mean <strong>31.98 dB</strong>).
        </p>

        <!-- Table 8 -->
        <div class="table-block">
          <el-table :data="table8SpatialWeight" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="val" label="λ_μ" min-width="115" fixed />
            <el-table-column v-for="i in 8" :key="i" :prop="'l' + (i - 1)" :label="String(i - 1)" align="center" />
            <el-table-column prop="avg" label="Avg." align="center" width="76" />
          </el-table>
          <p class="caption">
            <strong>Table 8: Effect of the spatial-gradient weight <code>λ_μ</code> on N3DV in PSNR (dB).</strong> Columns 0–7
            denote decoded levels, and Avg. is the 8-level mean.
          </p>
        </div>

        <h3>C.2 Stochastic Level Distillation</h3>
        <p>
          Table 9 analyzes the effect of the distillation weight <code>λ_kd</code>. Insufficient teacher guidance at weights
          below 0.50 lowers PSNR across all levels, while larger weights degrade higher-level fidelity since they reduce the
          relative influence of ground truth. Setting <code>λ_kd = 0.50</code> achieves the best overall PSNR
          (<strong>31.98 dB</strong> mean) by balancing teacher guidance with ground-truth supervision.
        </p>

        <!-- Table 9 -->
        <div class="table-block">
          <el-table :data="table9KDWeight" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="val" label="λ_kd" min-width="115" fixed />
            <el-table-column v-for="i in 8" :key="i" :prop="'l' + (i - 1)" :label="String(i - 1)" align="center" />
            <el-table-column prop="avg" label="Avg." align="center" width="76" />
          </el-table>
          <p class="caption">
            <strong>Table 9: Ablation of the distillation weight <code>λ_kd</code> on N3DV, reported in PSNR (dB).</strong>
            Decoded levels 0–7 and their 8-level mean (Avg.) are listed.
          </p>
        </div>

        <h3>C.3 Progressive Layer Compression</h3>
        <p>
          <strong>Layer compression sensitivity.</strong> Fig. 3(c) evaluates layer-wise sensitivity by applying strong
          compression to different layer groups. Compressing all layers or even the base layer alone causes severe PSNR drops
          across all levels, since base-layer errors propagate through cumulative decoding. Early enhancement layers show
          moderate sensitivity, whereas compressing late enhancement layers results in negligible degradation. This decreasing
          sensitivity across layers directly motivates our layer-dependent compression strategy, which preserves near-FP16 fidelity.
        </p>
        <p>
          <strong>Morton reordering.</strong> Table 10 compares progressive compression with and without Morton reordering.
          Across all levels, Morton reordering maintains nearly identical PSNR while consistently reducing storage cost (2.0%
          at Level 0 up to <strong>6.5% at Level 7</strong>), demonstrating that spatial ordering improves lossless coding
          efficiency by increasing local correlation among serialized primitives.
        </p>

        <!-- Table 10 -->
        <div class="table-block narrow-table">
          <el-table :data="table10Morton" :row-class-name="rowClassName" size="small" border>
            <el-table-column prop="level" label="Level" width="70" align="center" />
            <el-table-column label="PSNR (dB) ↑" align="center">
              <el-table-column prop="psnr_w" label="w/" align="center" />
              <el-table-column prop="psnr_wo" label="w/o" align="center" />
            </el-table-column>
            <el-table-column label="Size (MB) ↓" align="center">
              <el-table-column prop="size_w" label="w/" align="center" />
              <el-table-column prop="size_wo" label="w/o" align="center" />
            </el-table-column>
            <el-table-column prop="red" label="Reduction" align="center" width="100" />
          </el-table>
          <p class="caption">
            <strong>Table 10: Ablation of Morton reordering on N3DV</strong>, comparing compression with (w/) and without (w/o)
            reordering. Reduction reports relative storage savings.
          </p>
        </div>
      </section>

      <!-- Section D -->
      <section id="sec-d" class="paper-section">
        <h2>D &nbsp; Additional Qualitative Results</h2>

        <h3>D.1 Gaussian Layer Distribution</h3>
        <p>
          Fig. 4 shows the distribution of static and dynamic Gaussians across layers on <code>sear_steak</code>. In both
          branches, high-importance primitives concentrate in the base layer to capture primary scene geometry and moving
          regions, while enhancement layers gradually populate finer textures and details. This layering maintains coherent
          scene appearance at early levels and progressively improves visual fidelity as layers accumulate.
        </p>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig4_gaussian_dist.png'" alt="Figure 4: Distribution of static and dynamic Gaussians on sear_steak" class="fig-img" />
          <p class="caption">
            <strong>Figure 4: Distribution of static and dynamic Gaussians across representative layers on <code>sear_steak</code>.</strong>
          </p>
        </div>

        <h3>D.2 Visual Comparisons</h3>
        <p>
          Figs. 5 and 6 compare Prog4DGS with 4DGS baselines using the same Gaussian budgets across all three benchmarks. At
          Level 0, Prog4DGS preserves coherent scene structures and reduces blur at a fraction of the storage cost. Higher
          levels further restore fine details and closely approach ground truth.
        </p>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig5_dnerf_qual.png'" alt="Figure 5: Qualitative comparison on D-NeRF" class="fig-img" />
          <p class="caption">
            <strong>Figure 5: Qualitative comparison on D-NeRF.</strong> The Real-4DGS baseline is trained with the same
            Gaussian budget as Level 0.
          </p>
        </div>

        <div class="figure-block">
          <img :src="'./figures/appendix/app_fig6_n3dv_meetroom_qual.png'" alt="Figure 6: Qualitative comparison on N3DV and MeetRoom" class="fig-img" />
          <p class="caption">
            <strong>Figure 6: Qualitative comparison on N3DV and MeetRoom.</strong> The 3D-4DGS baseline is trained with the
            same Gaussian budget as Level 0.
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

.narrow-table {
  max-width: 640px;
  margin-left: auto;
  margin-right: auto;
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
  max-width: 660px;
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
