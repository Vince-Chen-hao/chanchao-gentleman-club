// Raw vectors use FGM, FGA, FTM, FTA, 3PM, PTS, REB, AST, ST, BLK, TO.
// days/starts are zero-based indexes into the remaining Yahoo scoring dates.
export type Player = {
  name: string
  nba: string
  pos: string[]
  days: number[]
  stats: number[]
  id?: string
  gp?: number
  minutes?: number
  played?: number
  status?: string
  starts?: number[]
}

export type Input = {
  ours: Player[]
  theirs: Player[]
  market: Player[]
  drops: string[]
  actual: { left: number[], right: number[] }
  dates: string[]
  // Earlier unfinished games remain in the forecast, even when a player is dropped later.
  changeDay?: number
}

export type Scenario = {
  add?: Player
  drop?: Player
  projection: number[]
  daily: { lineup: string[], bench: string[] }[]
  wins: number
  ties: number
  losses: number
  prob: number
  draw: number
  catProb: number[]
  catDraw: number[]
  expected: number
  dist: number[]
}

export function cats(raw: number[]) {
  return [raw[1] ? raw[0] / raw[1] : 0, raw[3] ? raw[2] / raw[3] : 0, ...raw.slice(4)]
}

// Keep the same order in the interactive view, the daily report and the footer.
export function rankSwaps(options: Scenario[], remaining: number) {
  if (remaining < 1) return []
  const best = options.reduce((n,s) => Math.max(n, s.prob), 0)
  return [...options].sort((a,b) => {
    if (a.prob >= best - .005 && b.prob >= best - .005)
      return b.expected - a.expected || b.prob - a.prob
    return b.prob - a.prob || b.expected - a.expected
  })
}

const slots = ['PG', 'SG', 'G', 'SF', 'PF', 'F', 'C', 'C', 'Util', 'Util', 'Util']

// Augmenting paths let a flexible starter move to another eligible slot.
// Ties favor existing starters, then roster order. The new signing is last.
function lineup(roster: Player[], day: number, opponent: boolean) {
  const active = roster.filter(p => p.days.includes(day))
  const starts = (p: Player) => p.starts === undefined || p.starts.includes(day)
  const available = active.filter(starts)
  if (!opponent) available.push(...active.filter(p => !starts(p)))
  const assigned: (Player | undefined)[] = Array(slots.length)
  function place(player: Player, tried: Set<number>): boolean {
    return slots.some((slot, index) => {
      if (tried.has(index)) return false
      const eligible = slot === 'Util' || player.pos.includes(slot)
        || (slot === 'G' && player.pos.some(p => p === 'PG' || p === 'SG'))
        || (slot === 'F' && player.pos.some(p => p === 'SF' || p === 'PF'))
      if (!eligible) return false
      tried.add(index)
      const occupant = assigned[index]
      if (occupant && !place(occupant, tried)) return false
      assigned[index] = player
      return true
    })
  }
  for (const p of available) place(p, new Set())
  return {
    players: active.filter(p => assigned.includes(p)),
    bench: active.filter(p => !assigned.includes(p)).map(p => p.name),
  }
}

function accumulate(raw: number[], stats: number[], sign = 1) {
  for (let i = 0; i < 11; i++) raw[i] += sign * stats[i]
}

function compare(left: number[], right: number[], category: number) {
  if (category < 2) {
    const m = category * 2
    return (left[m + 1] ? left[m] / left[m + 1] : 0)
      - (right[m + 1] ? right[m] / right[m + 1] : 0)
  }
  return (left[category + 2] - right[category + 2]) * (category === 8 ? -1 : 1)
}

// A discrete approximation for totals when only per-game averages are available.
// Sample baskets and misses separately so percentages, threes and points agree.
function distributions([fg, fga, ft, fta, threes, , ...counts]: number[]) {
  const rates = [fg - threes, threes, fga - fg, ft, fta - ft, ...counts]
  return rates.map(rate => {
    // Reject bad data (e.g. season totals instead of averages) before building a CDF.
    if (!Number.isFinite(rate) || rate > 700) throw new RangeError('Invalid per-game rate')
    const mean = Math.max(0, rate)
    let mass = Math.exp(-mean)
    const cdf = [mass]
    while (cdf[cdf.length - 1] < 1 - 1e-10) {
      mass *= mean / cdf.length
      cdf.push(cdf[cdf.length - 1] + mass)
    }
    cdf[cdf.length - 1] = 1
    return cdf
  })
}

function game(player: Player, key: string) {
  // One stable PRNG stream per player-game, shared across all alternatives.
  // Adding a candidate does not alter the simulated no-change baseline.
  let seed = 2166136261
  for (let i = 0; i < key.length; i++) seed = Math.imul(seed ^ key.charCodeAt(i), 16777619)
  const cdfs = distributions(player.stats)
  const row = Array(11).fill(0) as number[]
  function draw() {
    for (let i = 0; i < cdfs.length; i++) {
      // Mulberry32
      seed = (seed + 0x6D2B79F5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
      const u = ((t ^ (t >>> 14)) >>> 0) / 4294967296
      const cdf = cdfs[i]
      let value = 0
      while (u >= cdf[value]) value++
      row[i < 5 ? i : i + 1] = value
    }
    const [twos, threes, misses, madeFT, missedFT] = row
    row[0] = twos + threes
    row[1] = row[0] + misses
    row[2] = madeFT
    row[3] = madeFT + missedFT
    row[4] = threes
    row[5] = 2 * twos + 3 * threes + madeFT
  }
  return { row, draw }
}

function record(result: Scenario, left: number[], right: number[]) {
  let wins = 0
  let losses = 0
  for (let c = 0; c < 9; c++) {
    const edge = compare(left, right, c)
    if (edge > 0) {
      result.catProb[c]++
      wins++
    } else if (edge === 0) result.catDraw[c]++
    else losses++
  }
  result.dist[wins]++
  if (wins > losses) result.prob++
  if (wins === losses) result.draw++
}

function eligible(p: Player, day: number) {
  const played = p.played ?? 0
  return p.days.includes(day) && Number.isInteger(played) && played >= 5 && played <= 7
    && (p.minutes ?? 0) > 17 && (!p.status || /^(FA|Healthy)$/i.test(p.status))
    && p.stats.length === 11 && p.stats.every(Number.isFinite)
}

export function analyze(input: Input, iterations = 10000) {
  if (!Number.isSafeInteger(iterations) || iterations < 1) throw new RangeError('Expected a positive trial count')
  const { ours, theirs, actual, dates, changeDay = 0 } = input
  const games = new Map<string, ReturnType<typeof game>>()

  function plan(roster: Player[], opponent: boolean, before?: Player[]) {
    const projection = [...(opponent ? actual.right : actual.left)]
    const rows = new Set<number[]>()
    const daily = dates.map((date, day) => {
      const { players, bench } = lineup(before && day < changeDay ? before : roster, day, opponent)
      for (const p of players) {
        accumulate(projection, p.stats)
        const key = date + '/' + p.name
        if (!games.has(key)) games.set(key, game(p, key))
        rows.add(games.get(key)!.row)
      }
      return { lineup: players.map(p => p.name), bench }
    })
    return { projection, daily, rows }
  }

  const rival = plan(theirs, true)
  const original = plan(ours, false)
  function scenario(team: ReturnType<typeof plan>, add?: Player, drop?: Player): Scenario {
    let wins = 0
    let losses = 0
    for (let c = 0; c < 9; c++) {
      const edge = compare(team.projection, rival.projection, c)
      if (edge > 1e-9) wins++
      if (edge < -1e-9) losses++
    }
    return {
      add, drop, projection: team.projection, daily: team.daily, wins, losses, ties: 9 - wins - losses,
      prob: 0, draw: 0, expected: 0, catProb: Array(9).fill(0), catDraw: Array(9).fill(0), dist: Array(10).fill(0),
    }
  }

  const base = scenario(original)
  const changes: { result: Scenario, plus: number[][], minus: number[][] }[] = []
  const rostered = new Set([...ours, ...theirs].map(p => p.name))
  for (const add of input.market) {
    if (!eligible(add, changeDay) || rostered.has(add.name)) continue
    rostered.add(add.name)
    for (const drop of ours.filter(p => input.drops.includes(p.name))) {
      const team = plan([...ours.filter(p => p !== drop), add], false, ours)
      if (!team.daily[changeDay]?.lineup.includes(add.name)) continue
      changes.push({
        result: scenario(team, add, drop),
        plus: [...team.rows].filter(r => !original.rows.has(r)),
        minus: [...original.rows].filter(r => !team.rows.has(r)),
      })
    }
  }

  // Reuse both rosters' draws and only recalculate differences for each swap.
  const modified = Array(11).fill(0)
  for (let n = 0; n < iterations; n++) {
    for (const sample of games.values()) sample.draw()
    const left = [...actual.left]
    const right = [...actual.right]
    for (const row of original.rows) accumulate(left, row)
    for (const row of rival.rows) accumulate(right, row)
    record(base, left, right)
    for (const { result, plus, minus } of changes) {
      for (let i = 0; i < 11; i++) modified[i] = left[i]
      for (const row of minus) accumulate(modified, row, -1)
      for (const row of plus) accumulate(modified, row)
      record(result, modified, right)
    }
  }

  const options = changes.map(c => c.result)
  for (const result of [base, ...options]) {
    result.prob /= iterations
    result.draw /= iterations
    result.catProb = result.catProb.map(v => v / iterations)
    result.catDraw = result.catDraw.map(v => v / iterations)
    result.expected = result.catProb.reduce((a, b) => a + b, 0)
    result.dist = result.dist.map(v => v / iterations)
  }
  options.sort((a, b) => b.prob - a.prob || b.expected - a.expected)
  return {
    base, options, opponent: rival.projection, opponentDays: rival.daily.map(d => d.lineup.length), iterations,
  }
}
