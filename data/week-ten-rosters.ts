// Yahoo league 16495, snapshot taken Taiwan 2026-12-31 after US Dec 30 games.
// Field order: FGM/FGA, FG%, FTM/FTA, FT%, 3PM, PTS, REB, AST, ST, BLK, TO.
export type WeekTenPlayer = {name:string; nba:string; games:number; scheduled:number; season:number[]; recent:number[]; seasonPct:number[]; recentPct:number[]; out?:boolean}
export const weekTenActual = {left:[92,206,44,69,21,249,96,57,19,11,32],right:[64,156,49,59,17,194,86,38,10,12,22]}

// Games follow Yahoo's daily starting lineups, for US Dec 31–Jan 3.
// A slash separates per-game makes and attempts. Percentages are Yahoo's unrounded totals.
const make = (name:string,nba:string,games:number,season:string,recent:string):WeekTenPlayer => {
 const parse = (s:string) => {
  const a=s.split(' '), fg=a[0].split('/').map(Number), ft=a[2].split('/').map(Number)
  return {stats:[...fg,...ft,...a.slice(4).map(Number)],pct:[Number(a[1]),Number(a[3])]}
 }
 const s=parse(season), r=parse(recent)
 return {name,nba,games,scheduled:games,season:s.stats,recent:r.stats,seasonPct:s.pct,recentPct:r.pct}
}
const il = (name:string,nba:string,scheduled:number):WeekTenPlayer => ({name,nba,games:0,scheduled,season:Array(11).fill(0),recent:Array(11).fill(0),seasonPct:[0,0],recentPct:[0,0],out:true})
export const weekTenFei:WeekTenPlayer[] = [
 make('Jalen Suggs','ORL',3,'4.5/11.3 .395 2.3/3.0 .775 1.7 12.9 5.4 5.0 1.6 0.3 3.1','5.8/14.1 .407 4.5/5.4 .837 1.6 17.6 5.0 5.8 1.9 0.1 3.3'),
 make('Deni Avdija','POR',1,'7.6/16.2 .470 5.8/8.5 .683 1.9 22.9 7.6 6.3 1.1 0.5 3.7','6.7/17.0 .395 4.6/7.6 .604 1.0 19.0 9.1 6.7 0.9 0.4 4.0'),
 make('Herbert Jones','NOP',2,'2.1/6.2 .335 0.5/0.8 .667 0.9 5.5 2.6 1.4 1.3 0.4 1.3','1.4/3.9 .370 0.4/0.6 .750 0.6 3.9 1.6 0.4 1.1 0.9 1.1'),
 make('Obi Toppin','IND',2,'4.4/8.3 .528 1.2/1.5 .804 1.8 11.9 4.0 1.6 0.4 0.2 0.9','5.1/8.4 .612 0.9/1.0 .875 3.1 14.3 3.9 2.0 0.4 0.3 0.9'),
 make('Julius Randle','BKN',2,'7.8/16.2 .481 5.1/6.4 .797 1.8 22.6 6.7 4.2 1.0 0.1 3.5','8.3/17.5 .471 3.6/5.3 .690 2.1 22.3 7.9 3.6 0.8 0.0 2.8'),
 make('Devin Vassell','SAS',3,'4.2/10.2 .413 1.7/2.0 .873 1.8 11.9 3.9 3.1 1.5 0.6 0.8','4.4/11.0 .403 1.1/1.1 1.000 1.6 11.6 4.3 3.7 0.9 0.4 0.4'),
 make('Brook Lopez','LAC',3,'4.7/9.3 .498 1.9/2.5 .775 1.9 13.2 5.1 1.7 0.6 1.0 1.1','4.1/8.9 .465 2.0/2.4 .842 2.9 13.1 4.8 1.4 0.8 1.4 1.0'),
 make('Nikola Vučević','ORL',3,'2.0/5.1 .401 0.6/0.8 .783 0.7 5.4 4.9 1.6 0.3 0.4 0.5','3.6/8.3 .439 1.0/1.5 .667 1.3 9.5 8.4 2.9 0.8 0.6 0.6'),
 make('Jordan Goodwin','PHX',2,'2.8/6.9 .404 0.5/0.7 .750 1.7 7.8 4.4 2.6 1.2 0.3 0.6','2.7/6.0 .452 0.7/1.1 .625 1.9 8.0 4.3 2.7 1.3 0.4 0.3'),
 make('Jarrett Allen','CLE',3,'5.0/7.7 .645 2.9/4.1 .699 0.1 12.9 8.4 1.9 0.7 1.2 1.2','4.7/7.3 .647 3.9/5.6 .692 0.0 13.3 8.1 2.6 0.9 1.0 0.6'),
 make('Adem Bona','PHI',1,'1.4/2.8 .507 0.3/0.6 .533 0.0 3.1 4.6 0.6 0.5 1.0 0.5','1.7/2.8 .588 0.5/1.0 .500 0.0 3.8 4.7 0.2 0.8 1.3 0.5'),
 make('Jalen Brunson','NYK',2,'9.0/21.0 .429 5.4/6.6 .814 2.3 25.7 3.0 6.1 0.8 0.3 2.3','9.2/20.2 .455 8.4/10.0 .840 1.4 28.2 2.8 7.0 0.6 0.0 3.2'),
 make('Nikola Jokić','DEN',3,'9.0/17.0 .527 4.3/5.0 .846 1.4 23.5 9.9 8.9 1.5 0.7 3.6','8.1/15.6 .523 3.9/5.0 .771 1.6 21.7 8.1 9.4 1.7 0.6 3.7'),
 make('RJ Barrett','TOR',2,'7.7/16.7 .461 3.2/5.3 .612 1.4 20.0 6.0 4.2 0.5 0.3 2.5','7.4/17.0 .437 3.4/5.3 .649 1.0 19.3 6.0 4.0 0.7 0.1 3.7'),
 il('Tari Eason','HOU',2),il('Jimmy Butler III','GSW',1),il("De'Aaron Fox",'SAS',3),
]
export const weekTenTaipei:WeekTenPlayer[] = [
 make('Tre Jones','CHI',1,'4.6/9.0 .509 3.2/3.7 .864 0.3 12.6 2.4 4.5 1.0 0.2 1.4','5.9/10.0 .586 3.0/3.3 .913 0.4 15.1 2.4 5.1 0.7 0.0 1.7'),
 make('Zach LaVine','SAC',3,'6.5/13.4 .481 3.6/4.3 .845 2.6 19.2 3.8 2.5 1.0 0.5 2.0','5.3/12.0 .440 3.3/3.7 .885 2.6 16.4 3.1 2.0 1.1 0.4 0.9'),
 make('Buddy Hield','CHI',1,'3.8/7.7 .489 0.5/0.6 .833 2.6 10.6 3.1 2.1 0.8 0.2 1.1','3.4/7.9 .436 0.7/0.9 .833 2.6 10.1 3.0 2.7 0.9 0.4 1.1'),
 make('Ronald Holland II','DET',2,'2.5/5.9 .429 1.6/2.2 .719 0.6 7.2 3.5 1.6 0.7 0.5 0.7','3.7/7.1 .520 2.7/3.6 .760 0.7 10.9 3.1 1.3 0.9 0.6 0.9'),
 make('Jaren Jackson Jr.','UTA',2,'4.7/10.5 .452 2.9/3.9 .744 1.0 13.4 4.5 1.8 0.8 0.8 1.9','4.0/9.7 .414 2.7/3.7 .727 0.8 11.5 4.3 1.7 1.2 0.7 1.2'),
 make('Caleb Martin','DAL',2,'2.9/6.2 .466 0.6/0.6 .933 1.5 7.8 3.5 2.8 1.1 0.3 0.9','4.0/8.9 .452 1.1/1.3 .889 2.0 11.1 3.7 2.7 0.7 0.9 1.3'),
 make('Karl-Anthony Towns','NYK',2,'7.6/13.6 .560 4.3/5.4 .801 1.7 21.2 13.4 4.0 0.8 0.8 2.8','7.0/11.0 .636 5.0/5.5 .909 1.3 20.3 14.0 3.8 0.7 0.7 2.7'),
 make('Daniel Gafford','DAL',2,'4.2/6.2 .672 1.7/2.7 .612 0.3 10.3 6.3 2.1 0.9 1.5 1.5','4.1/6.6 .630 2.0/3.4 .583 0.3 10.6 7.3 2.3 0.4 1.0 2.1'),
 il('Jaxson Hayes','UTA',2),
 make('Duncan Robinson','DET',2,'4.7/11.0 .427 2.5/3.0 .851 3.4 15.2 2.1 2.4 1.0 0.2 1.1','4.6/10.0 .457 1.6/2.0 .786 3.7 14.4 2.7 3.3 0.6 0.0 1.1'),
 make('Zach Edey','MEM',1,'3.5/6.0 .590 1.9/2.3 .824 0.1 9.0 7.0 0.9 0.3 1.2 1.2','3.6/6.4 .569 1.8/2.6 .667 0.1 9.1 6.6 0.8 0.1 1.9 1.1'),
 make('Charles Bassey','GSW',1,'3.9/6.0 .642 1.3/1.8 .732 0.0 9.1 6.7 1.2 0.4 0.8 1.2','3.4/5.9 .574 0.8/1.0 .750 0.0 7.5 7.1 1.8 0.3 0.8 0.6'),
 make('Brandon Williams','GSW',1,'3.7/8.7 .425 3.5/4.2 .833 0.8 11.6 2.2 2.3 0.8 0.3 1.3','3.8/9.1 .411 4.9/5.6 .867 0.8 13.1 2.5 2.6 1.3 0.3 1.4'),
 make('Landry Shamet','NYK',2,'3.8/8.0 .473 1.3/1.6 .800 2.5 11.4 2.4 1.9 0.6 0.1 0.9','3.5/8.5 .412 1.5/2.0 .750 3.0 11.5 3.0 1.5 1.0 0.5 0.0'),
 il('Trevon Brazile','DEN',3),il('Stephen Curry','GSW',2),
]
