<script setup lang="ts">
import { computed, ref } from 'vue'
import { snapshot } from '../data/streaming'
import { analyze, benchLeaders, cats, type BenchScenario, type Input, type Scenario, type Sit } from '../utils/streaming'

const props = defineProps<{
  input: Input
  report: ReturnType<typeof analyze>
  situations: { key: string, label: string }[]
}>()
const mode = defineModel<string>({ required: true })
const targets = [
  { i: 0, name: 'FG%' }, { i: 1, name: 'FT%' }, { i: 8, name: 'TO' }, { i: -1, name: '整週' },
]
const focus = ref(0)
const protect = ref(false)
const manual = ref<Sit[] | null>(null)
const base = computed<BenchScenario>(() => ({ ...props.report.base, sits: [] }))
const names = ['FG%', 'FT%', '3PTM', 'PTS', 'REB', 'AST', 'ST', 'BLK', 'TO']
const pct = (v: number) => (v * 100).toFixed(2) + '%'
const pp = (v: number) => (v > 0 ? '+' : '') + (v * 100).toFixed(2) + ' 百分點'
const score = (s: Scenario) => s.wins + '–' + s.losses + (s.ties ? '–' + s.ties : '')
const title = (s: BenchScenario) => s.sits.length ? s.sits.map(a => props.input.dates[a.day] + ' ' + a.name).join('、') : '維持原排陣'
const starts = (s: Scenario) => s.daily.reduce((n, day) => n + day.lineup.length, 0)
const value = (s: Scenario) => focus.value < 0 ? s.prob : s.catProb[focus.value]
const target = computed(() => targets.find(t => t.i === focus.value)!.name)
const weekly = computed(() => props.report.benches.reduce((best, s) =>
  s.prob > best.prob || (s.prob === best.prob && s.prob > base.value.prob && s.expected > best.expected) ? s : best, base.value))
const rows = computed(() => [base.value, ...benchLeaders(props.report.benches, base.value, props.report.opponent, focus.value, protect.value)])
const best = computed(() => rows.value.reduce((best, s) =>
  value(s) > value(best) || (value(s) === value(best) && s.prob > best.prob) ? s : best))
const same = (a: Sit, b: Sit) => a.day === b.day && a.name === b.name
const pick = computed(() => {
  const chosen = manual.value
  if (!chosen) return best.value
  if (!chosen.length) return base.value
  const match = props.report.benches.find(s => s.sits.length === chosen.length && s.sits.every(a => chosen.some(b => same(a,b))))
  if (match) return match
  return analyze({ ...props.input, market: [] }, props.report.iterations, { custom: chosen }).custom!
})
const days = computed(() => props.input.dates.map((date, i) => ({
  date, i,
  games: props.report.benches.filter(s => s.sits.length === 1 && s.sits[0].day === i).map(s => {
    const sit = s.sits[0]
    const p = props.input.ours.find(p => p.name === sit.name)!
    const stat = focus.value === 8 ? p.stats[10].toFixed(1) + ' TO'
      : focus.value === 1 ? pct(cats(p.stats)[1]) + ' / ' + p.stats[3].toFixed(1)
      : pct(cats(p.stats)[0]) + ' / ' + p.stats[1].toFixed(1)
    return { sit, stat }
  }),
})).filter(d => d.games.length))
function toggle(sit: Sit) {
  const list = pick.value.sits
  manual.value = list.some(a => same(a, sit)) ? list.filter(a => !same(a, sit)) : [...list, sit]
}
function risk(s: Scenario) {
  const losses = s.catProb.map((v,i) => v - base.value.catProb[i])
  const worst = Math.min(...losses)
  return worst < 0 ? names[losses.indexOf(worst)] + ' ' + pp(worst) : '無單項下降'
}
</script>

<template>
  <section id="bench" class="bench" aria-labelledby="bench-title">
    <div class="intro">
      <div>
        <div class="eyebrow">WEEK {{ snapshot.week }}　/　LINEUP</div>
        <h2 id="bench-title">板凳策略</h2>
        <p>阿肥 vs {{ snapshot.opponent }}　·　近 14 天平均　·　台灣 {{ snapshot.updated }} 更新</p>
      </div>
      <label>{{ snapshot.opponent }}出賽情境
        <select v-model="mode">
          <option v-for="s in situations" :key="s.key" :value="s.key">{{ s.label }}</option>
        </select>
      </label>
    </div>
    <p v-if="!report.benches.length" class="notice">這份排陣已沒有可調整的先發場次。</p>
    <template v-else>
      <div class="verdict">
        <div>
          <h3>{{ weekly.sits.length ? '整週勝率最高的板凳安排' : '要贏整週，建議維持原排陣' }}</h3>
          <p v-if="weekly.sits.length">{{ title(weekly) }} 坐板凳，整週勝率比原排陣高 {{ pp(weekly.prob-base.prob) }}。</p>
          <p v-else>試算少上 1 或 2 人次的 {{ report.benches.length }} 種排法，沒有一組比原排陣更容易贏下本週。</p>
        </div>
        <div><small>最高整週勝率</small><strong>{{ pct(weekly.prob) }}</strong></div>
        <div><small>預估比分</small><strong>{{ score(weekly) }}</strong></div>
      </div>
      <div class="controls">
        <div role="group" aria-label="板凳策略優先項目">
          <b>想拚哪一項？</b>
          <button v-for="t in targets" :key="t.i" type="button" :aria-pressed="focus === t.i"
            @click="focus=t.i; manual=null">{{ t.name }}</button>
        </div>
        <label><input v-model="protect" type="checkbox" @change="manual=null"> 保住領先
          <span>原領先項目仍領先，整週勝率最多降 0.5 個百分點</span>
        </label>
      </div>
      <div class="plans" role="group" aria-label="選擇板凳試算方案">
        <div class="line headings" aria-hidden="true">
          <span>坐板凳的日期與球員（美國）</span><span>預估比分</span>
          <span>{{ focus === -1 ? '平均勝項' : target + ' 勝率' }}</span><span>整週勝率</span><span>勝率降最多</span>
        </div>
        <button v-for="s in rows" :key="s.sits.length" type="button" class="line option"
          :aria-pressed="pick===s" @click="manual=s.sits">
          <span class="players">
            <span>{{ s.sits.length ? '少上 ' + s.sits.length + ' 人次' : '原排陣' }}</span>
            <b v-if="!s.sits.length">{{ starts(base) }} 人次全上</b>
            <b v-for="a in s.sits" :key="a.day + a.name"><time>{{ input.dates[a.day] }}</time> {{ a.name }}</b>
          </span>
          <span><small class="mobile">比分</small>{{ score(s) }}</span>
          <span><small class="mobile">{{ focus === -1 ? '平均勝項' : target + ' 勝率' }}</small>
            {{ focus === -1 ? s.expected.toFixed(2) : pct(value(s)) }}
            <small v-if="s.sits.length && focus !== -1" :class="value(s) >= value(base) ? 'up' : 'down'">{{ pp(value(s)-value(base)) }}</small>
          </span>
          <span><small class="mobile">整週勝率</small>{{ pct(s.prob) }}
            <small v-if="s.sits.length" :class="s.prob >= base.prob ? 'up' : 'down'">{{ pp(s.prob-base.prob) }}</small>
          </span>
          <span class="risk"><small class="mobile">勝率降最多　</small>{{ s.sits.length ? risk(s) : '—' }}</span>
        </button>
      </div>
      <p v-if="rows.length === 1" class="notice">沒有板凳方案符合「保住領先」。取消勾選可比較其他排法。</p>
      <p class="note">分別列出少上 1、2 人次時，{{ target }}勝率最高的排法。點選任一列比較九項，也可以自行指定多場。每組模擬 {{ report.iterations.toLocaleString('en-US') }} 次，微小差距可能是抽樣波動。</p>
      <details class="custom">
        <summary>自訂坐板凳的球員與日期</summary>
        <p>勾選表示該場不計分。數字為近 14 天{{ focus===8 ? '場均失誤' : focus===1 ? '罰球命中率 / 場均罰球出手' : '投籃命中率 / 場均投籃出手' }}。自訂不受上方篩選限制。</p>
        <div class="dates">
          <fieldset v-for="d in days" :key="d.i">
            <legend>美國 {{ d.date }}　{{ pick.daily[d.i].lineup.length }} 人計分</legend>
            <label v-for="g in d.games" :key="g.sit.name">
              <input type="checkbox" :aria-label="d.date+' '+g.sit.name+' 坐板凳'"
                :checked="pick.sits.some(a => same(a,g.sit))" @change="toggle(g.sit)">
              <span>{{ g.sit.name }}</span><small>{{ g.stat }}</small>
            </label>
          </fieldset>
        </div>
      </details>
      <div class="selection" aria-live="polite">
        <div><h3>{{ pick.sits.length ? '坐板凳　' + title(pick) : '維持原排陣' }}</h3>
          <p>計分人次 <b>{{ starts(base) }} → {{ starts(pick) }}</b>　比分 <b>{{ score(base) }} → {{ score(pick) }}</b>　整週勝率 <b>{{ pct(base.prob) }} → {{ pct(pick.prob) }}</b></p>
        </div>
        <button type="button" @click="manual=[]">恢復全上</button>
      </div>
      <StreamComparison :input="input" :base="base" :pick="pick" :opponent="report.opponent" :opponent-days="report.opponentDays" />
      <p class="note">只試算這份名單，空位不遞補，不合併自由市場換人，也不會更動 Yahoo。場次以更新時為準，實際安排前請確認開賽及鎖定時間。</p>
    </template>
  </section>
</template>

<style scoped>
.bench { --ink: #142843; --muted: #576578; --line: #ded7c8; --paper: #fffdf8; --green: #08745f; color: var(--ink); margin-top: 54px; border-top: 2px solid; padding-top: 30px; line-height: 1.6; scroll-margin-top: 16px; font-variant-numeric: tabular-nums }
.bench p,.bench h2,.bench h3 { margin: 0 }
.bench p { color: var(--muted); font-size: 14px }
.bench h2 { font-size: clamp(27px,4vw,38px); line-height: 1.35 }
.bench h3 { font-size: 20px; line-height: 1.5 }
.intro,.controls,.selection,.controls>div,.controls label { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; justify-content: space-between }
.eyebrow { font: 500 13px 'DM Mono', monospace; color: #855d1a; letter-spacing: .11em; margin-bottom: 8px }
.intro label { font-size: 13px; font-weight: 700; max-width: 100% }
.intro select,.controls button,.selection button { font: inherit; color: inherit; border: 1px solid #c7beae; border-radius: 6px; background: var(--paper); cursor: pointer; padding: 8px 14px }
.intro select { display: block; margin-top: 5px; font-size: 14px; max-width: 100% }
.verdict { background: #142d48; padding: 22px 25px; color: #fff; display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 24px; margin: 20px 0; border-radius: 10px }
.verdict h3 { color: #ffdb92; font-size: 22px }
.verdict p { color: #e7eff4; margin-top: 4px }
.verdict>div+div { border-left: 1px solid #ffffff42; padding: 0 20px 0 32px; text-align: center }
.verdict strong { display: block; font: 500 30px 'DM Mono',monospace }
.controls,.selection { font-size: 14px; margin: 16px 0 }
.controls>div,.controls label { gap: 6px; justify-content: start }
.controls button[aria-pressed=true] { color: #fff; background: var(--green); border-color: var(--green) }
.controls label span { color: var(--muted); font-size: 13px }
.bench input { margin: 0; width: 16px; height: 16px; accent-color: var(--green); cursor: pointer }
.plans { background: var(--paper); border: 1px solid var(--line); border-radius: 10px; overflow: hidden }
.line { display: grid; width: 100%; grid-template-columns: minmax(225px,2.5fr) .85fr 1.2fr 1.2fr 1.5fr; align-items: center; gap: 8px; text-align: center; padding: 12px 18px }
.line>span:first-child { text-align: left }
.headings { background: var(--ink); color: white; font-size: 13px }
.option { font: 500 16px 'DM Mono','Noto Sans TC',monospace; background: none; color: inherit; cursor: pointer; border: none; border-bottom: 1px solid var(--line) }
.option:last-child { border-bottom: 0 }
.option:hover,.dates label:hover { background: #f5f0e4 }
.option[aria-pressed=true] { box-shadow: inset 4px 0 var(--green); background: #e5f3ed }
.option small,.players span,.players b { display: block }
.option small,.players span { font-size: 13px; line-height: 1.6 }
.players { font: 15px/1.65 'Noto Sans TC',sans-serif }
.players span,.up { color: var(--green) }
.players time { font-family: 'DM Mono',monospace; color: #626b76; margin-right: 6px }
.down,.risk { color: #a23f28 }
.risk { font-size: 14px }
.option .mobile { display: none }
.bench .note,.bench .notice { font-size: 13px; margin: 12px 0 }
.bench .notice { color: #774706 }
.custom { border-block: 1px solid var(--line); padding: 12px 0; margin-top: 18px }
.custom summary { font-weight: 700; cursor: pointer }
.custom p { margin: 8px 0 }
.dates { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,310px),1fr)); gap: 16px }
.dates fieldset { margin: 0; padding: 0; border: none; min-width: 0 }
.dates legend { font-size: 14px; font-weight: 700; padding: 8px 0 }
.dates label { display: grid; grid-template-columns: 16px 1fr auto; gap: 8px; align-items: center; padding: 9px 4px; border-top: 1px solid var(--line); font-size: 14px; cursor: pointer }
.dates small { font: 12px 'DM Mono',monospace; color: var(--muted) }
.selection { margin: 22px 0 16px }
.selection b { color: var(--ink); white-space: nowrap }
.bench button:focus-visible { outline: 3px solid #ce9024; outline-offset: -3px }
@media(max-width:820px){
  .verdict { grid-template-columns: 1fr 1fr; padding: 18px; gap: 14px }
  .verdict>div:first-child { grid-column: 1/-1 }
  .verdict>div+div { border: none; padding: 0; text-align: left }
  .controls button { padding: 8px 10px }
  .headings { display: none }
  .option { grid-template-columns: .7fr 1fr 1fr; gap: 8px; padding: 14px 10px; font-size: 15px }
  .players,.risk { grid-column: 1/-1; text-align: left }
  .option .mobile { display: block; color: var(--muted) }
  .risk .mobile { display: inline }
  .option small { font-size: 12px }
}
</style>
