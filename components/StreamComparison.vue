<script setup lang="ts">
import { computed, ref } from 'vue'
import { cats, type Input, type Player, type Scenario } from '../utils/streaming'

const props = defineProps<{
  input: Input
  base: Scenario
  pick: Scenario
  opponent: number[]
  opponentDays: number[]
}>()

const categories = [
  ['FG%', '投籃命中率'], ['FT%', '罰球命中率'], ['3PTM', '三分球'],
  ['PTS', '得分'], ['REB', '籃板'], ['AST', '助攻'], ['ST', '抄截'],
  ['BLK', '阻攻'], ['TO', '失誤'],
]
const views = ['九項比較', '球員貢獻', '每日排陣', '模擬分布']
const view = ref(0)
const isSwap = computed(() => !!props.pick.add && !!props.pick.drop)
const isBench = computed(() => props.pick.sits !== undefined)
const comparing = computed(() => isSwap.value || !!props.pick.sits?.length)
const afterLabel = computed(() => isBench.value ? '調整後' : '換人後')

function number(n: number, places = 1, sign = false) {
  const rounded = Number(n.toFixed(places))
  return (rounded < 0 ? '−' : sign && rounded > 0 ? '+' : '') + Math.abs(rounded).toFixed(places)
}
const percent = (rate: number) => number(rate * 100, isBench.value ? 2 : 1) + '%'
const pp = (rate: number) => number(rate * 100, 2, true)
const color = (n: number) => n > 0 ? 'gain' : n < 0 ? 'cost' : 'neutral'
function amount(value: number, i: number, signed = false) {
  return i < 2
    ? number(value * 100, 2, signed) + (signed ? ' 個百分點' : '%')
    : number(value, 1, signed)
}
function actual(raw: number[], i: number) {
  if (i > 1) return String(raw[i+2])
  return raw[i*2+1] > 0 ? amount(raw[i*2] / raw[i*2+1], i) : '—'
}
const contributionRaw = computed(() => {
  const extra = props.base.projection.map((n, i) => n - props.input.actual.left[i])
  return categories.map((_, i) => i < 2 ? actual(extra, i) : amount(extra[i+2], i))
})
const counts = (s: Scenario, p: Player) => s.daily.filter(d => d.lineup.includes(p.name)).length
const totalStarts = (s: Scenario) => s.daily.reduce((n, d) => n + d.lineup.length, 0)
const rows = computed(() => {
  const before = cats(props.base.projection)
  const after = cats(props.pick.projection)
  const opp = cats(props.opponent)
  return categories.map(([code, name], i) => {
    const direction = i === 8 ? -1 : 1
    const margin = (after[i] - opp[i]) * direction
    const delta = after[i] - before[i]
    const chance = props.pick.catProb[i]
    return {
      i, code, name, before: before[i], after: after[i], opp: opp[i],
      delta, benefit: delta * direction, margin, beforeMargin: (before[i] - opp[i]) * direction,
      chance, swing: chance - props.base.catProb[i], tie: props.pick.catDraw[i],
    }
  })
})
type Row = typeof rows.value[number]
function swingText(r: Row) {
  const change = r.delta > 0 ? '增加' : '減少'
  const unit = ['', '', ' 顆', ' 分', ' 個', ' 次', ' 次', ' 次', ' 次'][r.i]
  const quantity = r.i < 2 ? number(Math.abs(r.delta) * 100, 2) + ' 個百分點' : number(Math.abs(r.delta)) + unit
  const output = Math.abs(r.delta) < 1e-8 ? '預估不變' : `預估${change} ${quantity}`
  return `${r.name}${output}，該項勝率 ${pp(r.swing)} 個百分點。`
}
function marginText(r: Row) {
  const abs = Math.abs(r.margin)
  if (abs < 1e-8) return '打平'
  const gap = r.i < 2 ? number(abs * 100, 2) + ' 個百分點' : number(abs)
  return (r.margin > 0 ? '領先 ' : '落後 ') + gap
}
const changes = computed(() => {
  const sorted = [...rows.value].sort((a, b) => b.swing - a.swing)
  const tight = [...rows.value].sort((a, b) =>
    Math.abs(2 * a.chance + a.tie - 1) - Math.abs(2 * b.chance + b.tie - 1)
  )
  const opportunity = tight[0]
  const narrowLead = tight.find(r => r.margin > 0 && r !== opportunity)
  if (!comparing.value) {
    return [
      ['勝負最接近', `${opportunity.name}預估${marginText(opportunity)}，單項勝率 ${percent(opportunity.chance)}。`],
      narrowLead
        ? ['留意領先幅度', `${narrowLead.name}${marginText(narrowLead)}，對手反超機率 ${percent(1 - narrowLead.chance - narrowLead.tie)}。`]
        : ['留意變數', '傷病與賽前輪休可能改變可計分人次，開打前請再確認先發名單。'],
    ]
  }
  const best = sorted[0], worst = sorted[sorted.length - 1]
  if (isBench.value) {
    const lost = rows.value.filter(r => r.beforeMargin > 1e-9 && r.margin <= 1e-9)
    const leads = lost.length
      ? `原先領先的項目中，${lost.map(r => r.code + ' 轉為' + marginText(r)).join('、')}。`
      : props.base.wins ? `原先預估領先的 ${props.base.wins} 項仍領先。` : ''
    return [
      ['少上場的效益', (best.swing > 0 ? swingText(best) : '沒有單項勝率提升。') + `整週勝率 ${pp(props.pick.prob - props.base.prob)} 個百分點。`],
      ['代價與風險', (worst.swing < 0 ? swingText(worst) : '未見單項勝率降低。') + leads],
    ]
  }
  const add = props.pick.add!, drop = props.pick.drop!
  const starts = counts(props.pick, add)
  const net = totalStarts(props.pick) - totalStarts(props.base)
  const risk = starts < add.days.length
    ? `新援有 ${add.days.length - starts} 場無法排進先發。`
    : add.played != null && add.played < 7
      ? `新援在球隊近 7 戰缺席 ${7 - add.played} 場，需留意輪替。`
      : '換人會用掉 1 次新增額度。'
  return [
    [best.swing > 0 ? '最能補強' : '效益有限',
      (best.swing > 0 ? swingText(best) : '沒有單項勝率提升。') +
      `新援可計 ${starts} 場，原球員可計 ${counts(props.base, drop)} 場，全隊${net ? (net > 0 ? '多 ' : '少 ') + Math.abs(net) + ' 人次' : '人次不變'}。`],
    ['代價與風險', (worst.swing < 0 ? swingText(worst) : '未見單項勝率降低。') + risk],
  ]
})
const playerRows = computed(() => {
  if (isBench.value) {
    return props.input.ours.flatMap(p => {
      const starts = counts(props.base, p)
      if (!comparing.value) return starts ? [{ p, label: '原先發', starts }] : []
      const dates = props.pick.sits!.filter(s => s.name === p.name).map(s => props.input.dates[s.day])
      return dates.length ? [{ p, label: dates.join('、') + ' 坐板凳', starts: dates.length }] : []
    })
  }
  if (!isSwap.value) {
    return props.input.ours.filter(p => props.input.drops.includes(p.name)).map(p => ({
      p, label: '可換', starts: counts(props.base, p),
    }))
  }
  return [
    { p: props.pick.add!, label: '換入', starts: counts(props.pick, props.pick.add!) },
    { p: props.pick.drop!, label: '換出', starts: counts(props.base, props.pick.drop!) },
  ]
})
const shooting = (p: Player, i: number, starts: number) =>
  `${number(p.stats[i*2] * starts)} / ${number(p.stats[i*2+1] * starts)}`
function contribution(p: Player, i: number, games: number) {
  if (i > 1) return amount(p.stats[i+2] * games, i)
  return games > 0 && p.stats[i*2+1] > 0 ? amount(p.stats[i*2] / p.stats[i*2+1], i) : '—'
}
const outcomes = computed(() => [props.base, props.pick].slice(0, comparing.value ? 2 : 1)
  .map((s, i) => ({
    label: i ? afterLabel.value : '原陣容',
    result: [s.prob, s.draw, Math.max(0, 1 - s.prob - s.draw)],
  })))
const peak = computed(() => Math.max(...props.base.dist, ...props.pick.dist, 0.01))
const pureCenters = computed(() => {
  const centers = [...props.input.ours, ...props.input.market]
    .filter(p => p.pos.length === 1 && p.pos[0] === 'C').map(p => p.name)
  return props.pick.daily.map(day => day.lineup.filter(name => centers.includes(name)).length)
})
</script>

<template>
  <section class="sc" :aria-label="isBench ? '板凳方案比較' : '方案比較'">
    <div class="sc-notes" aria-live="polite">
      <div v-for="([title, note], i) in changes" :key="i">
        <strong>{{ title }}</strong>
        <p>{{ note }}</p>
      </div>
    </div>
    <div class="sc-tabs" role="group" aria-label="選擇比較內容">
      <button v-for="(item, i) in views" :key="item" type="button" :aria-pressed="view === i" @click="view = i">{{ item }}</button>
    </div>

    <div v-if="view === 0" class="sc-panel">
      <div class="sc-rows" role="table" :aria-label="isBench ? '板凳安排九項預估比較' : '阿肥與對手九項預估比較'">
        <div class="sc-grid sc-top" role="row">
          <span role="columnheader">項目</span>
          <span role="columnheader">目前<br>阿肥 / 對手</span>
          <span role="columnheader">阿肥預估<br>原陣容</span>
          <span role="columnheader">{{ comparing ? afterLabel : '阿肥' }}<br>{{ comparing ? '淨變化' : '剩餘貢獻' }}</span>
          <span role="columnheader">對手預估<br>阿肥差距</span>
          <span role="columnheader">單項勝率<span v-if="comparing"> / 變化</span></span>
        </div>
        <div v-for="r in rows" :key="r.code" class="sc-grid sc-row" role="row">
          <div class="sc-label" role="rowheader"><b>{{ r.code }}</b><small>{{ r.name }}</small></div>
          <div class="sc-now" role="cell">
            <small class="small-screen">目前阿肥 / 對手</small>
            {{ actual(input.actual.left, r.i) }} <span class="neutral">/</span> {{ actual(input.actual.right, r.i) }}
          </div>
          <div class="sc-before" role="cell">
            <small class="small-screen">原陣容</small>
            {{ amount(r.before, r.i) }}
          </div>
          <div class="sc-after" role="cell">
            <small class="small-screen">{{ comparing ? afterLabel : '剩餘貢獻' }}</small>
            <template v-if="comparing">
              <b>{{ amount(r.after, r.i) }}</b>
              <small :class="color(r.benefit)">{{ amount(r.delta, r.i, true) }}</small>
            </template>
            <template v-else>
              <b>{{ contributionRaw[r.i] }}</b>
            </template>
          </div>
          <div class="sc-other" role="cell">
            <small class="small-screen">對手預估</small>
            {{ amount(r.opp, r.i) }}
            <small :class="color(r.margin)">{{ marginText(r) }}</small>
          </div>
          <div class="sc-odds" role="cell">
            <div>
              <b><span class="small-screen">勝率 </span>{{ percent(r.chance) }}</b>
              <small v-if="comparing" :class="color(r.swing)">{{ pp(r.swing) }} 個百分點</small>
              <small v-else>平 {{ percent(r.tie) }}</small>
            </div>
            <div class="sc-track" aria-hidden="true">
              <i :style="{ width: percent(r.chance) }"></i>
              <i :style="{ width: percent(r.tie) }"></i>
              <em v-if="comparing" :style="{ left: percent(base.catProb[r.i]) }"></em>
            </div>
            <small v-if="comparing" class="sc-breakdown">原 {{ percent(base.catProb[r.i]) }}　平 {{ percent(r.tie) }}</small>
          </div>
        </div>
      </div>
      <p class="sc-explain">
        <span><i class="win"></i>贏</span><span><i class="draw"></i>平</span><span><i class="lose"></i>輸</span>
        <span v-if="comparing"><i class="marker"></i>原勝率</span>
        <span>TO 越少越好。命中率依總命中數與總出手數加權。</span>
      </p>
    </div>

    <div v-else-if="view === 1" class="sc-panel">
      <div class="sc-players">
        <article v-for="{ p, label, starts } in playerRows" :key="p.name">
          <div class="sc-person">
            <small>{{ label }} · {{ p.nba }} · {{ p.pos.join(' / ') }}</small>
            <h4>{{ p.name }}</h4>
            <div>
              <template v-if="isBench && comparing">原計 {{ counts(base, p) }} 場，少上 {{ starts }} 場，仍計 {{ counts(pick, p) }} 場</template>
              <template v-else>剩餘 {{ p.days.length }} 場，採計 {{ starts }} 場</template>
              <span v-if="p.gp != null"> · 近 14 天出賽 {{ p.gp }} 場</span>
            </div>
            <div v-if="p.played != null || p.minutes != null">
              <span v-if="p.played != null">球隊近 7 戰打 {{ p.played }} 場　</span>
              <span v-if="p.minutes != null">場均 {{ number(p.minutes) }} 分鐘</span>
            </div>
          </div>
          <table>
            <thead><tr><th>項目</th><th>近 14 天場均</th><th>{{ isBench && comparing ? '本次扣除' : '剩餘預計貢獻' }}</th></tr></thead>
            <tbody>
              <tr v-for="([code], i) in categories" :key="code">
                <th scope="row">{{ code }}</th>
                <td>{{ contribution(p, i, 1) }}<small v-if="i < 2">{{ shooting(p, i, 1) }}</small></td>
                <td>{{ contribution(p, i, starts) }}<small v-if="i < 2">{{ shooting(p, i, starts) }}</small></td>
              </tr>
            </tbody>
          </table>
        </article>
      </div>
      <p v-if="isBench && !playerRows.length" class="sc-explain">本週已沒有可計分的先發場次。</p>
      <p v-else-if="isBench && comparing" class="sc-explain">只扣除選定日期的預估數據。命中率下方是扣除的命中數 / 出手數，對全隊命中率的影響請看九項比較。</p>
      <p v-else class="sc-explain">命中率下方為命中數 / 出手數。球員貢獻只算可計分的場次，九項比較另計入全隊排陣變化。</p>
    </div>

    <div v-else-if="view === 2" class="sc-panel">
      <div class="sc-head">
        <h4>剩餘可計分人次</h4>
        <span>阿肥 {{ totalStarts(base) }}<template v-if="comparing"> → {{ totalStarts(pick) }}</template>　對手 {{ opponentDays.reduce((sum, n) => sum + n, 0) }}</span>
      </div>
      <div class="sc-days">
        <article v-for="(day, i) in pick.daily" :key="input.dates[i]">
          <div class="sc-cap">
            <b>{{ input.dates[i] }}</b>
            <span>先發 <template v-if="comparing">{{ base.daily[i].lineup.length }} → </template>{{ day.lineup.length }} / 11</span>
            <span>對手 {{ opponentDays[i] }} 人</span>
          </div>
          <p v-if="isSwap" class="sc-rotations">
            <span v-if="pick.add?.days.includes(i)" :class="day.lineup.includes(pick.add.name) ? 'gain' : 'cost'">
              {{ pick.add.name }} {{ day.lineup.includes(pick.add.name) ? '計分' : '無法排入' }}
            </span>
            <span v-if="pick.drop && base.daily[i].lineup.includes(pick.drop.name)" class="cost">扣除 {{ pick.drop.name }} 1 場</span>
          </p>
          <ul v-if="day.lineup.length" class="sc-lineup">
            <li v-for="name in day.lineup" :key="name" :class="{ fresh: !base.daily[i].lineup.includes(name) }">{{ name }}</li>
          </ul>
          <p v-else>沒有先發出賽</p>
          <p v-if="day.bench.length" class="sc-bench">有賽未計分　{{ day.bench.join('、') }}</p>
          <p v-if="pureCenters[i] === 5" class="sc-bench">5 位純中鋒已用完 2 個 C 與 3 個 Util 名額。</p>
          <p v-else-if="day.lineup.length === 11 && !isBench" class="sc-bench">先發已滿，再補人會排擠原有先發。</p>
        </article>
      </div>
      <p class="sc-explain">日期為 Yahoo 比賽日。每天最多 11 人，另受球員位置限制。{{ isBench ? '坐板凳後空位不遞補' : '綠底為新增先發' }}，實際排陣仍需在 Yahoo 手動調整。</p>
    </div>

    <div v-else class="sc-panel">
      <h4>整週對戰結果</h4>
      <div v-for="out in outcomes" :key="out.label" class="sc-outcome">
        <div><strong>{{ out.label }}</strong><span v-for="(value, i) in out.result" :key="i">{{ ['勝','平','敗'][i] }} {{ percent(value) }}</span></div>
        <div class="sc-track" aria-hidden="true">
          <i :style="{ width: percent(out.result[0]) }"></i>
          <i :style="{ width: percent(out.result[1]) }"></i>
        </div>
      </div>
      <div class="sc-head">
        <h4>能贏幾項？</h4>
        <span>平均拿下 {{ number(base.expected, 2) }}<template v-if="comparing"> → {{ number(pick.expected, 2) }}</template> 項</span>
      </div>
      <div class="sc-hist">
        <div class="sc-dist">
          <span>勝項數</span><span></span><span>原陣容</span><span v-if="comparing">{{ afterLabel }}</span>
        </div>
        <div v-for="(rate, i) in pick.dist" :key="i" class="sc-dist" :class="{ mode: rate === Math.max(...pick.dist) }">
          <span>{{ i }} 項</span>
          <div aria-hidden="true">
            <i :style="{ width: percent(base.dist[i] / peak) }"></i>
            <i v-if="comparing" :style="{ width: percent(rate / peak) }"></i>
          </div>
          <span>{{ percent(base.dist[i]) }}</span>
          <b v-if="comparing">{{ percent(rate) }}</b>
        </div>
      </div>
      <p class="sc-explain">勝項數只算贏下的項目。遇到單項平局，4 勝 3 敗 2 平也能贏得本週對戰。機率經四捨五入。</p>
    </div>
  </section>
</template>

<style scoped>
.sc {
  --ink: #142843;
  --green: #08745f;
  --rust: #ad4730;
  --rule: #ded7c8;
  --mono: 'DM Mono', 'Noto Sans TC', monospace;
  min-width: 0;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
  container-type: inline-size;
}
.sc p, .sc h4, .sc ul { margin: 0 }
.sc h4 { font-size: 17px; line-height: 1.4 }
.sc .gain { color: var(--green) }
.sc .cost { color: var(--rust) }
.sc .neutral { color: #647181 }
.sc-notes, .sc-players, .sc-days { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,300px),1fr)); gap: 12px }
.sc-notes > div { padding: 14px 18px; border-radius: 8px; background: #e8f3ec; color: #143e3b }
.sc-notes > div + div { background: #f8ece4; color: #693425 }
.sc-notes strong { display: block; margin-bottom: 4px; font-size: 13px; color: var(--green) }
.sc-notes > div + div strong { color: var(--rust) }
.sc-tabs { display: flex; gap: 18px; margin-top: 18px; border-bottom: 1px solid var(--rule) }
.sc-tabs button {
  flex: none; padding: 11px 12px; background: none;
  border: 0; border-bottom: 3px solid transparent;
  color: #586574; font: 700 14px/1.5 'Noto Sans TC',sans-serif; cursor: pointer;
}
.sc-tabs button[aria-pressed=true], .sc-tabs button:hover { color: var(--ink); border-bottom-color: #b18436 }
.sc-tabs button:focus-visible { outline: 2px solid #936821; outline-offset: 2px }
.sc-panel { padding-top: 16px }
.sc-rows, .sc-players > article, .sc-days > article, .sc-hist { border: 1px solid var(--rule); border-radius: 8px; background: #fffdf8; overflow: hidden }
.sc-grid {
  display: grid;
  grid-template-columns: 1fr 1.45fr 1.1fr 1.45fr 1.55fr 2.2fr;
  align-items: center; gap: 10px; padding: 13px 16px; font: 14px/1.5 var(--mono);
}
.sc-grid + .sc-grid { border-top: 1px solid #e7e0d4 }
.sc-top { background: #f0ebdf; color: #5a513f; font: 700 12px/1.5 'Noto Sans TC',sans-serif }
.sc-grid > :not(:first-child):not(:last-child) { text-align: center }
.sc-grid small, .sc-players small { display: block; color: #5f6b7c; font-size: 12px; line-height: 1.5 }
.sc-grid small.gain { color: var(--green) }
.sc-grid small.cost { color: var(--rust) }
.sc-grid .small-screen { display: none }
.sc-now { font-size: 13px }
.sc-label b { font-weight: 700; font-size: 15px }
.sc-after b { font-size: 16px }
.sc-odds > div:first-child, .sc-head, .sc-cap, .sc-outcome > div:first-child { display: flex; align-items: center; justify-content: space-between; gap: 5px; flex-wrap: wrap }
.sc-odds { padding-left: 10px }
.sc-track { display: flex; position: relative; background: #e7c3b7; height: 7px; border-radius: 3px; margin: 7px 0 3px }
.sc-track i { display: block }
.sc .win, .sc-track i:first-child { background: var(--green); border-radius: 3px 0 0 3px }
.sc .draw, .sc-track i:nth-child(2) { background: #d5b25e }
.sc-track em, .sc .marker { width: 2px; background: var(--ink) }
.sc-track em { position: absolute; inset-block: -3px; transform: translateX(-1px); box-shadow: 0 0 0 1px #fffdf8 }
.sc-grid .sc-breakdown { margin-top: 6px; font-size: 11px }
.sc .lose { background: #e7c3b7 }
.sc .sc-explain { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 15px; margin-top: 12px; color: #647181; font-size: 12px }
.sc-explain i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 5px }
.sc-person { background: #f5f0e5; padding: 16px 18px; min-height: 134px; font-size: 13px }
.sc-person h4 { margin: 4px 0 }
.sc-person small { font-weight: 700; color: #825e20 }
.sc-players table { width: 100%; border-collapse: collapse; font: 14px/1.5 var(--mono) }
.sc-players th, .sc-players td { border-top: 1px solid #e7e0d4; padding: 9px 12px; text-align: right }
.sc-players th:first-child { text-align: left }
.sc-players thead th { font-size: 12px; color: #5d6570 }
.sc-head { margin: 8px 0 14px }
.sc-head > span { font-weight: 700; color: #825e20 }
.sc-days > article { padding: 15px }
.sc-cap { padding-bottom: 10px; border-bottom: 1px solid var(--rule); font-size: 13px }
.sc-cap b { font: 700 18px var(--mono) }
.sc-rotations span { display: block; font-size: 13px; margin-top: 6px; font-weight: 700 }
.sc-lineup { list-style: none; padding: 10px 0 0; display: flex; gap: 5px; flex-wrap: wrap }
.sc-lineup li { padding: 4px 8px; border-radius: 4px; font-size: 12px; background: #f2f0eb }
.sc-lineup li.fresh { background: #dff0e6; color: #056350; font-weight: 700 }
.sc .sc-bench { margin-top: 10px; color: var(--rust); font-size: 13px }
.sc-outcome { margin: 13px 0 20px; font: 14px/1.6 var(--mono) }
.sc-outcome strong { margin-right: auto }
.sc-outcome span { margin-left: 14px }
.sc-outcome .sc-track { height: 12px }
.sc-dist { display: grid; grid-template-columns: 72px 1fr 80px 80px; gap: 10px; align-items: center; padding: 8px 15px; font: 14px/1.3 var(--mono) }
.sc-dist:first-child { font-size: 12px; background: #f0ebdf; color: #5a513f }
.sc-dist.mode { background: #ecf4ef }
.sc-dist + .sc-dist { border-top: 1px solid #e7e0d4 }
.sc-dist > :nth-child(n+3) { text-align: right }
.sc-dist i { display: block; height: 6px; border-radius: 2px; background: #8190a4 }
.sc-dist i + i { margin-top: 3px; background: var(--green) }
.sc-dist b { color: var(--green) }
.sc-dist:not(:has(> :nth-child(4))) { grid-template-columns: 72px 1fr 80px }
@container (max-width: 930px) {
  .sc-grid { padding: 12px 10px; font-size: 13px; gap: 6px }
  .sc-now { font-size: 12px }
  .sc-odds { padding: 0 }
}
@container (max-width: 770px) {
  .sc-notes { gap: 8px }
  .sc-notes > div { padding: 12px; font-size: 13px }
  .sc-tabs { gap: 0; justify-content: space-between; margin-top: 12px }
  .sc-tabs button { font-size: clamp(12px, 3.8cqi, 14px); flex: 1; padding: 11px 0 }
  .sc-panel { padding-top: 12px }
  .sc-top { display: none }
  .sc-row { display: grid; grid-template-columns: 1fr 1.25fr 1.25fr; gap: 10px 4px; padding: 14px 12px }
  .sc-grid .small-screen { display: inline; font: 12px/1.5 'Noto Sans TC',sans-serif }
  .sc-grid small.small-screen { display: block }
  .sc-grid .sc-label { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap }
  .sc-label b { font-size: 16px }
  .sc-grid .sc-now:nth-child(2) { grid-column: span 2; text-align: right; font-size: 13px }
  .sc-row .sc-before:nth-child(3) { text-align: left; align-self: start }
  .sc-grid .sc-other:nth-child(5) { text-align: right; align-self: start }
  .sc-odds { grid-column: 1 / -1 }
  .sc-grid small { font-size: 11px }
  .sc-after b { font-size: 14px }
  .sc-outcome { font-size: 12px }
  .sc-outcome span { margin-left: 0 }
  .sc-dist { grid-template-columns: 44px 1fr 48px 48px; gap: 6px; padding: 8px 10px; font-size: 12px }
  .sc-dist:not(:has(> :nth-child(4))) { grid-template-columns: 44px 1fr 48px }
}
</style>
