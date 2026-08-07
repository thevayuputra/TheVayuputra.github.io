<template>
  <div>
    <div class="projects-list">
      <template v-for="project in projects" :key="project.id">
        <router-link :to="`${$route.path}/${project.id}`" class="project-item">
          <div class="project-icon">
            <template v-if="project.iconUrl && project.iconUrl.toLowerCase().endsWith('.mp4')">
              <video
                class="project-item-video"
                :src="getIconSrc(project)"
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
              ></video>
            </template>
            <template v-else>
              <img class="project-item-image" :src="getIconSrc(project)" :alt="project.name" loading="lazy" />
            </template>
          </div>
          <div class="project-tag">Game</div>
          <div class="project-name" v-if="!project.hideName">{{ project.name }}</div>
        </router-link>
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import ProjectData from "@/data/ProjectData";

export default defineComponent({
  name: "ProjectsList",
  props: {
    projects: Array<ProjectData>
  },
  methods: {
    getIconSrc(project: ProjectData): string {
      const path = (project.iconUrl || '').trim();
      if (!path) return '';
      if (path.startsWith('http')) return path;

      const base = (project.baseUrl || '').trim();
      const isPublicAsset = path.startsWith('/');

      // If the asset already points to the public folder (e.g. /icon/...), use it directly.
      if (!base || isPublicAsset) {
        if (isPublicAsset) return path;
        return `/${path}`;
      }

      const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
      const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
      return `${normalizedBase}/${normalizedPath}`;
    },
  },
});
</script>

<style scoped lang="less">
@import '../css/variables.less';

.projects-list {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media only screen and (min-width: 520px) {
  .projects-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media only screen and (min-width: 900px) {
  .projects-list {
    grid-template-columns: repeat(3, 1fr);
  }
}

.project-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: @radius;
  background: @cardBgColor;
  border: 1px solid @borderColor;
  padding: 18px;
  text-decoration: none;
  opacity: 1;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(23, 20, 31, 0.1);
}

.project-icon {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  overflow: hidden;
  background: @accentSoft;
  margin-bottom: 14px;
}

.project-item-image,
.project-item-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-tag {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 999px;
  background: @accentSoft;
  color: @accent;
  font-size: 0.78em;
  font-weight: 700;
  margin-bottom: 10px;
}

.project-name {
  font-weight: 800;
  font-size: 1.05em;
  color: @textColor;
}
</style>
