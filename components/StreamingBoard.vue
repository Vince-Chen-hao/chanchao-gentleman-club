<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { boardInput, candidates, snapshot } from '../data/streaming'
import { analyze, cats, rankSwaps, type Scenario } from '../utils/streaming'

const labels = ['FG%', 'FT%', '3PTM', 'PTS', 'REB', 'AST', 'ST', 'BLK', 'TO']
const names = ['投籃命中率', '罰球命中率', '三分球', '得分', '籃板', '助攻', '抄截', '阻攻', '失誤']
const priorities = ['推薦順序', '整週勝率', '平均勝項', '增加場次', ...labels.map((c,i) => c + ' ' + names[i])]
const mode = ref('default')
const dropFilter = ref('')
const search = ref('')
const priority = ref(0)
const showAll = ref(false)
const selected = ref('')
const situations = [
  { key: 'default', label: 'Yahoo 目前排陣' },
  { key: 'out', label: 'O 缺陣' },
  { key: 'rest', label: 'O、D 都缺陣' },
  { key: 'all', label: 'O、D、Q 都缺陣' },
  { key: 'full', label: '非 IL 全員可打，最多 11 人' },
]
const excluded: Record<string,string[]> = {
  default: [], out: ['O','OFS'], rest: ['O','OFS','D'], all: ['O','OFS','D','Q'],
}
const input = computed(() => ({
  ...boardInput,
  market: snapshot.remaining > 0 ? boardInput.market : [],
  theirs: boardInput.theirs.map(p => {
    if (p.status && excluded[mode.value].includes(p.status)) return { ...p, starts: [] }
    if (mode.value === 'full') return { ...p, starts: p.days }
    return p
  }),
}))
const injuries = computed(() => input.value.theirs
  .filter(p => p.status && p.days.length)
  .map(p => p.name + '（' + p.status + '）' + p.starts?.length + ' 場').join('、'))

// Only re-run simulations for a different opponent lineup. Sorting, selections
// and filtering work on the same paired trials, without changing the baseline.
const cache = new Map<string, ReturnType<typeof analyze>>()
const report = computed(() => {
  if (!cache.has(mode.value)) cache.set(mode.value, analyze(input.value, 10000, { search: true }))
  return cache.get(mode.value)!
})
const base = computed(() => report.value.base)
const starts = (s: Scenario) => s.daily.reduce((n,d) => n + d.lineup.length, 0)
const net = (s: Scenario) => starts(s) - starts(base.value)
const keyOf = (s: Scenario) => s.add ? s.add.id + '/' + s.drop?.name : 'keep'
const pct = (v: number) => (v*100).toFixed(2) + '%'
const signed = (v: number, digits = 0) => {
  const rounded = Number(v.toFixed(digits))
  return (rounded > 0 ? '+' : '') + rounded.toFixed(digits)
}
const pp = (v: number) => signed(v * 100, 2)
const score = (s: Scenario) => s.wins + '–' + s.losses + (s.ties ? '–' + s.ties : '')
const sign = (v: number) => v > 1e-8 ? 'up' : v < -1e-8 ? 'down' : ''
const category = computed(() => priority.value - 4)
const close = computed(() => base.value.catProb.map((p, i) => ({i, gap:Math.abs(2*p + base.value.catDraw[i] - 1)}))
  .sort((a,b) => a.gap-b.gap)[0].i)
const eligibleCount = computed(() => new Set(report.value.options.map(s => s.add?.name)).size)
const ranked = computed(() => rankSwaps(report.value.options, snapshot.remaining))
const best = computed(() => ranked.value[0])
const recommend = computed(() => !!best.value && snapshot.remaining > 0 && best.value.prob - base.value.prob >= .05)
const choices = computed(() => {
  const query = search.value.trim().toLowerCase()
  const rows = ranked.value.filter(s => (!dropFilter.value || s.drop?.name === dropFilter.value)
    && [s.add?.name, s.add?.nba, s.add?.pos.join(' ')].join(' ').toLowerCase().includes(query))
  const i = category.value
  if (i >= 0) rows.sort((a,b) => b.catProb[i] - a.catProb[i]
    || (cats(b.projection)[i] - cats(a.projection)[i]) * (i === 8 ? -1 : 1))
  else if (priority.value === 1) rows.sort((a,b) => b.prob - a.prob)
  else if (priority.value === 2) rows.sort((a,b) => b.expected - a.expected)
  else if (priority.value === 3) rows.sort((a,b) => net(b) - net(a))
  return rows
})
watch([mode, dropFilter, priority, search], () => { showAll.value = false; selected.value = '' })
const visible = computed(() => showAll.value ? choices.value : choices.value.slice(0,5))
const pick = computed(() => selected.value === 'keep' ? base.value :
  visible.value.find(s => keyOf(s) === selected.value) ?? visible.value[0] ?? base.value)
const player = computed(() => candidates.find(c => c.id === pick.value.add?.id))
const selectedPanel = ref<HTMLElement>()
function inspect(row: Scenario, jump = false) {
  selected.value = keyOf(row)
  if (jump) selectedPanel.value?.scrollIntoView({block:'start'})
}
function clear() {
  search.value = ''
  priority.value = 0
  dropFilter.value = ''
  selected.value = ''
  showAll.value = false
}
async function compareRecommendation(s: Scenario) {
  // Footer picks are global for the active injury scenario, regardless of filters.
  clear()
  await nextTick()
  inspect(s, true)
}
const colorOf = (s: Scenario) => sign(s.prob-base.value.prob)
function swing(s: Scenario, i: number) {
  const diff = cats(s.projection)[i] - cats(base.value.projection)[i]
  return i < 2 ? signed(diff*100,2) + ' 百分點' : signed(diff,1)
}
</script>

<template>
  <section id="pickups" class="market" aria-labelledby="market-title">
    <div class="mast">
      <div>
        <div class="overline">WEEK {{ snapshot.week }}　/　FREE AGENTS</div>
        <h2 id="market-title">自由市場補強建議</h2>
        <p>阿肥 vs {{ snapshot.opponent }}　·　Yahoo 美國 {{ snapshot.effective }} 比賽日　·　僅供手動換人</p>
        <p>台灣 {{ snapshot.updated }} 更新。{{ snapshot.pendingNote }}</p>
      </div>
      <div class="credit"><b>{{ snapshot.remaining }} <small>/ {{ snapshot.limit }}</small></b> 本週剩餘新增次數</div>
    </div>

    <div class="overview">
      <div class="verdict">
        <div>
          <small>原陣容評估　/　近 14 天平均</small>
          <h3>{{ recommend ? '值得補強' : '建議先保留換人額度' }}</h3>
          <p v-if="best">
            {{ recommend ? '優先考慮' : '若要補人，優先比較' }}
            <strong>{{ best.add?.name }}</strong> 換下 {{ best.drop?.name }}。
            整週勝率變化 {{ pp(best.prob-base.prob) }} 個百分點，平均勝項
            {{ signed(best.expected-base.expected,2) }}。
            <template v-if="!recommend">未達建議動用額度的 5 個百分點。</template>
          </p>
          <p v-else>{{ snapshot.remaining ? '本輪沒有符合條件且能排進先發的球員。' : '本週新增額度已用完。' }}</p>
        </div>
        <div class="metrics">
          <div><small>原陣容預測</small><strong>{{ score(base) }}</strong></div>
          <div><small>整週勝率估計</small><strong>{{ pct(base.prob) }}</strong></div>
          <div><small>平均勝項</small><strong>{{ base.expected.toFixed(2) }}<em> / 9</em></strong></div>
        </div>
      </div>
      <div class="odds">
        <div class="flex"><b>原陣容各項勝率</b><span>最接近的是 {{ names[close] }}，點選單項查看補強排名</span></div>
        <div class="strip">
          <button v-for="(c,i) in labels" :key="c" type="button" :class="{ tight:i===close, current:i===category }"
            :aria-pressed="i===category" @click="priority = category === i ? 0 : i+4">
            <span>{{ c }}</span><b>{{ (base.catProb[i]*100).toFixed(1) }}%</b>
            <i><u :style="{width: pct(base.catProb[i])}"></u></i>
          </button>
        </div>
        <p class="clarify">勝率來自 {{ report.iterations.toLocaleString('en-US') }} 次模擬。0% 或 100% 只代表這批模擬的結果，未納入臨時換人或缺陣。</p>
      </div>
    </div>

    <div class="situations">
      <label>{{ snapshot.opponent }}出賽情境
        <select v-model="mode">
          <option v-for="s in situations" :key="s.key" :value="s.key">{{ s.label }}</option>
        </select>
      </label>
      <p>{{ snapshot.opponent }}計入 <b>{{ report.opponentDays.reduce((a,b)=>a+b,0) }} 人次</b>。
        <template v-if="injuries">{{ injuries }}。</template>
        傷病球員未必上場。切換情境會同步更新補強分析、<a href="#bench">板凳策略</a>及頁尾五組建議。
      </p>
    </div>
    <p v-if="snapshot.lineupNote" class="action"><b>先發提醒</b>　{{ snapshot.lineupNote }}</p>
    <div id="pickup-ranks" class="flex list-title">
      <h3>補強排行榜</h3>
      <span>{{ eligibleCount }} 位候選人　×　{{ input.drops.length }} 位可換球員　·　{{ report.options.length }} 組可行方案</span>
    </div>
    <p class="criteria">限 {{ snapshot.effective }} 有比賽、狀態正常的 FA。球隊最近 7 場至少出賽 5 場，近 14 天場均嚴格超過 17 分鐘。</p>
    <div class="filters">
      <label>可換出的球員<select v-model="dropFilter"><option value="">全部可換球員</option><option v-for="d in input.drops" :key="d">{{ d }}</option></select></label>
      <label>優先目標<select v-model="priority"><option v-for="(v,i) in priorities" :key="v" :value="i">{{ v }}</option></select></label>
      <label>尋找候選人<input v-model="search" type="search" placeholder="球員、球隊或位置"></label>
      <button type="button" class="reset" @click="clear">重設</button>
    </div>
    <div class="list">
      <div class="line columns"><span>換入 / 換出</span><span>近 7 戰 / 場均</span><span>淨人次</span><span>比分</span><span>整週勝率</span><span>{{ category >= 0 ? labels[category]+' 勝率' : '平均勝項' }}</span><span></span></div>
      <button v-for="(s,n) in visible" :key="keyOf(s)" type="button" class="line candidate" :aria-pressed="pick===s" @click="inspect(s,true)">
        <span class="trade">
          <span class="rank">{{ String(n+1).padStart(2,'0') }}</span>
          <span><b>{{ s.add?.name }}</b><small>{{ s.add?.nba }} · {{ s.add?.pos.join('/') }}　換下 {{ s.drop?.name }}</small></span>
        </span>
        <span><small class="phone">出勤 / 分鐘</small>{{ s.add?.played }}/7 <small>{{ s.add?.minutes?.toFixed(1) }} 分鐘</small></span>
        <span :class="sign(net(s))"><small class="phone">淨人次</small>{{ signed(net(s)) }}</span>
        <span><small class="phone">比分</small>{{ score(s) }}</span>
        <span><small class="phone">整週勝率</small>{{ pct(s.prob) }}<small :class="colorOf(s)">{{ pp(s.prob-base.prob) }} 百分點</small></span>
        <span v-if="category>=0"><small class="phone">{{ labels[category] }} 勝率</small>{{ pct(s.catProb[category]) }}<small>{{ labels[category] }} {{ swing(s,category) }}</small></span>
        <span v-else><small class="phone">平均勝項</small>{{ s.expected.toFixed(2) }}<small :class="sign(Number((s.expected-base.expected).toFixed(2)))">{{ signed(s.expected-base.expected,2) }} 項</small></span>
        <span class="arrow">{{ pick===s?'✓':'›' }}</span>
      </button>
      <p v-if="!visible.length" class="empty">沒有符合篩選的球員。重設後可重新比較所有方案。</p>
    </div>
    <div class="flex actions">
      <button v-if="choices.length>5" type="button" @click="showAll=!showAll;selected=''">{{ showAll?'收起至前 5 組':'展開全部 '+choices.length+' 組' }}</button>
      <button type="button" @click="inspect(base,true)">只看原陣容</button>
      <button v-if="pick.add" class="jump" type="button" @click="inspect(pick,true)">查看已選方案 ↓</button>
    </div>
    <div ref="selectedPanel" class="detail">
      <div class="flex">
        <h3>{{ pick.add ? pick.add.name + ' 換下 ' + pick.drop?.name : '維持原陣容' }}</h3>
        <div class="result">{{ score(base) }} <template v-if="pick.add">→ {{ score(pick) }}</template></div>
      </div>
      <div class="preview">
        <span>整週勝率 <b>{{ pct(base.prob) }} <template v-if="pick.add">→ {{ pct(pick.prob) }}</template></b></span>
        <span>平均勝項 <b>{{ base.expected.toFixed(2) }} <template v-if="pick.add">→ {{ pick.expected.toFixed(2) }}</template></b></span>
        <span>可計分人次 <b>{{ starts(base) }} <template v-if="pick.add">→ {{ starts(pick) }}</template></b></span>
      </div>
      <div v-if="player" class="logs">
        <div><a :href="'https://sports.yahoo.com/nba/players/'+player.id" target="_blank" rel="noopener">{{ player.name }} ↗</a>
          <p>{{ player.nba }} · {{ player.pos.join('/') }}　近 14 天 {{ player.gp }} 場 · 場均 {{ player.time }}</p>
          <b v-for="(d,i) in player.days" :key="d">{{ input.dates[d] }} {{ player.vs[i].startsWith('@') ? '' : 'vs' }} {{ player.vs[i] }}</b>
        </div>
        <div><p>球隊最近 7 戰上場分鐘　由舊到新　<strong>{{ player.played }} / 7</strong></p>
          <div class="log"><span v-for="(m,i) in [...player.log].reverse()" :key="i" :class="{miss:m==='0'}">{{ m==='0'?'缺陣':m }}</span></div>
        </div>
      </div>
      <StreamComparison :input="input" :pick="pick" :base="base" :opponent="report.opponent" :opponent-days="report.opponentDays" />
      <div class="flex actions"><a href="#pickup-ranks">↑ 回補強排行榜</a><a href="#top-five">查看最佳五組 ↓</a></div>
    </div>
    <details class="rules">
      <summary>計算方式、排除名單與資料限制</summary>
      <p>{{ snapshot.pendingNote }} 雙方 IL 皆不計。每日依 PG、SG、G、SF、PF、F、2 C、3 Util 排陣，位置衝突時原有球員優先。每組方案只換 1 人，已打完的成績保留。</p>
      <p>球員近 14 天場均乘上可計分場次，再加已完賽數據。FG% 和 FT% 使用命中率乘出手數還原預估命中數，再按全隊總出手加權。場均經四捨五入，TO 越低越好。</p>
      <p>每次模擬以每人的場均為基準，用卜瓦松分布抽出兩分與三分命中、投失、罰球和其餘計數，得分由進球及罰球推算。不同方案沿用相同球員場次的抽樣，贏的項目多於輸的項目即算整週獲勝。比分則按場均預測，兩者口徑不同。</p>
      <p>整週勝率距最高方案 0.5 個百分點以內時，依平均贏幾項排序。單項排名先看該項勝率，再比預估數據。微小差異可能只是抽樣波動，模型尚未用歷史賽果校準，也沒有預測對手之後的補人。</p>
      <p>部分排除原因包含{{ snapshot.exclusions.join('、') }}。狀態、傷病及 FA 歸屬會變動，手動換人前請回 Yahoo 確認。</p>
    </details>
    <div class="flex foot"><span>Yahoo 資料快照　台灣 {{ snapshot.updated }}</span><span><a href="https://basketball.fantasysports.yahoo.com/nba/16495/matchup" target="_blank" rel="noopener">對戰頁 ↗</a>　<a href="https://basketball.fantasysports.yahoo.com/nba/16495/players" target="_blank" rel="noopener">查看自由市場 ↗</a></span></div>
  </section>
  <BenchPlanner v-model="mode" :situations="situations" :input="input" :report="report" />
  <ForecastRules />
  <StreamingTopFive :ranked="ranked" :base="base" :remaining="snapshot.remaining" :dates="input.dates" @inspect="compareRecommendation" />
</template>

<style scoped>
.market{--line:#ded7c8;--ink:#142843;--gold:#855d1a;--muted:#576578;--green:#08745f;--paper:#fffdf8;--mono:'DM Mono','Noto Sans TC',monospace;color:var(--ink);margin-top:60px;border-top:2px solid var(--ink);padding-top:32px;scroll-margin-top:16px;line-height:1.6;font-variant-numeric:tabular-nums}
.market p,.market h2,.market h3{margin:0}
.market h2{font-size:clamp(27px,4vw,38px);line-height:1.35;letter-spacing:-.03em}
.market h3{font-size:22px;line-height:1.45}
.market button,.market select,.market input{font:inherit;color:inherit}
.market button,.market select,.market summary{cursor:pointer}
.market button:focus-visible,.market a:focus-visible{outline:3px solid #ce9024;outline-offset:-3px}
.market a{color:var(--ink);text-underline-offset:4px;font-weight:700}
.flex,.mast,.situations,.logs{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
.mast{margin-bottom:20px}
.mast p,.flex>span,.market .criteria,.situations p,.logs p{font-size:14px;color:var(--muted)}
.overline{font:500 13px var(--mono);letter-spacing:.11em;color:var(--gold);margin-bottom:8px}
.credit{font-size:13px;font-weight:700;color:var(--gold);display:flex;gap:12px;align-items:center}
.credit b{font:500 33px var(--mono);color:var(--ink)}
.credit small{font-size:19px;color:var(--muted)}
.overview,.list,.logs,.rules{border:1px solid var(--line);background:var(--paper);border-radius:10px;overflow:hidden}
.verdict{display:grid;grid-template-columns:1fr 1.16fr;align-items:center;gap:28px;color:white;background:linear-gradient(115deg,#0f243e,#193e5a);padding:26px 28px}
.verdict small{color:#c1d6e3;font-size:13px}
.verdict h3{color:#f8d386;font-size:26px;margin:4px 0 8px}
.verdict p{font-size:14px;line-height:1.85;color:#e7eff4}
.metrics{display:grid;grid-template-columns:1fr 1.3fr 1fr}
.metrics div{border-left:1px solid #ffffff3a;text-align:center}
.metrics strong{font:500 clamp(22px,2.6vw,34px) var(--mono);display:block;margin-top:8px}
.metrics em{font-size:14px;font-style:normal;color:#afc3d2}
.odds{padding:20px 24px 15px}
.strip{display:grid;grid-template-columns:repeat(9,1fr);gap:6px;margin:14px 0 10px}
.strip button{background:#f1f3ef;border:1px solid transparent;border-radius:6px;padding:10px 8px;line-height:1.3}
.strip span,.strip b{display:block;font:500 13px var(--mono)}
.strip b{font-size:17px;margin:6px 0 10px}
.strip i,.strip u{display:block;height:4px;background:#d9dfdd;border-radius:3px}
.strip u{background:var(--green)}
.strip .tight{background:#fff0cd;color:#80561a}
.strip .tight u{background:#b47612}
.strip .current,.strip button:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.market .clarify{font-size:12px;line-height:1.6;color:var(--muted)}
.situations{margin:20px 0 16px;gap:18px}
.situations p{flex:1;min-width:min(100%,270px);padding-top:18px}
.market label{font-size:13px;display:grid;gap:6px;font-weight:700;min-width:0}
.market select,.market input,.market .reset{border:1px solid #c7beae;background:var(--paper);border-radius:6px;padding:0 12px;height:44px;font-size:14px;width:100%;min-width:0}
.market .action{padding:12px 16px;font-size:14px;background:#f9edcf;border-left:3px solid #b88027;color:#614518}
.list-title{margin:34px 0 6px;scroll-margin-top:20px}
.filters{display:grid;align-items:end;grid-template-columns:1fr 1fr 1fr 76px;gap:14px;margin:16px 0}
.line{display:grid;grid-template-columns:minmax(250px,2.6fr) 1fr .7fr .7fr 1.15fr 1fr 24px;align-items:center;gap:6px;text-align:center;padding:12px 16px}
.columns{background:var(--ink);color:white;font-size:13px}
.columns span:first-child{text-align:left;padding-left:36px}
.market .candidate{background:transparent;width:100%;border:none;border-bottom:1px solid var(--line);font:500 15px var(--mono);min-height:76px}
.candidate:last-child{border-bottom:0}
.candidate:hover{background:#f6f3e9}
.candidate[aria-pressed="true"]{background:#e6f2ed;box-shadow:inset 4px 0 var(--green)}
.trade{display:flex;gap:12px;align-items:center;text-align:left;font-family:'Noto Sans TC',sans-serif}
.trade b{line-height:1.45}
.rank{font:500 13px var(--mono);color:var(--gold);width:22px}
.candidate small{display:block;font-size:12px;margin-top:5px;color:var(--muted)}
.candidate .phone{display:none}
.arrow{color:var(--green);font-size:21px}
.candidate .up{color:var(--green)}
.candidate .down{color:#ad4730}
.market .empty{padding:26px 16px;text-align:center}
.actions{justify-content:flex-end;margin:14px 0;gap:8px}
.actions button{font-size:14px;font-weight:700;color:var(--ink);background:var(--paper);padding:8px 14px;border:1px solid #c7beae;border-radius:6px}
.actions button:first-child:not(:last-child){margin-right:auto}
.actions .jump,.actions button:hover,.reset:hover{color:white;background:var(--ink);border-color:var(--ink)}
.detail{margin-top:32px;scroll-margin-top:12px;border-top:1px solid #c7beae;padding:24px 0 4px}
.result{font:500 21px var(--mono);color:var(--green)}
.preview{display:flex;flex-wrap:wrap;gap:6px 24px;margin:10px 0 16px;color:var(--muted);font-size:14px}
.preview b{color:var(--ink);font:500 15px var(--mono);margin-left:4px}
.logs{padding:18px 22px;margin-bottom:12px}
.logs b{display:inline-block;font:500 13px var(--mono);background:#f2eddd;color:#634e24;padding:4px 8px;margin:6px 5px 0 0;border-radius:4px}
.logs p{margin:4px 0}
.log{display:grid;gap:4px;grid-template-columns:repeat(7,1fr)}
.log span{font:500 13px var(--mono);text-align:center;background:#e9f3ed;color:#0e604e;padding:9px 6px;border-radius:4px}
.log .miss{color:#ad4730;background:#f9eae2}
.rules{padding:14px 18px;margin:18px 0;font-size:14px}
.rules summary{font-weight:700}
.rules p{margin:12px 0;color:var(--muted);line-height:1.8}
.foot span{font-size:13px}
@media(max-width:960px){
  .verdict{grid-template-columns:1fr;gap:16px}
  .metrics div:first-child{border:none}
  .strip{grid-template-columns:repeat(3,1fr)}
  .strip button{padding:8px 10px}
  .strip span,.strip b{display:inline-block;margin:0 3px 6px;font-size:14px}
  .line{grid-template-columns:1fr 0.7fr .8fr 1.4fr 1.35fr;padding:14px;gap:8px 4px;position:relative}
  .columns{display:none}
  .trade{grid-column:1/-1;padding-right:24px}
  .trade b{font-size:16px}
  .candidate .arrow{position:absolute;top:16px;right:14px}
  .candidate .phone{display:block;margin:0 0 4px}
}
@media(max-width:640px){
  .market{margin-top:34px;padding-top:20px}
  .market h3{font-size:19px}
  .verdict,.odds,.logs{padding:15px}
  .metrics small{font-size:11px}
  .metrics strong{font-size:19px}
  .metrics em{font-size:11px}
  .market .flex,.market .mast{gap:7px}
  .situations{align-items:stretch;flex-direction:column;gap:7px}
  .situations p{padding:0}
  .filters{grid-template-columns:1fr 1fr;gap:10px}
  .market select,.market input,.market .reset{font-size:13px;padding:0 6px}
  .market .candidate{font-size:13px;padding:12px 6px}
  .candidate small{font-size:11px}
  .trade{padding-left:8px;gap:4px}
  .log span{font-size:11px;padding:9px 1px}
  .log{gap:2px}
  .logs>div{width:100%}
  .actions button{padding:8px;font-size:12px}
  .actions button:first-child:not(:last-child){margin-right:0}
  .strip{gap:4px}
  .strip button{padding:8px 1px}
  .strip span,.strip b{font-size:12px}
}
</style>
