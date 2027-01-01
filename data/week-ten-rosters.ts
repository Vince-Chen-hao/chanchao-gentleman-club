// Yahoo league 16495 • 2027-01-01 20:13 Taiwan. Final through US Dec 31.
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
  lockedDays?: number[]
  minutes?: number
  gp14?: number
  status?: string
}

export const weekTenActual = {
  left: [141,308,72,107,30,384,155,95,26,20,45],
  right: [81,185,64,74,21,247,112,42,13,14,30],
}

// Yahoo scoring dates: 0, 1, 2 = Jan 1–3.
const schedule: Record<string, number[]> = {
  BKN: [1], CHA: [1,2], CHI: [1], CLE: [1,2], DAL: [0,1], DEN: [1,2],
  DET: [0,2], GSW: [1], HOU: [0,2], IND: [1], LAC: [0,2], MEM: [2],
  NYK: [1], ORL: [0,2], PHI: [0], POR: [1], SAC: [1,2], SAS: [0,2],
  TOR: [0,2], UTA: [0,1],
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
  make("Jalen Suggs", "ORL", "PG,SG", 8, "31:15", "4.4/11.1 .392 2.3/3.0 .773 1.6 12.7 5.3 5.3 1.6 0.3 3.1", "5.8/13.5 .426 4.1/5.1 .805 1.6 17.3 5.1 6.5 1.9 0.1 3.1"),
  make("Devin Vassell", "SAS", "SG,SF", 7, "31:51", "4.3/10.2 .417 1.7/2.0 .877 1.8 12.1 3.9 3.1 1.6 0.5 0.8", "4.7/11.4 .413 1.0/1.0 1.000 1.6 12.0 4.9 3.6 1.0 0.4 0.4"),
  make("Jalen Brunson", "NYK", "PG", 6, "37:30", "9.0/21.2 .423 5.4/6.8 .803 2.2 25.6 3.0 6.1 0.8 0.3 2.3", "9.0/22.0 .409 7.8/10.0 .783 1.3 27.2 3.2 5.8 0.5 0.2 2.8"),
  make("Obi Toppin", "IND", "SF,PF", 7, "19:51", "4.3/8.2 .528 1.2/1.5 .804 1.8 11.6 4.0 1.6 0.4 0.2 0.9", "4.9/7.9 .618 1.0/1.1 .875 2.7 13.4 4.3 2.1 0.3 0.3 0.6"),
  make("Julius Randle", "BKN", "PF", 8, "33:30", "7.8/16.1 .481 5.1/6.5 .795 1.8 22.5 6.6 4.2 0.9 0.1 3.4", "7.9/17.4 .453 3.4/5.3 .643 2.0 21.1 7.9 3.9 0.5 0.1 2.4"),
  make("Marvin Bagley III", "DEN", "PF,C", 7, "15:25", "2.5/4.7 .533 0.9/1.3 .698 0.3 6.2 3.7 0.5 0.3 0.6 0.3", "2.7/5.6 .487 1.1/1.6 .727 0.1 6.7 4.4 0.7 0.3 1.1 0.3"),
  make("Brook Lopez", "LAC", "C", 8, "23:15", "4.6/9.3 .500 1.9/2.5 .778 1.8 13.0 5.0 1.6 0.6 1.0 1.2", "4.3/8.3 .515 2.1/2.5 .850 2.8 13.4 4.9 1.4 0.9 1.4 1.1"),
  make("Nikola Vučević", "ORL", "C", 8, "27:45", "2.1/5.1 .418 0.6/0.8 .783 0.8 5.6 5.0 1.7 0.3 0.4 0.5", "3.6/8.0 .453 0.8/1.3 .600 1.5 9.5 8.8 3.1 0.8 0.8 0.6"),
  make("Jarrett Allen", "CLE", "C", 7, "28:42", "5.0/7.8 .642 2.9/4.1 .701 0.1 13.0 8.3 1.9 0.7 1.2 1.2", "5.0/7.7 .648 3.7/5.3 .703 0.0 13.7 8.1 2.1 0.9 1.0 0.7"),
  make("Nikola Jokić", "DEN", "C", 7, "32:34", "8.9/16.9 .528 4.3/5.1 .835 1.3 23.4 9.9 8.8 1.6 0.7 3.6", "7.4/14.4 .515 4.1/5.4 .763 1.3 20.3 8.0 8.6 1.7 0.4 2.7"),
  make("Ryan Kalkbrenner", "CHA", "C", 8, "22:15", "1.9/2.9 .667 0.9/1.1 .829 0.0 4.8 5.2 1.6 0.3 1.1 0.9", "2.6/4.0 .656 0.6/0.9 .714 0.1 6.0 6.1 2.3 0.3 1.3 1.0"),
  make("Deni Avdija", "POR", "SG,SF,PF", 6, "36:40", "7.6/16.2 .470 5.8/8.5 .683 1.9 22.9 7.6 6.3 1.1 0.5 3.7", "6.5/16.5 .394 4.5/7.3 .614 1.0 18.5 9.0 6.7 1.0 0.5 4.2"),
  make("RJ Barrett", "TOR", "SG,SF,PF", 7, "35:17", "7.9/16.8 .468 3.5/5.6 .619 1.4 20.6 5.9 4.3 .5 .3 2.5", "8.4/18.4 .457 4/6.1 .651 1 21.9 6.1 4.6 .7 .1 3.6"),
  make("Adem Bona", "PHI", "C", 6, "18:40", "1.4/2.8 .493 0.3/0.6 .533 0.0 3.1 4.6 0.6 0.5 1.0 0.5", "1.8/3.5 .524 0.5/1.0 .500 0.0 4.2 5.7 0.2 1.0 1.5 0.5"),
  il("Tari Eason", "HOU"), il("Jimmy Butler III", "GSW"), il("De'Aaron Fox", "SAS"),
]

// Follow Yahoo's scheduled starters, including Martin and Gafford (D).
export const weekTenTaipei: WeekTenPlayer[] = [
  make("Tre Jones", "CHI", "PG,SG", 7, "22:08", "4.5/8.9 .505 3.3/3.8 .865 .3 12.6 2.5 4.5 1 .2 1.5", "5.4/10 .543 3.9/4.3 .900 .4 15.1 2.9 4.4 .7 0 1.6"),
  make("Zach LaVine", "SAC", "PG,SG,SF", 7, "29:08", "6.6/13.5 .491 3.6/4.3 .850 2.6 19.6 3.8 2.4 1.0 0.5 2.0", "6.1/12.9 .478 3.9/4.3 .900 2.4 18.6 3.6 1.9 1.0 0.4 1.1"),
  make("Stephen Curry", "GSW", "PG", 5, "31:24", "8.3/16.8 .495 7/7.2 .971 4.8 28.4 4.1 3.9 .8 .4 2.1", "7/16.8 .417 7.2/7.6 .947 4.4 25.6 6 4.4 1 .8 2.8", { status: "Q" }),
  make("Ronald Holland II", "DET", "SF,PF", 7, "17:51", "2.6/6 .430 1.6/2.2 .727 .6 7.4 3.6 1.5 .7 .5 .7", "3.7/7 .531 2.7/3.6 .760 .7 10.9 3.6 1 .7 .7 1"),
  make("Jaren Jackson Jr.", "UTA", "PF,C", 6, "20:00", "4.7/10.5 .444 2.7/3.8 .711 .9 12.9 4.5 1.8 .8 .8 1.8", "3.8/9.3 .411 2.5/3.8 .652 .7 10.8 4.8 1.8 .7 .2 1"),
  make("Caleb Martin", "DAL", "SF,PF", 5, "27:36", "2.9/6.2 .466 0.6/0.6 .933 1.5 7.8 3.5 2.8 1.1 0.3 0.9", "4.6/10.0 .460 1.4/1.4 1.000 2.4 13.0 3.8 2.8 0.6 1.2 1.4", { status: "D" }),
  make("Karl-Anthony Towns", "NYK", "PF,C", 7, "35:08", "7.5/13.4 .561 4.6/5.6 .821 1.7 21.3 13.6 4.1 0.9 0.8 2.9", "7.0/11.1 .628 6.1/6.4 .956 1.3 21.4 15.1 4.3 1.0 0.9 3.1"),
  make("Charles Bassey", "GSW", "C", 8, "21:00", "3.9/6.2 .629 1.3/1.8 .732 0 9 6.9 1.2 .4 .8 1.2", "3.6/6.3 .580 .8/1 .750 0 8 7.8 1.8 .3 .9 .6"),
  make("Duncan Robinson", "DET", "SG,SF", 7, "29:25", "4.7/10.9 .428 2.4/2.8 .851 3.3 15.1 2.1 2.3 1 .3 1.2", "4.6/9.9 .464 .7/.9 .833 3.7 13.6 2.4 2.7 .6 .4 1.3"),
  make("Brandon Williams", "GSW", "PG", 8, "18:30", "3.7/9 .417 3.6/4.3 .836 .8 11.9 2.2 2.3 .7 .3 1.3", "4/10.4 .386 5.3/6.1 .857 .8 14 2.4 2.9 1.1 .3 1.3"),
  make("Jaxson Hayes", "UTA", "C", 5, "23:48", "3.8/5.5 .681 2.3/3.2 .739 0 9.9 6.2 1.7 .7 1.1 1.3", "4.2/5.6 .750 2.2/2.8 .786 0 10.6 5.6 1.8 .4 1 1.4", { status: "O", starts: [1] }),
  make("Buddy Hield", "CHI", "SG,SF", 7, "19:00", "3.7/7.8 .479 .5/.6 .850 2.5 10.6 3.2 2 .8 .2 1.1", "3/8.1 .368 1/1.1 .875 2.3 9.3 3.1 2.3 1.1 .4 1.1"),
  make("Zach Edey", "MEM", "C", 7, "20:17", "3.5/6 .590 1.9/2.3 .824 .1 9 7 .9 .3 1.2 1.2", "3.9/6.6 .587 1.7/2.7 .632 .1 9.6 6.7 .9 .1 2 1.3"),
  make("Daniel Gafford", "DAL", "C", 5, "30:36", "4.2/6.2 .672 1.7/2.7 .612 0.3 10.3 6.3 2.1 0.9 1.5 1.5", "3.6/6.2 .581 1.8/3.2 .563 0.4 9.4 7.2 2.6 0.6 1.0 2.6", { status: "D" }),
  il("Landry Shamet", "NYK"), il("Trevon Brazile", "DEN"),
]
