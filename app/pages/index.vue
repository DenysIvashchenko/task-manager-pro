<template>
  <div class="home">
    <div class="home__bg" aria-hidden="true">
      <div class="home__glow home__glow--1" />
      <div class="home__glow home__glow--2" />
      <div class="home__grid" />
    </div>
    <section class="hero">
      <div class="hero__eyebrow">
        <span class="hero__dot" />
        Task Management Simplified
      </div>

      <h1 class="hero__title">
        Get things done.<br />
        <em>Stay in control.</em>
      </h1>

      <p class="hero__sub">
        TaskFlow helps you organize your work, track progress and focus
        on what actually matters — without the noise.
      </p>

      <div class="hero__actions">
        <template v-if="!user">
          <UButton size="lg" @click="navigateTo('/register')">
            Start for free →
          </UButton>
          <UButton size="lg" color="neutral" variant="ghost" @click="navigateTo('/login')">
            Sign in
          </UButton>
        </template>
        <template v-else>
          <UButton size="lg" @click="navigateTo('/tasks')">
            Go to my tasks →
          </UButton>
        </template>
      </div>
    </section>

    <!-- Фичи -->
    <section class="features">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="feature-card"
      >
        <div class="feature-card__icon">{{ feature.icon }}</div>
        <h3 class="feature-card__title">{{ feature.title }}</h3>
        <p class="feature-card__desc">{{ feature.desc }}</p>
      </div>
    </section>

    <!-- CTA внизу -->
    <section v-if="!user" class="cta">
      <h2 class="cta__title">Ready to start?</h2>
      <p class="cta__sub">Free forever. No credit card required.</p>
      <UButton size="lg" @click="navigateTo('/register')">
        Create your account
      </UButton>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/api/useAuth'

const { user } = useAuth()

useHead({ title: 'TaskFlow — Get things done' })

const features = [
  {
    icon: '✅',
    title: 'Simple task tracking',
    desc: 'Create, complete and delete tasks in seconds. No bloat, no complexity.',
  },
  {
    icon: '🔐',
    title: 'Your data, private',
    desc: 'Every task belongs only to you. Secure auth, isolated data.',
  },
  {
    icon: '⚡',
    title: 'Fast by default',
    desc: 'Server-side rendering, instant navigation, zero loading screens.',
  },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap');

.home {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  font-family: 'DM Sans', sans-serif;
}

.home__bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }

.home__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 64px 64px;
}

.home__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  animation: float 10s ease-in-out infinite;
}
.home__glow--1 {
  width: 700px; height: 700px;
  top: -200px; left: -150px;
  background: rgba(99,102,241,0.1);
}
.home__glow--2 {
  width: 500px; height: 500px;
  bottom: -100px; right: -100px;
  background: rgba(16,185,129,0.07);
  animation-delay: 5s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50%       { transform: translate(20px, -20px); }
}

/* ── Hero ───────────────────────────────────── */
.hero {
  position: relative;
  z-index: 1;
  max-width: 760px;
  margin: 0 auto;
  padding: 7rem 2rem 5rem;
  text-align: center;
  animation: fadeUp 0.7s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #64748b;
  margin-bottom: 1.5rem;
}

.hero__dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px #22c55e;
}

.hero__title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.8rem, 6vw, 5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: #f1f5f9;
  margin-bottom: 1.5rem;
}

.hero__title em {
  font-style: italic;
  font-weight: 700;
  background: linear-gradient(135deg, #818cf8, #34d399);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__sub {
  font-size: 1.1rem;
  color: #64748b;
  font-weight: 300;
  line-height: 1.7;
  max-width: 500px;
  margin: 0 auto 2.5rem;
}

.hero__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* ── Features ───────────────────────────────── */
.features {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem 5rem;
  animation: fadeUp 0.7s 0.2s ease both;
}

.feature-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 1.75rem;
  transition: border-color 0.2s, background 0.2s;
}
.feature-card:hover {
  border-color: rgba(99,102,241,0.3);
  background: rgba(99,102,241,0.04);
}

.feature-card__icon { font-size: 1.75rem; margin-bottom: 1rem; }

.feature-card__title {
  font-family: 'Syne', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #e2e8f0;
  margin-bottom: 0.5rem;
}

.feature-card__desc {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.6;
}

/* ── CTA ────────────────────────────────────── */
.cta {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 4rem 2rem 6rem;
  animation: fadeUp 0.7s 0.35s ease both;
}

.cta__title {
  font-family: 'Syne', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #f1f5f9;
  margin-bottom: 0.5rem;
}

.cta__sub {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}
</style>