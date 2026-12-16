export const authors = [
  { name: 'Jiacong Chen', flag: '1,3*' },
  { name: 'Xipeng Fan', flag: '2*' },
  { name: 'Qingyu Mao', flag: '2' },
  { name: 'Shuai Liu', flag: '1,3' },
  { name: 'Xiandong Meng', flag: '4' },
  { name: 'Fanyang Meng', flag: '4' },
  { name: 'Youneng Bao', flag: '2†' },
  { name: 'Yongsheng Liang', flag: '1,2,3' },
]

export const addresses = [
  { flag: '1', name: 'College of Applied Technology, Shenzhen University' },
  { flag: '2', name: 'College of Electronics and Information Engineering, Shenzhen University' },
  { flag: '3', name: 'GuangDong Engineering Technology Research Center of Edge Intelligence, Shenzhen Technology University' },
  { flag: '4', name: 'Pengcheng Laboratory' },
]

export const table1N3DV = [
  { method: 'Ours + 3D-4DGS (Level 0)', psnr: '30.39', ssim: '0.927', lpips: '0.123', size: '9.2', fps: '242', ours: true },
  { method: 'Ours + 3D-4DGS (Level 2)', psnr: '32.13', ssim: '0.945', lpips: '0.098', size: '15.3', fps: '221', ours: true },
  { method: 'Ours + 3D-4DGS (Level 7)', psnr: '32.26', ssim: '0.947', lpips: '0.095', size: '30.7', fps: '191', ours: true },
  { method: 'Ours + Real-4DGS (Level 0)', psnr: '29.09', ssim: '0.916', lpips: '0.105', size: '9.6', fps: '1220', ours: true },
  { method: 'Ours + Real-4DGS (Level 2)', psnr: '31.51', ssim: '0.945', lpips: '0.068', size: '14.2', fps: '1094', ours: true },
  { method: 'Ours + Real-4DGS (Level 7)', psnr: '32.85', ssim: '0.957', lpips: '0.049', size: '53.1', fps: '250', ours: true },
  { method: 'Ours + Ex4DGS (Level 0)', psnr: '28.71', ssim: '0.918', lpips: '0.138', size: '5.1', fps: '100', ours: true },
  { method: 'Ours + Ex4DGS (Level 2)', psnr: '31.70', ssim: '0.944', lpips: '0.101', size: '10.4', fps: '70', ours: true },
  { method: 'Ours + Ex4DGS (Level 7)', psnr: '32.02', ssim: '0.949', lpips: '0.092', size: '34.9', fps: '43', ours: true },
  { method: '3D-4DGS', psnr: '32.25', ssim: '0.946', lpips: '0.096', size: '748.9', fps: '208' },
  { method: 'Real-4DGS', psnr: '32.94', ssim: '0.957', lpips: '0.048', size: '3750.0', fps: '114' },
  { method: 'Ex4DGS', psnr: '31.98', ssim: '0.946', lpips: '0.095', size: '395.4', fps: '48' },
  { method: '4DGaussian', psnr: '31.15', ssim: '0.968', lpips: '0.049', size: '90.0', fps: '30' },
  { method: '4D-rotor', psnr: '31.62', ssim: '0.940', lpips: '0.140', size: '434.9', fps: '277' },
  { method: 'STG', psnr: '32.05', ssim: '0.946', lpips: '0.044', size: '200.0', fps: '140' },
  { method: 'MEGA', psnr: '31.49', ssim: '0.967', lpips: '0.057', size: '25.1', fps: '77' },
  { method: 'SD-GS', psnr: '31.35', ssim: '0.942', lpips: '0.047', size: '22.0', fps: '82' },
  { method: 'MAPo', psnr: '31.33', ssim: '0.944', lpips: '0.044', size: '65.0', fps: '76' },
  { method: '4DGS-1K', psnr: '31.88', ssim: '0.946', lpips: '–', size: '418.0', fps: '805' },
  { method: '4DGS-1K-PP', psnr: '31.87', ssim: '0.944', lpips: '–', size: '50.0', fps: '805' },
  { method: 'GifStream 4D', psnr: '31.75', ssim: '0.938', lpips: '0.051', size: '10.0', fps: '95' },
  { method: 'Compact 3DGS', psnr: '31.73', ssim: '0.945', lpips: '0.053', size: '21.8', fps: '186' },
  { method: '4DGCPro', psnr: '31.64', ssim: '0.944', lpips: '–', size: '192.0', fps: '–' },
  { method: '4D Scaffold', psnr: '32.03', ssim: '0.947', lpips: '0.041', size: '149.0', fps: '130' },
  { method: 'StreamSTGS', psnr: '32.30', ssim: '0.943', lpips: '–', size: '50.9', fps: '100' },
]

export const table2MeetRoom = [
  { method: 'Ours + 3D-4DGS (Level 0)', psnr: '26.82', ssim: '0.901', size: '5.8', fps: '282', ours: true },
  { method: 'Ours + 3D-4DGS (Level 2)', psnr: '27.85', ssim: '0.915', size: '9.8', fps: '267', ours: true },
  { method: 'Ours + 3D-4DGS (Level 7)', psnr: '27.88', ssim: '0.916', size: '20.2', fps: '224', ours: true },
  { method: 'Ours + Real-4DGS (Level 0)', psnr: '27.07', ssim: '0.912', size: '23.2', fps: '1570', ours: true },
  { method: 'Ours + Real-4DGS (Level 2)', psnr: '28.25', ssim: '0.927', size: '36.0', fps: '1079', ours: true },
  { method: 'Ours + Real-4DGS (Level 7)', psnr: '28.38', ssim: '0.928', size: '93.4', fps: '122', ours: true },
  { method: 'Ours + Ex4DGS (Level 0)', psnr: '25.94', ssim: '0.886', size: '3.0', fps: '134', ours: true },
  { method: 'Ours + Ex4DGS (Level 2)', psnr: '27.43', ssim: '0.905', size: '6.0', fps: '95', ours: true },
  { method: 'Ours + Ex4DGS (Level 7)', psnr: '27.63', ssim: '0.910', size: '19.5', fps: '55', ours: true },
  { method: '3D-4DGS', psnr: '27.68', ssim: '0.915', size: '543.9', fps: '210' },
  { method: 'Real-4DGS', psnr: '28.30', ssim: '0.928', size: '12310.0', fps: '45' },
  { method: 'Ex4DGS', psnr: '27.37', ssim: '0.906', size: '237.2', fps: '–' },
  { method: '3DGStream', psnr: '26.41', ssim: '0.900', size: '1203.5', fps: '121' },
  { method: 'HiCoM', psnr: '26.69', ssim: '0.900', size: '1621.6', fps: '275' },
  { method: '4DGC', psnr: '27.11', ssim: '0.910', size: '350.4', fps: '110' },
  { method: 'iFVC', psnr: '27.28', ssim: '0.910', size: '49.5', fps: '18' },
  { method: 'StreamSTGS', psnr: '27.41', ssim: '0.920', size: '41.6', fps: '126' },
]

export const table3DNeRF = [
  { method: 'Ours + Real-4DGS (Level 0)', psnr: '28.77', ssim: '0.953', lpips: '0.050', size: '2.2', fps: '1358', ours: true },
  { method: 'Ours + Real-4DGS (Level 2)', psnr: '33.39', ssim: '0.971', lpips: '0.030', size: '3.6', fps: '1408', ours: true },
  { method: 'Ours + Real-4DGS (Level 7)', psnr: '34.09', ssim: '0.973', lpips: '0.028', size: '8.7', fps: '1155', ours: true },
  { method: 'Real-4DGS', psnr: '34.08', ssim: '0.972', lpips: '0.029', size: '350.0', fps: '239' },
  { method: '4D-rotor', psnr: '34.26', ssim: '0.970', lpips: '0.030', size: '111.8', fps: '1258' },
  { method: '4DGaussian', psnr: '34.05', ssim: '0.980', lpips: '0.020', size: '18.0', fps: '82' },
  { method: 'C.D.3DGS', psnr: '32.19', ssim: '–', lpips: '0.040', size: '159.0', fps: '150' },
  { method: '7DGS w/o AGR', psnr: '33.26', ssim: '0.969', lpips: '0.037', size: '–', fps: '378' },
  { method: '7DGS full', psnr: '34.34', ssim: '0.972', lpips: '0.032', size: '–', fps: '194' },
  { method: 'Light4GS', psnr: '32.99', ssim: '0.980', lpips: '0.020', size: '3.7', fps: '84' },
]

export const table4LongSeq = [
  { method: 'Ours + 3D-4DGS (Level 0)', psnr: '27.73', ssim: '0.891', lpips: '0.153', size: '37.5', fps: '235', ours: true },
  { method: 'Ours + 3D-4DGS (Level 2)', psnr: '29.09', ssim: '0.914', lpips: '0.124', size: '61.4', fps: '208', ours: true },
  { method: 'Ours + 3D-4DGS (Level 7)', psnr: '29.19', ssim: '0.916', lpips: '0.121', size: '128.4', fps: '123', ours: true },
  { method: 'E-NeRF', psnr: '23.48', ssim: '0.890', lpips: '0.260', size: '830.0', fps: '5' },
  { method: '3D-4DGS', psnr: '29.00', ssim: '0.915', lpips: '0.121', size: '2764.8', fps: '118' },
  { method: 'TGH', psnr: '29.44', ssim: '0.945', lpips: '0.214', size: '90.0', fps: '550' },
]

export const table5Radius = [
  { level: 'Level 0', v0: '30.30', v1: '30.37', v2: '30.41', v3: '30.41', v4: '30.40' },
  { level: 'Level 1', v0: '31.72', v1: '31.75', v2: '31.73', v3: '31.79', v4: '31.76' },
  { level: 'Level 2', v0: '32.15', v1: '32.15', v2: '32.15', v3: '32.17', v4: '32.13' },
  { level: 'Level 3', v0: '32.26', v1: '32.24', v2: '32.23', v3: '32.27', v4: '32.24' },
  { level: 'Level 4', v0: '32.29', v1: '32.27', v2: '32.27', v3: '32.29', v4: '32.27' },
  { level: 'Level 5', v0: '32.30', v1: '32.28', v2: '32.27', v3: '32.30', v4: '32.28' },
  { level: 'Level 6', v0: '32.30', v1: '32.29', v2: '32.28', v3: '32.31', v4: '32.28' },
  { level: 'Level 7', v0: '32.30', v1: '32.29', v2: '32.28', v3: '32.31', v4: '32.28' },
]

export const table5Opacity = [
  { level: 'Level 0', v0: '30.21', v1: '30.36', v2: '30.36', v3: '30.41', v4: '30.40' },
  { level: 'Level 1', v0: '31.65', v1: '31.72', v2: '31.72', v3: '31.79', v4: '31.78' },
  { level: 'Level 2', v0: '32.09', v1: '32.13', v2: '32.13', v3: '32.17', v4: '32.16' },
  { level: 'Level 3', v0: '32.21', v1: '32.24', v2: '32.23', v3: '32.27', v4: '32.25' },
  { level: 'Level 4', v0: '32.24', v1: '32.27', v2: '32.26', v3: '32.29', v4: '32.29' },
  { level: 'Level 5', v0: '32.25', v1: '32.28', v2: '32.26', v3: '32.30', v4: '32.29' },
  { level: 'Level 6', v0: '32.25', v1: '32.28', v2: '32.27', v3: '32.31', v4: '32.30' },
  { level: 'Level 7', v0: '32.25', v1: '32.28', v2: '32.27', v3: '32.31', v4: '32.30' },
]

export const table5Visibility = [
  { level: 'Level 0', v0: '30.31', v1: '30.40', v2: '30.41', v3: '30.20', v4: '29.99' },
  { level: 'Level 1', v0: '31.77', v1: '31.78', v2: '31.79', v3: '31.65', v4: '31.46' },
  { level: 'Level 2', v0: '32.18', v1: '32.17', v2: '32.17', v3: '32.08', v4: '31.99' },
  { level: 'Level 3', v0: '32.27', v1: '32.27', v2: '32.27', v3: '32.22', v4: '32.17' },
  { level: 'Level 4', v0: '32.32', v1: '32.28', v2: '32.29', v3: '32.26', v4: '32.22' },
  { level: 'Level 5', v0: '32.33', v1: '32.29', v2: '32.30', v3: '32.26', v4: '32.23' },
  { level: 'Level 6', v0: '32.34', v1: '32.31', v2: '32.31', v3: '32.27', v4: '32.24' },
  { level: 'Level 7', v0: '32.34', v1: '32.31', v2: '32.31', v3: '32.27', v4: '32.24' },
]

export const table6SpatialWeight = [
  { val: '0.0', l0: '30.19', l1: '31.71', l2: '32.12', l3: '32.22', l4: '32.25', l5: '32.26', l6: '32.26', l7: '32.27' },
  { val: '0.1', l0: '30.37', l1: '31.78', l2: '32.16', l3: '32.26', l4: '32.29', l5: '32.30', l6: '32.30', l7: '32.30' },
  { val: '0.2 (default)', l0: '30.41', l1: '31.79', l2: '32.17', l3: '32.27', l4: '32.29', l5: '32.30', l6: '32.31', l7: '32.31', ours: true },
  { val: '0.4', l0: '30.37', l1: '31.73', l2: '32.13', l3: '32.24', l4: '32.27', l5: '32.28', l6: '32.29', l7: '32.29' },
  { val: '0.8', l0: '30.26', l1: '31.68', l2: '32.10', l3: '32.23', l4: '32.27', l5: '32.28', l6: '32.28', l7: '32.28' },
]

export const table7KDWeight = [
  { val: '0.00', l0: '30.07', l1: '31.47', l2: '31.88', l3: '31.99', l4: '32.02', l5: '32.03', l6: '32.04', l7: '32.04' },
  { val: '0.25', l0: '30.31', l1: '31.70', l2: '32.09', l3: '32.20', l4: '32.23', l5: '32.24', l6: '32.25', l7: '32.25' },
  { val: '0.50 (default)', l0: '30.41', l1: '31.79', l2: '32.17', l3: '32.27', l4: '32.29', l5: '32.30', l6: '32.31', l7: '32.31', ours: true },
  { val: '1.00', l0: '30.40', l1: '31.70', l2: '32.17', l3: '32.27', l4: '32.29', l5: '32.29', l6: '32.30', l7: '32.30' },
  { val: '2.00', l0: '30.40', l1: '31.77', l2: '32.13', l3: '32.23', l4: '32.25', l5: '32.24', l6: '32.24', l7: '32.24' },
]

export const table8Morton = [
  { metric: 'PSNR ↑', setting: 'w/ Morton', l0: '30.39', l1: '31.76', l2: '32.13', l3: '32.23', l4: '32.25', l5: '32.25', l6: '32.26', l7: '32.26' },
  { metric: 'PSNR ↑', setting: 'w/o Morton', l0: '30.39', l1: '31.76', l2: '32.13', l3: '32.23', l4: '32.25', l5: '32.26', l6: '32.26', l7: '32.26' },
  { metric: 'Size (MB) ↓', setting: 'w/ Morton', l0: '9.16', l1: '11.79', l2: '15.30', l3: '19.66', l4: '21.72', l5: '24.09', l6: '27.10', l7: '30.67', ours: true },
  { metric: 'Size (MB) ↓', setting: 'w/o Morton', l0: '9.35', l1: '12.09', l2: '15.76', l3: '20.34', l4: '22.63', l5: '25.29', l6: '28.69', l7: '32.79' },
  { metric: 'Reduction', setting: '–', l0: '2.0%', l1: '2.5%', l2: '2.9%', l3: '3.3%', l4: '4.0%', l5: '4.7%', l6: '5.5%', l7: '6.5%', ours: true },
]

export const table9Vs4DGCPro = [
  { method: '4DGCPro', tier: 'Low', startup: '1.1', mibf: '0.21', total: '63.0', psnr: '30.68' },
  { method: '4DGCPro', tier: 'Mid', startup: '2.3', mibf: '0.43', total: '129.0', psnr: '31.14' },
  { method: '4DGCPro', tier: 'High', startup: '3.4', mibf: '0.64', total: '192.0', psnr: '31.64' },
  { method: 'Prog4DGS (Ours)', tier: '3D-4DGS', startup: '9.2', mibf: '0.10', total: '30.7', psnr: '32.26', ours: true },
  { method: 'Prog4DGS (Ours)', tier: 'Ex4DGS', startup: '5.1', mibf: '0.12', total: '34.9', psnr: '32.02', ours: true },
  { method: 'Prog4DGS (Ours)', tier: 'Real-4DGS', startup: '9.6', mibf: '0.18', total: '53.1', psnr: '32.85', ours: true },
]

export const table10Runtime = [
  {
    scope: '6-Scene Mean (N3DV, 3D-4DGS)',
    layering: '867.6 s',
    distillation: '2995.4 s',
    compression: '34.2 s (< 1%)',
    total: '65.0 min',
  },
]

export const algorithms = {
  alg1: `Require: Source Gaussians G, training views C, level count L, base size n_0
1: Estimate importance scores for dynamic Gaussians from normalized spatial/temporal
   gradients modulated by visibility, projected radius, and opacity.
2: Estimate static-Gaussian scores from normalized screen-space gradients with the
   same rendering-aware factors.
3: Remove near-zero-score primitives and rank static and dynamic Gaussians separately.
4: Set cumulative layer sizes n_l = n_0 * b^l, where b = exp((log N - log n_0) / (L - 1)).
5: Split the ranked lists into incremental layers and merge static/dynamic chunks at each level.
6: return progressive hierarchy {G_l}_{l=0}^{L-1} and importance scores.`,

  alg2: `Require: Fixed teacher G^T, progressive hierarchy {G_l}_{l=0}^{L-1}, training views C
1: for each iteration do
2:     Sample a view-time pair c in C and a progressive level K in {0, ..., L-1}.
3:     Build the cumulative student representation G^K(t) = Union_{l=0}^K G_l(t).
4:     Render the student image I^K and the teacher image I^T for the same view and timestamp.
5:     Update the student hierarchy using L_rec(I^K, I^GT) + lambda_kd * L_rec(I^K, I^T).
6: end for
7: return distilled progressive hierarchy.`,

  alg3: `Require: Distilled layers {G_l}_{l=0}^{L-1}, layer-adaptive quantization scheme, SH codebook size K_c
1: for each layer l = 0, ..., L-1 do
2:     Apply layer-adaptive quantization: FP16 for the base layer, mixed precision for early
       enhancement layers, and additional K-means coding for REST SH features in later layers.
3:     Reorder the quantized Gaussian records in G_l by the Morton order of their normalized 3D centers.
4:     Serialize the compressed attributes and entropy-code the layer with LZMA.
5: end for
6: return compressed progressive bitstream.`,
}

export const references = [
  'Chen, Y.; Li, M.; Wu, Q.; Lin, W.; Harandi, M.; and Cai, J. 2026. PCGS: Progressive compression of 3D Gaussian splatting. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 40, 3111–3119.',
  'Cho, W. O.; Cho, I.; Kim, S.; Bae, J.; Uh, Y.; and Kim, S. J. 2026. 4D scaffold Gaussian splatting with dynamic-aware anchor growing for efficient and high-fidelity dynamic scene reconstruction. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 40, 3363–3371.',
  'Di Sario, F.; Renzulli, R.; Grangetto, M.; Sugimoto, A.; and Tartaglione, E. 2025. GoDe: Gaussians on demand for progressive level of detail and scalable compression. arXiv preprint arXiv:2501.13558.',
  'Duan, Y.; Wei, F.; Dai, Q.; He, Y.; Chen, W.; and Chen, B. 2024. 4D-rotor Gaussian splatting: towards efficient novel view synthesis for dynamic scenes. In ACM SIGGRAPH 2024 Conference Papers, 1–11.',
  'Gao, Q.; Meng, J.; Wen, C.; Chen, J.; and Zhang, J. 2024. HiCoM: Hierarchical coherent motion for dynamic streamable scenes with 3D Gaussian splatting. Advances in Neural Information Processing Systems, 37: 80609–80633.',
  'Gao, Z.; Planche, B.; Zheng, M.; Choudhuri, A.; Chen, T.; and Wu, Z. 2025. 7DGS: Unified spatial-temporal-angular Gaussian splatting. In Proceedings of the IEEE/CVF International Conference on Computer Vision, 26316–26325.',
  'Hu, Q.; Zheng, Z.; Zhong, H.; Fu, S.; Song, L.; Zhang, X.; Zhai, G.; and Wang, Y. 2025. 4DGC: Rate-aware 4D Gaussian compression for efficient streamable free-viewpoint video. In Proceedings of the Computer Vision and Pattern Recognition Conference, 875–885.',
  'Jiao, H.; Sun, J.; Xu, Y.; Zhao, L.; Xing, W.; and Lin, H. 2026. MAPo: Motion-Aware Partitioning of Deformable 3D Gaussian Splatting for High-Fidelity Dynamic Scene Reconstruction. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 11767–11776.',
  'Katsumata, K.; Vo, D. M.; and Nakayama, H. 2024. A compact dynamic 3D Gaussian representation for real-time dynamic view synthesis. In European Conference on Computer Vision, 394–412. Springer.',
  'Ke, Z.; Liu, Y.; Zhou, X.; and Qiu, T. 2026. StreamSTGS: Streaming Spatial and Temporal Gaussian Grids for Real-Time Free-Viewpoint Video. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 40, 5629–5638.',
  'Lee, J.; Won, C.; Jung, H.; Bae, I.; and Jeon, H.-G. 2024a. Fully explicit dynamic Gaussian splatting. Advances in Neural Information Processing Systems, 37: 5384–5409.',
  'Lee, J. C.; Rho, D.; Sun, X.; Ko, J. H.; and Park, E. 2024b. Compact 3D Gaussian splatting for static and dynamic radiance fields. arXiv preprint arXiv:2408.03822.',
  'Li, H.; Li, S.; Gao, X.; Batuer, A.; Yu, L.; and Liao, Y. 2025. GifStream: 4D Gaussian-based immersive video with feature stream. In Proceedings of the Computer Vision and Pattern Recognition Conference, 21761–21770.',
  'Li, L.; Shen, Z.; Wang, Z.; Shen, L.; and Tan, P. 2022a. Streaming radiance fields for 3D video synthesis. Advances in Neural Information Processing Systems, 35: 13485–13498.',
  'Li, T.; Slavcheva, M.; Zollhoefer, M.; Green, S.; Lassner, C.; Kim, C.; Schmidt, T.; Lovegrove, S.; Goesele, M.; Newcombe, R.; et al. 2022b. Neural 3D video synthesis from multi-view video. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 5521–5531.',
  'Li, Z.; Chen, Z.; Li, Z.; and Xu, Y. 2024. Spacetime Gaussian feature splatting for real-time dynamic view synthesis. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 8508–8520.',
  'Lin, H.; Peng, S.; Xu, Z.; Yan, Y.; Shuai, Q.; Bao, H.; and Zhou, X. 2022. Efficient neural radiance fields for interactive free-viewpoint video. In SIGGRAPH Asia 2022 Conference Papers, 1–9.',
  'Liu, M.; Yang, Q.; Huang, H.; Huang, W.; Yuan, Z.; Li, Z.; Xu, Y.; and Guan, Y. 2026. Light4GS: Lightweight compact 4D Gaussian splatting generation via context model. IEEE Transactions on Circuits and Systems for Video Technology.',
  'Oh, S.; Lee, Y.; Jeon, H.; and Park, E. 2025. Hybrid 3D-4D Gaussian Splatting for Fast Dynamic Scene Representation. arXiv preprint arXiv:2505.13215.',
  'Pumarola, A.; Corona, E.; Pons-Moll, G.; and Moreno-Noguer, F. 2021. D-NeRF: Neural radiance fields for dynamic scenes. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 10318–10327.',
  'Sun, J.; Jiao, H.; Li, G.; Zhang, Z.; Zhao, L.; and Xing, W. 2024. 3DGStream: On-the-fly training of 3D Gaussians for efficient streaming of photo-realistic free-viewpoint videos. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 20675–20685.',
  'Tang, L.; Yang, J.; Peng, R.; Zhai, Y.; Shen, S.; and Wang, R. 2025. Compressing streamable free-viewpoint videos to 0.1 MB per frame. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, 7257–7265.',
  'Wu, G.; Yi, T.; Fang, J.; Xie, L.; Zhang, X.; Wei, W.; Liu, W.; Tian, Q.; and Wang, X. 2024. 4D Gaussian splatting for real-time dynamic scene rendering. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 20310–20320.',
  'Xu, Z.; Xu, Y.; Yu, Z.; Peng, S.; Sun, J.; Bao, H.; and Zhou, X. 2024. Representing long volumetric video with temporal Gaussian hierarchy. ACM Transactions on Graphics (TOG), 43(6): 1–18.',
  'Yang, Z.; Yang, H.; Pan, Z.; and Zhang, L. 2024. Real-time photorealistic dynamic scene representation and rendering with 4D Gaussian splatting. In International Conference on Learning Representations, 9142–9159.',
  'Yao, W.; Xie, S.; Li, L.; Zhang, W.; Lai, Z.; Dai, S.; Zhang, K.; and Wang, Z. 2025. SD-GS: Structured Deformable 3D Gaussians for Efficient Dynamic Scene Reconstruction. arXiv preprint arXiv:2507.07465.',
  'Yuan, Y.; Shen, Q.; Yang, X.; and Wang, X. 2026. 1000+ FPS 4D Gaussian splatting for dynamic scene rendering. Advances in Neural Information Processing Systems, 38: 74665–74683.',
  'Zhang, X.; Liu, Z.; Zhang, Y.; Ge, X.; He, D.; Xu, T.; Wang, Y.; Lin, Z.; Yan, S.; and Zhang, J. 2025. MEGA: Memory-efficient 4D Gaussian splatting for dynamic scenes. In Proceedings of the IEEE/CVF International Conference on Computer Vision, 27828–27838.',
  'Zheng, Z.; Wu, Z.; Zhong, H.; Tian, Y.; Cao, N.; Xu, L.; Yao, J.; Zhang, X.; Hu, Q.; and Zhang, W. 2026. 4DGCPro: Efficient hierarchical 4D Gaussian compression for progressive volumetric video streaming. Advances in Neural Information Processing Systems, 38: 100860–100885.',
]
