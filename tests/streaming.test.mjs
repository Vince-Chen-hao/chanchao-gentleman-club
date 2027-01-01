// From the project root on Node 24: node --test tests/streaming.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze, benchLeaders, cats, opponentLineup, rankSwaps } from '../utils/streaming.ts'
import { boardInput, candidates } from '../data/streaming.ts'

const zeros = () => Array(11).fill(0)
const player = (name, attrs = {}) => ({
  name, nba: 'PHI', pos: ['C'], days: [0], stats: zeros(), played: 5, minutes: 17.1, ...attrs,
})
const input = overrides => ({
  ours: [player('Bona')], theirs: [], drops: ['Bona'], market: [player('FA')],
  actual: { left: zeros(), right: zeros() }, dates: ['1/1', '1/2'], ...overrides,
})

test('filters by appearances in team games, not calendar days or 14-day sample size', () => {
  const market = [
    player('eligible', { gp: 6 }), player('absent', { gp: 8, played: 4 }),
    player('out', { status: 'O' }), player('q', { status: 'Q' }), player('idle', { days: [1] }),
    player('unknown', { played: undefined }), player('low minutes', { minutes: 17 }),
    player('eligible'), player('owned'),
  ]
  const { options } = analyze(input({ ours: [player('Bona'), player('owned')], market }), 1)
  assert.deepEqual(options.map(s => [s.add.name, s.drop.name]), [['eligible', 'Bona']])
})

test('two C and three Util are the only slots for pure centers', () => {
  const centers = Array.from({ length: 5 }, (_, i) => player('C' + i, { days: [0, 1] }))
  const roster = [...centers, player('Bona', { days: [1] })]
  const { base, options } = analyze(input({ ours: roster, drops: ['Bona', 'C1'] }), 2)
  assert.deepEqual(base.daily[1].bench, ['Bona'])
  assert.deepEqual(options.map(s => s.drop.name), ['C1'])
  assert.equal(options[0].daily[1].lineup.length, 5)
  assert.ok(options[0].daily[1].lineup.includes('Bona'))
})

test('a pickup cannot erase a locked game or add an earlier game', () => {
  const { base, options } = analyze(input({
    changeDay: 1,
    ours: [player('Bona', { days: [0,1], stats: [1,2,0,0,0,2,2,0,0,0,0] })],
    market: [player('expired'), player('new', { days: [0,1] })],
  }), 50)
  assert.equal(options.length, 1)
  assert.deepEqual(options[0].daily[0], base.daily[0])
  assert.deepEqual(options[0].daily[1].lineup, ['new'])
  assert.equal(options[0].projection[6], 2)
})

test('published data is complete and the optimizer only releases permitted players', () => {
  assert.equal(boardInput.actual.left.length, 11)
  assert.equal(boardInput.actual.right.length, 11)
  assert.equal(new Set(boardInput.dates).size, boardInput.dates.length)
  assert.ok(candidates.every(p => p.log.length === 7 && p.vs.length === p.days.length))
  for (const p of [...boardInput.ours, ...boardInput.theirs, ...candidates]) {
    assert.equal(p.stats.length, 11)
    assert.ok(p.stats.every(n => Number.isFinite(n) && n >= 0))
    assert.ok(p.days.every(i => boardInput.dates[i]))
    assert.equal(new Set(p.days).size, p.days.length)
    assert.ok(!p.starts || p.starts.every(i => p.days.includes(i)))
  }
  const { base, options } = analyze(boardInput, 100)
  for (const s of options) {
    assert.ok(boardInput.drops.includes(s.drop.name))
    assert.ok(s.add.played >= 5 && s.add.minutes > 17 && s.add.status === 'FA')
    assert.ok(s.daily[boardInput.changeDay].lineup.includes(s.add.name))
    assert.ok(s.daily.every(d => d.lineup.length <= 11))
    assert.deepEqual(s.daily.slice(0,boardInput.changeDay), base.daily.slice(0,boardInput.changeDay))
  }
})

test('top five keep the best odds tier together and respect the acquisition limit', () => {
  const options = [.70,.71,.72,.73,.74,.75].map((prob,i) => ({ prob, expected: 5, id: i }))
  options.push({ prob: .747, expected: 6, id: 6 })
  assert.deepEqual(rankSwaps(options, 3).slice(0,5).map(s=>s.id), [6,5,4,3,2])
  assert.deepEqual(rankSwaps(options, 0), [])
  assert.equal(rankSwaps(options.slice(0,2), 1).length, 2)
})

test('all opponent scenarios share the board and bench lineup, including injured starters in full mode', () => {
  const roster = ['O','OFS','D','Q',undefined].map((status,i) =>
    player('Opponent' + i, { status, starts: [0], days: [0,1] }))
  roster.push(player('Extra center', { starts: [], days: [1] }))
  for (const [mode, expected] of Object.entries({ default:[5,0], out:[3,0], rest:[2,0], all:[1,0], full:[5,5] })) {
    const theirs = opponentLineup(roster, mode)
    const result = analyze(input({ theirs }), 10, { search: true })
    assert.deepEqual(result.opponentDays, expected)
    assert.deepEqual(result.opponent, analyze(input({ theirs }), 10).opponent)
  }
  assert.deepEqual(roster[0].starts, [0])
})

test('position matching fills 11 places, preserves a flexible player and excludes overflow', () => {
  const pos = ['PG,SG', 'PG', 'PG', 'SF', 'PF', 'PF', 'C', 'C', 'C', 'C', 'C', 'C']
  const ours = pos.map((p, i) => player(String(i), { pos: p.split(',') }))
  const { base } = analyze(input({ ours }), 2)
  assert.equal(base.daily[0].lineup.length, 11)
  assert.deepEqual(base.daily[0].bench, ['11'])
})

test('keeps actuals, weights shots, respects opponent starters and subtracts dropped games', () => {
  const request = input({
    actual: { left: [4, 8, 1, 2, 0, 9, 0, 0, 0, 0, 0], right: zeros() },
    ours: [player('Bona', { stats: [1, 1, 2, 2, 0, 4, 4, 1, 0, 2, 0] })],
    theirs: [player('Other', { days: [0, 1], starts: [1], stats: [2, 4, 1, 1, 2, 7, 0, 0, 0, 0, 1] })],
    market: [player('FA', { days: [0, 1], stats: [1, 2, 0, 1, 1, 3, 2, 2, 1, 0, 0] })],
  })
  const { opponent, opponentDays, options, base } = analyze(request, 50)
  assert.deepEqual(opponentDays, [0, 1])
  assert.deepEqual(opponent, request.theirs[0].stats)
  assert.deepEqual(cats(base.projection), [5/9, 3/4, 0, 13, 4, 1, 0, 2, 0])
  assert.deepEqual(cats(options[0].projection), [6/12, 1/4, 2, 15, 4, 4, 2, 0, 0])
  assert.deepEqual([options[0].wins, options[0].losses, options[0].ties], [5, 1, 3])
})

test('simulated ties are separate, fewer turnovers win and a 4–3–2 result wins', () => {
  const actual = { left: [1, 2, 0, 2, 1, 3, 0, 0, 1, 0, 1], right: [1, 2, 1, 2, 0, 2, 2, 1, 0, 0, 5] }
  const { base } = analyze(input({ actual }), 12)
  assert.equal(base.prob, 1)
  assert.equal(base.catProb[8], 1)
  assert.equal(base.dist[4], 1)
  assert.equal(base.expected, 4)
  assert.deepEqual(base.catDraw, [1, 0, 0, 0, 0, 0, 0, 1, 0])
  assert.equal(analyze(input({}), 12).base.draw, 1)
})

test('baselines are reproducible and remain paired across changes to the free agent pool', () => {
  const stats = [4, 11, 2, 3, 2, 12, 4.3, 3.2, 1.1, 0.6, 2.1]
  const request = input({
    ours: [player('Bona', { stats })], theirs: [player('rival', { stats })],
    market: [player('A', { stats }), player('B', { stats, days: [0, 1] })],
  })
  const result = analyze(request, 500)
  assert.deepEqual(result, analyze(request, 500))
  assert.deepEqual(result.base, analyze({ ...request, market: [] }, 500).base)
  assert.ok(result.options[0].prob >= result.options[1].prob)
  for (const s of [result.base, ...result.options]) {
    assert.ok(Math.abs(s.dist.reduce((a, b) => a + b) - 1) < 1e-9)
    assert.ok(s.prob + s.draw <= 1)
    assert.ok(s.catProb.every((v, i) => v + s.catDraw[i] <= 1))
  }
})

test('sitting a protected player can improve both percentages and TO but lose the week', () => {
  const actual = {
    left: [6, 10, 4, 5, 3, 19, 1, 1, 1, 1, 5],
    right: [5, 10, 3, 5, 4, 17, 2, 2, 2, 2, 6],
  }
  const request = input({
    actual, drops: [], market: [],
    ours: [player('Core', { stats: [0, 8, 0, 4, 0, 0, 6, 6, 6, 6, 2] })],
  })
  const { base, benches: options } = analyze(request, 200, { search: true })
  assert.equal(options.length, 1)
  const [sit] = options
  assert.deepEqual(sit.sits, [{ day: 0, name: 'Core' }])
  assert.equal(sit.add, undefined)
  assert.equal(sit.drop, undefined)
  assert.deepEqual(cats(base.projection).slice(0, 2), [6 / 18, 4 / 9])
  assert.deepEqual(sit.projection, actual.left)
  for (const i of [0, 1, 8]) assert.ok(sit.catProb[i] > base.catProb[i])
  assert.deepEqual([sit.wins, sit.losses, sit.prob], [4, 5, 0])
  assert.ok(sit.prob < base.prob)
})

test('bench plans skip locked and overflow games and leave the vacated slot empty', () => {
  // C4 has no locked game. Only its position prevents it from starting.
  const others = Array.from({ length: 5 }, (_, i) =>
    player('C' + i, { days: [1], lockedDays: i < 4 ? [1] : [] }))
  const request = input({
    changeDay: 1, dates: ['1/1', '1/2', '1/3'],
    ours: [player('A', { days: [0, 1, 2] }), ...others, player('B', { days: [2] })],
  })
  const a1 = { day: 1, name: 'A' }, a2 = { day: 2, name: 'A' }, b2 = { day: 2, name: 'B' }
  const custom = [a1, a2, b2, a1, { day: 0, name: 'A' }, { day: 1, name: 'C0' },
    { day: 1, name: 'C4' }, { day: 2, name: 'unknown' }, { day: 99, name: 'B' }]
  const result = analyze(request, 10, { search: true, custom })
  const key = sits => sits.map(s => s.name + s.day).sort().join(',')
  assert.deepEqual(result.benches.map(s => key(s.sits)).sort(),
    ['A1', 'A1,A2', 'A1,B2', 'A2', 'A2,B2', 'B2'])
  assert.equal(key(result.custom.sits), 'A1,A2,B2')
  assert.deepEqual(result.custom.daily[0], result.base.daily[0])
  assert.deepEqual(result.base.daily[1].bench, ['C4'])
  assert.deepEqual(result.custom.daily[1].lineup, ['C0', 'C1', 'C2', 'C3'])
  assert.deepEqual([...result.custom.daily[1].bench].sort(), ['A', 'C4'])
  assert.deepEqual(result.custom.daily[2].lineup, [])
})

test('a single rest date reproduces an independent simulation with only that game removed', () => {
  const stats = [4, 10, 2, 4, 2, 12, 4, 3, 1, 1, 2]
  const starter = player('Bona', { days: [0, 1], stats })
  const request = input({ ours: [starter], theirs: [player('Rival', { stats })] })
  const sit = [{ name: 'Bona', day: 0 }]
  const { base, custom, opponent, benches } = analyze(request, 200, { search: true, custom: sit })
  const without = analyze({ ...request, ours: [{ ...starter, days: [1] }] }, 200)
  assert.deepEqual(base, analyze(request, 200).base)
  assert.deepEqual(opponent, without.opponent)
  assert.deepEqual(custom.daily[1].lineup, ['Bona'])
  assert.deepEqual(custom, benches.find(o => o.sits.length === 1 && o.sits[0].day === 0))
  for (const field of ['projection', 'prob', 'draw', 'catProb', 'catDraw', 'expected', 'dist']) {
    assert.deepEqual(custom[field], without.base[field])
  }
})

test('no adjustable games gives no bench recommendations and preserves the baseline', () => {
  const request = input({ ours: [player('Bona', { lockedDays: [0] })] })
  const { base, benches: options, custom } = analyze(request, 10, { search: true, custom: [] })
  assert.deepEqual(options, [])
  assert.deepEqual(custom.sits, [])
  assert.deepEqual(custom.daily, base.daily)
  assert.deepEqual(custom.catProb, base.catProb)
})

test('guarded bench rankings preserve each category lead, including TO, and the weekly floor', () => {
  const opponent = [5,10,5,10,10,50,20,20,5,2,10]
  const base = { projection: [6,10,5,10,11,55,18,22,7,3,9], prob: .8, catProb: Array(9).fill(.6) }
  function row(name, fg, prob, projection = base.projection, count = 1, expected = 6) {
    return { sits: Array(count).fill({name}), catProb: [fg, ...base.catProb.slice(1)], prob, expected, projection }
  }
  // More rebounds compensate for a lost 3PTM category in the score only.
  const lostThree = row('lostThree', .95, .85, [6,10,5,10,9,55,22,22,7,3,9])
  const tiedTO = row('tiedTO', .94, .85, [...base.projection.slice(0,10),10])
  const belowFloor = row('belowFloor', .91, .7949)
  const boundary = row('boundary', .82, .795)
  const highWeek = row('highWeek', .72, .88)
  const pair = row('pair', .82, .8, base.projection, 2)
  const all = [tiedTO, lostThree, highWeek, boundary, belowFloor, pair]
  assert.deepEqual(benchLeaders(all, base, opponent, 0, false), [lostThree, pair])
  assert.deepEqual(benchLeaders(all, base, opponent, 0, true), [boundary, pair])
  assert.deepEqual(benchLeaders(all, base, opponent, -1, true), [highWeek, pair])
  assert.deepEqual(benchLeaders([tiedTO, lostThree, belowFloor], base, opponent, 0, true), [])
})

test('bench search leaves the full swap report unchanged and counts each feasible combination once', () => {
  const plain = analyze(boardInput, 100)
  const result = analyze(boardInput, 100, { search: true })
  for (const key of ['base', 'options', 'opponent', 'opponentDays']) assert.deepEqual(result[key], plain[key])
  const n = result.base.daily.reduce((count, d, i) => count + (i < (boardInput.changeDay ?? 0) ? 0 :
    d.lineup.filter(name => !boardInput.ours.find(p => p.name === name).lockedDays?.includes(i)).length), 0)
  assert.equal(result.benches.length, n * (n + 1) / 2)
  assert.equal(new Set(result.benches.map(s => JSON.stringify(s.sits))).size, result.benches.length)
  for (const s of result.benches) {
    assert.ok(s.catProb[8] >= result.base.catProb[8])
    for (const i of [2,3,4,5,6,7]) assert.ok(s.catProb[i] <= result.base.catProb[i])
  }
})
