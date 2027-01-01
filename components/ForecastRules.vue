<script setup lang="ts">
import guide from '../AGENTS.md?raw'

// Share the labelled section with project agents. Render only text, emphasis,
// inline code and HTTPS links, never raw HTML from the document.
const content = guide.match(/<!-- public-rules:start -->([\s\S]+?)<!-- public-rules:end -->/)?.[1]
if (!content) throw new Error('Missing public forecast rules in AGENTS.md')
const [intro, ...sections] = content.trim().split(/^### /m)
const steps = sections.map(section => {
  const [title, ...body] = section.trim().split(/\r?\n/)
  const parts = body.join(' ').trim().split(/(\[[^\]]+\]\(https:\/\/[^)\s]+\)|\*\*[^*]+\*\*|`[^`]+`)/g)
  const tokens = parts.filter(Boolean).map(text => {
    const link = text.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/)
    if (link) return { tag: 'a', href: link[2], text: link[1] }
    if (text.startsWith('**')) return { tag: 'strong', text: text.slice(2, -2) }
    if (text.startsWith('`')) return { tag: 'code', text: text.slice(1, -1) }
    return { tag: 'span', text }
  })
  return { title, tokens }
})
</script>

<template>
  <section id="update-rules" class="guide" aria-labelledby="guide-title">
    <h2 id="guide-title">更新與分析規則</h2>
    <p class="intro">{{ intro.trim() }}</p>
    <ol>
      <li v-for="step in steps" :key="step.title">
        <h3>{{ step.title }}</h3>
        <p><component :is="part.tag" v-for="(part, i) in step.tokens" :key="i" :href="part.href">{{ part.text }}</component></p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.guide { margin-top: 52px; padding-top: 28px; border-top: 2px solid #142843; color: #142843; scroll-margin-top: 16px; }
.guide h2 { margin: 0; font-size: clamp(26px, 4vw, 36px); line-height: 1.35; }
.guide p { margin: 8px 0 0; font-size: 15px; line-height: 1.85; color: #42546a; overflow-wrap: anywhere; }
.guide .intro { padding: 12px 16px; margin-top: 16px; border-left: 3px solid #08745f; background: #e7efe9; color: #154e44; }
.guide ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 36px; padding: 0; margin: 8px 0 0; list-style: decimal-leading-zero inside; }
.guide li { padding: 20px 0; border-bottom: 1px solid #ded7c8; }
.guide li::marker { color: #08745f; font: 16px 'DM Mono', monospace; }
.guide h3 { display: inline; margin: 0; font-size: 18px; line-height: 1.55; }
.guide a { color: #08745f; text-decoration: underline; text-underline-offset: 3px; }
.guide strong { color: #142843; }
.guide code { font-size: .92em; color: #76511b; }
@media (max-width: 760px) {
  .guide ol { grid-template-columns: minmax(0, 1fr); }
}
</style>
