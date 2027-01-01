// From the project root on Node 24: node --test tests/streaming.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { analyze, cats, rankSwaps } from '../utils/streaming.ts'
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
