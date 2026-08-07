<template>
  <div class="landing">
    <section class="hero-band">
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="kicker">Independent game studio · est. 2016</div>
          <h1 class="headline">We build games players<br class="br-desktop" /> love to come back to.</h1>
          <p class="subhead">
            High-quality games and production-ready Unity templates for mobile and web —
            clean architecture, smooth UX, and reliable performance.
          </p>
          <div class="hero-actions">
            <router-link class="btn primary" to="/game-projects">View our games</router-link>
            <router-link class="btn outline" to="/contact">Get in touch</router-link>
          </div>
        </div>

        <div class="hero-visual" v-if="featuredProjects.length > 0">
          <div class="bento">
            <img
              v-for="(project, i) in featuredProjects"
              :key="project.id"
              :class="`bento-${i}`"
              :src="project.iconSrc"
              :alt="project.name"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="stats-wrap">
      <div class="stats-strip">
        <div class="stat" v-for="stat in stats" :key="stat.label">
          <div class="num">{{ stat.value }}</div>
          <div class="label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <section class="section works">
      <div class="section-head">
        <div class="eyebrow">Discover our games</div>
        <div class="with-link">
          <h2>Uncover unique gaming adventures</h2>
          <router-link class="view-all" to="/game-projects">View all games →</router-link>
        </div>
      </div>

      <div class="portfolio-grid" v-if="portfolioProjects.length > 0">
        <router-link
          v-for="project in portfolioProjects"
          :key="project.id"
          class="portfolio-card"
          :to="`/game-projects/${project.id}`"
        >
          <div class="portfolio-icon">
            <img :src="project.iconSrc" :alt="project.name" loading="lazy" />
          </div>
          <div class="portfolio-tag">Game</div>
          <div class="work-name">{{ project.name }}</div>
        </router-link>
      </div>

      <div v-else class="works-empty">
        Loading featured projects...
      </div>
    </section>

    <section class="section values">
      <div class="value-grid">
        <div class="value-card" v-for="value in values" :key="value.title">
          <div class="value-icon" v-html="value.icon"></div>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </div>
      </div>
    </section>

    <section class="section cta">
      <div class="cta-card">
        <h2>Let's create your next hit game.</h2>
        <p>
          Looking for a team to build, polish, or optimize your game? Reach out and we can discuss
          scope, timeline, and execution.
        </p>
        <div class="cta-actions">
          <a class="btn light" href="mailto:vayuputra.developer@gmail.com">vayuputra.developer@gmail.com</a>
          <router-link class="btn outline-light" to="/contact">Contact page</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

interface FeaturedProject {
  id: string;
  name: string;
  iconSrc: string;
  shortDescription?: string;
}

export default defineComponent({
  name: 'LandingView',
  data() {
    return {
      featuredProjects: [] as FeaturedProject[],
      portfolioProjects: [] as FeaturedProject[],
      stats: [
        { value: '10+', label: 'Years shipping games' },
        { value: '13+', label: 'Titles released' },
        { value: '3', label: 'Platforms supported' },
        { value: '100%', label: 'Built in Unity' }
      ],
      values: [
        {
          title: 'Clean architecture',
          text: 'Well-structured, maintainable code that scales with your project instead of fighting it.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
        },
        {
          title: 'Smooth UX',
          text: 'Every interaction is tuned for feel — responsive controls, fluid animation, no jank.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>'
        },
        {
          title: 'Reliable performance',
          text: 'Optimized for low-end devices and long play sessions without battery or memory issues.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>'
        }
      ]
    };
  },
  async created() {
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}projectList.json`);
      const projectList = await response.json();
      const gameProjects = Array.isArray(projectList.gameProjects) ? projectList.gameProjects : [];

      // Fetch extra candidates since some icons are videos (unusable as static
      // thumbnails here) and get filtered out below.
      const selected = gameProjects.slice(0, 8);
      const resolved = await Promise.all(
        selected.map(async (projectInfo: { id: string; baseUrl?: string }) => {
          const baseUrl = projectInfo.baseUrl || projectList.baseUrl;
          try {
            const projectResponse = await fetch(`${baseUrl}${projectInfo.id}/data.json`);
            if (!projectResponse.ok) return null;
            const projectData = await projectResponse.json();
            if ((projectData.iconUrl || '').toLowerCase().endsWith('.mp4')) return null;
            return {
              id: projectInfo.id,
              name: projectData.name || projectInfo.id,
              iconSrc: this.resolveImage(baseUrl, projectInfo.id, projectData.iconUrl),
              shortDescription: projectData.shortDescription
            } as FeaturedProject;
          } catch {
            return null;
          }
        })
      );

      const all = resolved.filter(Boolean) as FeaturedProject[];
      this.featuredProjects = all.slice(0, 5);
      this.portfolioProjects = all.slice(0, 3);
    } catch {
      // Keep page usable even if remote data fails.
    }
  },
  methods: {
    resolveImage(baseUrl: string, projectId: string, iconUrl: string) {
      const path = (iconUrl || '').trim();
      if (!path) return '';
      if (path.startsWith('http')) return path;
      if (path.startsWith('/')) return path;
      const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
      return `${normalizedBase}${projectId}/${path}`;
    }
  }
});
</script>

<style scoped lang="less">
@import '../css/variables.less';

.landing {
  margin-bottom: 60px;
}

/* ---------- Hero band (full-bleed) ---------- */

.hero-band {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: @accent;
  color: #ffffff;
}

.hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 40px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 40px;
  align-items: center;
}

.kicker {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.8em;
  font-weight: 700;
  opacity: 0.85;
}

.headline {
  margin: 16px 0 18px 0;
  font-size: 2.5em;
  line-height: 1.15;
  font-weight: 900;
  color: #ffffff;
}

.subhead {
  max-width: 480px;
  font-size: 1.06em;
  margin: 0;
  color: rgba(255, 255, 255, 0.86);
}

.hero-actions {
  margin-top: 28px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 20px;
  border-radius: 10px;
  text-decoration: none;
  border: 1px solid transparent;
  font-weight: 700;
  font-size: 0.94em;
  opacity: 1;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.btn.primary {
  background: #ffffff;
  color: @accent;
}

.btn.primary:hover {
  transform: translateY(-2px);
  background: #f0eeff;
}

.btn.outline {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.4);
  background: transparent;
}

.btn.outline:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.7);
}

.btn.light {
  background: #ffffff;
  color: @accentDark;
}

.btn.light:hover {
  transform: translateY(-2px);
  background: #f0eeff;
}

.btn.outline-light {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.45);
  background: transparent;
}

.btn.outline-light:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.75);
}

.hero-visual {
  position: relative;
}

.bento {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
  aspect-ratio: 1 / 1;
}

.bento img {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.08);
}

.bento-0 { grid-column: 1 / span 2; grid-row: 1 / span 2; }
.bento-1 { grid-column: 3 / span 2; grid-row: 1 / span 1; }
.bento-2 { grid-column: 3 / span 2; grid-row: 2 / span 1; }
.bento-3 { grid-column: 1 / span 2; grid-row: 3 / span 2; }
.bento-4 { grid-column: 3 / span 2; grid-row: 3 / span 2; }

/* ---------- Stats ---------- */

.stats-wrap {
  max-width: 1200px;
  margin: -28px auto 0 auto;
  padding: 0 40px;
  position: relative;
  z-index: 2;
}

.stats-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: @borderColor;
  border: 1px solid @borderColor;
  border-radius: @radius;
  overflow: hidden;
}

.stat {
  background: @cardBgColor;
  padding: 20px 16px;
  text-align: center;
}

.num {
  font-size: 1.7em;
  font-weight: 900;
  color: @accent;
}

.label {
  color: @mutedTextColor;
  margin-top: 4px;
  font-size: 0.85em;
}

/* ---------- Sections ---------- */

.section {
  max-width: 1200px;
  margin: 64px auto 0 auto;
  padding: 0 40px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid @borderColor;
  background: @cardBgColor;
  font-size: 0.82em;
  font-weight: 700;
  color: @accent;
  margin-bottom: 16px;
}

.section-head h2 {
  margin: 0 0 16px 0;
  font-size: 1.8em;
  color: @textColor;
}

.with-link {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px;
}

.view-all {
  font-size: 0.92em;
  font-weight: 600;
  color: @accent;
  opacity: 1;
  white-space: nowrap;
}

/* ---------- Portfolio (icon cards) ---------- */

.portfolio-grid {
  margin-top: 6px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.portfolio-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: @radius;
  overflow: hidden;
  text-decoration: none;
  background: @cardBgColor;
  border: 1px solid @borderColor;
  opacity: 1;
  padding: 18px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.portfolio-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(23, 20, 31, 0.1);
}

.portfolio-icon {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  overflow: hidden;
  background: @accentSoft;
  margin-bottom: 14px;
}

.portfolio-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.portfolio-tag {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 999px;
  background: @accentSoft;
  color: @accent;
  font-size: 0.78em;
  font-weight: 700;
  margin-bottom: 10px;
}

.work-name {
  font-weight: 800;
  font-size: 1.05em;
  color: @textColor;
}

.works-empty {
  padding: 16px;
  color: @mutedTextColor;
}

/* ---------- Values ---------- */

.value-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.value-card {
  border-radius: @radius;
  padding: 22px;
  border: 1px solid @borderColor;
  background: @cardBgColor;
}

.value-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: @accentSoft;
  color: @accent;
  margin-bottom: 14px;
}

.value-card h3 {
  margin: 0 0 8px 0;
  font-size: 1.1em;
  color: @textColor;
}

.value-card p {
  margin: 0;
}

/* ---------- CTA ---------- */

.cta-card {
  position: relative;
  border-radius: 20px;
  padding: 40px;
  background: @accent;
  overflow: hidden;
}

.cta-card h2 {
  position: relative;
  margin: 0 0 12px 0;
  font-size: 1.7em;
  color: #ffffff;
}

.cta-card p {
  position: relative;
  max-width: 640px;
  margin: 0;
  color: rgba(255, 255, 255, 0.86);
}

.cta-actions {
  position: relative;
  margin-top: 22px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* ---------- Responsive ---------- */

@media only screen and (max-width: 980px) {
  .hero-inner {
    grid-template-columns: 1fr;
    padding: 40px 24px;
  }

  .hero-visual {
    max-width: 420px;
  }

  .stats-wrap {
    margin-top: -20px;
    padding: 0 24px;
  }

  .section {
    padding: 0 24px;
  }

  .value-grid {
    grid-template-columns: 1fr;
  }
}

@media only screen and (max-width: 640px) {
  .br-desktop {
    display: none;
  }

  .headline {
    font-size: 2em;
  }

  .stats-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .portfolio-grid {
    grid-template-columns: 1fr;
  }

  .cta-card {
    padding: 24px;
  }
}
</style>
