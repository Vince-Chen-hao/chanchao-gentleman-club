<script setup lang="ts">
import { computed } from 'vue'
import { cats, type Scenario } from '../utils/streaming'

const props = defineProps<{
  ranked: Scenario[]
  base: Scenario
  remaining: number
  dates: string[]
}>()
const emit = defineEmits<{ inspect: [scenario: Scenario] }>()

const names = ['投籃命中率', '罰球命中率', '三分球', '得分', '籃板', '助攻', '抄截', '阻攻', '失誤']
const units = [' 個百分點', ' 個百分點', ' 顆', ' 分', ' 個', ' 次', ' 次', ' 次', ' 次']
const starts = (s: Scenario) => s.daily.reduce((sum, day) => sum + day.lineup.length, 0)

function signed(value: number, places = 0) {
  const n = Number(value.toFixed(places))
  return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(places)
}
const pp = (delta: number) => signed(delta * 100, 2) + ' 個百分點'

const swaps = computed(() => {
  if (props.remaining <= 0) return []
  const before = cats(props.base.projection)
  const originalStarts = starts(props.base)
  return props.ranked.filter(s => s.add && s.drop).slice(0, 5).map(s => {
    const add = s.add!
    const dates = props.dates.filter((_, i) => s.daily[i]?.lineup.includes(add.name))
    const after = cats(s.projection)
    // Rank by simulated win probability, which already treats fewer turnovers as better.
    const changes = names.map((name, i) => {
      const delta = after[i] - before[i]
      const value = i < 2 ? signed(delta * 100, 2) : signed(delta, 1)
      return { label: name + ' ' + value + units[i], swing: s.catProb[i] - props.base.catProb[i] }
    }).sort((a, b) => b.swing - a.swing)
    const best = changes[0]
    const worst = changes[changes.length - 1]
    const caution = dates.length < add.days.length
      ? `新援有 ${add.days.length - dates.length} 場排不進先發`
      : add.played != null && add.played < 7
        ? `新援在球隊近 7 戰缺席 ${7 - add.played} 場`
        : props.remaining === 1 ? '會用掉本週最後 1 次新增額度' : `新增額度將剩 ${props.remaining - 1} 次`
    return {
      scenario: s, add: add.name, drop: s.drop!.name, dates: dates.join('、'),
      net: starts(s) - originalStarts, odds: s.prob - props.base.prob,
      gain: best.swing > 0 ? best : null, risk: worst.swing < 0 ? worst : null, caution,
    }
  })
})
</script>

<template>
  <section id="top-five" aria-labelledby="top-five-title">
    <h2 id="top-five-title">最佳換人建議</h2>
    <p v-if="remaining <= 0">本週新增額度已用完，暫無可執行的換人方案。</p>
    <p v-else-if="!swaps.length">目前沒有符合條件且能排進先發的換人組合。</p>
    <template v-else>
      <p>以下 {{ swaps.length }} 組方案擇一參考，不會自動換人。與最高勝率相差 0.5 個百分點以內，優先比較平均勝項。</p>
      <ol>
        <li v-for="(row, i) in swaps" :key="row.add + '/' + row.drop">
          <span class="place" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="players">
            <div><b class="gain">換入</b> <strong>{{ row.add }}</strong></div>
            <div><b class="risk">換出</b> {{ row.drop }}</div>
            <small>新援可計分日 {{ row.dates }}</small>
          </div>
          <div class="reasons">
            <div>
              <b class="gain">補強</b>
              <span v-if="row.gain">{{ row.gain.label }}，<span>該項勝率 {{ pp(row.gain.swing) }}</span></span>
              <span v-else>沒有單項勝率提升</span>
            </div>
            <div>
              <b class="risk">風險</b>
              <span v-if="row.risk">{{ row.risk.label }}，<span>該項勝率 {{ pp(row.risk.swing) }}</span></span>
              <span v-else>{{ row.caution }}</span>
            </div>
            <small v-if="row.risk">{{ row.caution }}</small>
          </div>
          <div class="outlook">
            <div>預測 {{ row.scenario.wins }}–{{ row.scenario.losses }}<template v-if="row.scenario.ties">–{{ row.scenario.ties }}</template> · 平均 {{ row.scenario.expected.toFixed(2) }} 項</div>
            <div>整週勝率 <strong>{{ (row.scenario.prob * 100).toFixed(2) }}%</strong></div>
            <div :class="{ gain: row.odds > 0, risk: row.odds < 0 }">{{ pp(row.odds) }}</div>
            <small>全隊可計分 {{ signed(row.net) }} 人次</small>
          </div>
          <button type="button" :aria-label="`查看比較，${row.add} 換下 ${row.drop}`" @click="emit('inspect', row.scenario)">
            查看比較 <span aria-hidden="true">↑</span>
          </button>
        </li>
      </ol>
    </template>
  </section>
</template>

<style scoped>
#top-five {
  --ink: #142843;
  --muted: #576578;
  --teal: #08745f;
  --line: #ded7c8;
  container-type: inline-size;
  margin-top: 36px;
  scroll-margin-top: 16px;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
}
h2 { margin: 0; font-size: clamp(23px, 3vw, 30px); line-height: 1.4 }
p { margin: 5px 0 0; color: var(--muted) }
ol { list-style: none; padding: 0; margin: 16px 0 0; display: grid; gap: 10px }
li {
  display: grid;
  grid-template-columns: auto minmax(210px, 1fr) minmax(330px, 1.6fr) 184px auto;
  grid-template-areas: "place players reasons outlook compare";
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: #fffdf8;
  border: 1px solid var(--line);
  border-radius: 10px;
}
li:first-child { background: #f0f8f4; border-color: #9ac7b7 }
.place { grid-area: place; font: 500 18px/36px 'DM Mono', monospace; text-align: center; width: 36px; border-radius: 50%; background: #f1ede4 }
li:first-child .place { color: white; background: var(--teal) }
.gain { color: var(--teal) }
.risk { color: #a73f27 }
.players { grid-area: players; overflow-wrap: anywhere }
b { margin-right: 6px; font-size: 13px; white-space: nowrap }
strong { font-size: 17px }
small { display: block; margin-top: 3px; font-size: 13px; color: var(--muted) }
.reasons { grid-area: reasons; display: grid; gap: 6px }
.reasons > div { display: flex; gap: 4px }
.reasons span > span { display: inline-block }
.outlook { grid-area: outlook; text-align: right; border-left: 1px solid var(--line) }
button {
  grid-area: compare;
  background: transparent;
  border: 1px solid #b9c1c5;
  border-radius: 6px;
  color: var(--ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  min-height: 44px;
  padding: 6px 12px;
}
button:hover { background: var(--ink); border-color: var(--ink); color: white }
button:focus-visible { outline: 3px solid #b5791b; outline-offset: 2px }
@container (max-width: 980px) {
  li {
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "place players outlook" ". reasons compare";
    gap: 12px;
    padding: 16px;
  }
  .outlook { border: 0 }
  button { justify-self: end }
}
@container (max-width: 560px) {
  li {
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "place players players" "reasons reasons reasons" "outlook outlook compare";
    gap: 10px;
    padding: 14px;
  }
  .place { align-self: start; font-size: 16px; width: 32px; line-height: 32px }
  .reasons { border-block: 1px solid var(--line); padding-block: 10px; gap: 4px }
  .outlook { text-align: left }
  button { padding-inline: 8px }
}
</style>
