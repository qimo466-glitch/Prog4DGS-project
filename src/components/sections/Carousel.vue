<script>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css/bundle'

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      modules: [Navigation, Pagination, Autoplay],

      // 当你把演示视频 (.mp4) 放到 public/carousel/ 后，将 useVideos 改为 true 即可自动切换为轮播视频播放
      useVideos: false,

      // 视频轮播路径（参考 ComGS 的 3 栏轮播视频展示）
      video_paths: [
        './carousel/coffee_martini.mp4',
        './carousel/sear_steak.mp4',
        './carousel/trimming.mp4',
        './carousel/flame_salmon.mp4',
        './carousel/cook_spinach.mp4',
        './carousel/discussion.mp4',
      ],

      // 视频未上传前的场景高清预览轮播（直接取自论文渲染结果）
      preview_slides: [
        {
          src: './figures/compare/coffee_martini_l7.png',
          caption: 'Coffee Martini · Prog4DGS Level 7 (28.97 dB, 31.69 MB)',
        },
        {
          src: './figures/compare/sear_steak_l7.png',
          caption: 'Sear Steak · Prog4DGS Level 7 (33.91 dB, 27.41 MB)',
        },
        {
          src: './figures/compare/trimming_l7.png',
          caption: 'Trimming · Prog4DGS Level 7 (28.28 dB, 20.95 MB)',
        },
        {
          src: './figures/compare/coffee_martini_l0.png',
          caption: 'Coffee Martini · Prog4DGS Level 0 Base (27.50 dB, 9.56 MB)',
        },
        {
          src: './figures/compare/sear_steak_l0.png',
          caption: 'Sear Steak · Prog4DGS Level 0 Base (32.04 dB, 8.13 MB)',
        },
        {
          src: './figures/compare/trimming_l0.png',
          caption: 'Trimming · Prog4DGS Level 0 Base (27.60 dB, 6.02 MB)',
        },
      ],
    }
  },
}
</script>

<template>
  <el-row justify="center">
    <el-col :span="24">
      <swiper
        :loop="true"
        :slidesPerView="1"
        :spaceBetween="8"
        :breakpoints="{
          600: { slidesPerView: 2 },
          900: { slidesPerView: 3 },
        }"
        :modules="modules"
        :navigation="{ hideOnClick: true }"
        :pagination="{ hideOnClick: true, clickable: true, type: 'bullets' }"
        :autoplay="{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }"
      >
        <template v-if="useVideos">
          <swiper-slide v-for="path in video_paths" :key="path" class="media-slide">
            <div class="media-wrapper">
              <video
                :src="path"
                controls
                autoplay
                loop
                muted
                playsinline
                class="media-item"
              ></video>
            </div>
          </swiper-slide>
        </template>

        <template v-else>
          <swiper-slide v-for="slide in preview_slides" :key="slide.caption" class="media-slide">
            <div class="media-wrapper">
              <img :src="slide.src" :alt="slide.caption" class="media-item" />
              <div class="slide-caption">{{ slide.caption }}</div>
            </div>
          </swiper-slide>
        </template>
      </swiper>
    </el-col>
  </el-row>
</template>

<style scoped>
.swiper {
  --swiper-theme-color: #ffffff;
}

.media-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 360px;
  background: #000000;
  border-radius: 6px;
  overflow: hidden;
}

.media-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.media-item {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.slide-caption {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 999px;
  white-space: nowrap;
  max-width: 92%;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
