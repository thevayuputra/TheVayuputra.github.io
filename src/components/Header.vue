<template>
  <div class="header">
    <div class="nav-bar">
      <router-link class="brand" to="/">
        <img src="/Icon.png" alt="The Vayuputra" class="brand-mark" />
        <span class="brand-text">The Vayuputra</span>
      </router-link>
      <button class="menu-toggle" @click="toggleMenu" aria-label="Toggle menu">
        <span class="hamburger-icon" :class="{ active: isMenuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      <nav class="nav-links" :class="{ 'menu-open': isMenuOpen }">
        <router-link to="/" @click="closeMenu">Home</router-link>
        <router-link to="/game-projects" @click="closeMenu">Games</router-link>
        <!-- <router-link to="/other-projects" @click="closeMenu">Other Projects</router-link>       -->
        <router-link class="nav-cta" to="/contact" @click="closeMenu">Contact</router-link>
      </nav>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AppHeader",
  setup() {
    const isMenuOpen = ref(false);

    const toggleMenu = () => {
      isMenuOpen.value = !isMenuOpen.value;
    };

    const closeMenu = () => {
      isMenuOpen.value = false;
    };

    return {
      isMenuOpen,
      toggleMenu,
      closeMenu
    };
  }
});

</script>

<style scoped lang="less">

@import '../css/variables.less';

.header {
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 9;
  background: @accent;
}

.nav-bar {
  text-align: right;
  padding: 16px 20px;
  line-height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  z-index: 10;
}

.hamburger-icon {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 24px;
  height: 18px;
  position: relative;

  span {
    display: block;
    width: 100%;
    height: 2px;
    background-color: #ffffff;
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  &.active {
    span:nth-child(1) {
      transform: rotate(45deg) translate(7px, 7px);
    }
    span:nth-child(2) {
      opacity: 0;
    }
    span:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -7px);
    }
  }
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-links a {
  color: #ffffff;
  font-size: 0.9em;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 999px;
  white-space: nowrap;
  display: inline-block;
  text-decoration: none;
  opacity: 0.85;
  transition: background-color 0.2s ease, opacity 0.2s ease;
}

.nav-links a:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.14);
}

.nav-links a.router-link-exact-active {
  opacity: 1;
  background: rgba(255, 255, 255, 0.18);
}

.nav-cta {
  margin-left: 8px;
  background: #ffffff !important;
  color: @accent !important;
  opacity: 1 !important;
  font-weight: 700;
}

.nav-cta:hover {
  background: #f0eeff !important;
}

.nav-cta.router-link-exact-active {
  background: #ffffff !important;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-transform: none;
  letter-spacing: 0.4px;
  margin-left: 0;
  margin-right: auto;
  padding-bottom: 0;
  flex-shrink: 0;
  opacity: 1 !important;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: inline-block;
  object-fit: contain;
  flex-shrink: 0;
}

.brand-text {
  font-weight: 800;
  font-size: 1.15em;
  letter-spacing: -0.01em;
  color: #ffffff;
}

@media only screen and (max-width: 620px){
  .nav-bar {
    line-height: 2em;
    flex-wrap: wrap;
  }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: @accentDark;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    z-index: 9;
  }

  .nav-links.menu-open {
    display: flex;
  }

  .nav-links a {
    width: 100%;
    margin-left: 0;
    margin-right: 0;
    padding: 12px 0;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    text-align: left;
  }

  .nav-links a:last-child {
    border-bottom: none;
  }

  .nav-cta {
    margin-left: 0;
    margin-top: 8px;
    text-align: center;
    padding: 12px 0;
    border-bottom: none !important;
  }
}

</style>
