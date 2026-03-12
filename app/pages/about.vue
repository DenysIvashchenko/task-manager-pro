<template>
  <div class="about">
    <div class="about__bg" aria-hidden="true">
      <div class="about__glow" />
    </div>

    <div class="about__inner">

      <div class="about__header">
        <p class="about__label">About the project</p>
        <h1 class="about__title">Built to keep<br /><em>your focus sharp.</em></h1>
      </div>

      <div class="about__section">
        <h2 class="about__section-title">What is TaskFlow?</h2>
        <p class="about__text">
          TaskFlow is a lightweight task management app built for people who want
          clarity over complexity. No boards, no sprints, no integrations you'll
          never use — just your tasks, organized and accessible.
        </p>
        <p class="about__text">
          It was built as a learning project exploring
          <strong>Nuxt 4</strong>, <strong>Vue 3 Composition API</strong>,
          <strong>Prisma ORM</strong> and <strong>PostgreSQL</strong> — with
          production-grade architecture from day one.
        </p>
      </div>

      <div class="about__section">
        <h2 class="about__section-title">Tech stack</h2>
        <div class="stack-grid">
          <div v-for="item in stack" :key="item.name" class="stack-item">
            <span class="stack-item__badge">{{ item.category }}</span>
            <span class="stack-item__name">{{ item.name }}</span>
            <span class="stack-item__desc">{{ item.desc }}</span>
          </div>
        </div>
      </div>

      <div class="about__section">
        <h2 class="about__section-title">What's coming</h2>
        <ul class="roadmap">
          <li v-for="item in roadmap" :key="item.label" class="roadmap__item">
            <span class="roadmap__status" :class="`roadmap__status--${item.status}`" />
            <span class="roadmap__label">{{ item.label }}</span>
            <span class="roadmap__tag">{{ item.tag }}</span>
          </li>
        </ul>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About — TaskFlow' })

const stack = [
  { category: 'Frontend', name: 'Nuxt 4',        desc: 'SSR framework on top of Vue 3' },
  { category: 'Frontend', name: 'Vue 3',          desc: 'Composition API, reactivity' },
  { category: 'UI',       name: 'Nuxt UI v4',     desc: 'Component library + Tailwind v4' },
  { category: 'Backend',  name: 'Nitro',          desc: 'Built-in server, API routes' },
  { category: 'ORM',      name: 'Prisma 7',       desc: 'Type-safe database client' },
  { category: 'Database', name: 'PostgreSQL 16',  desc: 'Relational database via Docker' },
  { category: 'Auth',     name: 'JWT + bcrypt',   desc: 'Cookie-based auth flow' },
]

const roadmap = [
  { label: 'Create & delete tasks',     tag: 'core',     status: 'done' },
  { label: 'Toggle task completion',    tag: 'core',     status: 'done' },
  { label: 'User authentication',       tag: 'auth',     status: 'done' },
  { label: 'Task edit & description',   tag: 'feature',  status: 'progress' },
  { label: 'Search & filter',           tag: 'feature',  status: 'progress' },
  { label: 'Due dates & priorities',    tag: 'feature',  status: 'planned' },
  { label: 'Projects & categories',     tag: 'feature',  status: 'planned' },
  { label: 'Docker production deploy',  tag: 'devops',   status: 'planned' },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

.about {
  position: relative;
  min-height: 100vh;
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
  overflow-y: auto;   
}

.about__bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
.about__glow {
  position: absolute;
  width: 600px; height: 600px;
  top: -100px; right: -100px;
  border-radius: 50%;
  background: rgba(99,102,241,0.07);
  filter: blur(120px);
}

.about__inner {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
  padding: 5rem 2rem 6rem;
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.about__header { animation: fadeUp 0.6s ease both; }

.about__label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #475569;
  margin-bottom: 1rem;
}

.about__title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: #f1f5f9;
}
.about__title em {
  font-style: italic;
  background: linear-gradient(135deg, #818cf8, #34d399);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.about__section { animation: fadeUp 0.6s 0.15s ease both; }

.about__section-title {
  font-family: 'Syne', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #475569;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.about__text {
  font-size: 1rem;
  color: #94a3b8;
  line-height: 1.8;
  font-weight: 300;
  margin-bottom: 1rem;
}
.about__text strong { color: #e2e8f0; font-weight: 500; }

.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 0.75rem;
}

.stack-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 1rem 1.25rem;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  transition: border-color 0.2s;
}
.stack-item:hover { border-color: rgba(99,102,241,0.25); }

.stack-item__badge {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #6366f1;
  font-weight: 600;
}
.stack-item__name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #e2e8f0;
}
.stack-item__desc {
  font-size: 0.78rem;
  color: #475569;
}

.roadmap { display: flex; flex-direction: column; gap: 0.5rem; list-style: none; }

.roadmap__item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
}

.roadmap__status {
  flex-shrink: 0;
  width: 8px; height: 8px;
  border-radius: 50%;
}
.roadmap__status--done     { background: #22c55e; box-shadow: 0 0 6px #22c55e; }
.roadmap__status--progress { background: #f59e0b; box-shadow: 0 0 6px #f59e0b; }
.roadmap__status--planned  { background: #334155; }

.roadmap__label {
  flex: 1;
  font-size: 0.875rem;
  color: #94a3b8;
}

.roadmap__tag {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #334155;
  background: rgba(255,255,255,0.04);
  padding: 2px 8px;
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.06);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>