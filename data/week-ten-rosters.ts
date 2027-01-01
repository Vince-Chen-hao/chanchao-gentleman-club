// Yahoo league 16495 • 2027-01-01 10:52 Taiwan. Only final games are included
// in the actual totals. NYK–PHX is still live and projected as one full game.
export type WeekTenPlayer = {
  name: string
  nba: string
  games: number
  scheduled: number
  season: number[]
  recent: number[]
  seasonPct: number[]
  recentPct: number[]
  out?: boolean
  pos?: string[]
  days?: number[]
  starts?: number[]
  minutes?: number
  gp14?: number
  status?: string
}

export const weekTenActual = {
  left: [133,285,65,98,29,360,153,89,26,19,43],
  right: [75,172,53,63,20,223,92,39,11,12,24],
}

// Yahoo scoring dates: 0 = Dec 31 (in progress), 1–3 = Jan 1–3.
const schedule: Record<string, number[]> = {
  BKN: [2], CHA: [2,3], CHI: [2], CLE: [2,3], DAL: [1,2], DEN: [2,3],
  DET: [1,3], GSW: [2], HOU: [1,3], IND: [2], LAC: [1,3], MEM: [3],
  NYK: [0,2], ORL: [1,3], PHI: [1], POR: [2], SAC: [2,3], SAS: [1,3],
  TOR: [1,3], UTA: [1,2],
}

// Yahoo per-game fields: FGM/FGA, FG%, FTM/FTA, FT%, 3PM, PTS, REB, AST, ST, BLK, TO.
function parse(line: string) {
  const [fg, fgPct, ft, ftPct, ...counts] = line.split(' ')
  return {
    stats: [...fg.split('/'), ...ft.split('/'), ...counts].map(Number),
    pct: [Number(fgPct), Number(ftPct)],
  }
}

function make(
  name: string, nba: string, positions: string, gp14: number, mpg14: string,
  season: string, recent: string, options: Pick<WeekTenPlayer, 'status' | 'starts'> = {},
): WeekTenPlayer {
  const days = schedule[nba]
  const starts = options.starts ?? days
  const [minutes, seconds] = mpg14.split(':').map(Number)
  const s = parse(season), r = parse(recent)
  return {
    name, nba, pos: positions.split(','), gp14, minutes: minutes + seconds / 60,
    days, starts, games: starts.length, scheduled: days.length, status: options.status,
    season: s.stats, recent: r.stats, seasonPct: s.pct, recentPct: r.pct,
  }
}

const il = (name: string, nba: string): WeekTenPlayer => ({
  name, nba, days: schedule[nba], starts: [], games: 0, scheduled: schedule[nba].length,
  season: Array(11).fill(0), recent: Array(11).fill(0), seasonPct: [0,0], recentPct: [0,0], out: true,
})

// Assumes Suggs and Vassell are moved from the bench to open spots on Jan 1.
export const weekTenFei: WeekTenPlayer[] = [
  make("Jalen Suggs", "ORL", "PG,SG", 7, "32:00", "4.5/11.3 .395 2.3/3 .775 1.7 12.9 5.4 5 1.6 .3 3.1", "6.3/14.4 .436 4.3/5.3 .811 1.7 18.6 5.3 5.6 2 .1 3"),
  make("Devin Vassell", "SAS", "SG,SF", 6, "31:49", "4.2/10.2 .413 1.7/2 .873 1.8 11.9 3.9 3.1 1.5 .6 .8", "4.5/11.5 .391 .8/.8 1 1.5 11.3 4.7 3.8 .7 .5 .3"),
  make("Jalen Brunson", "NYK", "PG", 5, "37:36", "9/21.1 .426 5.4/6.7 .804 2.3 25.7 3 6.1 .8 .3 2.3", "9.2/21.8 .422 8/10.2 .784 1.4 27.8 3.4 5.8 .6 0 3"),
  make("Obi Toppin", "IND", "SF,PF", 7, "20:17", "4.4/8.3 .528 1.2/1.5 .804 1.8 11.9 4 1.6 .4 .2 .9", "5/8.6 .583 1/1.1 .875 3.1 14.1 3.9 2 .3 .1 .9"),
  make("Julius Randle", "BKN", "PF", 7, "34:17", "7.8/16.2 .481 5.1/6.4 .797 1.8 22.6 6.7 4.2 1 .1 3.5", "8.1/18 .452 3/4.9 .618 2.1 21.4 8.3 3.7 .6 0 2.7"),
  make("Marvin Bagley III", "DEN", "PF,C", 7, "15:34", "2.5/4.6 .542 .9/1.3 .707 .3 6.2 3.6 .5 .3 .5 .3", "2.9/5.3 .541 1/1.3 .778 0 6.7 4.3 .6 .3 .9 .3"),
  make("Brook Lopez", "LAC", "C", 7, "24:00", "4.7/9.3 .498 1.9/2.5 .775 1.9 13.2 5.1 1.7 .6 1 1.1", "4.3/8.4 .508 2.3/2.7 .842 3.1 14 5 1.6 .9 1.3 1"),
  make("Nikola Vučević", "ORL", "C", 7, "27:42", "2/5.1 .401 .6/.8 .783 .7 5.4 4.9 1.6 .3 .4 .5", "3.4/8.3 .414 .9/1.4 .600 1.3 9 8.7 3 .9 .7 .7"),
  make("Jarrett Allen", "CLE", "C", 6, "28:30", "5/7.7 .645 2.9/4.1 .699 .1 12.9 8.4 1.9 .7 1.2 1.2", "4.7/7 .667 3.8/5.5 .697 0 13.2 8.3 2.5 1 1 .7"),
  make("Nikola Jokić", "DEN", "C", 7, "33:51", "9/17 .527 4.3/5 .846 1.4 23.5 9.9 8.9 1.5 .7 3.6", "8.1/15.6 .523 3.9/5 .771 1.6 21.7 8.1 9.4 1.7 .6 3.7"),
  make("Ryan Kalkbrenner", "CHA", "C", 7, "23:42", "2/3 .674 .9/1.1 .829 0 5 5.3 1.6 .4 1.2 .9", "3/4.4 .677 .7/1 .714 .1 6.9 6.7 2.4 .3 1.4 1.1"),
  make("Deni Avdija", "POR", "SG,SF,PF", 7, "36:34", "7.6/16.2 .470 5.8/8.5 .683 1.9 22.9 7.6 6.3 1.1 .5 3.7", "6.7/17 .395 4.6/7.6 .604 1 19 9.1 6.7 .9 .4 4"),
  make("RJ Barrett", "TOR", "SG,SF,PF", 7, "35:17", "7.9/16.8 .468 3.5/5.6 .619 1.4 20.6 5.9 4.3 .5 .3 2.5", "8.4/18.4 .457 4/6.1 .651 1 21.9 6.1 4.6 .7 .1 3.6"),
  make("Adem Bona", "PHI", "C", 7, "16:34", "1.4/2.8 .493 .3/.6 .533 0 3.1 4.6 .6 .5 1 .5", "1.6/3 .524 .4/.9 .500 0 3.6 4.9 .1 .9 1.3 .4"),
  il("Tari Eason", "HOU"), il("Jimmy Butler III", "GSW"), il("De'Aaron Fox", "SAS"),
]

// Follow Yahoo's scheduled starters, including Martin and Gafford (D).
export const weekTenTaipei: WeekTenPlayer[] = [
  make("Tre Jones", "CHI", "PG,SG", 7, "22:08", "4.5/8.9 .505 3.3/3.8 .865 .3 12.6 2.5 4.5 1 .2 1.5", "5.4/10 .543 3.9/4.3 .900 .4 15.1 2.9 4.4 .7 0 1.6"),
  make("Zach LaVine", "SAC", "PG,SG,SF", 6, "28:00", "6.5/13.4 .481 3.6/4.3 .845 2.6 19.2 3.8 2.5 1 .5 2", "5.3/12.3 .432 3.8/4.3 .885 2.3 16.8 3.2 2 1 .5 1"),
  make("Stephen Curry", "GSW", "PG", 5, "31:24", "8.3/16.8 .495 7/7.2 .971 4.8 28.4 4.1 3.9 .8 .4 2.1", "7/16.8 .417 7.2/7.6 .947 4.4 25.6 6 4.4 1 .8 2.8", { status: "Q", starts: [] }),
  make("Ronald Holland II", "DET", "SF,PF", 7, "17:51", "2.6/6 .430 1.6/2.2 .727 .6 7.4 3.6 1.5 .7 .5 .7", "3.7/7 .531 2.7/3.6 .760 .7 10.9 3.6 1 .7 .7 1"),
  make("Jaren Jackson Jr.", "UTA", "PF,C", 6, "20:00", "4.7/10.5 .444 2.7/3.8 .711 .9 12.9 4.5 1.8 .8 .8 1.8", "3.8/9.3 .411 2.5/3.8 .652 .7 10.8 4.8 1.8 .7 .2 1"),
  make("Caleb Martin", "DAL", "SF,PF", 6, "27:00", "2.9/6.2 .466 .6/.6 .933 1.5 7.8 3.5 2.8 1.1 .3 .9", "4/9.2 .436 1.2/1.2 1 2 11.2 3.7 2.8 .7 1 1.3", { status: "D" }),
  make("Karl-Anthony Towns", "NYK", "PF,C", 6, "35:40", "7.5/13.4 .564 4.4/5.4 .810 1.7 21.2 13.4 4.1 .8 .8 2.8", "7.2/10.8 .662 5.3/5.7 .941 1.3 21 14.3 4.5 .8 .7 2.7"),
  make("Charles Bassey", "GSW", "C", 8, "21:00", "3.9/6.2 .629 1.3/1.8 .732 0 9 6.9 1.2 .4 .8 1.2", "3.6/6.3 .580 .8/1 .750 0 8 7.8 1.8 .3 .9 .6"),
  make("Duncan Robinson", "DET", "SG,SF", 7, "29:25", "4.7/10.9 .428 2.4/2.8 .851 3.3 15.1 2.1 2.3 1 .3 1.2", "4.6/9.9 .464 .7/.9 .833 3.7 13.6 2.4 2.7 .6 .4 1.3"),
  make("Brandon Williams", "GSW", "PG", 8, "18:30", "3.7/9 .417 3.6/4.3 .836 .8 11.9 2.2 2.3 .7 .3 1.3", "4/10.4 .386 5.3/6.1 .857 .8 14 2.4 2.9 1.1 .3 1.3"),
  make("Jaxson Hayes", "UTA", "C", 5, "23:48", "3.8/5.5 .681 2.3/3.2 .739 0 9.9 6.2 1.7 .7 1.1 1.3", "4.2/5.6 .750 2.2/2.8 .786 0 10.6 5.6 1.8 .4 1 1.4", { status: "O", starts: [] }),
  make("Buddy Hield", "CHI", "SG,SF", 7, "19:00", "3.7/7.8 .479 .5/.6 .850 2.5 10.6 3.2 2 .8 .2 1.1", "3/8.1 .368 1/1.1 .875 2.3 9.3 3.1 2.3 1.1 .4 1.1"),
  make("Zach Edey", "MEM", "C", 7, "20:17", "3.5/6 .590 1.9/2.3 .824 .1 9 7 .9 .3 1.2 1.2", "3.9/6.6 .587 1.7/2.7 .632 .1 9.6 6.7 .9 .1 2 1.3"),
  make("Daniel Gafford", "DAL", "C", 6, "30:00", "4.2/6.2 .672 1.7/2.7 .612 .3 10.3 6.3 2.1 .9 1.5 1.5", "4.3/6.7 .650 1.8/3 .611 .3 10.8 7.3 2.2 .5 .8 2.3", { status: "D" }),
  il("Landry Shamet", "NYK"), il("Trevon Brazile", "DEN"),
]
