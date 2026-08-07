<template>
  <div>

    <h2>Let’s build something fun together!</h2>

    <div style="margin-bottom:40px;">I’m a Unity Developer passionate about creating games that feel great to play. If you’re hiring or want to collaborate, I’d love to connect.</div>

    <div class="contact-grid">
      <a class="contact-card" href="https://TheVayuputra.github.io" target="_blank" rel="noopener">
        <div class="contact-icon">
          <i class="fa fa-user-circle-o"></i>
        </div>
        <div class="contact-content">
          <h3>Website</h3>
          <div class="contact-text">TheVayuputra.github.io</div>
        </div>
      </a>

      <a class="contact-card" href="mailto:vayuputra.developer@gmail.com" target="_blank" rel="noopener">
        <div class="contact-icon">
          <i class="fa fa-envelope-o"></i>
        </div>
        <div class="contact-content">
          <h3>Email</h3>
          <div class="contact-text">vayuputra.developer@gmail.com</div>
        </div>
      </a>
    </div>

  </div>
</template>

<style scoped lang="less">
@import '../css/variables.less';

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 24px;
}

@media only screen and (min-width: 640px) {
  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

@media only screen and (min-width: 900px) {
  .contact-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.contact-card {
  background: @cardBgColor;
  border: 1px solid @borderColor;
  border-radius: @radius;
  padding: 24px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
  color: inherit;
  text-decoration: none;
  opacity: 1;
}

.contact-card:hover {
  border-color: @accent;
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(23, 20, 31, 0.1);
}

.contact-icon {
  font-size: 2.2rem;
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: @accentSoft;
  color: @accent;
  border-radius: 18px;
  transition: transform 0.25s ease;
}

.contact-card:hover .contact-icon {
  transform: scale(1.08);
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.contact-content h3 {
  font-size: 1.2rem;
  font-weight: 800;
  margin: 0;
  color: @textColor;
}

.contact-text {
  color: @mutedTextColor;
  font-size: 0.95rem;
  word-break: break-word;
}

@media only screen and (max-width: 640px) {
  .contact-card {
    padding: 20px;
    gap: 14px;
  }

  .contact-icon {
    width: 64px;
    height: 64px;
    font-size: 2rem;
  }

  .contact-content h3 {
    font-size: 1.1rem;
  }
}
</style>
