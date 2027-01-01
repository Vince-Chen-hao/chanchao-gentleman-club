<script setup lang="ts">
import { canonicalTeam, currentWeekData, currentWeeks, latestCurrentWeek } from '../data/season-reports'
import { weekEightFei, weekEightWinter } from '../data/week-eight-rosters'
import { weekTenFei, weekTenTaipei, weekTenActual, type WeekTenPlayer } from '../data/week-ten-rosters'
import { weekElevenFei, weekElevenTuna } from '../data/week-eleven-rosters'
import { snapshot } from '../data/streaming'

const route = useRoute()
const props = defineProps<{ forecast?: boolean }>()
const forecastOnly = computed(() => props.forecast || route.query.view === 'forecast')
const categories = ['FG%', 'FT%', '3PTM', 'PTS', 'REB', 'AST', 'ST', 'BLK', 'TO']
const combinedRange = `WEEK ${currentWeeks[0]}–${latestCurrentWeek}`
const completedTeamStats = currentWeeks.flatMap(week => currentWeekData[week].stats)
const split = (value: string) => value.split('/').map(Number) as [number, number]
const combined = currentWeekData[latestCurrentWeek].stats.map(current => {
  const teamKey = canonicalTeam(current.team)
  const entries = completedTeamStats.filter(entry => canonicalTeam(entry.team) === teamKey)
  const shooting = entries.map(entry => ({ fg: split(entry.fgm), ft: split(entry.ftm) }))
  const sums = current.stats.slice(2).map((_, index) => entries.reduce((total, entry) => total + Number(entry.stats[index + 2]), 0))
  return {
    team: current.team,
    gp: entries.reduce((total, entry) => total + entry.gp, 0),
    stats: [
      shooting.reduce((total, entry) => total + entry.fg[0], 0) / shooting.reduce((total, entry) => total + entry.fg[1], 0),
      shooting.reduce((total, entry) => total + entry.ft[0], 0) / shooting.reduce((total, entry) => total + entry.ft[1], 0),
      ...sums,
    ],
  }
})
type MatchupPeriod = 'combined' | keyof typeof currentWeekData
type MatchupTeam = { team: string; gp: number; stats: number[] }
const matchupPeriods: { id: MatchupPeriod; label: string; caption: string }[] = [
  { id: 'combined', label: `${currentWeeks.length} 週合計`, caption: `${combinedRange} · COMBINED` },
  ...currentWeeks.map(week => ({ id: week, label: `WEEK ${week}`, caption: currentWeekData[week].label })),
]
const ranks = combined.map(entry => entry.stats.map((value, index) => {
  const betterTeams = combined.filter(other => index === 8 ? other.stats[index] < value : other.stats[index] > value)
  return betterTeams.length + 1
}))
const playerCards = combined.map((entry, entryIndex) => ({
  ...entry,
  ranks: ranks[entryIndex],
  highlights: categories.map((label, index) => ({ label, rank: ranks[entryIndex][index], value: index < 2 ? entry.stats[index].toFixed(3).replace(/^0/, '') : entry.stats[index] })).sort((a, b) => a.rank - b.rank).slice(0, 3),
}))
const rankGuides = Array.from({ length: combined.length }, (_, index) => (index + 1) / combined.length)
const rankStrength = (rank: number) => (combined.length + 1 - rank) / combined.length
const point = (index: number, strength: number) => {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / categories.length
  const radius = 72 * strength
  return `${(100 + Math.cos(angle) * radius).toFixed(1)},${(100 + Math.sin(angle) * radius).toFixed(1)}`
}
const radar = (teamIndex: number) => ranks[teamIndex].map((rank, index) => point(index, rankStrength(rank))).join(' ')
const guide = (scale: number) => categories.map((_, index) => point(index, scale)).join(' ')
const labelPoint = (index: number) => {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / categories.length
  return { x: 100 + Math.cos(angle) * 91, y: 100 + Math.sin(angle) * 91 }
}
const selectedTeam = ref(playerCards[0].team)
const isRankModalOpen = ref(false)
const selectedPlayer = computed(() => playerCards.find(player => player.team === selectedTeam.value)!)
const selectedRankDetails = computed(() => categories.map((category, index) => ({
  category,
  rank: selectedPlayer.value.ranks[index],
  value: index < 2 ? selectedPlayer.value.stats[index].toFixed(3).replace(/^0/, '') : selectedPlayer.value.stats[index],
})))
const selectPlayer = (team: string) => { selectedTeam.value = team; isRankModalOpen.value = true }
const closeRankModal = () => { isRankModalOpen.value = false }
const selectedMatchupPeriod = ref<MatchupPeriod>('combined')
const matchupTeams = computed<MatchupTeam[]>(() => {
  const period = selectedMatchupPeriod.value
  if (period === 'combined') return combined
  return currentWeekData[period].stats.map(entry => ({ team: entry.team, gp: entry.gp, stats: entry.stats.map(Number) }))
})
const activeMatchupPeriod = computed(() => matchupPeriods.find(period => period.id === selectedMatchupPeriod.value)!)
const leftTeam = ref(combined[0].team)
const rightTeam = ref(combined[1].team)
const matchupTeam = (name: string) => {
  const key = canonicalTeam(name)
  return matchupTeams.value.find(entry => canonicalTeam(entry.team) === key)!
}
const leftMatchup = computed(() => matchupTeam(leftTeam.value))
const rightMatchup = computed(() => matchupTeam(rightTeam.value))
const formatStat = (value: number, index: number) => index < 2 ? value.toFixed(3).replace(/^0/, '') : String(value)
const comparisonRows = computed(() => {
  const left = leftMatchup.value
  const right = rightMatchup.value
  return categories.map((category, index) => {
    const leftValue = left.stats[index]
    const rightValue = right.stats[index]
    const leftAverage = index < 2 ? leftValue : leftValue / left.gp
    const rightAverage = index < 2 ? rightValue : rightValue / right.gp
    // A completed weekly matchup follows Yahoo's category totals. The combined
    // view stays normalized by GP, while its averages remain visible either way.
    const useAverageForOutcome = selectedMatchupPeriod.value === 'combined' && index >= 2
    const leftOutcome = useAverageForOutcome ? leftAverage : leftValue
    const rightOutcome = useAverageForOutcome ? rightAverage : rightValue
    const result = index === 8 ? rightOutcome - leftOutcome : leftOutcome - rightOutcome
    return {
      category,
      left: formatStat(leftValue, index),
      right: formatStat(rightValue, index),
      leftAverage: index < 2 ? '' : (leftAverage as number).toFixed(2),
      rightAverage: index < 2 ? '' : (rightAverage as number).toFixed(2),
      winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right',
      note: result === 0 ? '平手' : result > 0 ? '左方優勢' : '右方優勢',
    }
  })
})
const matchupSummary = computed(() => {
  const rows = comparisonRows.value
  const leftWins = rows.filter(row => row.winner === 'left').length
  const rightWins = rows.filter(row => row.winner === 'right').length
  const ties = rows.filter(row => row.winner === 'tie').length
  const winner = leftWins === rightWins ? '平手' : leftWins > rightWins ? leftTeam.value : rightTeam.value
  return { leftWins, rightWins, ties, winner }
})

type ProjectionPlayer = { name: string; nba: string; slot: string; fgm: number; fga: number; ftm: number; fta: number; stats: number[]; last14?: { fgm: number; fga: number; ftm: number; fta: number; stats: number[] } }
type ProjectionRange = 'week4' | 'week5' | 'week6' | 'week7'
// Yahoo Week 7 runs 2026-11-30 through 2026-12-13. Counts were read day-by-day
// from the league matchup calendar, so the two-week window includes bench players.
const futureSchedule: Record<string, [number, number, number, number]> = {
  BKN: [0, 0, 0, 5], CHI: [0, 0, 0, 4], CLE: [0, 0, 0, 5], DEN: [0, 0, 0, 5], DET: [0, 0, 0, 4],
  HOU: [0, 0, 0, 5], LAC: [0, 0, 0, 5], LAL: [0, 0, 0, 4], MEM: [0, 0, 0, 4],
  MIA: [0, 0, 0, 5], NOP: [0, 0, 0, 5], NYK: [0, 0, 0, 5], ORL: [0, 0, 0, 4],
  PHI: [0, 0, 0, 4], PHX: [0, 0, 0, 5], POR: [0, 0, 0, 4], SAS: [0, 0, 0, 5], TOR: [0, 0, 0, 6], UTA: [0, 0, 0, 5],
}
const projectionTeams: { team: string; players: ProjectionPlayer[] }[] = [
  { team: '阿肥加班幹大事', players: [
    { name: 'Jalen Brunson', nba: 'NYK', slot: 'PG', fgm: 8.9, fga: 20.8, ftm: 5.5, fta: 6.7, stats: [2.9, 26.2, 3.1, 6, .8, .3, 2.2] },
    { name: 'Devin Vassell', nba: 'SAS', slot: 'SG', fgm: 3.9, fga: 10.1, ftm: 2.1, fta: 2.3, stats: [1.6, 11.6, 4.1, 2.8, 1.6, .4, .8] },
    { name: "De'Aaron Fox", nba: 'SAS', slot: 'G', fgm: 4.1, fga: 8.6, ftm: 3.5, fta: 4.1, stats: [.8, 12.4, 4, 5.5, 1.2, .4, 2.5] },
    { name: 'Brice Sensabaugh', nba: 'UTA', slot: 'SF', fgm: 4, fga: 8.5, ftm: .8, fta: 1, stats: [1.8, 10.6, 3.7, 1.7, .5, .3, 1.5] },
    { name: 'Jordan Goodwin', nba: 'PHX', slot: 'PG', fgm: 3.1, fga: 7.3, ftm: .7, fta: .8, stats: [1.9, 8.9, 4.5, 2.7, 1.3, .1, .5] },
    { name: 'Isaiah Stewart', nba: 'MEM', slot: 'BN', fgm: 4.3, fga: 7.2, ftm: 1.1, fta: 1.2, stats: [.9, 10.6, 3.3, .9, .1, 1, 1] },
    { name: 'Brook Lopez', nba: 'LAC', slot: 'C', fgm: 5.4, fga: 10.1, ftm: 1.9, fta: 2.6, stats: [1.7, 14.6, 5.1, 1.7, .4, .8, 1.3] },
    { name: 'Nikola Jokić', nba: 'DEN', slot: 'C', fgm: 9.4, fga: 18, ftm: 4.2, fta: 4.7, stats: [1.3, 24.2, 10.8, 9.3, 1.5, .9, 3.4] },
    { name: 'Meleek Thomas', nba: 'CLE', slot: 'IL', fgm: 4.9, fga: 10.3, ftm: .4, fta: .6, stats: [2.3, 12.4, 2.8, 1.8, 1.3, .2, 1.1] },
    { name: 'Jarrett Allen', nba: 'CLE', slot: 'Util', fgm: 5, fga: 7.9, ftm: 2.4, fta: 3.3, stats: [.2, 12.6, 8.2, 1.7, .7, 1.2, 1.4] },
    { name: 'Jalen Suggs', nba: 'ORL', slot: 'Util', fgm: 3.2, fga: 9.3, ftm: 1.2, fta: 1.7, stats: [1.3, 8.9, 5.2, 4.8, 1.2, .4, 2.6] },
    { name: 'Tari Eason', nba: 'HOU', slot: 'BN', fgm: 4, fga: 8.8, ftm: 1.3, fta: 1.4, stats: [1.2, 10.4, 5.7, 1.7, 1, .9, 1.4] },
    { name: 'Julius Randle', nba: 'BKN', slot: 'BN', fgm: 7.6, fga: 15.4, ftm: 5.4, fta: 6.7, stats: [1.6, 22.2, 6, 4.5, .9, .2, 3.6] },
    { name: 'Deni Avdija', nba: 'POR', slot: 'F', fgm: 8.4, fga: 16.4, ftm: 5.8, fta: 8.2, stats: [2.3, 24.9, 6.6, 6.2, 1.1, .4, 3.4] },
    { name: 'RJ Barrett', nba: 'TOR', slot: 'SF', fgm: 8.1, fga: 17.1, ftm: 3.2, fta: 5.3, stats: [1.5, 20.9, 6.4, 4.3, .4, .5, 1.9] },
  ] },
  { team: '螞蟻雄兵閃身步絕地大反擊', players: [
    { name: 'Austin Reaves', nba: 'LAL', slot: 'PG', fgm: 8.1, fga: 15.7, ftm: 5.8, fta: 6.3, stats: [2.5, 24.4, 3.7, 4.4, 1.1, .3, 3.7] },
    { name: 'Andrew Wiggins', nba: 'MIA', slot: 'SG', fgm: 3.3, fga: 7.5, ftm: 1.2, fta: 1.4, stats: [1.2, 9, 2.8, 1.6, .6, .8, .7] },
    { name: 'Ausar Thompson', nba: 'DET', slot: 'G', fgm: 4.7, fga: 8.6, ftm: 1.4, fta: 2, stats: [0, 10.8, 8.5, 5.4, 1.5, 1, 2.3] },
    { name: 'Max Strus', nba: 'LAC', slot: 'SF', fgm: 2.7, fga: 7.6, ftm: .9, fta: 1, stats: [2, 8.3, 3.8, 3, .9, 0, 1] },
    { name: 'Miles Bridges', nba: 'PHX', slot: 'PF', fgm: 5.3, fga: 11.3, ftm: 1.8, fta: 2.2, stats: [1.6, 13.9, 7.2, 3.2, 1, .6, .7] },
    { name: 'Jake LaRavia', nba: 'LAL', slot: 'F', fgm: 2.4, fga: 4.9, ftm: .8, fta: 1.3, stats: [1, 6.6, 4.3, 1.9, 1.2, .7, 1.2] },
    { name: 'John Collins', nba: 'DET', slot: 'C', fgm: 4.1, fga: 8.3, ftm: 1.5, fta: 1.9, stats: [1.4, 11.2, 5.8, .7, .6, .9, 1.3] },
    { name: 'Yves Missi', nba: 'NOP', slot: 'C', fgm: 2.3, fga: 4.8, ftm: 1, fta: 1.9, stats: [0, 5.7, 9.3, 1.6, .8, 1.4, .9] },
    { name: 'Dillon Brooks', nba: 'PHX', slot: 'Util', fgm: 5.7, fga: 12.6, ftm: 1.6, fta: 2.3, stats: [1.9, 14.8, 3.8, 2.7, .6, .1, 1.7] },
    { name: 'Zion Williamson', nba: 'NOP', slot: 'Util', fgm: 8.1, fga: 13.6, ftm: 5.6, fta: 7.3, stats: [.3, 22.1, 5.4, 2.8, 1.7, .6, 2.1] },
    { name: 'Sandro Mamukelashvili', nba: 'LAL', slot: 'C', fgm: 3.2, fga: 7.4, ftm: 1.2, fta: 1.5, stats: [1.3, 8.9, 4.3, 1.6, .8, .5, .9] },
    { name: 'Mikel Brown Jr.', nba: 'BKN', slot: 'BN', fgm: 4, fga: 10.6, ftm: 2.3, fta: 2.9, stats: [2.1, 12.3, 1.9, 3.6, .7, .1, 2.1] },
    { name: 'Joel Embiid', nba: 'PHI', slot: 'BN', fgm: 6.2, fga: 15.6, ftm: 7.1, fta: 8.1, stats: [.5, 20, 9.1, 4.1, .9, .9, 2.7] },
    { name: 'Jerami Grant', nba: 'MEM', slot: 'BN', fgm: 3.7, fga: 7.8, ftm: 1.5, fta: 2, stats: [1.7, 10.6, 1.7, 1.8, .5, .9, 1.2] },
    { name: 'Anthony Edwards', nba: 'MIN', slot: 'IL', fgm: 12.5, fga: 26, ftm: 3.8, fta: 5, stats: [4.5, 33.3, 4.8, 3.5, 2, .8, 3.5] },
    { name: 'Kawhi Leonard', nba: 'TOR', slot: 'IL', fgm: 6, fga: 18.5, ftm: 5.5, fta: 5.5, stats: [2, 19.5, 7.5, 1.5, 3.5, .5, 2] },
    { name: 'Tobias Harris', nba: 'SAS', slot: 'IL', fgm: 0, fga: 0, ftm: 0, fta: 0, stats: [0, 0, 0, 0, 0, 0, 0] },
  ] },
]
// Yahoo roster pages, filtered to "Last 14 Days" on 2026-11-30. These are the
// Week 7 source values, so changing the source control changes every forecast.
const weekSevenLast14: Record<string, { fgm: number; fga: number; ftm: number; fta: number; stats: number[] }> = {
  'Ryan Conwell': { fgm: 2.2, fga: 6.6, ftm: 1.6, fta: 1.8, stats: [1.6, 7.6, 2.4, 2, 1.2, .2, .8] },
  'Ryan Kalkbrenner': { fgm: 2.3, fga: 3.3, ftm: 0, fta: 0, stats: [0, 4.5, 4.3, 1.5, .8, .8, 0] },
  'Jordan Hawkins': { fgm: 4.2, fga: 9.2, ftm: 1.2, fta: 1.2, stats: [3, 12.6, 2.4, 1.6, .4, .2, .8] },
  'Jalen Brunson': { fgm: 8.4, fga: 20.1, ftm: 4.6, fta: 5.4, stats: [2.9, 24.3, 3.6, 5.7, 1, .3, 2.7] }, 'Devin Vassell': { fgm: 4, fga: 10.7, ftm: 1.9, fta: 2.3, stats: [2.1, 12, 4.1, 2.7, 1.3, .7, .6] }, "De'Aaron Fox": { fgm: 2.4, fga: 6.6, ftm: 2.2, fta: 2.4, stats: [0, 7, 2.2, 4.4, .6, 0, 3.2] },
  'Brice Sensabaugh': { fgm: 6.1, fga: 10.7, ftm: .1, fta: .4, stats: [2.7, 15.1, 4.1, 2.4, .6, .3, 1.6] }, 'Allen Graves': { fgm: 3, fga: 6, ftm: 1.5, fta: 1.8, stats: [1.7, 9.2, 5, .7, 1.2, .3, .5] }, 'Ziaire Williams': { fgm: 3.2, fga: 6.2, ftm: 1, fta: 1.7, stats: [2.3, 9.7, 3.7, 1, .5, .2, .7] },
  'Brook Lopez': { fgm: 5.3, fga: 10, ftm: 2.6, fta: 2.7, stats: [2.1, 15.3, 4.9, 1.7, .4, .7, 1.6] }, 'Nikola Jokić': { fgm: 9.6, fga: 17.4, ftm: 4, fta: 4.4, stats: [1.7, 24.9, 10.9, 8.9, 1, .4, 3.7] }, 'Meleek Thomas': { fgm: 4.5, fga: 9.3, ftm: .3, fta: .7, stats: [1.8, 11.2, 2.7, 2.3, 1.5, 0, .8] },
  'Jarrett Allen': { fgm: 5.8, fga: 9.2, ftm: 2.5, fta: 3, stats: [0, 14.2, 8.5, 2.3, 1.2, .8, 2.5] }, 'Jalen Suggs': { fgm: 3.6, fga: 9.6, ftm: 1.3, fta: 1.9, stats: [2, 10.4, 6.1, 4.9, 1.4, .4, 3.3] }, 'Tari Eason': { fgm: 3.5, fga: 7.2, ftm: 1.2, fta: 1.3, stats: [1.3, 9.5, 4.5, 2.5, 1, .5, 1.8] },
  'Julius Randle': { fgm: 9.4, fga: 16.7, ftm: 5.4, fta: 6.3, stats: [1.9, 26.1, 5.6, 3.7, 1, .1, 3.1] }, 'Isaiah Stewart': { fgm: 4.4, fga: 8.4, ftm: .8, fta: .8, stats: [1, 10.6, 4, .6, .2, 1, 1.2] },
  'Austin Reaves': { fgm: 6.5, fga: 14, ftm: 7, fta: 8, stats: [4, 24, 8, 3.5, .5, 0, 5] }, 'Andrew Wiggins': { fgm: 3.2, fga: 6.3, ftm: 2, fta: 2.2, stats: [1.2, 9.5, 2.8, 1.7, .8, 1, .3] }, 'Ausar Thompson': { fgm: 5.4, fga: 9, ftm: 1.1, fta: 1.6, stats: [0, 12, 8.1, 6, 1.9, 1.3, 2] },
  'Max Strus': { fgm: 2.4, fga: 6.7, ftm: .9, fta: .9, stats: [2.1, 7.9, 4, 2.4, .9, 0, 1.4] }, 'Miles Bridges': { fgm: 5.1, fga: 10.4, ftm: 1.3, fta: 1.9, stats: [1.3, 12.9, 7.7, 3, .9, .6, 1.1] }, 'Jake LaRavia': { fgm: 2.8, fga: 6.2, ftm: .8, fta: 1.2, stats: [.8, 7.3, 5.5, 1.2, 1.2, .2, .5] },
  'John Collins': { fgm: 3.7, fga: 7, ftm: 2.4, fta: 3, stats: [1.7, 11.6, 5, .7, .9, .9, 1.7] }, 'Yves Missi': { fgm: 1.9, fga: 5.6, ftm: .7, fta: 1.3, stats: [0, 4.4, 9.4, 1.1, .7, .7, .9] }, 'Dillon Brooks': { fgm: 6.6, fga: 14.3, ftm: 1.3, fta: 2.1, stats: [2, 16.4, 3.7, 3.9, .4, 0, 1.4] },
  'Zion Williamson': { fgm: 9, fga: 15.8, ftm: 4.4, fta: 6, stats: [0, 22.4, 6, 3, 1.2, .2, 2.6] }, 'Collin Sexton': { fgm: 3.7, fga: 9, ftm: 2.2, fta: 2.7, stats: [.8, 10.3, 2.2, 2.2, .7, .5, 1.5] }, 'Mikel Brown Jr.': { fgm: 4.3, fga: 10.4, ftm: 2, fta: 2.7, stats: [2.1, 12.7, 1.7, 3.6, .4, 0, 2.1] },
  'Joel Embiid': { fgm: 8, fga: 17.8, ftm: 9, fta: 10.5, stats: [.8, 25.8, 9.8, 5, 1.5, 1.5, 2] }, 'Jerami Grant': { fgm: 2, fga: 5.3, ftm: 1, fta: 1.3, stats: [1.3, 6.3, .3, 1, 1, 1, 1] },
}
// Current Yahoo roster snapshot after the Dec. 6 slate.  The week now uses
// completed matchup totals plus the confirmed Dec. 7–13 calendar (including
// the NBA Cup schedule), rather than the original full-week projection.
projectionTeams.splice(0, projectionTeams.length,
  { team: '阿肥加班幹大事', players: [
    {name:'Jalen Suggs',nba:'ORL',slot:'PG',fgm:3.1,fga:9.1,ftm:1.1,fta:1.6,stats:[1.4,8.7,5.3,4.8,1.4,.3,3.1]},
    {name:'Meleek Thomas',nba:'CLE',slot:'IL',fgm:4.8,fga:10.1,ftm:.4,fta:.5,stats:[2.3,12.3,2.6,1.8,1.3,.2,1.2]},
    {name:'Jalen Brunson',nba:'NYK',slot:'G',fgm:8.9,fga:21,ftm:4.9,fta:6,stats:[2.6,25.3,3.1,6,.8,.3,2]},
    {name:'Tari Eason',nba:'HOU',slot:'SF',fgm:4,fga:8.5,ftm:1.2,fta:1.3,stats:[1,10.1,5.9,1.7,.9,.9,1.4]},
    {name:'Deni Avdija',nba:'POR',slot:'PF',fgm:7.9,fga:15.8,ftm:6,fta:8.4,stats:[2.2,23.9,7.2,6,1,.5,3.3]},
    {name:'Brice Sensabaugh',nba:'UTA',slot:'F',fgm:4.1,fga:8.9,ftm:.9,fta:1,stats:[1.9,11,3.4,2,.6,.3,1.5]},
    {name:'Brook Lopez',nba:'LAC',slot:'C',fgm:5.4,fga:10.3,ftm:2,fta:2.6,stats:[1.8,14.7,5.4,1.8,.5,.8,1.3]},
    {name:'Ryan Kalkbrenner',nba:'CHA',slot:'C',fgm:1.8,fga:2.7,ftm:1.1,fta:1.2,stats:[0,4.7,5.1,1.4,.5,1.1,.9]},
    {name:'Jarrett Allen',nba:'CLE',slot:'C',fgm:5.2,fga:8,ftm:2.9,fta:4.1,stats:[.2,13.4,8.7,1.7,.8,1.2,1.4]},
    {name:'Jordan Goodwin',nba:'PHX',slot:'Util',fgm:2.9,fga:7.2,ftm:.6,fta:.7,stats:[1.8,8.1,4.5,2.9,1.2,.1,.8]},
    {name:'Julius Randle',nba:'BKN',slot:'Util',fgm:7.4,fga:15.3,ftm:5.4,fta:6.7,stats:[1.7,21.9,5.9,4.6,1,.1,3.4]},
    {name:'Nikola Jokić',nba:'DEN',slot:'Util',fgm:9.3,fga:17.5,ftm:4.3,fta:4.8,stats:[1.3,24.1,11.2,8.9,1.6,.9,3.6]},
    {name:"De'Aaron Fox",nba:'SAS',slot:'BN',fgm:4.3,fga:9.2,ftm:3.3,fta:4,stats:[.8,12.7,4,5.7,1,.4,2.5]},
    {name:'Devin Vassell',nba:'SAS',slot:'BN',fgm:4,fga:9.9,ftm:1.9,fta:2.1,stats:[1.8,11.7,3.8,3,1.7,.5,.7]},
    {name:'Isaiah Stewart',nba:'MEM',slot:'BN',fgm:4.2,fga:7.7,ftm:1.4,fta:1.6,stats:[.8,10.6,4,.8,.1,1,1.1]},
    {name:'RJ Barrett',nba:'TOR',slot:'IL',fgm:8.1,fga:17.1,ftm:3.2,fta:5.3,stats:[1.5,20.9,6.4,4.3,.4,.5,1.9]},
    {name:'Jimmy Butler III',nba:'GSW',slot:'IL',fgm:0,fga:0,ftm:0,fta:0,stats:[0,0,0,0,0,0,0]},
  ]},
  { team: '螞蟻雄兵閃身步絕地大反擊', players: [
    {name:'Austin Reaves',nba:'LAL',slot:'PG',fgm:7.7,fga:15.9,ftm:5.9,fta:6.6,stats:[2.5,23.8,3.8,4.4,.9,.3,3.3]},
    {name:'Andrew Wiggins',nba:'MIA',slot:'SG',fgm:3.1,fga:7.3,ftm:1.4,fta:1.6,stats:[1.2,8.8,2.8,1.5,.6,.8,.8]},
    {name:'Ausar Thompson',nba:'DET',slot:'G',fgm:4.7,fga:8.6,ftm:1.8,fta:2.4,stats:[0,11.1,8.2,5.7,1.5,1.1,2.2]},
    {name:'Max Strus',nba:'LAC',slot:'SF',fgm:2.5,fga:7.5,ftm:.7,fta:.8,stats:[2,7.8,3.9,3.1,.9,0,1.1]},
    {name:'Miles Bridges',nba:'PHX',slot:'PF',fgm:5.4,fga:11.3,ftm:1.7,fta:2,stats:[1.6,14.1,7,3.1,1,.6,.9]},
    {name:'Dillon Brooks',nba:'PHX',slot:'F',fgm:6,fga:12.7,ftm:1.5,fta:2.2,stats:[2,15.5,3.7,2.5,.6,.1,1.7]},
    {name:'Joel Embiid',nba:'PHI',slot:'C',fgm:6.1,fga:15.4,ftm:7.1,fta:8.2,stats:[.5,19.9,9.1,4.6,1,1.1,2.8]},
    {name:'Sandro Mamukelashvili',nba:'LAL',slot:'C',fgm:3.2,fga:7.4,ftm:1.1,fta:1.4,stats:[1.3,8.8,4.2,1.6,.8,.5,.9]},
    {name:'Ryan Conwell',nba:'MIA',slot:'G',fgm:2.3,fga:6.1,ftm:1.4,fta:1.6,stats:[1.5,7.5,2,1.5,.8,.2,.7]},
    {name:'Zion Williamson',nba:'NOP',slot:'Util',fgm:8.4,fga:13.8,ftm:5.4,fta:7.3,stats:[.4,22.5,5.8,3,1.7,.8,2.1]},
    {name:'John Collins',nba:'DET',slot:'Util',fgm:4.4,fga:8.9,ftm:1.6,fta:2.2,stats:[1.5,11.9,5.3,.7,.6,.8,1.3]},
    {name:'Mikel Brown Jr.',nba:'BKN',slot:'BN',fgm:4.2,fga:10.9,ftm:2.2,fta:2.8,stats:[2.2,12.8,2.1,3.7,.6,.1,1.9]},
    {name:'Jerami Grant',nba:'MEM',slot:'BN',fgm:3.7,fga:7.8,ftm:1.5,fta:2,stats:[1.7,10.6,1.7,1.8,.5,.9,1.2]},
    {name:'Ziaire Williams',nba:'LAL',slot:'BN',fgm:3.3,fga:6.2,ftm:1,fta:1.3,stats:[1.8,9.3,2.7,1.6,1.1,.2,.5]},
    {name:'Anthony Edwards',nba:'MIN',slot:'IL',fgm:12.5,fga:26,ftm:3.8,fta:5,stats:[4.5,33.3,4.8,3.5,2,.8,3.5]},
    {name:'Kawhi Leonard',nba:'TOR',slot:'IL',fgm:6,fga:18.5,ftm:5.5,fta:5.5,stats:[2,19.5,7.5,1.5,3.5,.5,2]},
    {name:'Tobias Harris',nba:'SAS',slot:'IL',fgm:0,fga:0,ftm:0,fta:0,stats:[0,0,0,0,0,0,0]},
  ]},
)
const verifiedWeekFiveAverages: Record<'season' | 'last14', Record<string, { fgm: number; fga: number; ftm: number; fta: number; stats: number[] }>> = {
  season: {
    "Jalen Brunson": {"fgm":9.2,"fga":21.1,"ftm":5.3,"fta":6.6,"stats":[3.1,26.8,3.1,5.9,0.8,0.3,1.9]},
    "Ziaire Williams": {"fgm":3.3,"fga":6.1,"ftm":1,"fta":1.1,"stats":[1.6,9.1,2.2,1.8,1.3,0.1,0.4]},
    "De'Aaron Fox": {"fgm":4.2,"fga":8.8,"ftm":3.6,"fta":4.3,"stats":[0.9,12.9,4.1,5.5,1.3,0.4,2.5]},
    "Devin Vassell": {"fgm":3.9,"fga":9.6,"ftm":2.1,"fta":2.4,"stats":[1.4,11.4,3.9,3,1.7,0.3,0.9]},
    "Julius Randle": {"fgm":7,"fga":15,"ftm":5.5,"fta":6.9,"stats":[1.6,21.1,6,4.7,1.1,0.2,3.5]},
    "Tari Eason": {"fgm":4,"fga":9.2,"ftm":1.4,"fta":1.5,"stats":[1,10.4,6.1,1.5,0.9,0.9,1.4]},
    "Brook Lopez": {"fgm":5.9,"fga":10.7,"ftm":1.6,"fta":2.5,"stats":[1.9,15.4,5.2,2,0.6,0.9,1.1]},
    "Luke Kornet": {"fgm":1.3,"fga":2.5,"ftm":0.9,"fta":1.2,"stats":[0,3.4,3.8,1.1,0.1,0.7,0.3]},
    "Meleek Thomas": {"fgm":4.9,"fga":10.6,"ftm":0.4,"fta":0.6,"stats":[2.4,12.7,2.7,1.8,1.4,0.2,1.2]},
    "Dylan Cardwell": {"fgm":2,"fga":3.4,"ftm":1,"fta":2.1,"stats":[0,5,5.6,1.5,0.5,0.9,1.1]},
    "Nikola Jokić": {"fgm":9.4,"fga":17.9,"ftm":4.1,"fta":4.5,"stats":[1.3,24.2,10.4,9.1,1.6,1,3.4]},
    "Jalen Suggs": {"fgm":3.4,"fga":9.1,"ftm":0.9,"fta":1.4,"stats":[1.6,9.3,5.3,4.3,1.3,0.6,2.9]},
    "Jarrett Allen": {"fgm":4.9,"fga":8.1,"ftm":2.5,"fta":3.4,"stats":[0.2,12.6,8.7,1.9,0.6,1.3,1.3]},
    "Deni Avdija": {"fgm":8,"fga":15.8,"ftm":6.1,"fta":8.5,"stats":[2.1,24.2,6.2,6.1,1.1,0.4,3.3]},
    "RJ Barrett": {"fgm":8.1,"fga":17.1,"ftm":3.2,"fta":5.3,"stats":[1.5,20.9,6.4,4.3,0.4,0.5,1.9]},
    "Tyrese Maxey": {"fgm":8.9,"fga":17.7,"ftm":6.1,"fta":7,"stats":[2.7,26.5,3.3,5.8,1.3,0.5,2]},
    "Trey Murphy III": {"fgm":5.2,"fga":11.1,"ftm":3,"fta":3.5,"stats":[2.3,15.7,4.7,3.3,1.1,0.3,1.5]},
    "VJ Edgecombe": {"fgm":5.3,"fga":11.5,"ftm":1.3,"fta":1.7,"stats":[1.7,13.6,6.5,3.9,1.7,0.4,1.3]},
    "Jaime Jaquez Jr.": {"fgm":5.3,"fga":11.6,"ftm":2.5,"fta":3.3,"stats":[1.9,15,5.1,3,0.7,0.1,2.1]},
    "Sidy Cissoko": {"fgm":2.5,"fga":5.4,"ftm":1.5,"fta":2.1,"stats":[1.3,7.9,3.8,2,0.6,0.3,0.7]},
    "Keldon Johnson": {"fgm":3.3,"fga":6.9,"ftm":1.8,"fta":2.4,"stats":[0.3,8.7,5.6,2.3,0.8,0,1.1]},
    "Isaiah Jackson": {"fgm":3.5,"fga":5.9,"ftm":1,"fta":1.5,"stats":[0.2,8.1,5.2,1.9,1.2,1.1,1.5]},
    "Robert Williams III": {"fgm":2.8,"fga":4.3,"ftm":1,"fta":1.2,"stats":[0,6.5,6.6,1.3,0.8,1,0.9]},
    "Anthony Davis": {"fgm":9.7,"fga":18.4,"ftm":5.1,"fta":6.3,"stats":[0.7,25.3,10.1,2.1,1.1,1.1,2.1]},
    "Brandin Podziemski": {"fgm":5.5,"fga":12.3,"ftm":2.4,"fta":3.3,"stats":[2.4,15.8,4.7,3.6,1.1,0.5,1.4]},
    "Quenton Jackson": {"fgm":3.4,"fga":7.1,"ftm":1.5,"fta":1.8,"stats":[1.1,9.4,3.6,3,1.4,0.2,1.4]},
    "Dyson Daniels": {"fgm":4.3,"fga":8.8,"ftm":0.8,"fta":1.4,"stats":[0.2,9.6,7.6,5.8,2.9,0.3,1.3]},
    "Christian Braun": {"fgm":5.1,"fga":10.4,"ftm":1.4,"fta":1.8,"stats":[1.6,13.2,4.4,2.4,2.3,0.4,1.1]},
    "Draymond Green": {"fgm":1.3,"fga":3.2,"ftm":0.2,"fta":0.5,"stats":[0.3,3.2,4.7,6.5,0.9,0.9,2.5]},
    "Precious Achiuwa": {"fgm":3.9,"fga":7.3,"ftm":1,"fta":2,"stats":[0.3,9.2,5.9,1,1.1,1,1.2]},
  },
  last14: {
    "Jalen Brunson": {"fgm":9.7,"fga":21.4,"ftm":4.6,"fta":5,"stats":[3.6,27.6,3.3,6.3,0.9,0.3,2.1]},
    "Ziaire Williams": {"fgm":3,"fga":5.7,"ftm":0.7,"fta":0.9,"stats":[1.3,8,1.4,1.7,1,0.1,0.3]},
    "De'Aaron Fox": {"fgm":3.2,"fga":8.2,"ftm":3.3,"fta":3.7,"stats":[0.8,10.5,4.2,4.8,1.3,0.2,2]},
    "Devin Vassell": {"fgm":4,"fga":9.4,"ftm":2,"fta":2.4,"stats":[1,11,3.8,2.8,1.8,0.2,0.4]},
    "Julius Randle": {"fgm":7.7,"fga":15.1,"ftm":4.3,"fta":5.7,"stats":[1.4,21.1,4.7,4.7,1.4,0.3,3]},
    "Tari Eason": {"fgm":4.1,"fga":10.1,"ftm":1.1,"fta":1.4,"stats":[1.1,10.5,6.3,1.8,0.8,0.5,1.8]},
    "Brook Lopez": {"fgm":6.8,"fga":12.5,"ftm":1.7,"fta":2.7,"stats":[2.5,17.8,5.3,3.3,0.7,0.5,1]},
    "Luke Kornet": {"fgm":1.6,"fga":3,"ftm":1,"fta":1.1,"stats":[0,4.1,3.3,1.4,0,0.9,0.1]},
    "Meleek Thomas": {"fgm":5,"fga":11,"ftm":0.3,"fta":0.5,"stats":[2.4,12.6,3,2.3,1.5,0.3,1.3]},
    "Dylan Cardwell": {"fgm":1.8,"fga":3,"ftm":0.8,"fta":1.7,"stats":[0,4.5,6.2,1.5,0.3,0.8,1.3]},
    "Nikola Jokić": {"fgm":10.2,"fga":17.3,"ftm":4,"fta":4.3,"stats":[1.7,26,10.8,9,1,0.8,3.5]},
    "Jalen Suggs": {"fgm":3.5,"fga":9,"ftm":0.8,"fta":1.5,"stats":[2.5,10.3,5.5,3.3,0.8,0.8,2.8]},
    "Jarrett Allen": {"fgm":4.7,"fga":7.8,"ftm":2.2,"fta":2.7,"stats":[0.2,11.7,10,2.7,0.7,1,1.8]},
    "Deni Avdija": {"fgm":8.8,"fga":16,"ftm":5.2,"fta":6.2,"stats":[2.8,25.6,5.4,4.6,1.4,0.8,3.8]},
    "RJ Barrett": {"fgm":8,"fga":17,"ftm":2.2,"fta":4.2,"stats":[1.4,19.6,7,5,0.4,0.6,2.2]},
    "Tyrese Maxey": {"fgm":8.2,"fga":14.4,"ftm":6.2,"fta":6.8,"stats":[3.2,25.8,2.4,6.8,0.8,0.2,1.8]},
    "Trey Murphy III": {"fgm":7,"fga":13.5,"ftm":4,"fta":4.5,"stats":[3.5,21.5,5.5,2,1.5,0.5,1.5]},
    "VJ Edgecombe": {"fgm":5.3,"fga":11.5,"ftm":2,"fta":2.3,"stats":[1.5,14.2,6.5,5.3,2,0.3,1.5]},
    "Jaime Jaquez Jr.": {"fgm":4.3,"fga":10.3,"ftm":2.7,"fta":3.1,"stats":[1.9,13.1,3.7,3.3,1,0,2.1]},
    "Sidy Cissoko": {"fgm":3.1,"fga":6.9,"ftm":1.6,"fta":2,"stats":[1.7,9.6,3.7,1.7,0.9,0.1,0.7]},
    "Keldon Johnson": {"fgm":3.6,"fga":7.1,"ftm":2,"fta":2.6,"stats":[0.4,9.6,5.6,3,1.3,0,1.4]},
    "Isaiah Jackson": {"fgm":3,"fga":5,"ftm":1,"fta":1.2,"stats":[0.2,7.2,3.6,1.4,1,1.6,0.6]},
    "Robert Williams III": {"fgm":2,"fga":3,"ftm":1.2,"fta":1.2,"stats":[0,5.2,6.2,1.4,0.4,0.6,1]},
    "Anthony Davis": {"fgm":10.4,"fga":18.6,"ftm":6.1,"fta":7.7,"stats":[0.6,27.6,11.1,2.1,0.9,1.1,2.1]},
    "Brandin Podziemski": {"fgm":5.3,"fga":12.8,"ftm":2.8,"fta":3.7,"stats":[2.3,15.8,3.8,2.8,0.8,0.5,1.3]},
    "Quenton Jackson": {"fgm":3.2,"fga":6.7,"ftm":0.7,"fta":1,"stats":[1.3,8.3,3.7,3.8,1.7,0,1.7]},
    "Dyson Daniels": {"fgm":4.2,"fga":7.4,"ftm":0.4,"fta":0.8,"stats":[0.4,9.2,8.6,6.2,2.8,0,1.4]},
    "Christian Braun": {"fgm":5,"fga":11.2,"ftm":1.3,"fta":1.8,"stats":[1.5,12.8,5,2.8,2.7,0.7,0.8]},
    "Draymond Green": {"fgm":1.6,"fga":3,"ftm":0,"fta":0,"stats":[0.4,3.6,4,4.6,0.8,0.8,1.2]},
    "Precious Achiuwa": {"fgm":2,"fga":3.5,"ftm":1.3,"fta":1.8,"stats":[0.3,5.5,6,0.8,0.3,0.5,2]},
  },
}
const weekFiveSlots: Record<string, string> = {"Jalen Brunson":"PG","Ziaire Williams":"BN","De'Aaron Fox":"G","Devin Vassell":"SF","Julius Randle":"PF","Tari Eason":"F","Brook Lopez":"C","Luke Kornet":"C","Meleek Thomas":"Util","Dylan Cardwell":"Util","Nikola Jokić":"Util","Jalen Suggs":"SG","Jarrett Allen":"BN","Deni Avdija":"BN","RJ Barrett":"IL","Tyrese Maxey":"BN","Trey Murphy III":"IL","VJ Edgecombe":"BN","Jaime Jaquez Jr.":"SF","Sidy Cissoko":"Util","Keldon Johnson":"F","Isaiah Jackson":"C","Robert Williams III":"C","Anthony Davis":"Util","Brandin Podziemski":"PG","Quenton Jackson":"Util","Dyson Daniels":"G","Christian Braun":"SG","Draymond Green":"PF","Precious Achiuwa":"BN"}
const latestProjectionRange = (): ProjectionRange => {
  const weeks: [ProjectionRange, number][] = [
    ['week7', Date.parse('2026-11-30T00:00:00+08:00')],
    ['week6', Date.parse('2026-11-23T00:00:00+08:00')],
    ['week5', Date.parse('2026-11-16T00:00:00+08:00')],
  ]
  return weeks.find(([, start]) => Date.now() >= start)?.[0] || 'week4'
}
const projectionRange = ref<ProjectionRange>(latestProjectionRange())
const leftProjectionTeam = ref(projectionTeams[0].team)
const rightProjectionTeam = ref(projectionTeams[1].team)
const activeProjectionDetail = ref<'left' | 'right' | null>(null)
const championshipAnswer = '阿肥加班幹大事'
const championOptions = [...combined.map(entry => entry.team).filter(team => team !== championshipAnswer), championshipAnswer]
// `/1` is the private forecast page, so its Week 7 result should be readable immediately.
const forecastGate = ref<'quiz' | 'wrong' | 'correct' | 'revealed'>('revealed')
const championGuess = ref('')
const wrongAttempt = ref(0)
const chooseChampion = (team: string) => {
  championGuess.value = team
  if (team !== championshipAnswer) { wrongAttempt.value += 1; forecastGate.value = 'wrong'; return }
  forecastGate.value = 'correct'
  window.setTimeout(() => { forecastGate.value = 'revealed' }, 1250)
}
const projectionRangeLabels: Record<ProjectionRange, string> = { week4: 'WEEK 4', week5: 'WEEK 5', week6: 'WEEK 6', week7: 'WEEK 7 · 兩週賽程' }
// Exact NBA Week 5 (2026-11-16 to 2026-11-22) game counts, checked against the weekly schedule.
// Keep this explicit so a missing club can never silently become 0 games in this matchup.
const weekFiveGameCounts: Record<string, number> = {
  ATL: 3, BKN: 3, BOS: 4, CHA: 2, CHI: 4, CLE: 3, DAL: 3, DEN: 4, DET: 4, GSW: 4,
  HOU: 3, IND: 3, LAC: 3, LAL: 3, MEM: 4, MIA: 3, MIL: 3, MIN: 4, NOP: 4, NYK: 4,
  OKC: 3, ORL: 4, PHI: 3, PHX: 3, POR: 4, SAC: 3, SAS: 3, TOR: 3, UTA: 4, WAS: 4,
}
// Yahoo Nov. 21 completed totals and Nov. 22 games; bench included, IL excluded.
const weekFiveRemainingGames: Record<string, Record<string, number>> = {
  "阿肥加班幹大事": {
    "Jalen Brunson": 0,
    "Jalen Suggs": 0,
    "Nikola Jokić": 1
  },
  "Wei Too Strong": {
    "Brandin Podziemski": 1,
    "Christian Braun": 1,
    "Dyson Daniels": 1,
    "Draymond Green": 1,
    "Anthony Davis": 1,
    "Quenton Jackson": 1
  }
}
const weekFiveLive: Record<string, LiveProjection> = {
  "阿肥加班幹大事": {
    "gp": 44,
    "fgm": 220,
    "fga": 445,
    "ftm": 93,
    "fta": 114,
    "stats": [
      68,
      601,
      224,
      149,
      36,
      21,
      85
    ]
  },
  "Wei Too Strong": {
    "gp": 43,
    "fgm": 166,
    "fga": 342,
    "ftm": 75,
    "fta": 95,
    "stats": [
      47,
      454,
      171,
      114,
      49,
      22,
      53
    ]
  }
}
const projectionGameCount = (nba: string, range = projectionRange.value) => {
  if (range === 'week5') return weekFiveGameCounts[nba] || 0
  const games = futureSchedule[nba] || [0, 0, 0, 0]
  return games[{ week4: 0, week5: 1, week6: 2, week7: 3 }[range]]
}
type LiveProjection = { gp: number; fgm: number; fga: number; ftm: number; fta: number; stats: number[] }
// Unstarted games on Yahoo dates Nov. 15; bench included, IL excluded.
const weekFourRemainingGames: Record<string, Record<string, number>> = {
  "阿肥加班幹大事": {
    "Zaccharie Risacher": 1,
    "De'Aaron Fox": 1,
    "Ziaire Williams": 1,
    "Jalen Brunson": 1,
    "Obi Toppin": 1,
    "Tari Eason": 1,
    "Brook Lopez": 1,
    "RJ Barrett": 1,
    "Devin Vassell": 1
  },
  "80年次男性屬羊": {
    "Andrew Nembhard": 1,
    "Gradey Dick": 1,
    "Aaron Nesmith": 1,
    "Kenrich Williams": 1,
    "Neemias Queta": 1,
    "Trae Young": 1,
    "Coby White": 1,
    "Jayson Tatum": 1
  }
}
const weekFourLive: Record<string, LiveProjection> = {
  "阿肥加班幹大事": {
    "gp": 41,
    "fgm": 248,
    "fga": 497,
    "ftm": 89,
    "fta": 114,
    "stats": [
      69,
      654,
      208,
      147,
      41,
      20,
      58
    ]
  },
  "80年次男性屬羊": {
    "gp": 42,
    "fgm": 209,
    "fga": 466,
    "ftm": 152,
    "fta": 178,
    "stats": [
      70,
      640,
      207,
      174,
      37,
      18,
      75
    ]
  }
}
const projectedPlayersFor = (team: string, range = projectionRange.value) => {
  const live = range === 'week4' ? weekFourLive[team] : range === 'week7' ? weekSixLive[team] : undefined
  return projectionTeams.find(entry => entry.team === team)!.players.filter(player => player.slot !== 'IL').map(player => ({
    ...player,
    slot: range === 'week7' ? player.slot : weekFiveSlots[player.name] || player.slot,
    gp: live ? (range === 'week7' ? (weekSixRemainingGames[team]?.[player.name] || 0) : (weekFourRemainingGames[team]?.[player.name] || 0)) : projectionGameCount(player.nba, range),
  }))
}
const calculateProjection = (team: string) => {
  const totals = projectedPlayersFor(team).reduce((sum, player) => {
    sum.gp += player.gp; sum.fgm += player.fgm * player.gp; sum.fga += player.fga * player.gp; sum.ftm += player.ftm * player.gp; sum.fta += player.fta * player.gp
    player.stats.forEach((value, index) => { sum.stats[index] += value * player.gp })
    return sum
  }, { gp: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, stats: Array(7).fill(0) as number[] })
  const live = projectionRange.value === 'week4' ? weekFourLive[team] : projectionRange.value === 'week7' ? weekSixLive[team] : undefined
  const values = live
    ? [
        (live.fgm + totals.fgm) / (live.fga + totals.fga),
        (live.ftm + totals.ftm) / (live.fta + totals.fta),
        ...totals.stats.map((value, index) => value + live.stats[index]),
      ]
    : [totals.fga ? totals.fgm / totals.fga : 0, totals.fta ? totals.ftm / totals.fta : 0, ...totals.stats]
  return { players: projectedPlayersFor(team), gp: totals.gp + (live?.gp || 0), values }
}
const leftProjection = computed(() => calculateProjection(leftProjectionTeam.value))
const rightProjection = computed(() => calculateProjection(rightProjectionTeam.value))
const activeProjection = computed(() => activeProjectionDetail.value === 'left' ? leftProjection.value : rightProjection.value)
const activeProjectionTeam = computed(() => activeProjectionDetail.value === 'left' ? leftProjectionTeam.value : rightProjectionTeam.value)
const formatProjection = (value: number, index: number) => index < 2 ? value.toFixed(3).replace(/^0/, '') : String(Math.round(value))
const projectionRows = computed(() => categories.map((category, index) => {
  const left = leftProjection.value.values[index]; const right = rightProjection.value.values[index]
  const result = index === 8 ? right - left : left - right
  return { category, left: formatProjection(left, index), right: formatProjection(right, index), winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right', note: result === 0 ? '平手' : result > 0 ? '左方優勢' : '右方優勢' }
}))
const projectionSummary = computed(() => ({ left: projectionRows.value.filter(row => row.winner === 'left').length, right: projectionRows.value.filter(row => row.winner === 'right').length }))

type WeekFiveSource = 'season' | 'last14'
const weekFiveSource = ref<WeekFiveSource>('season')
const weekFivePlayerAverage = (player: ProjectionPlayer) => verifiedWeekFiveAverages[weekFiveSource.value][player.name] || (weekFiveSource.value === 'last14' && player.last14 ? player.last14 : player)
const weekFiveRosterForecast = computed(() => {
  const makeTeam = (team: string) => {
    const players = projectionTeams.find(entry => entry.team === team)!.players
      .filter(player => player.slot !== 'IL')
      .map(player => ({ ...player, gp: weekFiveRemainingGames[team]?.[player.name] || 0 }))
    const totals = players.reduce((sum, player) => {
      const average = weekFivePlayerAverage(player)
      sum.gp += player.gp
      sum.fgm += average.fgm * player.gp; sum.fga += average.fga * player.gp
      sum.ftm += average.ftm * player.gp; sum.fta += average.fta * player.gp
      average.stats.forEach((value, index) => { sum.stats[index] += value * player.gp })
      return sum
    }, { gp: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, stats: Array(7).fill(0) as number[] })
    const current = weekFiveLive[team]
    const currentValues = [current.fga ? current.fgm / current.fga : 0, current.fta ? current.ftm / current.fta : 0, ...current.stats]
    const remainingValues = [totals.fga ? totals.fgm / totals.fga : 0, totals.fta ? totals.ftm / totals.fta : 0, ...totals.stats]
    const values = [
      (current.fgm + totals.fgm) / (current.fga + totals.fga),
      (current.ftm + totals.ftm) / (current.fta + totals.fta),
      ...totals.stats.map((value, index) => value + current.stats[index]),
    ]
    return { team, players, gp: current.gp + totals.gp, remainingGp: totals.gp, currentValues, remainingValues, values }
  }
  return { left: makeTeam('阿肥加班幹大事'), right: makeTeam('Wei Too Strong') }
})
const weekFiveRosterRows = computed(() => categories.map((category, index) => {
  const leftTeam = weekFiveRosterForecast.value.left
  const rightTeam = weekFiveRosterForecast.value.right
  const left = leftTeam.values[index]
  const right = rightTeam.values[index]
  const result = index === 8 ? right - left : left - right
  return { category, left: formatProjection(left, index), right: formatProjection(right, index), leftCurrent: formatProjection(leftTeam.currentValues[index], index), rightCurrent: formatProjection(rightTeam.currentValues[index], index), leftAdd: formatProjection(leftTeam.remainingValues[index], index), rightAdd: formatProjection(rightTeam.remainingValues[index], index), winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right', edge: result === 0 ? '平手' : `${result > 0 ? '阿肥加班幹大事' : 'Wei Too Strong'} +${Math.abs(result).toFixed(index < 2 ? 4 : 1)}` }
}))
const weekFiveRosterSummary = computed(() => ({ left: weekFiveRosterRows.value.filter(row => row.winner === 'left').length, right: weekFiveRosterRows.value.filter(row => row.winner === 'right').length }))
const activeWeekFiveDetail = ref<'left' | 'right' | null>(null)
const activeWeekFiveTeam = computed(() => activeWeekFiveDetail.value === 'left' ? weekFiveRosterForecast.value.left : weekFiveRosterForecast.value.right)
const weekFivePlayerStat = (_team: string, player: ProjectionPlayer, index: number) => weekFivePlayerAverage(player).stats[index] * player.gp

// Yahoo Nov. 29 snapshot, after Nov. 28 games. Include BN and exclude IL.
const weekSixFeiPlayers: ProjectionPlayer[] = [
  {"name":"Jalen Brunson","nba":"NYK","slot":"Util","fgm":8.9,"fga":20.8,"ftm":5.5,"fta":6.7,"stats":[2.9,26.2,3.1,6,0.8,0.3,2.2],"last14":{"fgm":8.6,"fga":20.9,"ftm":5.1,"fta":6,"stats":[3.1,25.4,3.4,6.6,1,0.1,2.7]}},
  {"name":"Devin Vassell","nba":"SAS","slot":"SG","fgm":3.9,"fga":10.1,"ftm":2.1,"fta":2.3,"stats":[1.6,11.6,4.1,2.8,1.6,0.4,0.8],"last14":{"fgm":4.1,"fga":11.3,"ftm":1.6,"fta":2,"stats":[1.9,11.7,4.7,2.4,1.7,0.6,0.7]}},
  {"name":"Tari Eason","nba":"HOU","slot":"BN","fgm":4,"fga":8.8,"ftm":1.3,"fta":1.4,"stats":[1.2,10.4,5.7,1.7,1,0.9,1.4],"last14":{"fgm":4.4,"fga":8.1,"ftm":1.3,"fta":1.6,"stats":[1.6,11.7,4.9,2.3,0.9,0.4,1.7]}},
  {"name":"Deni Avdija","nba":"POR","slot":"BN","fgm":8.4,"fga":16.4,"ftm":5.8,"fta":8.2,"stats":[2.3,24.9,6.6,6.2,1.1,0.4,3.4],"last14":{"fgm":10,"fga":18.6,"ftm":4.4,"fta":6.6,"stats":[3,27.4,7.8,6,1.2,0.6,3.8]}},
  {"name":"Julius Randle","nba":"BKN","slot":"BN","fgm":7.6,"fga":15.4,"ftm":5.4,"fta":6.7,"stats":[1.6,22.2,6,4.5,0.9,0.2,3.6],"last14":{"fgm":9.4,"fga":16.7,"ftm":5.4,"fta":6.3,"stats":[1.9,26.1,5.6,3.7,1,0.1,3.1]}},
  {"name":"Allen Graves","nba":"TOR","slot":"PF","fgm":2.1,"fga":4.6,"ftm":0.8,"fta":1.1,"stats":[0.9,5.8,3.5,0.8,0.7,0.4,0.2],"last14":{"fgm":2.8,"fga":5.8,"ftm":1.2,"fta":1.3,"stats":[1.5,8.3,5.3,1,1.3,0.3,0.3]}},
  {"name":"Jarrett Allen","nba":"CLE","slot":"Util","fgm":5,"fga":7.9,"ftm":2.4,"fta":3.3,"stats":[0.2,12.6,8.2,1.7,0.7,1.2,1.4],"last14":{"fgm":5.4,"fga":9,"ftm":2,"fta":2.4,"stats":[0,12.8,8,2.4,0.8,0.8,2.6]}},
  {"name":"Brook Lopez","nba":"LAC","slot":"C","fgm":5.4,"fga":10.1,"ftm":1.9,"fta":2.6,"stats":[1.7,14.6,5.1,1.7,0.4,0.8,1.3],"last14":{"fgm":4.9,"fga":9.7,"ftm":2.4,"fta":2.7,"stats":[2.1,14.3,4.7,2.4,0.4,0.7,1.7]}},
  {"name":"Meleek Thomas","nba":"CLE","slot":"Util","fgm":4.9,"fga":10.3,"ftm":0.4,"fta":0.6,"stats":[2.3,12.4,2.8,1.8,1.3,0.2,1.1],"last14":{"fgm":4,"fga":9.2,"ftm":0.2,"fta":0.6,"stats":[1.6,9.8,3,2.4,1.6,0,0.8]}},
  {"name":"Isaiah Stewart","nba":"MEM","slot":"IL","fgm":4.3,"fga":7.2,"ftm":1.1,"fta":1.2,"stats":[0.9,10.6,3.3,0.9,0.1,1,1],"last14":{"fgm":4.3,"fga":8,"ftm":0.5,"fta":0.5,"stats":[0.8,9.8,3.3,0.8,0.3,1.3,1]}},
  {"name":"Ziaire Williams","nba":"LAL","slot":"SF","fgm":3.1,"fga":5.9,"ftm":0.9,"fta":1.2,"stats":[1.5,8.6,2.3,1.8,1.1,0.1,0.5],"last14":{"fgm":1.5,"fga":3.8,"ftm":0.8,"fta":1.2,"stats":[0.7,4.5,1.8,1.3,0.5,0,0.7]}},
  {"name":"Jalen Suggs","nba":"ORL","slot":"PG","fgm":3.2,"fga":9.3,"ftm":1.2,"fta":1.7,"stats":[1.3,8.9,5.2,4.8,1.2,0.4,2.6],"last14":{"fgm":3.5,"fga":9.5,"ftm":1.5,"fta":2.2,"stats":[1.8,10.3,5.8,4.7,1,0.5,2.7]}},
  {"name":"Nikola Jokić","nba":"DEN","slot":"C","fgm":9.4,"fga":18,"ftm":4.2,"fta":4.7,"stats":[1.3,24.2,10.8,9.3,1.5,0.9,3.4],"last14":{"fgm":9.7,"fga":18,"ftm":3.8,"fta":4.3,"stats":[1.8,25,11.3,9.7,0.8,0.5,3.8]}},
  {"name":"De'Aaron Fox","nba":"SAS","slot":"G","fgm":4.1,"fga":8.6,"ftm":3.5,"fta":4.1,"stats":[0.8,12.4,4,5.5,1.2,0.4,2.5],"last14":{"fgm":2.8,"fga":7.3,"ftm":2.8,"fta":3,"stats":[0,8.3,2.8,4.8,0.8,0,3.3]}},
  {"name":"RJ Barrett","nba":"TOR","slot":"IL","fgm":8.1,"fga":17.1,"ftm":3.2,"fta":5.3,"stats":[1.5,20.9,6.4,4.3,0.4,0.5,1.9],"last14":{"fgm":7.5,"fga":14,"ftm":2,"fta":4,"stats":[1,18,5,5.5,0,0.5,2.5]}},
  {"name":"Brice Sensabaugh","nba":"UTA","slot":"F","fgm":4,"fga":8.5,"ftm":0.8,"fta":1,"stats":[1.8,10.6,3.7,1.7,0.5,0.3,1.5],"last14":{"fgm":6.4,"fga":11.3,"ftm":0.1,"fta":0.4,"stats":[2.4,15.4,5,2.3,0.4,0.4,1.9]}},
]
const weekSixAlomarPlayers: ProjectionPlayer[] = [
  {"name":"Devin Booker","nba":"PHX","slot":"PG","fgm":8.4,"fga":18,"ftm":6.1,"fta":6.6,"stats":[2.1,24.9,2.8,5.4,1.1,0.3,2.6],"last14":{"fgm":7.6,"fga":18,"ftm":6.9,"fta":7.6,"stats":[1.9,23.9,3.1,6,1,0.1,2.7]}},
  {"name":"Klay Thompson","nba":"MIA","slot":"SG","fgm":4.8,"fga":11.4,"ftm":0.6,"fta":0.6,"stats":[3.7,13.9,1.6,2.4,0.4,0.8,0.8],"last14":{"fgm":3.4,"fga":10,"ftm":0.6,"fta":0.6,"stats":[3,10.4,1.8,3,1,0.8,0.4]}},
  {"name":"Josh Giddey","nba":"CHI","slot":"IL","fgm":4.1,"fga":9.7,"ftm":1.2,"fta":1.8,"stats":[1.1,10.4,6.4,9.2,0.4,0.6,3.2],"last14":{"fgm":4.5,"fga":10.3,"ftm":0.8,"fta":1.2,"stats":[0.7,10.5,8.5,10.7,0.3,0.5,3.5]}},
  {"name":"Brandon Ingram","nba":"LAC","slot":"SF","fgm":6,"fga":17.3,"ftm":3.7,"fta":4.3,"stats":[0.7,16.3,5.7,3.7,1,0,2.7],"last14":{"fgm":6,"fga":17.3,"ftm":3.7,"fta":4.3,"stats":[0.7,16.3,5.7,3.7,1,0,2.7]}},
  {"name":"Rui Hachimura","nba":"LAC","slot":"PF","fgm":5.1,"fga":11.9,"ftm":1.8,"fta":2.7,"stats":[2.3,14.3,6.4,2,0.8,0.3,1.6],"last14":{"fgm":5.6,"fga":10.7,"ftm":1.7,"fta":2.7,"stats":[2.4,15.3,6.3,2.3,0.3,0.4,1.3]}},
  {"name":"Derrick Jones Jr.","nba":"LAC","slot":"F","fgm":3.5,"fga":7.2,"ftm":1.2,"fta":2,"stats":[1.6,9.8,4.2,1.2,0.9,0.9,1.1],"last14":{"fgm":2.6,"fga":5.6,"ftm":1.6,"fta":2.9,"stats":[0.9,7.6,3.3,1.1,0.6,0.6,1.1]}},
  {"name":"Jakob Poeltl","nba":"TOR","slot":"C","fgm":3.9,"fga":6.7,"ftm":1.3,"fta":2,"stats":[0,9.2,7.1,1.8,1.1,0.8,1],"last14":{"fgm":4.3,"fga":7.8,"ftm":2,"fta":3,"stats":[0,10.7,8,2.5,1.5,0.7,0.8]}},
  {"name":"Mo Bamba","nba":"UTA","slot":"Util","fgm":3.6,"fga":5.3,"ftm":0.9,"fta":1.5,"stats":[0.5,8.5,6.9,1.1,0.3,1.7,0.9],"last14":{"fgm":4.3,"fga":6.8,"ftm":0.3,"fta":1,"stats":[1.2,10.2,8.3,1.7,0.5,1.3,1.3]}},
  {"name":"LeBron James","nba":"PHI","slot":"IL","fgm":6.5,"fga":13.2,"ftm":3.1,"fta":4.1,"stats":[1.3,17.4,6.9,6.8,1.1,0.6,2.3],"last14":{"fgm":7.8,"fga":13.2,"ftm":3.5,"fta":4.2,"stats":[2,21.2,6.5,7.3,0.7,0.5,1.7]}},
  {"name":"Naz Reid","nba":"CHA","slot":"Util","fgm":6.8,"fga":17.5,"ftm":2.3,"fta":3.3,"stats":[2.4,18.2,8.1,2.4,0.9,0.6,2.5],"last14":{"fgm":7,"fga":19.5,"ftm":3.7,"fta":4.8,"stats":[2.5,20.2,7.2,2.8,1,0.7,2]}},
  {"name":"Ryan Rollins","nba":"MIL","slot":"Util","fgm":4.1,"fga":10.3,"ftm":1.2,"fta":1.7,"stats":[1.6,10.9,4.5,4,1.2,0.3,2.3],"last14":{"fgm":4.3,"fga":10.8,"ftm":1.5,"fta":2,"stats":[1.7,11.8,3.5,4.2,2,0.3,2.3]}},
  {"name":"Kyrie Irving","nba":"DAL","slot":"IL","fgm":7.7,"fga":17.4,"ftm":2.6,"fta":3,"stats":[3.2,21.3,3.7,4.7,1.2,0.4,1.5],"last14":{"fgm":6.5,"fga":17.8,"ftm":2,"fta":2.3,"stats":[2.3,17.3,4.5,5.8,1,0.3,0.8]}},
  {"name":"Luka Dončić","nba":"LAL","slot":"BN","fgm":11.6,"fga":25.4,"ftm":8.4,"fta":9.8,"stats":[4.6,36.3,6.6,7.7,1.9,0.5,4.9],"last14":{"fgm":11.2,"fga":27.2,"ftm":6.7,"fta":7.8,"stats":[3,32,4.8,7.8,1.7,0.2,4.8]}},
  {"name":"Paul George","nba":"BOS","slot":"BN","fgm":7.1,"fga":15.6,"ftm":2.1,"fta":2.7,"stats":[3.4,19.6,5.4,3.9,2.1,0.4,2.7],"last14":{"fgm":5.5,"fga":14.2,"ftm":1.8,"fta":2.5,"stats":[2.8,15.7,5.7,4.2,2.2,0.3,2.3]}},
  {"name":"Ja Morant","nba":"POR","slot":"Util","fgm":6.5,"fga":12,"ftm":1.3,"fta":1.5,"stats":[1.5,15.8,2.5,5.5,1,0,1.3],"last14":{"fgm":6.5,"fga":12,"ftm":1.3,"fta":1.5,"stats":[1.5,15.8,2.5,5.5,1,0,1.3]}},
  {"name":"Noah Clowney","nba":"BKN","slot":"C","fgm":2.6,"fga":5.8,"ftm":1.1,"fta":1.5,"stats":[1.2,7.4,4.1,1.2,0.4,0.6,0.9],"last14":{"fgm":3.1,"fga":6.7,"ftm":0.7,"fta":1,"stats":[1.6,8.6,3.1,1.9,0.4,0.6,0.9]}},
  {"name":"Sam Hauser","nba":"BOS","slot":"Util","fgm":2.8,"fga":6.4,"ftm":0.2,"fta":0.2,"stats":[2.3,8.2,3.1,1.2,0.5,0.2,0.1],"last14":{"fgm":2.9,"fga":6.7,"ftm":0.1,"fta":0.3,"stats":[2.4,8.3,2.3,1.3,0.7,0.3,0]}},
]
type WeekSixSource = 'season' | 'last14'
const weekSixSource = ref<WeekSixSource>('season')
// Yahoo averages captured Dec 12 before the remaining U.S. Dec 12–13 games.
const latestSeason: Record<string, number[]> = {
  'Jalen Suggs':[3.1,8.7,1.1,1.5,1.4,8.6,5.3,4.4,1.4,.4,2.9], 'Jordan Goodwin':[2.9,7.4,.5,.6,1.7,8,4.6,2.6,1.2,.1,.8], 'Jalen Brunson':[9.1,21.2,4.8,5.9,2.6,25.7,3,6,.8,.3,2], 'Tari Eason':[3.9,8.3,1.1,1.3,1.1,10.1,5.9,1.6,.9,.9,1.4], 'Deni Avdija':[7.9,16,6,8.4,2.2,24,7.3,6,1,.5,3.7], 'Brice Sensabaugh':[4.3,9.3,.8,1,2,11.4,3.4,1.9,.6,.3,1.5], 'Jarrett Allen':[5.1,8,2.8,3.9,.1,13.1,8.5,1.8,.8,1.3,1.4], 'Ryan Kalkbrenner':[1.7,2.5,1,1.1,0,4.4,4.9,1.4,.4,1,1], 'Nikola Jokić':[9.2,17.5,4.2,4.7,1.4,24,10.9,8.9,1.5,.9,3.6], 'Brook Lopez':[5,9.8,2,2.7,1.7,13.7,5.3,1.7,.6,.9,1.2], 'Isaiah Stewart':[4.1,7.6,1.4,1.7,.8,10.4,4.1,.7,.1,1.1,1.1], 'Julius Randle':[7.6,15.8,5.6,6.7,1.7,22.4,6,4.6,1.1,.1,3.5], 'Devin Vassell':[4.1,10,1.9,2.1,1.8,11.9,3.8,3.1,1.7,.6,.8], 'RJ Barrett':[8,16.8,3.1,5.2,1.5,20.6,6.2,4.2,.4,.5,1.9],
  'Mikel Brown Jr.':[4.5,11.1,2.3,2.8,2.3,13.6,2,3.7,.7,.1,2.1], 'Andrew Wiggins':[3.1,7.3,1.5,1.7,1.3,9,2.9,1.6,.7,.8,.7], 'Ryan Conwell':[2.5,6.2,1.4,1.6,1.7,8,2,1.5,.8,.1,.9], 'Jerami Grant':[3.7,7.7,1.5,2,1.7,10.6,1.7,1.8,.5,.9,1.2], 'Miles Bridges':[5.3,11.3,1.6,2,1.6,13.9,6.9,3,1,.5,.9], 'Dillon Brooks':[6.6,13.4,1.7,2.3,2.1,17,3.6,2.3,.5,.1,1.8], 'Sandro Mamukelashvili':[3.2,7.3,1.1,1.4,1.3,8.7,4.2,1.5,.8,.5,.8], 'Zion Williamson':[8.5,14.1,5.6,7.6,.5,23.1,5.9,3.1,1.7,.8,2.2], 'John Collins':[4.4,8.8,1.6,2.2,1.7,12.1,5.3,.7,.7,.8,1.3], 'Joel Embiid':[5.9,15,7.2,8.2,.5,19.6,9,4.5,1,1.1,2.7], 'Ziaire Williams':[3.2,6.1,1,1.2,1.8,9.1,2.6,1.5,1,.2,.6], 'Max Strus':[2.5,7.5,.8,.9,1.9,7.8,3.9,3.1,.8,0,1.1], 'Ausar Thompson':[4.7,8.6,1.7,2.4,0,11.2,8.3,5.8,1.5,1.1,2.1], 'Austin Reaves':[8.1,16.6,5.9,6.6,2.3,24.5,3.8,4.7,1.2,.2,3.3]
}
const latest14: Record<string, number[]> = {
  'Jalen Suggs':[3,7.8,.8,1.2,1.6,8.4,6,5,1.6,.2,3.2], 'Jordan Goodwin':[2.6,8,0,0,1.2,6.4,5,2.4,1,0,1.6], 'Jalen Brunson':[10,22.4,2.4,2.8,1.4,23.8,2.6,6,.8,.2,1.6], 'Tari Eason':[3.8,6,.8,1,1.4,9.8,6.2,1.8,.6,1.4,1.2], 'Deni Avdija':[6.2,14.4,6.4,9,2,20.8,9.6,5.2,.8,.6,4.8], 'Brice Sensabaugh':[5.6,12.6,.8,.8,2.8,14.8,2.4,3,1.2,.4,1.4], 'Jarrett Allen':[5.4,8,3.8,5.6,0,14.6,9.6,2.2,1,1.6,1.4], 'Ryan Kalkbrenner':[1.8,2.8,.4,.4,0,4,4.4,1.8,.6,1,.8], 'Nikola Jokić':[8.8,15.8,4.4,4.8,1.6,23.6,11.2,7.4,1.2,.8,4.4], 'Brook Lopez':[3.6,8.8,2.2,2.8,1.4,10.8,6,1.8,1,1,1], 'Isaiah Stewart':[3.6,8.8,2.2,3.2,.6,10,6.4,.4,0,1.2,1.4], 'Julius Randle':[8.2,17.6,6,6.6,2,24.4,6,4.4,1.8,0,3.6], 'Devin Vassell':[4.6,9.6,1.2,1.2,2.6,13,2.8,4.4,2.2,1.4,.8], 'RJ Barrett':[7,13,1,4,2,17,3,3,0,0,1],
  'Mikel Brown Jr.':[6,12.6,1.8,2.6,2.8,16.6,2,4.4,.6,.2,1.8], 'Andrew Wiggins':[2.4,6.4,2.6,2.8,1.4,8.8,3,1.6,.8,.8,.8], 'Ryan Conwell':[3,6.6,1.6,1.8,2.4,10,2.4,2,.8,.2,1], 'Miles Bridges':[5.6,11.4,.8,1,1.8,13.8,5.6,2.6,.8,.2,1.6], 'Dillon Brooks':[9.8,16.2,2,2.2,3,24.6,2.8,1,.2,0,2.2], 'Sandro Mamukelashvili':[3,5.6,.4,.8,1.8,8.2,3.4,1,.4,.8,.6], 'Zion Williamson':[10.5,16.5,5.8,8.8,1.3,28,7.8,4.8,1.8,1.8,2.5], 'John Collins':[5.6,10.6,2,3.4,2.4,15.6,3.4,.8,1,.2,1.4], 'Joel Embiid':[4.7,12,7.3,8.3,.7,17.3,8.7,6.7,1.3,2,2.7], 'Ziaire Williams':[3.6,7,1,1.4,2.6,10.8,3.6,.6,.6,.4,1], 'Max Strus':[2.2,7.2,.6,.6,1.6,6.6,4.2,3.4,.4,0,1.2], 'Ausar Thompson':[4.8,8.6,2.8,3.8,0,12.4,7.6,7.2,1.4,1.6,1.6], 'Austin Reaves':[8.2,19,6.4,7.4,2,24.8,4,5.4,1.4,0,2.2]
}
latestSeason['Meleek Thomas'] = [4.8,10.1,.4,.5,2.3,12.3,2.6,1.8,1.3,.2,1.2]
latest14['Meleek Thomas'] = [4.3,8.7,.3,.3,2.3,11.3,1.7,2,1.3,.3,1.7]
// Harris has no games this season or in the last 14 days; use Yahoo's 2025–26 averages for the requested return scenario.
latestSeason['Tobias Harris'] = [4.9,10.5,2.2,2.5,1.3,13.3,5.1,2.5,.9,.4,1]
latest14['Tobias Harris'] = latestSeason['Tobias Harris']
if (!projectionTeams[1].players.some(p => p.name === 'Ryan Conwell')) projectionTeams[1].players.push({name:'Ryan Conwell',nba:'MIA',slot:'G',fgm:0,fga:0,ftm:0,fta:0,stats:[]})
if (!projectionTeams[1].players.some(p => p.name === 'Ziaire Williams')) projectionTeams[1].players.push({name:'Ziaire Williams',nba:'LAL',slot:'Util',fgm:0,fga:0,ftm:0,fta:0,stats:[]})
projectionTeams[0].players = projectionTeams[0].players.filter(p => p.name !== 'Ryan Kalkbrenner' && p.name !== 'Jimmy Butler III' && p.name !== "De'Aaron Fox")
projectionTeams[1].players = projectionTeams[1].players.filter(p => p.name !== 'Jake LaRavia' && p.name !== 'Yves Missi')
for (const team of projectionTeams) for (const player of team.players) {
  if (player.name === 'Meleek Thomas') player.slot = 'Util'
  if (player.name === 'Tobias Harris') player.slot = '假設復出'
  if (player.name === 'RJ Barrett') player.slot = 'G'
  const a = latestSeason[player.name]
  if (a) Object.assign(player, {fgm:a[0],fga:a[1],ftm:a[2],fta:a[3],stats:a.slice(4)})
  const b = latest14[player.name]
  if (b) weekSevenLast14[player.name] = {fgm:b[0],fga:b[1],ftm:b[2],fta:b[3],stats:b.slice(4)}
}
delete weekSevenLast14['Jerami Grant']
const weekSixGames: Record<string, number> = {"PHI":4,"MIL":4,"LAC":4,"MEM":4,"BKN":4,"SAS":4,"PHX":4,"MIN":4,"POR":4,"CHI":3,"CLE":3,"BOS":3,"MIA":3,"CHA":3,"UTA":3,"SAC":3,"NYK":3,"LAL":3,"ORL":3,"DEN":3,"IND":3,"NOP":3,"DET":3,"TOR":3,"HOU":2,"OKC":3,"GSW":3,"ATL":2,"DAL":2,"WAS":2}
const weekSixLive: Record<string, LiveProjection> = {
  "阿肥加班幹大事": {
    "gp": 58, "fgm": 303, "fga": 660, "ftm": 132, "fta": 175, "stats": [88, 826, 322, 201, 59, 41, 118]
  },
  "螞蟻雄兵閃身步絕地大反擊": {
    "gp": 58, "fgm": 301, "fga": 594, "ftm": 143, "fta": 180, "stats": [92, 837, 238, 161, 48, 31, 92]
  }
}
// Yahoo lineups for U.S. Dec. 13, plus the explicitly requested Harris return scenario.
const weekSixRemainingGames: Record<string, Record<string, number>> = {
  "阿肥加班幹大事": {
    "Tari Eason": 1, "RJ Barrett": 1, "Brook Lopez": 1, "Julius Randle": 1, "Devin Vassell": 1
  },
  "螞蟻雄兵閃身步絕地大反擊": {
    "Ausar Thompson": 1, "Max Strus": 1, "John Collins": 1, "Mikel Brown Jr.": 1, "Tobias Harris": 1
  }
}
const weekSixForecast = computed(() => {
  const makeTeam = (team: string, roster: ProjectionPlayer[]) => {
    const players = roster.filter(player => player.slot !== 'IL').map(player => {
      const average = weekSixSource.value === 'last14' ? (weekSevenLast14[player.name] || player) : player
      return { ...player, ...average, gp: weekSixRemainingGames[team]?.[player.name] || 0 }
    })
    const totals = players.reduce((sum, player) => {
      sum.gp += player.gp; sum.fgm += player.fgm * player.gp; sum.fga += player.fga * player.gp; sum.ftm += player.ftm * player.gp; sum.fta += player.fta * player.gp
      player.stats.forEach((value, index) => { sum.stats[index] += value * player.gp })
      return sum
    }, { gp: 0, fgm: 0, fga: 0, ftm: 0, fta: 0, stats: Array(7).fill(0) as number[] })
    const current = weekSixLive[team]
    const currentValues = [current.fga ? current.fgm / current.fga : 0, current.fta ? current.ftm / current.fta : 0, ...current.stats]
    const remainingValues = [totals.fga ? totals.fgm / totals.fga : 0, totals.fta ? totals.ftm / totals.fta : 0, ...totals.stats]
    const values = [
      (current.fgm + totals.fgm) / (current.fga + totals.fga),
      (current.ftm + totals.ftm) / (current.fta + totals.fta),
      ...totals.stats.map((value, index) => value + current.stats[index]),
    ]
    return { team, players, gp: current.gp + totals.gp, remainingGp: totals.gp, currentValues, remainingValues, values }
  }
  return { left: makeTeam('阿肥加班幹大事', projectionTeams[0].players), right: makeTeam('螞蟻雄兵閃身步絕地大反擊', projectionTeams[1].players) }
})
const weekSixRows = computed(() => categories.map((category, index) => {
  const leftTeam = weekSixForecast.value.left
  const rightTeam = weekSixForecast.value.right
  const left = leftTeam.values[index]; const right = rightTeam.values[index]
  const difference = index === 8 ? right - left : left - right
  const result = Math.abs(difference) < 1e-9 ? 0 : difference
  return {
    category,
    left: formatProjection(left, index),
    right: formatProjection(right, index),
    leftCurrent: formatProjection(leftTeam.currentValues[index], index),
    rightCurrent: formatProjection(rightTeam.currentValues[index], index),
    leftAdd: formatProjection(leftTeam.remainingValues[index], index),
    rightAdd: formatProjection(rightTeam.remainingValues[index], index),
    winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right',
    edge: result === 0 ? '平手' : `${result > 0 ? '阿肥加班幹大事' : '螞蟻雄兵閃身步絕地大反擊'} +${Math.abs(result).toFixed(index < 2 ? 4 : 1)}`,
  }
}))
const weekSixSummary = computed(() => ({ left: weekSixRows.value.filter(row => row.winner === 'left').length, right: weekSixRows.value.filter(row => row.winner === 'right').length, ties: weekSixRows.value.filter(row => row.winner === 'tie').length }))
const activeWeekSixDetail = ref<'left' | 'right' | null>(null)
const activeWeekSixTeam = computed(() => activeWeekSixDetail.value === 'left' ? weekSixForecast.value.left : weekSixForecast.value.right)

type SprintTotals = { fgm: number; fga: number; ftm: number; fta: number; three: number; pts: number; reb: number; ast: number; st: number; blk: number; to: number }
type SprintTeam = { team: string; played: number; remaining: number; current: SprintTotals; projection: SprintTotals }
const liveSprint = (team: string): SprintTotals => {
  const live = weekFourLive[team]
  return { fgm: live.fgm, fga: live.fga, ftm: live.ftm, fta: live.fta, three: live.stats[0], pts: live.stats[1], reb: live.stats[2], ast: live.stats[3], st: live.stats[4], blk: live.stats[5], to: live.stats[6] }
}
const remainingSprint = (team: string): SprintTotals => projectedPlayersFor(team, 'week4').reduce((sum, player) => {
  sum.fgm += player.fgm * player.gp; sum.fga += player.fga * player.gp; sum.ftm += player.ftm * player.gp; sum.fta += player.fta * player.gp
  sum.three += player.stats[0] * player.gp; sum.pts += player.stats[1] * player.gp; sum.reb += player.stats[2] * player.gp; sum.ast += player.stats[3] * player.gp; sum.st += player.stats[4] * player.gp; sum.blk += player.stats[5] * player.gp; sum.to += player.stats[6] * player.gp
  return sum
}, { fgm: 0, fga: 0, ftm: 0, fta: 0, three: 0, pts: 0, reb: 0, ast: 0, st: 0, blk: 0, to: 0 })
const finalSprint = computed<{ left: SprintTeam; right: SprintTeam }>(() => {
  const leftTeam = '阿肥加班幹大事'
  const rightTeam = '80年次男性屬羊'
  const leftLive = weekFourLive[leftTeam]
  const rightLive = weekFourLive[rightTeam]
  const leftProjection = remainingSprint(leftTeam)
  const rightProjection = remainingSprint(rightTeam)
  return {
    left: { team: leftTeam, played: leftLive.gp, remaining: projectedPlayersFor(leftTeam, 'week4').reduce((sum, player) => sum + player.gp, 0), current: liveSprint(leftTeam), projection: leftProjection },
    right: { team: rightTeam, played: rightLive.gp, remaining: projectedPlayersFor(rightTeam, 'week4').reduce((sum, player) => sum + player.gp, 0), current: liveSprint(rightTeam), projection: rightProjection },
  }
})
const activeSprintDetail = ref<'left' | 'right' | null>(null)
const activeSprintTeam = computed(() => activeSprintDetail.value === 'left' ? finalSprint.value.left.team : finalSprint.value.right.team)
const activeSprintPlayers = computed(() => activeSprintDetail.value ? projectedPlayersFor(activeSprintTeam.value, 'week4').filter(player => player.gp > 0) : [])
const sprintValue = (totals: SprintTotals, index: number) => {
  if (index === 0) return totals.fgm / totals.fga
  if (index === 1) return totals.ftm / totals.fta
  return [totals.three, totals.pts, totals.reb, totals.ast, totals.st, totals.blk, totals.to][index - 2]
}
const sprintFinal = (team: SprintTeam): SprintTotals => Object.fromEntries(Object.keys(team.current).map(key => [key, team.current[key as keyof SprintTotals] + team.projection[key as keyof SprintTotals]])) as SprintTotals
const formatSprint = (value: number, index: number, projected = false) => index < 2 ? value.toFixed(3).replace(/^0/, '') : projected ? value.toFixed(1).replace(/\.0$/, '') : String(Math.round(value))
const finalSprintRows = computed(() => {
  const sprint = finalSprint.value
  const leftFinal = sprintFinal(sprint.left); const rightFinal = sprintFinal(sprint.right)
  return categories.map((category, index) => {
    const left = sprintValue(leftFinal, index); const right = sprintValue(rightFinal, index)
    const result = index === 8 ? right - left : left - right
    const gap = Math.abs(result)
    return {
      category,
      leftCurrent: formatSprint(sprintValue(sprint.left.current, index), index), leftAdd: formatSprint(sprintValue(sprint.left.projection, index), index, true), leftFinal: formatSprint(left, index, true),
      rightCurrent: formatSprint(sprintValue(sprint.right.current, index), index), rightAdd: formatSprint(sprintValue(sprint.right.projection, index), index, true), rightFinal: formatSprint(right, index, true),
      winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right',
      edge: result === 0 ? '平手' : `${result > 0 ? sprint.left.team : sprint.right.team} +${formatSprint(gap, index, true)}`,
    }
  })
})
const finalSprintSummary = computed(() => ({ left: finalSprintRows.value.filter(row => row.winner === 'left').length, right: finalSprintRows.value.filter(row => row.winner === 'right').length }))

// Week 5 matchup baseline: each club's completed Weeks 1–3 production is
// normalized by GP, then applied to the currently published Week 5 volume.
// This keeps the preview separate from the live Week 4 finish above.
type WeiForecastSource = 'season' | 'last14'
const weiForecastSource = ref<WeiForecastSource>('season')
const weiForecastSources: Record<WeiForecastSource, { label: string; caption: string; left: { team: string; gp: number; values: number[] }; right: { team: string; gp: number; values: number[] } }> = {
  season: {
    label: '整季平均',
    caption: '以本季整體表現作為基準，較穩定，但對近期角色改變反應較慢。',
    left: { team: '阿肥加班幹大事', gp: 45, values: [.461, .756, 61, 640, 223, 158, 40, 25, 81] },
    right: { team: 'Wei Too Strong', gp: 46, values: [.468, .792, 53, 555, 228, 125, 48, 19, 60] },
  },
  last14: {
    label: '最近 14 天平均',
    caption: 'Yahoo 最近 14 天的球員場均套用同一份 Week 5 賽程；GP 固定，僅切換球員平均數據。包含 BN，不計 IL 與目前無數據的 O 球員。',
    left: { team: '阿肥加班幹大事', gp: 45, values: [.478, .759, 75, 710, 242, 167, 44, 20, 74] },
    right: { team: 'Wei Too Strong', gp: 46, values: [.491, .820, 55, 564, 251, 159, 49, 20, 57] },
  },
}
const weiWeekFive = computed(() => weiForecastSources[weiForecastSource.value])
const weiWeekFiveRows = computed(() => categories.map((category, index) => {
  const left = weiWeekFive.value.left.values[index]
  const right = weiWeekFive.value.right.values[index]
  const result = index === 8 ? right - left : left - right
  return {
    category,
    left: formatProjection(left, index),
    right: formatProjection(right, index),
    winner: result === 0 ? 'tie' : result > 0 ? 'left' : 'right',
    note: result === 0 ? '平手' : result > 0 ? '左方優勢' : '右方優勢',
  }
}))
const weiWeekFiveSummary = computed(() => ({ left: weiWeekFiveRows.value.filter(row => row.winner === 'left').length, right: weiWeekFiveRows.value.filter(row => row.winner === 'right').length }))

// Week 8 team calendars checked against Yahoo's Dec 14–20 daily matchup pages.
const weekEightGames: Record<string, number> = { ORL:4, PHX:4, NYK:3, HOU:4, BKN:4, UTA:4, CLE:4, CHA:4, DEN:3, LAC:3, MEM:4, SAS:4, POR:3, TOR:4, OKC:3, ATL:4, NOP:4, CHI:4, MIN:3, MIL:4, MIA:4, IND:3, WAS:4 }
const winterRoster: {name:string; nba:string; season:number[]; recent:number[]}[] = [
  {name:'Shai Gilgeous-Alexander',nba:'OKC',season:[11.2,24,6.5,7.7,2.4,31.3,4.3,5.3,.8,.9,2.1],recent:[10.4,24.8,5.4,5.8,2.4,28.6,5.4,7.4,.8,.4,1.8]},
  {name:'Nickeil Alexander-Walker',nba:'ATL',season:[6.7,16.6,3.9,4.3,3.1,20.3,3.4,2.9,1.1,.4,1.7],recent:[5.2,14,5,5.2,1.8,17.2,3,2.8,.2,.6,1]},
  {name:'Fred VanVleet',nba:'HOU',season:[4.5,10.6,1.4,1.8,2.7,13,2.7,5.9,1.1,.4,1.1],recent:[3,8,1.8,2.3,2,9.8,2.3,6.8,1,.5,1]},
  {name:'AJ Dybantsa',nba:'WAS',season:[6.4,14.9,3.5,4.8,1.1,17.4,7.6,3,1.1,.5,2.3],recent:[7.2,15.6,3.4,4.4,1.4,19.2,8.8,2.8,.6,.8,2]},
  {name:'Jonathan Kuminga',nba:'MIN',season:[4.9,11.2,2.5,3.9,1.5,13.9,5.5,2.8,1,.7,1.8],recent:[5.4,14,3.6,5.2,1.6,16,6,3.2,1.2,.4,1.6]},
  {name:'Mikal Bridges',nba:'NYK',season:[4.3,9.4,.3,.4,1.3,10.1,3.6,2.7,1,.5,1.3],recent:[6.6,13.2,.2,.4,1.6,15,3,4.8,1.4,.8,1]},
  {name:'Khaman Maluach',nba:'PHX',season:[3,5,1.7,2.2,.1,7.7,6.2,.8,.4,.9,1.2],recent:[2.6,5.2,2.2,3.2,0,7.4,8.6,.6,.4,1,.8]},
  {name:'Wendell Carter Jr.',nba:'ORL',season:[4.5,8,2.7,3.6,.9,12.7,8.8,1.5,1,.8,1.5],recent:[5,8,2.6,4.4,.6,13.2,8.8,2,1,.8,1.6]},
  {name:'Brayden Burries',nba:'MIL',season:[4,9,2.4,3.2,1.1,11.6,5.8,2.6,.8,.2,1.4],recent:[4,9,2.6,3.2,.8,11.4,6.4,3.2,.8,0,.8]},
  {name:'Jamal Shead',nba:'TOR',season:[2.8,7.2,1.5,2,1,8.2,1.9,6.3,.9,.3,1.7],recent:[3.4,8,2.2,2.8,1,10,1.8,6,.8,.4,1.2]},
  {name:'Bobby Portis Jr.',nba:'MIA',season:[2.9,7.3,.6,.7,1.3,7.6,5.6,1.2,.7,.3,.9],recent:[2.8,7,.8,.8,1.4,7.8,6.8,.4,1,.2,1.2]},
  {name:'Jeremiah Fears',nba:'NOP',season:[5.8,14.2,3,3.6,1,15.5,4.6,5.5,1.3,.5,2.8],recent:[4.6,14.6,4.2,5,.6,14,3.6,5.2,1.6,1,1.6]},
  {name:'Matas Buzelis',nba:'CHI',season:[5.1,11.3,3.4,3.9,2.1,15.8,4.7,2,.4,.9,2],recent:[5.4,12.6,3.6,3.6,2,16.4,4.4,2.8,0,1.4,1.2]},
  {name:'Kelly Oubre Jr.',nba:'IND',season:[4.6,9.2,2.3,3,1.5,13,3.7,1,.9,.9,.8],recent:[5.2,9,3.2,4,2.4,16,4.6,1,1.6,.6,.6]},
]
const weekEightSource = ref<'season'|'last14'>('season')
const weekEightDetail = ref<'left'|'right'|null>(null)
// Yahoo matchup totals through Dec 18; remaining games are Dec 19–20.
const weekEightCurrent = {
  left: { gp: 39, fg: [222, 461], ft: [141, 189], stats: [55, 640, 209, 125, 31, 20, 85] },
  right: { gp: 34, fg: [154, 365], ft: [87, 104], stats: [67, 462, 146, 87, 26, 22, 57] },
}
const weekEightRemaining: Record<'left'|'right', Record<string, number>> = {
  left: { 'Jalen Suggs':1, 'Deni Avdija':1, 'Ryan Kalkbrenner':1, 'Jock Landale':2, 'Nikola Jokić':1, 'Brice Sensabaugh':1, 'RJ Barrett':1, 'Tari Eason':1, 'Julius Randle':1, 'Devin Vassell':1, 'Brook Lopez':1, 'Jarrett Allen':1, 'Meleek Thomas':1 },
  right: { 'Nickeil Alexander-Walker':2, 'Matas Buzelis':1, 'Jeremiah Fears':1, 'Fred VanVleet':1, 'Lauri Markkanen':1, 'AJ Dybantsa':1, 'Khaman Maluach':1, 'Yves Missi':1, 'Shai Gilgeous-Alexander':1, 'Brayden Burries':1 },
}
const weekEightTeams = computed(() => {
  const toPlayers = (roster: [string, string, number[], number[]][]) => roster.map(([name, nba, season, recent]) => ({ name, nba, a: weekEightSource.value === 'last14' ? recent : season }))
  const left = toPlayers(weekEightFei)
  const right = toPlayers(weekEightWinter)
  const calculate = (players: typeof left, side: 'left'|'right') => {
    const rows = players.map(p => ({ ...p, gp:weekEightRemaining[side][p.name] ?? 0 }))
    const sum = Array(11).fill(0) as number[]
    rows.forEach(p => p.a.forEach((n,i) => {sum[i] += n*p.gp}))
    const current = weekEightCurrent[side]
    return {players:rows,gp:rows.reduce((n,p)=>n+p.gp,0),adds:sum,values:[(current.fg[0]+sum[0])/(current.fg[1]+sum[1]),(current.ft[0]+sum[2])/(current.ft[1]+sum[3]),...current.stats.map((n,i)=>n+sum[i+4])]}
  }
  return {left:calculate(left,'left'),right:calculate(right,'right')}
})
const weekEightRows = computed(() => categories.map((category,i) => {
  const left=weekEightTeams.value.left.values[i], right=weekEightTeams.value.right.values[i]
  const delta=i===8 ? right-left : left-right
  const percentage = (made:number, attempts:number) => attempts ? `${(made / attempts * 100).toFixed(1)}%` : '—'
  const current = (side:'left'|'right') => i === 0 ? percentage(...weekEightCurrent[side].fg as [number,number]) : i === 1 ? percentage(...weekEightCurrent[side].ft as [number,number]) : String(weekEightCurrent[side].stats[i-2])
  const add = (side:'left'|'right') => i < 2 ? percentage(weekEightTeams.value[side].adds[i*2],weekEightTeams.value[side].adds[i*2+1]) : `+${weekEightTeams.value[side].adds[i+2].toFixed(1)}`
  return {category,left:i<2?percentage(left,1):formatProjection(left,i),right:i<2?percentage(right,1):formatProjection(right,i),leftCurrent:current('left'),rightCurrent:current('right'),leftAdd:add('left'),rightAdd:add('right'),winner:Math.abs(delta)<1e-9?'tie':delta>0?'left':'right', edge:Math.abs(delta)<1e-9?'平手':i<2?`${delta>0?'阿肥':'Wintersoldier'} +${(Math.abs(delta)*100).toFixed(1)} 個百分點`:`${delta>0?'阿肥':'Wintersoldier'} +${Math.abs(delta).toFixed(1)}`}
}))
const weekEightScore = computed(() => ({left:weekEightRows.value.filter(r=>r.winner==='left').length,right:weekEightRows.value.filter(r=>r.winner==='right').length,tie:weekEightRows.value.filter(r=>r.winner==='tie').length}))

// The recommendation board uses the same 14-day baseline.
const weekTenSource = ref<'season'|'last14'>('last14')
const weekTenDetail = ref<'left'|'right'|null>(null)
const weekTenTeams = computed(() => {
  const calc = (roster: WeekTenPlayer[], actual: number[]) => {
    const players = roster.map(p => {
      const useSeason = weekTenSource.value === 'season'
      return { ...p, gp:p.out ? 0 : p.games, a:useSeason ? p.season : p.recent, pct:useSeason ? p.seasonPct : p.recentPct }
    })
    const sum = Array(11).fill(0) as number[]
    players.forEach(p => p.a.forEach((v,i) => { sum[i] += (p.pct && i === 0 ? p.pct[0]*p.a[1] : p.pct && i === 2 ? p.pct[1]*p.a[3] : v)*p.gp }))
    const total = sum.map((value,i) => value + actual[i])
    return { players, gp:players.reduce((n,p) => n+p.gp,0), remaining:sum, actual, values:[total[0]/total[1],total[2]/total[3],...total.slice(4)] }
  }
  return { left:calc(weekTenFei,weekTenActual.left), right:calc(weekTenTaipei,weekTenActual.right) }
})
const weekTenRows = computed(() => categories.map((category,i) => {
  const left=weekTenTeams.value.left.values[i], right=weekTenTeams.value.right.values[i]
  const l=Number((i<2 ? left*100 : left).toFixed(1)), r=Number((i<2 ? right*100 : right).toFixed(1))
  const delta=i===8 ? r-l : l-r
  const detail = (team: typeof weekTenTeams.value.left) => {
    const index = i < 2 ? i*2 : i+2
    const current = i < 2 ? `${(team.actual[index]/team.actual[index+1]*100).toFixed(1)}%` : String(team.actual[index])
    const remaining = i < 2 ? `${(team.remaining[index]/team.remaining[index+1]*100).toFixed(1)}%` : team.remaining[index].toFixed(1)
    return { current, remaining }
  }
  return {category,left:i<2 ? `${l.toFixed(1)}%` : l.toFixed(1),right:i<2 ? `${r.toFixed(1)}%` : r.toFixed(1),leftDetail:detail(weekTenTeams.value.left),rightDetail:detail(weekTenTeams.value.right),winner:delta===0?'tie':delta>0?'left':'right',edge:delta===0?'平手':`${delta>0?'阿肥':'台北'} +${Math.abs(delta).toFixed(1)}${i<2?' 個百分點':''}`}
}))
const weekTenScore = computed(() => ({left:weekTenRows.value.filter(r=>r.winner==='left').length,right:weekTenRows.value.filter(r=>r.winner==='right').length,tie:weekTenRows.value.filter(r=>r.winner==='tie').length}))

// Week 11 is a pre-match baseline: every non-IL rostered player's full team schedule.
const weekElevenSource = ref<'season'|'last14'>('season')
const weekElevenDetail = ref<'left'|'right'|null>(null)
const weekElevenTeams = computed(() => {
  const calc = (roster:WeekTenPlayer[]) => {
    const players = roster.map(p => ({...p, gp:p.out ? 0 : p.games, a:weekElevenSource.value==='season'?p.season:p.recent, pct:weekElevenSource.value==='season'?p.seasonPct:p.recentPct}))
    const sum = Array(11).fill(0) as number[]
    players.forEach(p => p.a.forEach((v,i) => { sum[i] += (i===0?p.pct[0]*p.a[1]:i===2?p.pct[1]*p.a[3]:v)*p.gp }))
    return { players, gp:players.reduce((n,p)=>n+p.gp,0), values:[sum[0]/sum[1],sum[2]/sum[3],...sum.slice(4)] }
  }
  return {left:calc(weekElevenFei),right:calc(weekElevenTuna)}
})
const weekElevenRows = computed(() => categories.map((category,i) => {
  const l=Number((weekElevenTeams.value.left.values[i]*(i<2?100:1)).toFixed(1)), r=Number((weekElevenTeams.value.right.values[i]*(i<2?100:1)).toFixed(1))
  const delta=(i===8?r-l:l-r)
  return {category,left:i<2?`${l.toFixed(1)}%`:l.toFixed(1),right:i<2?`${r.toFixed(1)}%`:r.toFixed(1),winner:delta===0?'tie':delta>0?'left':'right',edge:delta===0?'平手':`${delta>0?'阿肥':'鮪魚'} +${Math.abs(delta).toFixed(1)}${i<2?' 個百分點':''}`}
}))
const weekElevenScore = computed(() => ({left:weekElevenRows.value.filter(r=>r.winner==='left').length,right:weekElevenRows.value.filter(r=>r.winner==='right').length,tie:weekElevenRows.value.filter(r=>r.winner==='tie').length}))
</script>

<template>
  <nav v-if="!forecastOnly" class="site-menu" aria-label="頁面導覽">
    <div class="wrap site-menu-inner"><NuxtLink class="menu-brand" to="/" aria-label="回 Chanchao Gentleman Club 首頁"><img src="/cgc-logo.svg" alt="Chanchao Gentleman Club"><span>2026–27</span></NuxtLink><div class="menu-links"><NuxtLink to="/">回首頁</NuxtLink><a href="#analysis">paymeforwin</a><NuxtLink to="/lastseason">上季回顧</NuxtLink></div></div>
  </nav>
  <main id="analysis" class="analysis-page" :class="{ 'forecast-only': forecastOnly }">
    <section v-if="!forecastOnly" class="analysis-hero wrap">
      <p class="eyebrow">2026–27 SEASON · {{ combinedRange }}</p>
      <h1>本季戰力分析</h1>
      <p>查看 14 支球隊截至第 {{ latestCurrentWeek }} 週的九項排名，或選兩隊比較單週表現。</p>
    </section>
    <section class="analysis-board wrap">
      <template v-if="!forecastOnly">
      <div class="analysis-heading"><div><p class="eyebrow ink">{{ combinedRange }} · COMBINED DATA</p><h2>全員九項戰力圖</h2></div><p>依 {{ currentWeeks.length }} 週累計數據排名，同值並列。FG% 和 FT% 用累計命中數除以出手數，TO 越低排名越前。</p></div>
      <div class="analysis-method"><span>14 TEAMS</span><span>{{ currentWeeks.length }} WEEKS</span><span>9 CATEGORIES</span><span>14 RANK LEVELS</span><span>Week 8 為 Yahoo 暫定數據</span><span>點雷達開啟完整名次</span></div>
      <div class="analysis-grid">
        <article v-for="(player, playerIndex) in playerCards" :key="player.team" class="analysis-card" :class="{ active: isRankModalOpen && selectedTeam === player.team }" tabindex="0" role="button" :aria-pressed="isRankModalOpen && selectedTeam === player.team" @click="selectPlayer(player.team)" @keydown.enter="selectPlayer(player.team)" @keydown.space.prevent="selectPlayer(player.team)">
          <div class="analysis-card-head"><div><small>TEAM {{ String(playerIndex + 1).padStart(2, '0') }}</small><h3>{{ player.team }}</h3></div><b>{{ player.gp }}<em> GP</em></b></div>
          <div class="analysis-radar"><svg viewBox="0 0 200 200" :aria-label="`${player.team} 九項戰力雷達圖；點選卡片查看完整名次`" role="img"><polygon v-for="(scale, guideIndex) in rankGuides" :key="scale" :class="['analysis-guide', { major: (guideIndex + 1) % 3 === 0 || guideIndex === rankGuides.length - 1 }]" :points="guide(scale)" /><line v-for="(_, index) in categories" :key="`axis-${index}`" class="analysis-axis" x1="100" y1="100" :x2="point(index, 1).split(',')[0]" :y2="point(index, 1).split(',')[1]" /><polygon class="analysis-shape" :points="radar(playerIndex)" /><g v-for="(category, index) in categories" :key="`point-${category}`" class="analysis-point"><title>{{ category }}：點選卡片查看名次</title><circle :cx="point(index, rankStrength(player.ranks[index])).split(',')[0]" :cy="point(index, rankStrength(player.ranks[index])).split(',')[1]" r="3.6" /></g><text v-for="(category, index) in categories" :key="category" class="analysis-label" :x="labelPoint(index).x" :y="labelPoint(index).y">{{ category }}</text></svg></div>
          <div class="analysis-highlights"><span v-for="item in player.highlights" :key="item.label"><b>{{ item.label }}</b><em>#{{ item.rank }}</em><small>{{ item.value }}</small></span></div>
        </article>
      </div>
      <section v-if="isRankModalOpen" class="rank-modal" role="dialog" aria-modal="true" :aria-label="`${selectedPlayer.team} 九項名次`" @click.self="closeRankModal"><div class="rank-modal-panel"><button class="rank-modal-close" type="button" aria-label="關閉完整名次" @click="closeRankModal">×</button><div class="rank-detail-head"><div><p class="eyebrow ink">RANK INSPECTOR · 14 TEAMS</p><h2>{{ selectedPlayer.team }}</h2></div></div><div class="rank-detail-grid"><article v-for="detail in selectedRankDetails" :key="detail.category" :class="['rank-detail-item', { elite: detail.rank <= 3 }]"><span>{{ detail.category }}</span><b>#{{ detail.rank }}</b><small>{{ detail.value }}</small><i :style="{ width: `${rankStrength(detail.rank) * 100}%` }"></i></article></div></div></section>
      <section class="matchup-lab" aria-labelledby="matchup-title">
        <div class="matchup-heading"><div><p class="eyebrow ink">HEAD TO HEAD · {{ activeMatchupPeriod.caption }}</p><h2 id="matchup-title">雙隊九項對位</h2></div><p>單週按九項實績判定勝負。跨週合計時，七項計數數據以場均比較。FG% 和 FT% 比命中率，TO 越低越好。</p></div>
        <div class="matchup-periods" role="tablist" aria-label="對位週次"><button v-for="period in matchupPeriods" :key="period.id" type="button" :class="{ active: selectedMatchupPeriod === period.id }" :aria-selected="selectedMatchupPeriod === period.id" @click="selectedMatchupPeriod = period.id">{{ period.label }}</button></div>
        <div class="team-selectors">
          <label><span>左方隊伍</span><select v-model="leftTeam"><option v-for="team in combined" :key="`left-${team.team}`" :value="team.team">{{ team.team }}</option></select></label>
          <b>VS</b>
          <label><span>右方隊伍</span><select v-model="rightTeam"><option v-for="team in combined" :key="`right-${team.team}`" :value="team.team">{{ team.team }}</option></select></label>
        </div>
        <div class="matchup-games"><span>{{ leftTeam }} · <b>{{ leftMatchup.gp }}</b> GP</span><em>本期出賽場次</em><span>{{ rightTeam }} · <b>{{ rightMatchup.gp }}</b> GP</span></div>
        <div class="matchup-table-wrap"><table class="matchup-table"><colgroup><col class="category-col"><col class="score-col"><col class="score-col"><col class="result-col"></colgroup><thead><tr><th>項目</th><th>{{ leftTeam }}</th><th>{{ rightTeam }}</th><th>單項優勢</th></tr></thead><tbody><tr v-for="row in comparisonRows" :key="row.category"><th class="matchup-category">{{ row.category }}</th><td :class="{ winner: row.winner === 'left' }">{{ row.left }}<small v-if="row.leftAverage">場均 {{ row.leftAverage }}</small></td><td :class="{ winner: row.winner === 'right' }">{{ row.right }}<small v-if="row.rightAverage">場均 {{ row.rightAverage }}</small></td><td><span :class="['matchup-result', row.winner]">{{ row.note }}</span></td></tr></tbody></table></div>
        <div class="matchup-final" :class="{ draw: matchupSummary.winner === '平手' }"><span>對戰結果</span><strong>{{ matchupSummary.leftWins }}</strong><strong>{{ matchupSummary.rightWins }}</strong><em aria-hidden="true"></em></div>
      </section>
      </template>
      <div v-if="forecastOnly" class="forecast-jumps">
        <a href="#week-nine-title">本週戰力推演</a>
        <a href="#week-eleven-title">下週對戰</a>
        <a href="#pickups">自由市場補強</a>
        <a href="#bench">板凳策略</a>
        <a href="#update-rules">更新與分析規則</a>
        <a href="#top-five">最佳五組 ↓</a>
      </div>
      <section v-if="forecastOnly" class="projection-lab" aria-labelledby="projection-title">
        <div class="projection-content" :class="{ obscured: forecastGate !== 'revealed' }"><div class="matchup-heading"><div><p class="eyebrow">WEEK 10 · MATCHUP FORECAST</p><h2 id="projection-title">阿肥 vs 台北｜本週戰力預測</h2></div><p>目前成績加上剩餘先發場次的 Yahoo 場均預估；排陣與傷病會影響結果。</p></div><div class="forecast-source week-six-source"><span>預測數據來源</span><div><button type="button" :class="{active:weekTenSource==='season'}" @click="weekTenSource='season'">整季平均</button><button type="button" :class="{active:weekTenSource==='last14'}" @click="weekTenSource='last14'">最近 14 天平均</button></div></div><div class="matchup-games projection-games"><span>阿肥加班幹大事 · <b>{{ weekTenTeams.left.gp }}</b> 剩餘先發人次</span><em>WEEK 10</em><span>台北胯下大暖流艦隊 · <b>{{ weekTenTeams.right.gp }}</b> 剩餘先發人次</span></div><div class="matchup-table-wrap"><table class="matchup-table projection-table"><thead><tr><th>項目</th><th>阿肥加班幹大事</th><th>台北胯下大暖流艦隊</th><th>單項優勢</th></tr></thead><tbody><tr v-for="row in weekTenRows" :key="row.category"><th>{{ row.category }}</th><td :class="{ winner: row.winner === 'left' }">{{ row.left }}</td><td :class="{ winner: row.winner === 'right' }">{{ row.right }}</td><td>{{ row.edge }}</td></tr></tbody></table></div><div class="matchup-final projection-final"><span>預測對位</span><strong>{{ weekTenScore.left }}</strong><strong>{{ weekTenScore.right }}</strong><em aria-hidden="true"></em></div></div>
        <Transition name="forecast-unlock"><div v-if="forecastGate !== 'revealed'" :class="['forecast-gate', { wrong: forecastGate === 'wrong', correct: forecastGate === 'correct' }]" role="dialog" aria-label="未來戰力預測表解鎖"><template v-if="forecastGate !== 'correct'"><p class="forecast-label">未來戰力預測表</p><p class="forecast-kicker">FORECAST LOCKED · SEASON ORACLE</p><div v-if="forecastGate === 'wrong'" :key="`wrong-mark-${wrongAttempt}`" class="forecast-error-mark">×</div><h3>你認為這季 NBA 總冠軍球隊是哪一支？</h3><p class="forecast-copy">猜對，才有資格查看未來戰力預測。</p><div class="championship-options"><button v-for="team in championOptions" :key="team" type="button" :class="{ selected: championGuess === team }" @click="chooseChampion(team)">{{ team }}</button></div><p v-if="forecastGate === 'wrong'" :key="`wrong-copy-${wrongAttempt}`" class="forecast-error">預言錯誤。再猜一次。</p></template><template v-else><div class="forecast-success-mark">✓</div><p class="forecast-kicker">ORACLE VERIFIED</p><h3>正確答案。</h3><p class="forecast-copy">阿肥加班幹大事，解鎖未來戰力預測。</p></template></div></Transition>
      </section>
      <section v-if="false" class="sprint-lab" aria-labelledby="week-five-roster-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK 5 · FINAL DAY</p><h2 id="week-five-roster-title">阿肥 vs Wei Too Strong｜最後一天預測</h2></div><p>已納入 Yahoo 11/21 完賽累計，推估最後一天 11/22（台灣時間 11/23）賽程。依指定排陣，阿肥週日只上 Jokić，Brunson、Suggs 各計 0 場；阿肥採計 1 場、阿偉採計 6 場，排除 IL。Deni 已移出 IL，與阿偉新增的 Precious Achiuwa 均無剩餘賽程。</p></div>
        <div class="forecast-source week-five-source"><span>球員數據基準</span><div><button type="button" :class="{ active: weekFiveSource === 'season' }" @click="weekFiveSource = 'season'">整季平均</button><button type="button" :class="{ active: weekFiveSource === 'last14' }" @click="weekFiveSource = 'last14'">最近 14 天平均</button></div><p>{{ weekFiveSource === 'season' ? '完賽累計 ＋ 最新整季場均 × 剩餘出賽場次。' : '完賽累計 ＋ Yahoo 最近 14 天場均 × 相同剩餘場次。' }}</p></div>
        <div class="sprint-status"><span><b>{{ weekFiveRosterForecast.left.team }}</b> · 已打 44 場／剩 {{ weekFiveRosterForecast.left.remainingGp }} 場</span><strong>目前 6 : 3</strong><span><b>{{ weekFiveRosterForecast.right.team }}</b> · 已打 43 場／剩 {{ weekFiveRosterForecast.right.remainingGp }} 場</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table"><thead><tr><th>項目</th><th>{{ weekFiveRosterForecast.left.team }}<small>目前</small></th><th>剩餘預估</th><th>收官預估</th><th>{{ weekFiveRosterForecast.right.team }}<small>目前</small></th><th>剩餘預估</th><th>收官預估</th><th>預測差距</th></tr></thead><tbody><tr v-for="row in weekFiveRosterRows" :key="`week-five-${row.category}`"><th>{{ row.category }}</th><td>{{ row.leftCurrent }}</td><td class="sprint-add">+{{ row.leftAdd }}</td><td :class="{ winner: row.winner === 'left' }">{{ row.left }}</td><td>{{ row.rightCurrent }}</td><td class="sprint-add">+{{ row.rightAdd }}</td><td :class="{ winner: row.winner === 'right' }">{{ row.right }}</td><td><span :class="['sprint-edge', row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預測對位</span><strong>{{ weekFiveRosterSummary.left }} : {{ weekFiveRosterSummary.right }}</strong><b>{{ weekFiveRosterSummary.left === weekFiveRosterSummary.right ? '平手' : (weekFiveRosterSummary.left > weekFiveRosterSummary.right ? weekFiveRosterForecast.left.team : weekFiveRosterForecast.right.team) + ' 優勢' }}</b></div>
        <div class="sprint-details"><div class="projection-detail-tabs"><button type="button" :class="{ active: activeWeekFiveDetail === 'left' }" @click="activeWeekFiveDetail = activeWeekFiveDetail === 'left' ? null : 'left'">查看 {{ weekFiveRosterForecast.left.team }} 的剩餘球員明細</button><button type="button" :class="{ active: activeWeekFiveDetail === 'right' }" @click="activeWeekFiveDetail = activeWeekFiveDetail === 'right' ? null : 'right'">查看 {{ weekFiveRosterForecast.right.team }} 的剩餘球員明細</button></div><section v-if="activeWeekFiveDetail" class="projection-roster"><h3>{{ activeWeekFiveTeam.team }} · 剩餘賽程球員乘算明細</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>位置</th><th>剩餘 GP</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="player in activeWeekFiveTeam.players" :key="`week-five-${player.name}`"><th>{{ player.name }}</th><td>{{ player.nba }}</td><td>{{ player.slot }}</td><td>{{ player.gp }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 0).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 1).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 2).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 3).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 4).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 5).toFixed(1) }}</td><td>{{ weekFivePlayerStat(activeWeekFiveTeam.team, player, 6).toFixed(1) }}</td></tr></tbody></table></div></section></div>
      </section>
      <section v-if="false" class="sprint-lab next-week-lab" aria-labelledby="week-six-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK 7 · LIVE OUTLOOK</p><h2 id="week-six-title">阿肥 vs 螞蟻｜詳細戰力推演</h2></div><p>Yahoo 美國時間 12/12 完賽累計，預估 12/13 最後一天。Harris 目前標示 O 且在 IL；依要求假設復出並移出 IL 上場，計 1 場。其本季及近 14 天均無出賽，兩種模式均以 2025–26 上季場均替代。</p></div>
        <div class="forecast-source week-six-source"><span>預測數據來源</span><div><button type="button" :class="{ active: weekSixSource === 'season' }" @click="weekSixSource = 'season'">整季平均</button><button type="button" :class="{ active: weekSixSource === 'last14' }" @click="weekSixSource = 'last14'">最近 14 天平均</button></div><p>{{ weekSixSource === 'season' ? 'Yahoo 已賽實績 ＋ 整季場均 × 最後一天場次；Harris 以上季場均替代。' : 'Yahoo 已賽實績 ＋ 最近 14 天場均 × 最後一天場次；Harris 以上季場均替代。' }}</p></div>
        <div class="sprint-status"><span><b>{{ weekSixForecast.left.team }}</b> · 已賽 {{ weekSixLive['阿肥加班幹大事'].gp }} ＋ 剩 {{ weekSixForecast.left.remainingGp }} ＝ {{ weekSixForecast.left.gp }} GP</span><strong>WEEK 7</strong><span><b>{{ weekSixForecast.right.team }}</b> · 已賽 {{ weekSixLive['螞蟻雄兵閃身步絕地大反擊'].gp }} ＋ 剩 {{ weekSixForecast.right.remainingGp }} ＝ {{ weekSixForecast.right.gp }} GP</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table week-six-table"><thead><tr><th>項目</th><th>{{ weekSixForecast.left.team }}<small>目前</small></th><th>剩餘預估</th><th>最終預測</th><th>{{ weekSixForecast.right.team }}<small>目前</small></th><th>剩餘預估</th><th>最終預測</th><th>預測差距</th></tr></thead><tbody><tr v-for="row in weekSixRows" :key="`week-six-${row.category}`"><th>{{ row.category }}</th><td>{{ row.leftCurrent }}</td><td class="sprint-add">+{{ row.leftAdd }}</td><td :class="{ winner: row.winner === 'left' }">{{ row.left }}</td><td>{{ row.rightCurrent }}</td><td class="sprint-add">+{{ row.rightAdd }}</td><td :class="{ winner: row.winner === 'right' }">{{ row.right }}</td><td><span :class="['sprint-edge', row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預測對位</span><strong>{{ weekSixSummary.left }} : {{ weekSixSummary.right }}<small v-if="weekSixSummary.ties">（{{ weekSixSummary.ties }} 項平手）</small></strong><b>{{ weekSixSummary.left === weekSixSummary.right ? '平手' : (weekSixSummary.left > weekSixSummary.right ? weekSixForecast.left.team : weekSixForecast.right.team) + ' 優勢' }}</b></div>
        <div class="sprint-details"><div class="projection-detail-tabs"><button type="button" :class="{ active: activeWeekSixDetail === 'left' }" @click="activeWeekSixDetail = activeWeekSixDetail === 'left' ? null : 'left'">查看 {{ weekSixForecast.left.team }} 的球員乘算明細</button><button type="button" :class="{ active: activeWeekSixDetail === 'right' }" @click="activeWeekSixDetail = activeWeekSixDetail === 'right' ? null : 'right'">查看 {{ weekSixForecast.right.team }} 的球員乘算明細</button></div><section v-if="activeWeekSixDetail" class="projection-roster"><h3>{{ activeWeekSixTeam.team }} · Week 7 球員乘算明細</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>位置</th><th>預計 GP</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="player in activeWeekSixTeam.players" :key="`week-six-player-${player.name}`"><th>{{ player.name }}</th><td>{{ player.nba }}</td><td>{{ player.slot }}</td><td>{{ player.gp }}</td><td>{{ (player.stats[0] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[1] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[2] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[3] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[4] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[5] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[6] * player.gp).toFixed(1) }}</td></tr></tbody></table></div></section></div>
      </section>
      <section v-if="false" class="sprint-lab" aria-labelledby="sprint-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK 4 · LIVE MATCHUP</p><h2 id="sprint-title">阿肥 vs 80年次男性｜本週對戰推演</h2></div><p>採計 Yahoo 11/14 完賽數據，以及 11/15（台灣時間 11/16）賽程。以 Yahoo 本季場均估算，包含板凳、不計 IL；Andrew Nembhard、Aaron Nesmith 出賽存疑，各暫計 1 場。</p></div>
        <div class="sprint-status"><span><b>{{ finalSprint.left.team }}</b> · 已打 {{ finalSprint.left.played }} 場／預計再打 {{ finalSprint.left.remaining }} 場</span><strong>目前 6 : 3</strong><span><b>{{ finalSprint.right.team }}</b> · 已打 {{ finalSprint.right.played }} 場／預計再打 {{ finalSprint.right.remaining }} 場</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table"><thead><tr><th>項目</th><th>{{ finalSprint.left.team }}<small>目前</small></th><th>剩餘預估</th><th>收官預估</th><th>{{ finalSprint.right.team }}<small>目前</small></th><th>剩餘預估</th><th>收官預估</th><th>預估差距</th></tr></thead><tbody><tr v-for="row in finalSprintRows" :key="row.category"><th>{{ row.category }}</th><td>{{ row.leftCurrent }}</td><td class="sprint-add">+{{ row.leftAdd }}</td><td :class="{ winner: row.winner === 'left' }">{{ row.leftFinal }}</td><td>{{ row.rightCurrent }}</td><td class="sprint-add">+{{ row.rightAdd }}</td><td :class="{ winner: row.winner === 'right' }">{{ row.rightFinal }}</td><td><span :class="['sprint-edge', row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預估收官</span><strong>{{ finalSprintSummary.left }} : {{ finalSprintSummary.right }}</strong><b>{{ finalSprintSummary.left === finalSprintSummary.right ? '平手' : (finalSprintSummary.left > finalSprintSummary.right ? finalSprint.left.team : finalSprint.right.team) + ' 優勢' }}</b></div>
        <div class="sprint-details">
          <div class="projection-detail-tabs"><button type="button" :class="{ active: activeSprintDetail === 'left' }" @click="activeSprintDetail = activeSprintDetail === 'left' ? null : 'left'">查看 {{ finalSprint.left.team }} 的剩餘球員明細</button><button type="button" :class="{ active: activeSprintDetail === 'right' }" @click="activeSprintDetail = activeSprintDetail === 'right' ? null : 'right'">查看 {{ finalSprint.right.team }} 的剩餘球員明細</button></div>
          <section v-if="activeSprintDetail" class="projection-roster"><h3>{{ activeSprintTeam }} · 剩餘賽程球員乘算明細</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>位置</th><th>剩餘 GP</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="player in activeSprintPlayers" :key="`sprint-${player.name}`"><th>{{ player.name }}</th><td>{{ player.nba }}</td><td>{{ player.slot }}</td><td>{{ player.gp }}</td><td>{{ (player.stats[0] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[1] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[2] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[3] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[4] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[5] * player.gp).toFixed(1) }}</td><td>{{ (player.stats[6] * player.gp).toFixed(1) }}</td></tr></tbody></table></div></section>
        </div>
        <p class="sprint-footnote">命中率以已完成的命中／出手，加上剩餘賽程的預估命中／出手加權計算；其餘項目則為已結算數據與剩餘推估的加總。每日傷病、輪休與實際排陣仍可能改變結果。</p>
      </section>
      <section v-if="false" class="next-matchup-lab" aria-labelledby="wei-week-five-title">
        <div class="sprint-heading"><div><p class="eyebrow">NEXT WEEK · ROSTER OUTLOOK</p><h2 id="wei-week-five-title">阿肥 vs Wei Too Strong｜下週預測</h2></div><p>每名球員的平均數據乘上 Week 5 賽程；FG%、FT% 以預估命中與出手加權。可切換穩定的整季基準與近期 14 天狀態。</p></div>
        <div class="forecast-source"><span>預測數據來源</span><div><button type="button" :class="{ active: weiForecastSource === 'season' }" @click="weiForecastSource = 'season'">整季平均</button><button type="button" :class="{ active: weiForecastSource === 'last14' }" @click="weiForecastSource = 'last14'">最近 14 天平均</button></div><p>{{ weiWeekFive.caption }}</p></div>
        <div class="sprint-status next-matchup-status"><span><b>{{ weiWeekFive.left.team }}</b> · 預計 {{ weiWeekFive.left.gp }} GP</span><strong>WEEK 5</strong><span><b>{{ weiWeekFive.right.team }}</b> · 預計 {{ weiWeekFive.right.gp }} GP</span></div>
        <div class="matchup-table-wrap next-matchup-table"><table class="matchup-table projection-table"><colgroup><col class="category-col"><col class="score-col"><col class="score-col"><col class="result-col"></colgroup><thead><tr><th>項目</th><th>{{ weiWeekFive.left.team }}</th><th>{{ weiWeekFive.right.team }}</th><th>單項優勢</th></tr></thead><tbody><tr v-for="row in weiWeekFiveRows" :key="`wei-${row.category}`"><th class="matchup-category">{{ row.category }}</th><td :class="{ winner: row.winner === 'left' }">{{ row.left }}</td><td :class="{ winner: row.winner === 'right' }">{{ row.right }}</td><td><span :class="['matchup-result', row.winner]">{{ row.note }}</span></td></tr></tbody></table></div>
        <div class="sprint-result next-matchup-result"><span>預測對位</span><strong>{{ weiWeekFiveSummary.left }} : {{ weiWeekFiveSummary.right }}</strong><b>{{ weiWeekFiveSummary.left > weiWeekFiveSummary.right ? weiWeekFive.left.team : weiWeekFive.right.team }} 優勢</b></div>
        <p class="sprint-footnote">這是對戰前基準線；真正勝負最容易被每日排陣、傷病狀態與週中串流球員改變。</p>
      </section>
      <section v-if="false" class="sprint-lab next-week-lab" aria-labelledby="week-eight-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK 8 · ROSTER OUTLOOK</p><h2 id="week-eight-title">阿肥 vs Wintersoldier｜本週戰力推演</h2></div><p>納入 Yahoo 美國 12/18 完賽累計；剩餘美國 12/19–12/20 賽程含板凳、排除 IL。Wendell Carter Jr. 與 Jalen Duren 目前為 O，各計 0 場；傷病或實際排陣可能改變結果。</p></div>
        <div class="forecast-source week-six-source"><span>預測數據來源</span><div><button type="button" :class="{active:weekEightSource==='season'}" @click="weekEightSource='season'">整季平均</button><button type="button" :class="{active:weekEightSource==='last14'}" @click="weekEightSource='last14'">最近 14 天平均</button></div><p>台灣時間 12/19 查詢 Yahoo 場均，已賽實績加上剩餘場次乘場均；FG%、FT% 以預估命中與出手加權，失誤越少越好。</p></div>
        <div class="sprint-status"><span><b>阿肥加班幹大事</b> · 已賽 {{ weekEightCurrent.left.gp }} ＋ 剩餘 {{ weekEightTeams.left.gp }} 人次</span><strong>WEEK 8</strong><span><b>Wintersoldier</b> · 已賽 {{ weekEightCurrent.right.gp }} ＋ 剩餘 {{ weekEightTeams.right.gp }} 人次</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table week-six-table"><thead><tr><th>項目</th><th>阿肥目前</th><th>剩餘預估</th><th>最終預估</th><th>Wintersoldier 目前</th><th>剩餘預估</th><th>最終預估</th><th>預測差距</th></tr></thead><tbody><tr v-for="row in weekEightRows" :key="row.category"><th>{{ row.category }}</th><td>{{ row.leftCurrent }}</td><td>{{ row.leftAdd }}</td><td :class="{winner:row.winner==='left'}">{{ row.left }}</td><td>{{ row.rightCurrent }}</td><td>{{ row.rightAdd }}</td><td :class="{winner:row.winner==='right'}">{{ row.right }}</td><td><span :class="['sprint-edge',row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預測對位</span><strong>{{ weekEightScore.left }} : {{ weekEightScore.right }}<small v-if="weekEightScore.tie">（{{ weekEightScore.tie }} 項平手）</small></strong><b>{{ weekEightScore.left===weekEightScore.right?'平手':weekEightScore.left>weekEightScore.right?'阿肥 優勢':'Wintersoldier 優勢' }}</b></div>
        <div class="projection-detail-tabs"><button type="button" @click="weekEightDetail=weekEightDetail==='left'?null:'left'">查看阿肥球員明細</button><button type="button" @click="weekEightDetail=weekEightDetail==='right'?null:'right'">查看 Wintersoldier 球員明細</button></div>
        <section v-if="weekEightDetail" class="projection-roster"><h3>{{ weekEightDetail==='left'?'阿肥':'Wintersoldier' }} · 球員場均與預估新增</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>剩餘賽程（含板凳）</th><th>FG%</th><th>FT%</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="p in weekEightTeams[weekEightDetail].players" :key="p.name"><th>{{ p.name }}</th><td>{{ p.nba }}</td><td>{{ p.gp }}</td><td>{{ p.a[1] ? (p.a[0] / p.a[1] * 100).toFixed(1) + '%' : '—' }}</td><td>{{ p.a[3] ? (p.a[2] / p.a[3] * 100).toFixed(1) + '%' : '—' }}</td><td v-for="i in 7" :key="i">{{ (p.a[i+3]*p.gp).toFixed(1) }}</td></tr></tbody></table></div></section>
        <p class="sprint-footnote">週六阿肥預估 5 人次、對手 2 人次；週日阿肥 9 人次、對手 9 人次。場次假設球員可上場並排入可計分位置；傷病、輪休與排陣變動都可能影響結果。命中率以命中／出手加權。</p>
      </section>
      <section v-if="forecastOnly" class="sprint-lab next-week-lab" aria-labelledby="week-nine-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK {{ snapshot.week }} · MATCHUP FORECAST</p><h2 id="week-nine-title">阿肥 vs {{ snapshot.opponent }}｜本週戰力推演</h2></div><p>台灣 {{ snapshot.updated }} 更新。{{ snapshot.pendingNote }}</p></div>
        <div class="forecast-source week-six-source"><span>預測數據來源</span><div><button type="button" :class="{active:weekTenSource==='season'}" @click="weekTenSource='season'">整季平均</button><button type="button" :class="{active:weekTenSource==='last14'}" @click="weekTenSource='last14'">最近 14 天平均</button></div><p>台灣時間 12/31 20:40 查詢 Yahoo 場均與排陣；可切換整季或最近 14 天場均。</p></div>
        <div class="sprint-status"><span><b>阿肥加班幹大事</b> · {{ weekTenTeams.left.gp }} 剩餘先發人次</span><strong>WEEK 10</strong><span><b>台北胯下大暖流艦隊</b> · {{ weekTenTeams.right.gp }} 剩餘先發人次</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table"><thead><tr><th>項目</th><th>阿肥預估</th><th>台北預估</th><th>預測差距</th></tr></thead><tbody><tr v-for="row in weekTenRows" :key="row.category"><th>{{ row.category }}</th><td :class="{winner:row.winner==='left'}"><strong>{{ row.left }}</strong><br><small>目前 {{ row.leftDetail.current }} · 剩餘 {{ row.leftDetail.remaining }}</small></td><td :class="{winner:row.winner==='right'}"><strong>{{ row.right }}</strong><br><small>目前 {{ row.rightDetail.current }} · 剩餘 {{ row.rightDetail.remaining }}</small></td><td><span :class="['sprint-edge',row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預測對位</span><strong>{{ weekTenScore.left }} : {{ weekTenScore.right }}<small v-if="weekTenScore.tie">（{{ weekTenScore.tie }} 項平手）</small></strong><b>{{ weekTenScore.left===weekTenScore.right?'平手':weekTenScore.left>weekTenScore.right?'阿肥 優勢':'台北 優勢' }}</b></div>
        <div class="projection-detail-tabs"><button type="button" @click="weekTenDetail=weekTenDetail==='left'?null:'left'">查看阿肥球員明細</button><button type="button" @click="weekTenDetail=weekTenDetail==='right'?null:'right'">查看台北球員明細</button></div>
        <section v-if="weekTenDetail" class="projection-roster"><h3>{{ weekTenDetail==='left'?'阿肥':'台北' }} · 球員預估貢獻</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>剩餘球隊賽程</th><th>納入場次</th><th>FG%</th><th>FT%</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="p in weekTenTeams[weekTenDetail].players" :key="p.name"><th>{{ p.name }}{{ p.out?'（IL）':'' }}</th><td>{{ p.nba }}</td><td>{{ p.scheduled }}</td><td>{{ p.gp }}</td><td>{{ p.a[1] ? ((p.pct?.[0] ?? p.a[0]/p.a[1])*100).toFixed(1)+'%' : '—' }}</td><td>{{ p.a[3] ? ((p.pct?.[1] ?? p.a[2]/p.a[3])*100).toFixed(1)+'%' : '—' }}</td><td v-for="i in 7" :key="i">{{ (p.a[i+3]*p.gp).toFixed(1) }}</td></tr></tbody></table></div></section>
        <p class="sprint-footnote">{{ snapshot.lineupNote }} {{ snapshot.opponent }}按 Yahoo 目前排陣計入先發，含傷病未定球員，雙方 IL 不計。可在下方切換傷病情境。命中率按命中及出手加權。</p>
      </section>
      <section v-if="forecastOnly" class="sprint-lab next-week-lab" aria-labelledby="week-eleven-title">
        <div class="sprint-heading"><div><p class="eyebrow">WEEK 11 · NEXT MATCHUP</p><h2 id="week-eleven-title">阿肥 vs 尬電鮪魚｜下週戰力預測</h2></div><p>美國時間 1/4–1/10；依雙方目前陣容和各球隊賽程，以 Yahoo 場均估算九項數據。</p></div>
        <div class="forecast-source week-six-source"><span>預測數據來源</span><div><button type="button" :class="{active:weekElevenSource==='season'}" @click="weekElevenSource='season'">整季平均</button><button type="button" :class="{active:weekElevenSource==='last14'}" @click="weekElevenSource='last14'">最近 14 天平均</button></div><p>台灣時間 12/31 晚間的名單與場均；Damian Lillard 近 14 天僅 1 場，近期預測樣本較少。</p></div>
        <div class="sprint-status"><span><b>阿肥加班幹大事</b> · {{ weekElevenTeams.left.gp }} 預估人次</span><strong>WEEK 11</strong><span><b>尬電鮪魚</b> · {{ weekElevenTeams.right.gp }} 預估人次</span></div>
        <div class="sprint-table-wrap"><table class="sprint-table"><thead><tr><th>項目</th><th>阿肥預估</th><th>鮪魚預估</th><th>預測差距</th></tr></thead><tbody><tr v-for="row in weekElevenRows" :key="row.category"><th>{{ row.category }}</th><td :class="{winner:row.winner==='left'}">{{ row.left }}</td><td :class="{winner:row.winner==='right'}">{{ row.right }}</td><td><span :class="['sprint-edge',row.winner]">{{ row.edge }}</span></td></tr></tbody></table></div>
        <div class="sprint-result"><span>預測對位</span><strong>{{ weekElevenScore.left }} : {{ weekElevenScore.right }}<small v-if="weekElevenScore.tie">（{{ weekElevenScore.tie }} 項平手）</small></strong><b>{{ weekElevenScore.left===weekElevenScore.right?'平手':weekElevenScore.left>weekElevenScore.right?'阿肥 優勢':'鮪魚 優勢' }}</b></div>
        <div class="projection-detail-tabs"><button type="button" @click="weekElevenDetail=weekElevenDetail==='left'?null:'left'">查看阿肥球員明細</button><button type="button" @click="weekElevenDetail=weekElevenDetail==='right'?null:'right'">查看鮪魚球員明細</button></div>
        <section v-if="weekElevenDetail" class="projection-roster"><h3>{{ weekElevenDetail==='left'?'阿肥':'鮪魚' }} · 球員預估貢獻</h3><div class="projection-table-wrap"><table><thead><tr><th>球員</th><th>NBA</th><th>球隊賽程</th><th>納入場次</th><th>FG%</th><th>FT%</th><th>3PTM</th><th>PTS</th><th>REB</th><th>AST</th><th>ST</th><th>BLK</th><th>TO</th></tr></thead><tbody><tr v-for="p in weekElevenTeams[weekElevenDetail].players" :key="p.name"><th>{{ p.name }}{{ p.out?'（IL）':'' }}</th><td>{{ p.nba }}</td><td>{{ p.scheduled }}</td><td>{{ p.gp }}</td><td>{{ p.a[1] ? (p.pct[0]*100).toFixed(1)+'%' : '—' }}</td><td>{{ p.a[3] ? (p.pct[1]*100).toFixed(1)+'%' : '—' }}</td><td v-for="i in 7" :key="i">{{ (p.a[i+3]*p.gp).toFixed(1) }}</td></tr></tbody></table></div></section>
        <p class="sprint-footnote">納入所有非 IL 球員，包括目前板凳，假設球員參加所屬球隊的每場比賽；不計 IL，且未扣除每日先發名額不足的場次，故預估人次可能多於實際可計分場次。FG% 與 FT% 以預估命中／出手加權，TO 越低越好；球員傷病、換人和排陣會改變結果。</p>
      </section>
      <LazyStreamingBoard v-if="forecastOnly" />
    </section>
  </main>
</template>

<style scoped>
.forecast-jumps{display:flex;gap:10px;justify-content:end;flex-wrap:wrap;margin-bottom:18px}
.forecast-jumps a{font-size:14px;font-weight:700;padding:8px 12px;border:1px solid #cfc5b3;border-radius:6px;color:#142843;text-decoration:none}
.forecast-jumps a:last-child,.forecast-jumps a:hover{color:#fffdf8;background:#142843;border-color:#142843}
@media(max-width:570px){.forecast-jumps{gap:5px;justify-content:center}.forecast-jumps a{font-size:12px;padding:7px}}
.analysis-page{min-height:100vh;background:#f3f0e8;color:#0c1422}.analysis-hero{padding:86px 0 50px}.eyebrow{margin:0;color:#8a6017;font:700 .74rem 'DM Mono',monospace;letter-spacing:.12em}.analysis-hero h1{margin:12px 0 14px;font:900 clamp(2.45rem,6vw,5rem)/1 'Noto Sans TC',sans-serif;letter-spacing:-.05em}.analysis-hero>p:last-child{max-width:680px;margin:0;color:#5d6570;font-size:1.05rem;line-height:1.8}.analysis-board{padding:42px 0 90px;border-top:1px solid #d3cfc2}.analysis-heading,.matchup-heading{display:flex;justify-content:space-between;gap:40px;align-items:end}.analysis-heading h2,.matchup-heading h2{margin:6px 0 0;font:800 2rem/1.1 'Noto Sans TC',sans-serif}.analysis-heading>p,.matchup-heading>p{max-width:430px;margin:0;color:#5d6570;line-height:1.75}.analysis-method{display:flex;flex-wrap:wrap;gap:8px;margin:30px 0 18px}.analysis-method span{padding:8px 10px;border:1px solid #d3cfc2;background:#fffdf8;color:#6a542c;font:700 .65rem 'DM Mono',monospace;letter-spacing:.08em}.analysis-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.analysis-card{overflow:hidden;border:1px solid #d3cfc2;background:#fffdf8;box-shadow:0 4px 16px rgba(28,39,53,.06)}.analysis-card-head{display:flex;justify-content:space-between;gap:12px;align-items:start;padding:16px 17px 13px;border-bottom:1px solid #e0dcd1}.analysis-card-head small{color:#8a7155;font:700 .62rem 'DM Mono',monospace;letter-spacing:.08em}.analysis-card-head h3{overflow:hidden;max-width:255px;margin:5px 0 0;font:800 .98rem/1.25 'Noto Sans TC',sans-serif;text-overflow:ellipsis;white-space:nowrap}.analysis-card-head>b{color:#8a6017;font:800 1.05rem 'DM Mono',monospace}.analysis-card-head em{font-size:.58rem;font-style:normal}.analysis-radar{padding:8px 30px 0;background:linear-gradient(145deg,#132742,#1b385d)}.analysis-radar svg{display:block;width:100%;overflow:visible}.analysis-guide{fill:rgba(240,184,73,.04);stroke:rgba(255,247,223,.25);stroke-width:1}.analysis-axis{stroke:rgba(255,247,223,.2);stroke-width:1}.analysis-shape{fill:rgba(240,184,73,.35);stroke:#f0b849;stroke-width:2}.analysis-label{fill:#f7ead0;font:700 7px 'DM Mono',monospace;text-anchor:middle;dominant-baseline:middle}.analysis-highlights{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #d3cfc2}.analysis-highlights span{display:grid;gap:3px;padding:10px;border-right:1px solid #e0dcd1}.analysis-highlights span:last-child{border-right:0}.analysis-highlights b{color:#77694f;font:700 .62rem 'DM Mono',monospace}.analysis-highlights em{color:#8a6017;font:800 .82rem 'DM Mono',monospace;font-style:normal}.analysis-highlights small{color:#5d6570;font:.66rem 'DM Mono',monospace}.matchup-lab{margin-top:64px;padding-top:38px;border-top:1px solid #d3cfc2}.team-selectors{display:grid;grid-template-columns:minmax(0,1fr) 38px minmax(0,1fr);gap:14px;align-items:end;margin:26px 0 16px}.team-selectors label{display:grid;gap:7px}.team-selectors label span{color:#786648;font:700 .67rem 'DM Mono',monospace;letter-spacing:.08em}.team-selectors select{width:100%;height:48px;padding:0 13px;border:1px solid #dfbd59;border-radius:10px;background:linear-gradient(135deg,#fffdf8,#f8edc8);color:#0c1422;font:800 .94rem 'Noto Sans TC',sans-serif;box-shadow:0 3px 0 #d8ad3c}.team-selectors>b{padding-bottom:14px;color:#de8c24;text-align:center;font:900 .82rem 'DM Mono',monospace}.matchup-table-wrap{overflow-x:auto;border:1px solid #d8caa5;border-radius:14px 14px 0 0;background:#fffdf8;box-shadow:0 8px 22px rgba(81,60,21,.08)}.matchup-table{width:100%;min-width:570px;border-collapse:collapse;text-align:center}.matchup-table th,.matchup-table td{padding:12px 14px;border-bottom:1px solid #eadfca;font:700 .84rem 'DM Mono','Noto Sans TC',sans-serif}.matchup-table thead th{background:linear-gradient(105deg,#f0ad32,#dc7a37);color:#fffdf5;font-size:.75rem}.matchup-table thead th:nth-child(2){background:#2c79b8}.matchup-table thead th:nth-child(3){background:#6542a5}.matchup-table .matchup-category{background:#f5d785;color:#4e3211;border-right:1px solid #e5bd54;font:900 .78rem 'DM Mono',monospace;letter-spacing:.04em}.matchup-table tbody tr:nth-child(even){background:#fffbf2}.matchup-table tbody tr:last-child>*{border-bottom:0}.matchup-table td.winner{background:transparent;color:#d67721;font-weight:900}.matchup-table td small{display:block;margin-top:3px;color:#707775;font:600 .67rem 'DM Mono',monospace}.matchup-result{display:inline-block;min-width:68px;padding:5px 8px;border-radius:99px;background:#eee8da;color:#716b60;font-size:.68rem}.matchup-result.left{background:#caebdb;color:#1d704e}.matchup-result.right{background:#d9e5ff;color:#27549a}.matchup-final{display:grid;grid-template-columns:auto 1fr auto;gap:20px;align-items:center;padding:16px 20px;border:1px solid #d8caa5;border-top:0;border-radius:0 0 14px 14px;background:linear-gradient(120deg,#172f53,#2c79b8);color:#fffdf8}.matchup-final>span{color:#f4cb6c;font:800 .68rem 'DM Mono',monospace;letter-spacing:.1em}.matchup-final>div{display:flex;justify-content:center;align-items:center;gap:18px;text-align:center}.matchup-final b{max-width:220px;overflow:hidden;color:#fffdf8;font:800 .88rem 'Noto Sans TC',sans-serif;text-overflow:ellipsis;white-space:nowrap}.matchup-final strong{color:#f6cf6e;font:900 clamp(1.5rem,3vw,2.25rem)/1 'DM Mono',monospace;white-space:nowrap}.matchup-final em{color:#dff3e8;font:800 .78rem 'Noto Sans TC',sans-serif;font-style:normal;white-space:nowrap}.matchup-final.draw{background:linear-gradient(120deg,#4e5e71,#697c91)}@media(max-width:900px){.analysis-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){.analysis-hero{padding:60px 0 38px}.analysis-heading,.matchup-heading{display:block}.analysis-heading>p,.matchup-heading>p{margin-top:14px}.analysis-grid{grid-template-columns:1fr}.analysis-card-head h3{max-width:260px}.analysis-radar{padding-right:40px;padding-left:40px}.team-selectors{grid-template-columns:1fr;gap:10px}.team-selectors>b{padding:1px 0}.matchup-lab{margin-top:45px}.matchup-table th,.matchup-table td{padding:11px 10px}.matchup-final{grid-template-columns:1fr;gap:9px;text-align:center}.matchup-final>div{gap:10px}.matchup-final b{max-width:105px;font-size:.72rem}.matchup-final em{font-size:.72rem}}
</style>

<style scoped>
/* 對位比較收斂為：暖白、海軍藍、低飽和金。 */
.team-selectors select{border-color:#b7aa93;border-radius:4px;background:#fffdf8;box-shadow:none}
.team-selectors label,.projection-controls label{position:relative}.team-selectors label::after,.projection-controls label::after{content:'';position:absolute;right:20px;bottom:24px;width:8px;height:8px;border-right:2px solid #142843;border-bottom:2px solid #142843;transform:rotate(45deg);pointer-events:none}.team-selectors select,.projection-controls select{appearance:none;padding-right:48px;background-image:none}
.team-selectors>b{color:#8a6017}
.matchup-table-wrap{border-color:#cfc5b3;border-radius:4px 4px 0 0;background:#fffdf8;box-shadow:none}
.matchup-table thead th,.matchup-table thead th:nth-child(2),.matchup-table thead th:nth-child(3){background:#142843;color:#fffdf8}
.matchup-table .matchup-category{background:#e9dfc6;color:#4d3c20;border-right-color:#d2bf93}
.matchup-table tbody tr:nth-child(even){background:transparent}
.matchup-table th,.matchup-table td{border-bottom-color:#e4ddd0}
.matchup-table td.winner{color:#8a6017}
.matchup-result{border:1px solid #d2bf93;border-radius:3px;background:#fffdf8;color:#6f5a31}
.matchup-result.left{border-color:#a9caae;background:#edf6ed;color:#2d6740}
.matchup-result.right{border-color:#adc1d8;background:#eff4fa;color:#315a81}
.matchup-final,.matchup-final.draw{border-color:#142843;border-radius:0 0 4px 4px;background:#142843;color:#fffdf8}
.matchup-final>span,.matchup-final strong{color:#e9c66e}
.matchup-final em{color:#fffdf8}
.matchup-final{grid-template-columns:1fr 1fr 1fr}
.matchup-final>strong{text-align:center}
.matchup-final>em{text-align:right}
.matchup-table col.category-col{width:17%}
.matchup-table col.score-col{width:33%}
.matchup-table col.result-col{width:17%}
.matchup-final{grid-template-columns:17% 33% 33% 17%;gap:0;padding:14px 0}
.matchup-final>span{padding-left:24px;font-size:.92rem}
.matchup-final>strong{font-size:2.55rem;line-height:1;text-align:center}
.matchup-final>em{padding-right:24px;font-size:.88rem}
@media(max-width:760px){.matchup-final{grid-template-columns:17% 33% 33% 17%;padding:13px 0}.matchup-final>span{padding-left:10px;font-size:.68rem}.matchup-final>strong{font-size:1.8rem}.matchup-final>em{padding-right:10px;font-size:.66rem;white-space:normal}}
.matchup-table{table-layout:fixed}
.matchup-final>span{padding-left:0;text-align:center}
.matchup-final>strong{font-size:1.95rem}
.matchup-table td.winner{background:#fbf3df}
@media(max-width:760px){.matchup-final>span{padding-left:0;text-align:center}.matchup-final>strong{font-size:1.45rem}}
.analysis-card{cursor:pointer;transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease}
.analysis-card:hover,.analysis-card:focus-visible,.analysis-card.active{border-color:#b88730;box-shadow:0 9px 22px rgba(55,43,18,.13);outline:0;transform:translateY(-2px)}
.analysis-card.active .analysis-card-head{border-bottom-color:#b88730}
.analysis-radar{position:relative}
.analysis-guide{fill:none;stroke:rgba(255,247,223,.12);stroke-width:.45}
.analysis-guide.major{stroke:rgba(255,247,223,.3);stroke-width:.85}
.analysis-point circle{fill:#fff8df;stroke:#e9b83e;stroke-width:1.5}
.analysis-point text{fill:#132742;font:800 5.4px 'DM Mono',monospace;text-anchor:middle;dominant-baseline:middle}
.analysis-rank-key{fill:rgba(255,247,223,.62);font:700 5px 'DM Mono',monospace;text-anchor:middle}
.rank-detail{margin-top:30px;padding:26px;border:1px solid #d3cfc2;background:#fffdf8}
.rank-detail-head{display:flex;justify-content:space-between;gap:36px;align-items:end}
.rank-detail-head h2{margin:6px 0 0;font:800 1.55rem/1.2 'Noto Sans TC',sans-serif}
.rank-detail-head>p{max-width:430px;margin:0;color:#5d6570;line-height:1.7}
.rank-detail-grid{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:8px;margin-top:22px}
.rank-detail-item{position:relative;display:grid;gap:3px;min-height:101px;padding:12px 10px;overflow:hidden;border:1px solid #dfd9cb;background:#f9f7f0}
.rank-detail-item span{z-index:1;color:#77694f;font:700 .62rem 'DM Mono',monospace}
.rank-detail-item b{z-index:1;color:#142843;font:900 1.35rem/1 'DM Mono',monospace}
.rank-detail-item small{z-index:1;color:#5d6570;font:700 .68rem 'DM Mono',monospace}
.rank-detail-item i{position:absolute;bottom:0;left:0;height:4px;background:#8a6017}
.rank-detail-item.elite{border-color:#d2b46f;background:#fff9e9}
.rank-detail-item.elite i{background:#c18a22}
@media(max-width:1050px){.rank-detail-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(max-width:760px){.rank-detail{padding:18px}.rank-detail-head{display:block}.rank-detail-head>p{margin-top:12px}.rank-detail-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.rank-detail-item{min-height:92px}}
.rank-modal{position:fixed;z-index:50;inset:0;display:grid;place-items:center;padding:24px;background:rgba(12,20,34,.66);backdrop-filter:blur(5px)}
.rank-modal-panel{position:relative;width:min(840px,100%);max-height:min(720px,calc(100vh - 48px));overflow:auto;padding:34px;border:1px solid #d1bd8b;background:#fffdf8;box-shadow:0 20px 60px rgba(0,0,0,.28)}
.rank-modal-close{position:absolute;top:12px;right:14px;width:34px;height:34px;border:1px solid #cfc5b3;border-radius:50%;background:#fffdf8;color:#142843;font:500 1.75rem/1 'DM Mono',monospace;cursor:pointer}
.rank-modal-close:hover,.rank-modal-close:focus-visible{border-color:#8a6017;color:#8a6017;outline:0}
@media(max-width:760px){.rank-modal{padding:12px}.rank-modal-panel{max-height:calc(100vh - 24px);padding:26px 18px}.rank-modal-close{top:9px;right:9px}}
.matchup-periods{display:flex;gap:7px;margin:24px 0 8px}
.matchup-periods button{min-width:105px;padding:9px 13px;border:1px solid #cfc5b3;background:#fffdf8;color:#66583e;font:800 .72rem 'DM Mono','Noto Sans TC',sans-serif;letter-spacing:.04em;cursor:pointer}
.matchup-periods button:hover,.matchup-periods button:focus-visible{border-color:#8a6017;color:#8a6017;outline:0}
.matchup-periods button.active{border-color:#142843;background:#142843;color:#fffdf8}
.matchup-games{display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:center;margin:0 0 12px;padding:9px 13px;border:1px solid #d3cfc2;background:#fffdf8;color:#5d6570;font:700 .72rem 'DM Mono','Noto Sans TC',sans-serif}
.matchup-games span:last-child{text-align:right}.matchup-games b{color:#8a6017;font-size:.95rem}.matchup-games em{color:#8a7155;font-style:normal;white-space:nowrap}
.projection-lab{position:relative;isolation:isolate;overflow:hidden;margin-top:64px;padding:36px;border:1px solid #2d527c;background:radial-gradient(circle at 88% 12%,rgba(72,178,232,.2),transparent 25%),linear-gradient(135deg,#091a31,#102c4a 55%,#0b233d);box-shadow:0 18px 42px rgba(10,30,52,.19);color:#edf7ff}.projection-lab::before{content:'';position:absolute;z-index:-1;inset:0;opacity:.24;background-image:linear-gradient(rgba(129,211,255,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(129,211,255,.14) 1px,transparent 1px);background-size:26px 26px;mask-image:linear-gradient(90deg,transparent,black 28%,black 72%,transparent)}.projection-lab .matchup-heading{align-items:end}.projection-lab .matchup-heading h2{color:#fff}.projection-lab .matchup-heading>p,.projection-caption{color:#b6cbe0}.projection-lab .eyebrow{color:#82ddff}.projection-controls{max-width:360px;margin:26px 0 10px}.projection-controls label{display:grid;gap:7px}.projection-controls label span{color:#82ddff;font:700 .67rem 'DM Mono',monospace;letter-spacing:.1em}.projection-controls select{width:100%;height:48px;padding:0 13px;border:1px solid #477ca8;border-radius:4px;background:#0a1f37;color:#f4fbff;font:800 .94rem 'Noto Sans TC',sans-serif;box-shadow:inset 0 0 0 1px rgba(137,221,255,.1)}.projection-caption{margin:0 0 16px;font-size:.78rem;line-height:1.65}.projection-live{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;margin:0 0 18px;padding:11px 14px;border:1px solid #315b84;background:rgba(6,22,42,.68);color:#b6cbe0;font:700 .7rem 'Noto Sans TC',sans-serif}.projection-live>span{color:#82ddff;font-family:'DM Mono',monospace;letter-spacing:.1em}.projection-live strong{color:#edf7ff;text-align:center;font-size:.86rem}.projection-live strong b{padding:0 7px;color:#f4ca67;font:900 1.15rem 'DM Mono',monospace}.projection-live em{color:#93b6d2;font-style:normal;text-align:right;font-size:.68rem}.projection-lab .team-selectors label span{color:#82ddff}.projection-lab .team-selectors select{border-color:#477ca8;background:#0a1f37;color:#f4fbff}.projection-lab .team-selectors label::after,.projection-lab .projection-controls label::after{border-color:#82ddff}.projection-lab .team-selectors>b{color:#75d9ff}.projection-lab .matchup-games{border-color:#315b84;background:rgba(6,22,42,.76);color:#b6cbe0}.projection-lab .matchup-games b,.projection-lab .matchup-games em{color:#82ddff}.projection-lab .matchup-table-wrap{border-color:#315b84;background:#0b1d33;box-shadow:none}.projection-lab .matchup-table{color:#d9eafa}.projection-lab .matchup-table thead th,.projection-lab .matchup-table thead th:nth-child(2),.projection-lab .matchup-table thead th:nth-child(3){background:#112d4c}.projection-lab .matchup-table .matchup-category{background:#143653;color:#a9daf5;border-right-color:#315b84}.projection-lab .matchup-table tbody tr,.projection-lab .matchup-table tbody tr:nth-child(even){background:#0d2139}.projection-lab .matchup-table th,.projection-lab .matchup-table td{border-bottom-color:#244566;color:#d9eafa}.projection-lab .matchup-table td.winner{background:rgba(58,132,174,.28);color:#fff;font-weight:900}.projection-lab .matchup-result{background:#1b3957;color:#c7e8ff}.projection-lab .matchup-result.left{background:#193f49;color:#96ead1}.projection-lab .matchup-result.right{background:#1a3558;color:#a8d5ff}.projection-lab .matchup-final{border-color:#315b84;background:linear-gradient(90deg,#0a203a,#173f63)}.projection-lab .matchup-final>span,.projection-lab .matchup-final strong{color:#82ddff}.projection-final{margin-top:0}.projection-details{margin-top:14px}.projection-detail-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px}.projection-detail-tabs button{min-height:52px;border:1px solid #315b84;background:rgba(8,27,48,.68);color:#b6cbe0;font:800 .82rem 'Noto Sans TC',sans-serif;cursor:pointer}.projection-detail-tabs button:hover,.projection-detail-tabs button.active{border-color:#75d9ff;background:#173b5d;color:#fff}.projection-roster{margin-top:10px;border:1px solid #315b84;background:#0b1d33}.projection-roster h3{margin:0;padding:15px 17px;border-bottom:1px solid #315b84;color:#d8f0ff;font:800 .9rem 'Noto Sans TC',sans-serif}.projection-table-wrap{overflow-x:auto;border-top:0}.projection-roster table{width:100%;min-width:850px;border-collapse:collapse;text-align:center}.projection-roster th,.projection-roster td{padding:10px;border-bottom:1px solid #244566;color:#dcecff;font:700 .76rem 'DM Mono','Noto Sans TC',sans-serif}.projection-roster thead th{background:#173f63;color:#fff;font-size:.68rem}.projection-roster tbody th{color:#a9daf5;text-align:left}.projection-roster tbody tr:nth-child(even){background:#0e233d}.projection-roster tbody tr:last-child>*{border-bottom:0}
.projection-content{transition:filter .45s ease,opacity .45s ease}.projection-content.obscured{filter:blur(9px);opacity:.48;pointer-events:none;user-select:none}.forecast-gate{position:absolute;z-index:5;inset:0;display:grid;align-content:center;justify-items:center;padding:44px;overflow:auto;background:rgba(4,16,31,.61);backdrop-filter:blur(3px);text-align:center}.forecast-gate::before,.forecast-gate::after{content:'';position:absolute;z-index:-1;border:1px solid rgba(122,221,255,.4);border-radius:50%;animation:oracle-pulse 2.2s ease-in-out infinite}.forecast-gate::before{width:390px;height:390px}.forecast-gate::after{width:520px;height:520px;animation-delay:.65s}.forecast-label{margin:0 0 14px;padding:7px 12px;border:1px solid rgba(130,221,255,.55);background:rgba(12,41,68,.76);color:#e1f5ff;font:800 .76rem 'Noto Sans TC',sans-serif;letter-spacing:.08em}.forecast-kicker{margin:0;color:#82ddff;font:800 .68rem 'DM Mono',monospace;letter-spacing:.16em}.forecast-gate h3{margin:12px 0 7px;color:#fff;font:900 clamp(1.8rem,4vw,2.8rem)/1.05 'Noto Sans TC',sans-serif}.forecast-copy{max-width:420px;margin:0 0 22px;color:#c5daed;line-height:1.65}.championship-options{display:grid;grid-template-columns:repeat(3,minmax(150px,1fr));gap:8px;width:min(700px,100%)}.championship-options button{min-height:42px;padding:8px;border:1px solid #315b84;background:rgba(8,28,51,.9);color:#d6e9f9;font:800 .76rem 'Noto Sans TC',sans-serif;cursor:pointer;transition:transform .15s ease,border-color .15s ease,background .15s ease}.championship-options button:hover{border-color:#82ddff;background:#174568;transform:translateY(-2px)}.forecast-error-mark{display:grid;place-items:center;width:80px;height:80px;margin:12px 0 -3px;border:2px solid #ff6b75;border-radius:50%;background:rgba(131,14,35,.45);color:#ffd5d8;font:900 4rem/1 'DM Mono',monospace;box-shadow:0 0 45px rgba(255,75,94,.45);animation:error-pop .46s cubic-bezier(.2,.9,.35,1.5)}.forecast-error{margin:18px 0 0;padding:11px 16px;border:1px solid #ff5c68;background:rgba(145,24,41,.52);color:#ffd7d9;font:800 .78rem 'Noto Sans TC',sans-serif;animation:forecast-shake .48s ease}.forecast-gate.wrong{background:rgba(62,7,21,.7)}.forecast-gate.wrong::before,.forecast-gate.wrong::after{border-color:rgba(255,83,101,.55)}.forecast-success-mark{display:grid;place-items:center;width:94px;height:94px;border:2px solid #8df0c0;border-radius:50%;background:rgba(20,132,91,.22);color:#a9ffd0;font:900 3.6rem/1 'DM Mono',monospace;box-shadow:0 0 50px rgba(74,236,159,.42);animation:success-pop .5s cubic-bezier(.2,.9,.35,1.5)}.forecast-gate.correct{background:rgba(6,54,42,.67)}.forecast-unlock-leave-active{transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.25,1)}.forecast-unlock-leave-to{opacity:0;transform:scale(1.18) rotate(1.5deg);filter:blur(10px)}@keyframes forecast-shake{20%,60%{transform:translateX(-11px)}40%,80%{transform:translateX(11px)}}@keyframes oracle-pulse{50%{transform:scale(1.08);opacity:.2}}@keyframes success-pop{from{transform:scale(.3) rotate(-30deg);opacity:0}to{transform:scale(1);opacity:1}}@keyframes error-pop{from{transform:scale(.25) rotate(-24deg);opacity:0}to{transform:scale(1);opacity:1}}
.sprint-lab{margin-top:72px;padding:38px;border:1px solid #273e59;background:linear-gradient(135deg,#081525,#102b48);box-shadow:0 18px 46px rgba(11,28,48,.18);color:#ecf4fb}.sprint-heading{display:flex;justify-content:space-between;gap:36px;align-items:end}.sprint-heading .eyebrow{color:#83d6ff}.sprint-heading h2{margin:7px 0 0;color:#fff;font:900 clamp(1.65rem,3vw,2.45rem)/1.08 'Noto Sans TC',sans-serif}.sprint-heading>p{max-width:470px;margin:0;color:#b7cbe0;font-size:.84rem;line-height:1.75}.sprint-status{display:grid;grid-template-columns:1fr auto 1fr;gap:18px;align-items:center;margin:28px 0 16px;padding:12px 15px;border:1px solid #315779;background:#0b2038;color:#b8cde0;font:.75rem 'Noto Sans TC',sans-serif}.sprint-status span:last-child{text-align:right}.sprint-status b{color:#fff}.sprint-status strong{color:#f2c765;font:900 1.25rem 'DM Mono',monospace;white-space:nowrap}.sprint-table-wrap{overflow-x:auto;border:1px solid #315779;background:#091b30}.sprint-table{width:100%;min-width:970px;border-collapse:collapse;text-align:center}.sprint-table th,.sprint-table td{padding:12px 11px;border-bottom:1px solid #244766;color:#dce9f4;font:700 .76rem 'DM Mono','Noto Sans TC',sans-serif}.sprint-table thead th{background:#153859;color:#eaf5ff;font-size:.68rem}.sprint-table thead small{display:block;margin-top:3px;color:#93bdd8;font-size:.56rem}.sprint-table tbody tr:nth-child(even){background:rgba(255,255,255,.025)}.sprint-table tbody tr:last-child>*{border-bottom:0}.sprint-table tbody th{background:#102e4b;color:#a8d9f5;font:900 .76rem 'DM Mono',monospace}.sprint-table .sprint-add{color:#89b9d7}.sprint-table td.winner{background:rgba(67,142,112,.2);color:#fff;font-weight:900}.sprint-edge{display:inline-block;min-width:112px;padding:5px 8px;border:1px solid #3c6181;color:#c5daeb;font-size:.66rem}.sprint-edge.left{border-color:#4f9a78;background:rgba(43,112,79,.22);color:#a8ecc8}.sprint-edge.right{border-color:#5d8dbb;background:rgba(45,91,145,.24);color:#b9dcff}.sprint-result{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:18px;padding:17px 20px;border:1px solid #315779;border-top:0;background:linear-gradient(90deg,#0c2340,#174a68)}.sprint-result span{color:#93d8fa;font:800 .67rem 'DM Mono',monospace;letter-spacing:.1em}.sprint-result strong{color:#f4ca67;font:900 clamp(1.6rem,3vw,2.3rem)/1 'DM Mono',monospace}.sprint-result b{color:#e8f5ff;text-align:right;font:800 .88rem 'Noto Sans TC',sans-serif}.sprint-details{margin-top:16px}.sprint-footnote{margin:13px 0 0;color:#9bb5ca;font-size:.72rem;line-height:1.7}@media(max-width:760px){.sprint-lab{margin-top:46px;padding:24px 14px}.sprint-heading{display:block}.sprint-heading>p{margin-top:14px}.sprint-status{grid-template-columns:1fr;text-align:center;gap:7px}.sprint-status span:last-child{text-align:center}.sprint-result{grid-template-columns:1fr;gap:8px;text-align:center}.sprint-result b{text-align:center}}
.next-matchup-lab{margin-top:26px;padding:38px;border:1px solid #2e5378;background:linear-gradient(135deg,#0b1b30,#143756);box-shadow:0 18px 46px rgba(11,28,48,.18);color:#ecf4fb}.next-matchup-table{border-color:#315779;border-radius:0;background:#0b1d33}.next-matchup-status{margin-bottom:16px}.next-matchup-result{border-color:#315779;background:linear-gradient(90deg,#102d4b,#1b5270)}@media(max-width:760px){.next-matchup-lab{padding:24px 14px}}
.forecast-source{display:grid;grid-template-columns:auto 1fr;gap:10px 20px;align-items:center;margin:26px 0 16px;padding:14px 16px;border:1px solid #315779;background:rgba(6,22,42,.56)}.forecast-source>span{color:#83d6ff;font:800 .66rem 'DM Mono',monospace;letter-spacing:.1em}.forecast-source>div{display:flex;gap:8px}.forecast-source button{padding:8px 12px;border:1px solid #426e94;background:#0a2038;color:#a9c9df;font:800 .74rem 'Noto Sans TC',sans-serif;cursor:pointer}.forecast-source button.active{border-color:#f2c765;background:#214a6a;color:#fff}.forecast-source p{grid-column:1/-1;margin:0;color:#a8c0d4;font-size:.72rem;line-height:1.6}@media(max-width:760px){.forecast-source{grid-template-columns:1fr}.forecast-source>div{display:grid;grid-template-columns:1fr 1fr}.forecast-source button{padding:9px 6px;font-size:.7rem}}
.matchup-extra{margin-top:14px;border:1px solid #d3cfc2;background:#fffdf8}
.matchup-extra summary{display:flex;align-items:center;min-height:50px;padding:0 17px;color:#142843;font:800 .84rem 'Noto Sans TC',sans-serif;cursor:pointer}
.matchup-extra summary::marker{color:#8a6017}
.matchup-extra-body{padding:0 17px 18px;border-top:1px solid #e4ddd0}
.matchup-extra-body>p{margin:13px 0;color:#6a6d70;font-size:.8rem}
.matchup-extra table{width:100%;border-collapse:collapse;text-align:center}
.matchup-extra th,.matchup-extra td{padding:9px;border:1px solid #e4ddd0;font:700 .78rem 'DM Mono','Noto Sans TC',sans-serif}
.matchup-extra thead th{background:#f0eadb;color:#142843}
.matchup-extra tbody th{color:#685839}
.matchup-extra th small{display:block;margin-top:2px;color:#8b8374;font-size:.62rem;font-weight:600}
@media(max-width:760px){.matchup-periods{overflow-x:auto;padding-bottom:3px}.matchup-periods button{min-width:96px}.matchup-games{gap:7px;padding:9px 8px;font-size:.62rem}.matchup-games em{font-size:.58rem}.projection-lab{margin-top:45px;padding:24px 14px}.projection-controls{max-width:none}.projection-detail-tabs{grid-template-columns:1fr}.projection-detail-tabs button{padding:11px;font-size:.76rem}.forecast-gate{padding:28px 16px}.forecast-gate::before{width:260px;height:260px}.forecast-gate::after{width:340px;height:340px}.championship-options{grid-template-columns:repeat(2,minmax(0,1fr))}.championship-options button{font-size:.7rem}.matchup-extra-body{padding-right:10px;padding-left:10px}.matchup-extra{overflow-x:auto}.matchup-extra table{min-width:460px}}
</style>
