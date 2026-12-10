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
      video_paths: [
        './carousel/cut_roasted_beef.mp4',
        './carousel/flame_steak.mp4',
        './carousel/coffee_martini.mp4',
        './carousel/sear_steak.mp4',
        './carousel/trimming.mp4',
        './carousel/discussion.mp4',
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
          delay: 10000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }"
      >
        <swiper-slide v-for="path in video_paths" :key="path" class="video-slide">
          <div class="video-wrapper">
            <video
              :src="path"
              controls
              autoplay
              loop
              muted
              playsinline
              preload="metadata"
              class="video-player"
            ></video>
          </div>
        </swiper-slide>
      </swiper>
    </el-col>
  </el-row>
</template>

<style scoped>
.swiper {
  --swiper-theme-color: #ffffff;
}

.video-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 360px;
  background: #000000;
  border-radius: 6px;
  overflow: hidden;
}

.video-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.video-player {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
