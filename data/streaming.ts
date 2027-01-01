import { weekTenActual, weekTenFei, weekTenTaipei, type WeekTenPlayer } from './week-ten-rosters.ts'
import type { Input, Player } from '../utils/streaming.ts'

// Yahoo league 16495: Available Players (1/1), sorted by Last 14 Days (avg) MPG.
// Checked player Game Logs separately. Values are minutes for team games, newest
// first, including non-appearances (0). Do not replace with a calendar-day GP.
export const snapshot = {
  week: 10, opponent: '台北', updated: '2027/1/1 20:13', effective: '1/1', remaining: 3, limit: 7,
  dates: ['1/1', '1/2', '1/3'], changeDay: 0,
  lineupNote: 'Yahoo 1/1 的 Suggs、Vassell 還在板凳。請先把兩人排進後場空位，兩個方案都已計入這兩場。',
  pendingNote: '已計入美國 12/31 全部完賽數據，剩餘比賽日為 1/1–1/3。',
  exclusions: ['Nate Ament 近 7 戰只上場 4 場', 'Sam Hauser 場均恰好 17 分鐘', 'K. Caldwell-Pope 標示 Q', 'Reed Sheppard、Max Christie、Cam Thomas 仍在讓渡名單'],
}

function weighted(stats: number[], pct: number[]) {
  const result = [...stats]
  result[0] = stats[1] * pct[0]
  result[2] = stats[3] * pct[1]
  return result
}

function active(roster: WeekTenPlayer[]): Player[] {
  return roster.filter(p => !p.out).map(p => {
    if (!p.pos || !p.days || !p.starts) throw new Error('Missing schedule for ' + p.name)
    return {
      name: p.name, nba: p.nba, pos: p.pos, days: p.days, starts: p.starts, lockedDays: p.lockedDays,
      stats: weighted(p.recent, p.recentPct), gp: p.gp14, minutes: p.minutes, status: p.status,
    }
  })
}

const minute = (time: string) => {
  const [m, s = 0] = time.split(':').map(Number)
  return m + s / 60
}

export type Candidate = Player & { log: string[], vs: string[], time: string }
function fa(name: string, id: string, team: string, gp: number, line: string, history: string, schedule: string): Candidate {
  const [nba, positions] = team.split(' ')
  const [time, fg, pct, ft, ftp, ...rest] = line.split(' ')
  const log = history.split(',')
  const games = schedule.split(',')
  const stats = weighted([...fg.split('/'), ...ft.split('/'), ...rest].map(Number), [+pct, +ftp])
  if (log.length !== 7 || log.some(m => !Number.isFinite(minute(m)))) throw new Error('Missing game log for ' + name)
  return {
    name, nba, id, gp, stats, log, time, minutes: minute(time), pos: positions.split(','), status: 'FA',
    played: log.filter(m => minute(m) > 0).length,
    days: games.map(s => Number(s[0])), vs: games.map(s => s.slice(1)),
  }
}

// line: 14-day MPG FGM/A FG% FTM/A FT% 3PTM PTS REB AST ST BLK TO.
// schedule: index into snapshot.dates followed by the NBA opponent.
export const candidates = [
  fa("Ja'Kobe Walter","10278","TOR PG,SG",7,"30:25 2.9/8.9 .323 1.9/2.6 .722 1.9 9.4 3.1 1.6 1.1 0.0 0.9","37,21,37,21,31,32,34","0LAC,2LAL"),
  fa("AJ Green","6755","MIL PG,SG,SF",7,"27:42 2.4/8.4 .288 0.6/0.6 1.000 2.4 7.9 2.7 1.7 0.6 0.3 0.6","28:31,33,29,32,31,19,21","0PHI,2CHA"),
  fa("Allen Graves","10570","TOR PF",7,"26:00 1.9/6.0 .310 1.1/1.4 .800 0.4 5.3 5.9 0.6 0.7 0.4 0.7","25,18,29,29,24,30,27","0LAC,2LAL"),
  fa("Ousmane Dieng","6701","MIL SF,PF",6,"23:10 2.5/6.5 .385 0.3/0.3 1.000 0.5 5.8 3.8 5.3 0.5 0.5 2.2","24:09,23,0,23,27,24,18","0PHI,2CHA"),
  fa("Dean Wade","6256","PHI SF,PF",6,"21:19 1.7/3.3 .500 0.3/0.3 1.000 1.5 5.2 3.5 1.3 1.0 0.3 0.2","26,15,21,22,23,21,23","0@MIL"),
  fa("Baylor Scheierman","10277","BOS SG,SF",5,"20:48 2.4/5.2 .462 0.4/0.4 1.000 1.4 6.6 5.8 1.4 0.4 0.0 0.4","26,16,16,28,18,0,30","0@UTA,1@POR"),
  fa("Pete Nance","10168","MIL SF,PF",7,"19:51 1.3/4.0 .321 0.6/0.7 .800 0.6 3.7 2.3 1.3 0.1 0.3 1.0","19:33,11,16,26,30,20,16","0PHI,2CHA"),
  fa("Jalen Pickett","10074","LAC PG,SG",7,"17:51 2.4/6.3 .386 0.7/1.0 .714 1.1 6.7 1.4 4.6 0.4 0.1 0.7","12:16,15,21,25,17,23,0","0@TOR,2@WAS"),
  fa("Gradey Dick","10101","LAC SG,SF",8,"18:22 2.0/5.6 .356 1.1/1.8 .643 1.0 6.1 4.0 1.6 0.6 0.1 1.0","24:26,15,21,20,13,19,17","0@TOR,2@WAS"),
]

export const boardInput: Input = {
  actual: weekTenActual, dates: snapshot.dates, changeDay: snapshot.changeDay,
  drops: ['Adem Bona', 'Ryan Kalkbrenner', 'Marvin Bagley III']
    .filter(name => weekTenFei.some(p => !p.out && p.name === name)),
  market: candidates, ours: active(weekTenFei), theirs: active(weekTenTaipei),
}
