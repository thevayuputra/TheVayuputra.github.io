<template>
  <div class="project-detail" v-if="project">
    <router-link class="back-link" :to="backPath">← Back to {{ backLabel }}</router-link>

    <div class="detail-header">
      <div class="header-accent" :style="{ background: project.accentColor }"></div>
      <div class="detail-tag">Game</div>
      <h1 class="detail-title">{{ project.name }}</h1>
    </div>

    <div v-if="project.role && project.role.trim() !== ''" class="detail-section">
      <h3>My Role</h3>
      <div class="rich-text" v-html="project.role"></div>
    </div>

    <div v-if="hasMedia" class="detail-section media-slider">
      <h3>Media</h3>
      <Swiper
        class="custom-swiper"
        :modules="modules"
        :space-between="16"
        :loop="true"
        :auto-height="true"
        :pagination="pagination"
        :navigation="true"
        @swiper="onSwiper"
        @slide-change="onSlideChange"
      >
        <SwiperSlide v-for="(video, index) in project.videos || []" :key="`vid-${index}`">
          <iframe :src="getVideoEmbedUrl(video)" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
        </SwiperSlide>
        <SwiperSlide v-for="(image, index) in project.images || []" :key="`img-${index}`">
          <img :src="getFullUrl(image)" :alt="`Screenshot ${index + 1}`" />
        </SwiperSlide>
      </Swiper>
      <div class="media-pagination"></div>
    </div>

    <div v-if="project.shortDescription" class="detail-section">
      <h3>Overview</h3>
      <div class="rich-text" v-html="project.shortDescription"></div>
    </div>

    <div v-if="project.fullDescription" class="detail-section">
      <h3>Description</h3>
      <div class="rich-text" v-html="project.fullDescription"></div>
    </div>

    <div v-if="project.links && project.links.length > 0" class="detail-section">
      <h3>Links</h3>
      <div class="links-grid">
        <a
          v-for="link in project.links"
          :key="link.name"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="link-button"
        >
          <i class="fa fa-external-link"></i>
          {{ link.name }}
        </a>
      </div>
    </div>
  </div>
  <div class="project-detail loading" v-else>
    Loading project...
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import ProjectData from "@/data/ProjectData";
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default defineComponent({
  name: "ProjectDetail",
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      project: null as ProjectData | null,
      listType: 'game-projects' as 'game-projects' | 'other-projects',
      modules: [Pagination, Navigation],
      pagination: {
        el: '.project-detail .media-pagination',
        clickable: true,
        renderBullet: function (index: number, className: string) {
          return '<span class="' + className + '">' + (index + 1) + '</span>';
        },
      },
      currentSlideIndex: 0,
      swiperRef: null as unknown as { slidePrev: () => void; slideNext: () => void },
    };
  },
  computed: {
    hasMedia(): boolean {
      return !!(this.project?.images?.length || this.project?.videos?.length);
    },
    backPath(): string {
      return this.listType === 'other-projects' ? '/other-projects' : '/game-projects';
    },
    backLabel(): string {
      return this.listType === 'other-projects' ? 'projects' : 'games';
    },
  },
  async created() {
    await this.loadProject();
  },
  watch: {
    '$route.params.projectId': function () {
      this.project = null;
      this.loadProject();
    },
  },
  methods: {
    async loadProject() {
      const projectId = this.$route.params.projectId as string;
      const response = await fetch(`${import.meta.env.BASE_URL}projectList.json`);
      const projectList = await response.json();

      const gameEntry = (projectList.gameProjects || []).find((p: { id: string }) => p.id === projectId);
      const otherEntry = (projectList.otherProjects || []).find((p: { id: string }) => p.id === projectId);
      const entry = gameEntry || otherEntry;
      if (!entry) return;

      this.listType = gameEntry ? 'game-projects' : 'other-projects';
      const baseUrl = entry.baseUrl || projectList.baseUrl;
      const projectResponse = await fetch(`${baseUrl}${entry.id}/data.json`);
      const projectData = await projectResponse.json();
      projectData.baseUrl = `${baseUrl}${entry.id}/`;
      if (entry.override) {
        Object.assign(projectData, entry.override);
      }
      this.project = projectData;
      this.currentSlideIndex = 0;
      window.scrollTo(0, 0);
      setTimeout(() => this.handleVideoPlayPause(), 150);
    },
    getFullUrl(path: string): string {
      if (path.startsWith("http")) return path;
      return `${this.project?.baseUrl}${path}`;
    },
    getVideoEmbedUrl(videoUrl: string): string {
      if (videoUrl.includes("youtube.com/watch")) {
        const videoId = videoUrl.split("v=")[1]?.split("&")[0];
        return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&playsinline=1&mute=1&origin=${window.location.origin}`;
      }
      if (videoUrl.includes("youtu.be/")) {
        const videoId = videoUrl.split("youtu.be/")[1]?.split("?")[0];
        return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&playsinline=1&mute=1&origin=${window.location.origin}`;
      }
      return videoUrl;
    },
    onSlideChange(swiper: { activeIndex: number }) {
      this.currentSlideIndex = swiper.activeIndex;
      setTimeout(() => this.handleVideoPlayPause(), 150);
    },
    onSwiper(swiper: { slidePrev: () => void; slideNext: () => void }) {
      this.swiperRef = swiper;
    },
    handleVideoPlayPause() {
      this.pauseAllVideos();
      const videoCount = this.project?.videos?.length || 0;
      if (this.currentSlideIndex < videoCount) {
        this.playCurrentVideo();
      }
    },
    pauseAllVideos() {
      const iframes = document.querySelectorAll<HTMLIFrameElement>('.media-slider iframe');
      iframes.forEach((iframe) => {
        try {
          iframe.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        } catch {
          void 0;
        }
      });
    },
    playCurrentVideo() {
      const iframes = document.querySelectorAll<HTMLIFrameElement>('.media-slider iframe');
      const target = iframes[this.currentSlideIndex];
      if (target) {
        try {
          target.contentWindow?.postMessage('{"event":"command","func":"mute","args":""}', '*');
          setTimeout(() => {
            target.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
          }, 50);
        } catch {
          void 0;
        }
      }
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';

.project-detail {
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 40px;
  overflow-x: hidden;
}

.project-detail.loading {
  color: @mutedTextColor;
  padding: 40px 0;
}

.back-link {
  display: inline-block;
  margin-bottom: 20px;
  font-size: 0.92em;
  font-weight: 600;
}

.detail-header {
  position: relative;
  border-radius: @radius;
  border: 1px solid @borderColor;
  padding: 28px 24px;
  margin-bottom: 32px;
  overflow: hidden;
  background: @cardBgColor;
}

.header-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.detail-tag {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 999px;
  background: @accentSoft;
  color: @accent;
  font-size: 0.78em;
  font-weight: 700;
  margin-bottom: 10px;
}

.detail-title {
  margin: 0;
  font-size: 1.8em;
  color: @textColor;
}

.detail-section {
  margin-bottom: 36px;
}

.detail-section h3 {
  margin: 0 0 14px 0;
  font-size: 1.15em;
  padding-bottom: 8px;
  border-bottom: 1px solid @borderColor;
}

.rich-text {
  color: @mutedTextColor;
  line-height: 1.7;
}

.rich-text :deep(a) {
  color: @accent;
  opacity: 1;
  text-decoration: underline;
}

/* Media */
.media-slider iframe {
  width: 100%;
  max-width: 100%;
  aspect-ratio: 16 / 9;
  height: auto;
  border: none;
  border-radius: 10px;
  display: block;
  margin: 0 auto;
}

.media-slider img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 80vh;
  display: block;
  border-radius: 10px;
  margin: 0 auto;
}

.custom-swiper {
  width: 100%;
  max-height: 80vh;
  height: auto;
  overflow: hidden;
}

.custom-swiper :deep(.swiper-slide) {
  display: flex;
  align-items: center;
  justify-content: center;
}

.media-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
}

.media-pagination :deep(.swiper-pagination-bullet) {
  width: 14px;
  height: 14px;
  background: @borderColor;
  opacity: 1;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.media-pagination :deep(.swiper-pagination-bullet-active) {
  background: @accent;
}

.media-slider :deep(.swiper-button-next),
.media-slider :deep(.swiper-button-prev) {
  color: #ffffff;
  background: rgba(23, 20, 31, 0.75);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
}

.media-slider :deep(.swiper-button-next:after),
.media-slider :deep(.swiper-button-prev:after) {
  font-size: 16px;
}

.media-slider :deep(.swiper-button-disabled) {
  opacity: 0.3;
}

/* Links */
.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.link-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  background: @cardBgColor;
  color: @textColor;
  opacity: 1;
  text-decoration: none;
  border-radius: 10px;
  border: 1px solid @borderColor;
  transition: border-color 0.2s ease, transform 0.2s ease;
  font-weight: 600;
}

.link-button:hover {
  border-color: @accent;
  transform: translateY(-2px);
}

@media only screen and (min-width: 620px) {
  .detail-title {
    font-size: 2.1em;
  }

}
</style>
