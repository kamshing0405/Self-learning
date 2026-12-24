<script setup>
import { ref, computed, watch } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()
const fm = computed(() => frontmatter.value)
const p = computed(() => fm.value.profile || {})

const tabs = [
  { key: 'timeline', label: 'Timeline' },
  { key: 'career', label: 'Career' },
  { key: 'education', label: 'Education' },
  // short = label used on narrow screens, where the full one does not fit
  { key: 'learning', label: 'Projects & Notes', short: 'Projects' },
]
const active = ref('timeline')
const activeIndex = computed(() => tabs.findIndex((t) => t.key === active.value))

const href = (link) => {
  // full URLs and tel:/mailto: links are used as they are
  if (/^(https?:\/\/|tel:|mailto:)/.test(link)) return link
  const path = /\/$|\.[a-z]+$/i.test(link) ? link : link + '.html'
  return withBase(path)
}
const isExternal = (link) => /^https?:\/\//.test(link)

// Timeline category tags: type in index.md -> label shown in the rounded tag
const typeLabels = { job: 'Job', education: 'Education', learning: 'Learning', life: 'Life' }
const typeLabel = (t) => typeLabels[t] || t.charAt(0).toUpperCase() + t.slice(1)

// "Copy email" puts the address on the clipboard without printing it on the page
const copied = ref(false)
const legacyCopy = (text) => {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.cssText = 'position:fixed;opacity:0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  ta.remove()
  return ok
}
const copyEmail = async () => {
  let ok = false
  try {
    await navigator.clipboard.writeText(p.value.email)
    ok = true
  } catch {
    ok = legacyCopy(p.value.email)
  }
  if (!ok) {
    // last resort: open the visitor's email app
    window.location.href = `mailto:${p.value.email}`
    return
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}

// ---------- Career accordion ----------
// Jobs marked `minor: true` are merged into one "Earlier roles" row at the bottom.
const careerRows = computed(() => {
  const all = fm.value.career || []
  const rows = all.filter((c) => !c.minor).map((c) => ({ ...c, group: null }))
  const minor = all.filter((c) => c.minor)
  if (minor.length) {
    const years = minor.flatMap((c) => String(c.period).match(/\d{4}/g) || []).map(Number)
    const from = Math.min(...years)
    const to = Math.max(...years)
    rows.push({
      role: 'Earlier roles',
      company: minor.map((c) => c.role.replace(/\s*\(.*\)/, '')).join(', '),
      period: years.length ? (from === to ? `${from}` : `${from} – ${to}`) : '',
      tags: [...new Set(minor.flatMap((c) => c.tags || []))],
      group: minor,
    })
  }
  return rows
})
// tags listed under `highlightTags` in index.md are drawn in the brand colour
const hlTags = computed(() => new Set(fm.value.highlightTags || []))
// only one row is open at a time; clicking the open row closes it
const open = ref(0)
const toggle = (i) => {
  open.value = open.value === i ? null : i
}
// every time the Career tab is opened, the first job is expanded again
watch(active, (tab) => {
  if (tab === 'career') open.value = 0
})

// ---------- Photos inside a job ----------
// slides[i] = which photo job i is showing; it only changes when a dot is clicked.
const slides = ref({})
const slideOf = (i) => slides.value[i] || 0
</script>

<template>
  <div class="cv">
    <!-- ---------- Left: one profile card ---------- -->
    <aside class="cv-box cv-profile">
      <div class="cv-sec cv-id">
        <img v-if="p.photo" class="cv-avatar" :src="withBase(p.photo)" :alt="p.name" />
        <span v-if="p.badge" class="cv-badge"><i aria-hidden="true"></i>{{ p.badge }}</span>
        <h1 class="cv-name">{{ p.name }}</h1>
        <p class="cv-title">{{ p.title }}</p>
        <p v-if="p.summary" class="cv-summary">{{ p.summary }}</p>
        <ul v-if="p.highlights && p.highlights.length" class="cv-highlights">
          <li v-for="(h, i) in p.highlights" :key="i">{{ h }}</li>
        </ul>
        <dl v-if="p.info && p.info.length" class="cv-info">
          <div v-for="r in p.info || []" :key="r.label" class="cv-info-row">
            <dt>{{ r.label }}</dt>
            <dd>
              <a
                v-if="r.link"
                class="cv-link"
                :href="href(r.link)"
                :target="isExternal(r.link) ? '_blank' : null"
                rel="noopener"
              >{{ r.value }}</a>
              <template v-else>{{ r.value }}</template>
            </dd>
          </div>
        </dl>
        <div v-if="p.cv || p.email || (p.buttons && p.buttons.length)" class="cv-actions">
          <!-- cvPending: the PDF is not uploaded yet, so show the button but keep it inert -->
          <span v-if="p.cv && p.cvPending" class="cv-btn primary is-pending" aria-disabled="true">
            Download CV <span class="cv-btn-ext">Coming soon</span>
          </span>
          <a v-else-if="p.cv" class="cv-btn primary" :href="withBase(p.cv)" download>
            Download CV <span class="cv-btn-ext">PDF</span>
          </a>
          <a
            v-for="(b, i) in p.buttons || []"
            :key="b.text"
            :class="['cv-btn', { primary: !p.cv && i === 0 }]"
            :href="href(b.link)"
            :target="isExternal(b.link) ? '_blank' : null"
            rel="noopener"
          >{{ b.text }}<span v-if="isExternal(b.link)" class="cv-btn-ext" aria-hidden="true">↗</span></a>
          <button v-if="p.email" type="button" class="cv-btn cv-btn-email" @click="copyEmail">
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
        </div>
      </div>

      <section v-if="p.skills?.technical?.length || p.skills?.operations?.length || p.skills?.datacenter?.length" class="cv-sec">
        <h2 class="cv-box-title">Skills</h2>
        <template v-if="p.skills?.technical?.length">
          <p class="cv-sub">Technical</p>
          <div class="cv-chips">
            <span v-for="s in p.skills.technical" :key="s" class="cv-chip">{{ s }}</span>
          </div>
        </template>
        <template v-if="p.skills?.operations?.length">
          <p class="cv-sub">Operations</p>
          <div class="cv-chips">
            <span v-for="s in p.skills.operations" :key="s" class="cv-chip">{{ s }}</span>
          </div>
        </template>
        <template v-if="p.skills?.datacenter?.length">
          <p class="cv-sub">Data center (self-study)</p>
          <div class="cv-chips">
            <span v-for="s in p.skills.datacenter" :key="s" class="cv-chip">{{ s }}</span>
          </div>
        </template>
      </section>

      <section v-if="p.languages?.length" class="cv-sec">
        <h2 class="cv-box-title">Languages</h2>
        <ul class="cv-langs">
          <li v-for="l in p.languages" :key="l.name" class="cv-lang">
            <span class="cv-lang-name">{{ l.name }}</span>
            <span class="cv-lang-dots" :aria-label="`${l.level} out of 5`">
              <i v-for="n in 5" :key="n" :class="{ on: n <= l.level }"></i>
            </span>
            <span class="cv-lang-label">{{ l.label }}</span>
          </li>
        </ul>
      </section>
    </aside>

      <section class="cv-main">
        <div class="cv-seg" role="tablist" :style="{ '--cv-tabs': tabs.length }">
          <span class="cv-seg-pill" :style="{ transform: `translateX(${activeIndex * 100}%)` }" aria-hidden="true"></span>
          <button
            v-for="t in tabs"
            :key="t.key"
            role="tab"
            :aria-selected="active === t.key"
            :class="['cv-seg-btn', { on: active === t.key }]"
            @click="active = t.key"
          >
            <template v-if="t.short">
              <span class="cv-seg-full">{{ t.label }}</span>
              <span class="cv-seg-short">{{ t.short }}</span>
            </template>
            <template v-else>{{ t.label }}</template>
          </button>
        </div>

        <Transition name="cv-fade" mode="out-in">
          <div v-if="active === 'timeline'" key="timeline" class="cv-box cv-panel">
            <div v-for="(y, i) in fm.timeline || []" :key="y.year" class="cv-year">
              <span :class="['cv-year-num', { now: i === 0 }]">{{ y.year }}</span>
              <ul class="cv-year-items">
                <li v-for="(it, j) in y.items" :key="j" class="cv-year-item">
                  <span v-if="it.type" :class="['cv-tag', `cv-tag-${it.type}`]">{{ typeLabel(it.type) }}</span>
                  <span class="cv-year-text">{{ it.text ?? it }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div v-else-if="active === 'career'" key="career" class="cv-box cv-panel cv-acc">
            <div v-for="(c, i) in careerRows" :key="i" :class="['cv-job', { open: open === i }]">
              <button
                type="button"
                class="cv-job-head"
                :aria-expanded="open === i"
                :aria-controls="`cv-job-${i}`"
                @click="toggle(i)"
              >
                <span class="cv-job-main">
                  <span class="cv-job-role">{{ c.role }}</span>
                  <span v-if="c.company" class="cv-job-company">{{ c.company }}</span>
                  <span v-for="t in c.tags || []" :key="t" :class="['cv-chip', { hl: hlTags.has(t) }]">{{ t }}</span>
                </span>
                <span class="cv-date">{{ c.period }}</span>
                <span class="cv-chevron" aria-hidden="true"></span>
              </button>
              <div :id="`cv-job-${i}`" class="cv-job-body" :inert="!open === i">
                <div class="cv-job-inner">
                  <!-- several photos: one at a time, switched with the dots -->
                  <div
                    v-if="!c.group && c.images?.length"
                    class="cv-slides"
                  >
                    <div class="cv-slides-track" :style="{ transform: `translateX(-${slideOf(i) * 100}%)` }">
                      <figure v-for="(im, k) in c.images" :key="k" class="cv-slide" :aria-hidden="slideOf(i) !== k">
                        <img
                          :class="{ contain: im.fit === 'contain' }"
                          :src="withBase(im.src)"
                          :alt="im.alt || `${c.role} at ${c.company}`"
                        />
                        <figcaption v-if="im.caption">{{ im.caption }}</figcaption>
                      </figure>
                    </div>
                    <div v-if="c.images.length > 1" class="cv-slides-dots">
                      <button
                        v-for="(im, k) in c.images"
                        :key="k"
                        type="button"
                        :class="{ on: slideOf(i) === k }"
                        :aria-label="`Show photo ${k + 1} of ${c.images.length}`"
                        @click="slides[i] = k"
                      ></button>
                    </div>
                  </div>
                  <template v-if="c.group">
                    <div v-for="(g, k) in c.group" :key="k" class="cv-sub-job">
                      <div class="cv-row">
                        <span class="cv-item-title">{{ g.role }}<template v-if="g.company"> · {{ g.company }}</template></span>
                        <span class="cv-date">{{ g.period }}</span>
                      </div>
                      <ul v-if="g.points?.length" class="cv-points">
                        <li v-for="(pt, j) in g.points" :key="j">{{ pt }}</li>
                      </ul>
                    </div>
                  </template>
                  <div v-else :class="['cv-job-detail', { 'has-image': c.image }]">
                    <ul v-if="c.points?.length" class="cv-points">
                      <li v-for="(pt, j) in c.points" :key="j">{{ pt }}</li>
                    </ul>
                    <figure v-if="c.image" class="cv-job-figure">
                      <img :src="withBase(c.image)" :alt="c.imageAlt || `${c.role} at ${c.company}`" loading="lazy" />
                      <figcaption v-if="c.caption">{{ c.caption }}</figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="active === 'education'" key="education" class="cv-box cv-panel cv-edu">
            <div class="cv-degrees">
              <article v-for="(e, i) in fm.education || []" :key="i" :class="['cv-box', 'cv-degree', { now: e.status }]">
                <div class="cv-degree-head">
                  <div>
                    <span :class="['cv-tag', { 'cv-tag-job': e.status }]">{{ e.status || 'Completed' }}</span>
                    <h3 class="cv-degree-title">{{ e.degree }}</h3>
                    <p v-if="e.school" class="cv-detail">{{ e.school }}</p>
                  </div>
                  <div class="cv-degree-meta">
                    <span v-if="e.period">{{ e.period }}</span>
                    <span v-if="e.location">{{ e.location }}</span>
                  </div>
                </div>
                <p v-if="e.detail" class="cv-detail">{{ e.detail }}</p>
                <ul v-if="e.points?.length" class="cv-points">
                  <li v-for="(pt, j) in e.points" :key="j">{{ pt }}</li>
                </ul>
                <div v-if="e.courses?.length" class="cv-chips cv-degree-chips">
                  <span v-for="c in e.courses" :key="c" class="cv-chip">{{ c }}</span>
                </div>
              </article>
            </div>

            <template v-if="fm.certifications?.length">
              <p class="cv-label">Certifications</p>
              <div class="cv-grid-certs">
                <div v-for="(c, i) in fm.certifications" :key="i" class="cv-box cv-cert">
                  <span class="cv-cert-check" aria-hidden="true">✓</span>
                  <span class="cv-card-text">
                    <span class="cv-cert-name">{{ c.name }}</span>
                    <span v-if="c.desc || c.year" class="cv-card-desc">{{ [c.desc, c.year].filter(Boolean).join(' · ') }}</span>
                  </span>
                </div>
              </div>
            </template>

            <div v-if="fm.planned?.length" class="cv-planned">
              <span class="cv-sub">Planned certifications</span>
              <span v-for="c in fm.planned" :key="c" class="cv-chip cv-chip-dashed">{{ c }}</span>
            </div>
          </div>

          <div v-else key="learning" class="cv-box cv-panel cv-edu">
            <template v-if="fm.projects?.length">
              <p class="cv-label">Projects</p>
              <div class="cv-degrees">
                <article v-for="(w, i) in fm.projects" :key="i" :class="['cv-box', 'cv-project', { 'has-image': w.image }]">
                  <img v-if="w.image" class="cv-project-img" :src="withBase(w.image)" :alt="w.imageAlt || w.title" />
                  <div>
                    <span v-if="w.status" class="cv-tag cv-tag-education">{{ w.status }}</span>
                    <h3 class="cv-degree-title">{{ w.title }}</h3>
                    <p v-if="w.desc" class="cv-detail">{{ w.desc }}</p>
                  </div>
                  <div class="cv-project-body">
                    <ul v-if="w.points?.length" class="cv-points">
                      <li v-for="(pt, j) in w.points" :key="j">{{ pt }}</li>
                    </ul>
                    <div class="cv-project-foot">
                      <div v-if="w.tags?.length" class="cv-chips">
                        <span v-for="t in w.tags" :key="t" class="cv-chip">{{ t }}</span>
                      </div>
                      <a
                        v-if="w.link"
                        class="cv-btn"
                        :href="href(w.link)"
                        :target="isExternal(w.link) ? '_blank' : null"
                        rel="noopener"
                      >Visit site<span class="cv-btn-ext" aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                </article>
              </div>
              <p class="cv-label">Study notes</p>
            </template>
            <div class="cv-learning">
              <a v-for="(n, i) in fm.learning || []" :key="i" class="cv-box cv-card" :href="href(n.link)">
                <span class="cv-card-text">
                  <span class="cv-card-title">{{ n.title }}</span>
                  <span class="cv-card-desc">{{ n.desc }}</span>
                </span>
                <span class="cv-card-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Transition>
      </section>
  </div>
</template>

<style scoped>
.cv {
  /* fall back to VitePress colours if the page has no `pageClass: cv-home` */
  --card: var(--cv-card, var(--vp-c-bg-soft));
  --card-border: var(--cv-card-border, transparent);
  --gap: 16px;
  /* same width and side padding as the nav bar (.VPNavBar .container) */
  max-width: var(--vp-layout-max-width);
  margin: 0 auto;
  padding: 40px 32px 80px;
  display: grid;
  /* left 40% / right 60%; stretch = both columns share top and bottom edges */
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  align-items: stretch;
  gap: 24px;
}

/* every card on the page */
.cv-box {
  padding: 20px 22px;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--card);
  transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
}
.cv-box-title {
  margin: 0 0 12px;
  padding: 0;
  border: none;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

/* cards rise in one after another on load */
.cv > * {
  animation: cv-rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.cv > :nth-child(2) {
  animation-delay: 0.08s;
}
@keyframes cv-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

/* ---------- Left: profile card, split into sections by hairlines ---------- */
.cv-profile {
  padding: 0;
}
.cv-sec {
  padding: 20px 26px;
}
.cv-sec + .cv-sec {
  border-top: 1px solid var(--vp-c-divider);
}
.cv-id {
  padding: 28px 26px 24px;
}
.cv-avatar {
  display: block;
  width: 96px;
  height: 96px;
  margin-bottom: 16px;
  border-radius: 50%;
  object-fit: cover;
}
.cv-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 0 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  line-height: 24px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.cv-badge i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: cv-pulse 2s ease-in-out infinite;
}
@keyframes cv-pulse {
  50% {
    opacity: 0.3;
  }
}
.cv-name {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}
.cv-title {
  margin: 6px 0 12px;
  color: var(--vp-c-brand-1);
  font-size: 16px;
  font-weight: 500;
}
.cv-summary {
  margin: 0;
  max-width: 52ch;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.75;
}
.cv-highlights {
  margin: 12px 0 0;
  padding-left: 18px;
  list-style: disc;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.cv-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}
.cv-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 18px;
  line-height: 36px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background: transparent;
  text-decoration: none;
  transition: color 0.25s, border-color 0.25s, background-color 0.25s, transform 0.15s;
}
.cv-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.cv-btn.primary.is-pending,
.cv-btn.primary.is-pending:hover {
  border-color: transparent;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  cursor: default;
}
.cv-btn.is-pending:active {
  transform: none;
}
/* fixed width so the label swap to "Copied" does not shift the row */
.cv-btn-email {
  justify-content: center;
  min-width: 112px;
  cursor: pointer;
}
.cv-btn:active {
  transform: scale(0.97);
}
.cv-btn.primary {
  border-color: var(--vp-button-brand-border);
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
}
.cv-btn.primary:hover {
  border-color: var(--vp-button-brand-hover-border);
  color: var(--vp-button-brand-hover-text);
  background: var(--vp-button-brand-hover-bg);
}
.cv-btn-ext {
  font-size: 12px;
  font-weight: 500;
  opacity: 0.8;
}

.cv-info {
  margin: 16px 0 0;
}
.cv-info-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 0;
  font-size: 14px;
  line-height: 1.6;
}
.cv-info-row dt {
  color: var(--vp-c-text-2);
}
.cv-info-row dd {
  margin: 0;
  color: var(--vp-c-text-1);
  text-align: right;
  overflow-wrap: anywhere;
}
.cv-link {
  padding: 0;
  font: inherit;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  background: none;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color 0.25s;
}
.cv-link:hover {
  color: var(--vp-c-brand-2);
}

.cv-sub {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.cv-chips + .cv-sub {
  margin-top: 14px;
}
.cv-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.cv-chip {
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  padding: 1px 10px;
  border-radius: 12px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  white-space: nowrap;
}
.cv-chip.hl {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.cv-chip-dashed {
  background: transparent;
  border: 1px dashed var(--vp-c-divider);
  padding: 0 10px;
}

/* language rows: name · 5 dots · level */
.cv-langs {
  list-style: none;
  padding: 0;
  margin: 0;
}
.cv-lang {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 64px;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
  font-size: 13px;
}
.cv-lang-name {
  color: var(--vp-c-text-1);
}
.cv-lang-dots {
  display: flex;
  gap: 4px;
}
.cv-lang-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-divider);
}
.cv-lang-dots i.on {
  background: var(--vp-c-brand-1);
}
.cv-lang-label {
  font-size: 12px;
  color: var(--vp-c-text-3);
  text-align: right;
}

/* ---------- Segmented buttons ---------- */
.cv-seg {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--cv-tabs), 1fr);
  padding: 4px;
  margin-bottom: var(--gap);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  background: var(--card);
}
.cv-seg-pill {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / var(--cv-tabs));
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.cv-seg-btn {
  position: relative;
  z-index: 1;
  padding: 9px 0;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: color 0.2s;
}
.cv-seg-btn:hover {
  color: var(--vp-c-text-1);
}
.cv-seg-btn.on {
  color: var(--vp-c-brand-1);
}
.cv-seg-btn:focus-visible,
.cv-job-head:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.cv-seg-short {
  display: none;
}
@media (max-width: 960px) {
  .cv-seg-full {
    display: none;
  }
  .cv-seg-short {
    display: inline;
  }
}

/* fade when switching tabs */
.cv-fade-enter-active,
.cv-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.cv-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.cv-fade-leave-to {
  opacity: 0;
}

/* right column: tabs on top, the panel fills the rest so its bottom edge
   lines up with the profile card */
.cv-main {
  display: flex;
  flex-direction: column;
}
.cv-panel {
  flex: 1;
  font-size: 15px;
}
/* cards inside a panel sit on the page colour instead of white-on-white */
.cv-panel .cv-box {
  background: var(--vp-c-bg);
}
.cv-edu > .cv-label:first-child {
  margin-top: 0;
}

/* ---------- Year-by-year timeline ---------- */
.cv-year {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.cv-year:first-child {
  border-top: none;
  padding-top: 0;
}
.cv-year:last-child {
  padding-bottom: 0;
}
.cv-year-num {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}
.cv-year-num.now {
  color: var(--vp-c-brand-1);
}
.cv-year-items {
  list-style: none;
  margin: 0;
  padding: 0;
  line-height: 1.6;
}
.cv-year-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 2px 0;
  color: var(--vp-c-text-1);
}
.cv-year-item + .cv-year-item {
  margin-top: 8px;
}

/* rounded category tags, in VitePress's own colours */
.cv-tag {
  display: inline-block;
  flex-shrink: 0;
  min-width: 84px;
  text-align: center;
  padding: 0 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  line-height: 22px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.cv-tag-job {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.cv-tag-education {
  background: var(--vp-c-green-soft);
  color: var(--vp-c-green-1);
}
.cv-tag-learning {
  background: var(--vp-c-yellow-soft);
  color: var(--vp-c-yellow-1);
}
/* life uses the default grey tag (.cv-tag) */

/* ---------- Career accordion ---------- */
.cv-acc {
  padding: 4px 10px;
}
/* the gap keeps the hover highlight clear of the divider lines */
.cv-job {
  padding: 6px 0;
}
.cv-job + .cv-job {
  border-top: 1px solid var(--vp-c-divider);
}
.cv-job-head {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 14px 12px;
  border-radius: 8px;
  text-align: left;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.2s;
}
.cv-job-head:hover {
  background: var(--vp-c-default-soft);
}
.cv-job-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 8px;
}
/* role, company and tags each take their own line */
.cv-job-role,
.cv-job-company {
  flex-basis: 100%;
}
.cv-job-role {
  font-size: 17px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.cv-job.open .cv-job-role {
  color: var(--vp-c-brand-1);
}
.cv-job-company {
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.cv-date {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.cv-chevron {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin: -4px 4px 0;
  border-right: 1.5px solid var(--vp-c-text-3);
  border-bottom: 1.5px solid var(--vp-c-text-3);
  transform: rotate(45deg);
  transition: transform 0.3s, margin 0.3s;
}
.cv-job.open .cv-chevron {
  margin-top: 4px;
  transform: rotate(-135deg);
}
/* 0fr -> 1fr animates to the content's own height */
.cv-job-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.cv-job.open .cv-job-body {
  grid-template-rows: 1fr;
}
.cv-job-inner {
  overflow: hidden;
  min-height: 0;
  padding: 0 12px;
  opacity: 0;
  transition: opacity 0.3s;
}
.cv-job.open .cv-job-inner {
  opacity: 1;
}
.cv-job-inner > :last-child {
  margin-bottom: 16px;
}
/* optional photo beside the bullet points */
.cv-job-detail.has-image {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  align-items: start;
  gap: 20px;
}
.cv-job-figure {
  margin: 6px 0 0;
}
.cv-job-figure img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
}
/* fit: contain = show the whole picture (logos) on white instead of cropping */
.cv-job-figure img.contain {
  object-fit: contain;
  background: #ffffff;
}
.cv-slides {
  position: relative;
  margin: 4px 0 14px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}
.cv-slides-track {
  display: flex;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
.cv-slide {
  position: relative;
  flex: 0 0 100%;
  margin: 0;
}
.cv-slide img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  object-fit: cover;
}
.cv-slide img.contain {
  box-sizing: border-box;
  /* breathing room so small logos are not blown up to the full frame */
  padding: 28px 15%;
  object-fit: contain;
  background: #ffffff;
}
.cv-slide figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20px 14px 26px;
  font-size: 12px;
  color: #ffffff;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
}
.cv-slides-dots {
  position: absolute;
  left: 50%;
  bottom: 12px;
  display: flex;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.35);
  transform: translateX(-50%);
}
.cv-slides-dots button {
  width: 10px;
  height: 10px;
  padding: 0;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: width 0.3s, background-color 0.3s;
}
.cv-slides-dots button:hover {
  background: #ffffff;
}
.cv-slides-dots button.on {
  width: 28px;
  background: #ffffff;
}
.cv-job-figure figcaption {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--vp-c-text-3);
  text-align: center;
}
.cv-sub-job + .cv-sub-job {
  margin-top: 16px;
}
.cv-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: baseline;
}
.cv-item-title {
  margin: 0;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}
.cv-points {
  margin: 4px 0 0;
  padding-left: 18px;
  list-style: disc;
  font-size: 15px;
  color: var(--vp-c-text-2);
  line-height: 1.75;
}
.cv-points li::marker {
  color: var(--vp-c-text-3);
}
.cv-points li + li {
  margin-top: 4px;
}
.cv-detail {
  margin: 2px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* ---------- Education ---------- */
.cv-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gap);
}
.cv-degrees {
  display: grid;
  gap: 12px;
}
.cv-degree {
  position: relative;
  overflow: hidden;
  padding: 18px 20px 18px 24px;
}
/* accent bar on the left; brand colour for the degree in progress */
.cv-degree::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--vp-c-divider);
}
.cv-degree.now::before {
  background: var(--vp-c-brand-1);
}
.cv-degree-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.cv-degree .cv-tag {
  min-width: 0;
  margin-bottom: 8px;
}
.cv-degree-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}
.cv-degree-meta {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}
.cv-degree .cv-points {
  margin-top: 12px;
}
.cv-degree-chips {
  margin-top: 12px;
}
.cv-label {
  margin: 24px 0 10px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.cv-grid-certs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}
.cv-cert {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
}
.cv-cert:hover,
.cv-degree:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.cv-cert-check {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
  line-height: 24px;
  text-align: center;
  background: var(--vp-c-green-soft);
  color: var(--vp-c-green-1);
}
.cv-cert-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.cv-planned {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
}
.cv-planned .cv-sub {
  margin: 0 6px 0 0;
}

/* ---------- Projects ---------- */
.cv-project {
  display: grid;
  gap: 14px 20px;
}
.cv-project.has-image {
  grid-template-columns: 200px minmax(0, 1fr);
  align-items: center;
}
.cv-project-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}
.cv-project .cv-tag {
  min-width: 0;
  margin-bottom: 8px;
}
/* points, tags and button run under both the screenshot and the title */
.cv-project-body {
  grid-column: 1 / -1;
}
.cv-project-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
}

/* ---------- Learning cards: one per row ---------- */
.cv-learning {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.cv-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  text-decoration: none;
  color: var(--vp-c-text-1);
}
.cv-learning .cv-card {
  padding: 22px 24px;
}
.cv-learning .cv-card-title {
  font-size: 17px;
}
.cv-learning .cv-card-desc {
  font-size: 14px;
}
.cv-learning .cv-card-arrow {
  font-size: 18px;
}
.cv-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.cv-card-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.cv-card-title {
  font-weight: 600;
}
.cv-card-desc {
  font-size: 12px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.cv-card-arrow {
  color: var(--vp-c-text-3);
  font-size: 15px;
  transition: transform 0.2s, color 0.2s;
}
.cv-card:hover .cv-card-arrow {
  color: var(--vp-c-brand-1);
  transform: translateX(3px);
}

/* ---------- Mobile ---------- */
@media (max-width: 768px) {
  .cv {
    --gap: 12px;
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 24px 20px 64px;
  }
  .cv-sec,
  .cv-id {
    padding: 18px 20px;
  }
  .cv-grid-2 {
    grid-template-columns: 1fr;
  }
  .cv-name {
    font-size: 26px;
  }
  .cv-year {
    grid-template-columns: 48px minmax(0, 1fr);
    gap: 12px;
  }
  .cv-year-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .cv-tag {
    min-width: 0;
  }
  .cv-job-detail.has-image {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .cv-project.has-image {
    grid-template-columns: 1fr;
  }
  .cv-job-head {
    flex-wrap: wrap;
    padding: 12px 8px;
  }
  .cv-job-main {
    flex-basis: calc(100% - 32px);
  }
  .cv-job-head .cv-date {
    order: 3;
  }
  .cv-row,
  .cv-degree-head {
    flex-direction: column;
    gap: 0;
  }
  .cv-degree-meta {
    align-items: flex-start;
    margin-top: 4px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cv > *,
  .cv-badge i {
    animation: none;
  }
  .cv-box,
  .cv-btn,
  .cv-seg-pill,
  .cv-fade-enter-active,
  .cv-fade-leave-active,
  .cv-chevron,
  .cv-job-body,
  .cv-job-inner,
  .cv-slides-track,
  .cv-slides-dots button,
  .cv-card-arrow {
    transition: none;
  }
  .cv-box:hover {
    transform: none;
  }
}
</style>
