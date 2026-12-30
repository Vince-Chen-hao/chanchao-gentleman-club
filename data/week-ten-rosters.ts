// Yahoo league 16495, snapshot taken Taiwan 2026-12-30 after US Dec 29 games.
// Field order: FGM/FGA, FG%, FTM/FTA, FT%, 3PM, PTS, REB, AST, ST, BLK, TO.
export type WeekTenPlayer = {name:string; nba:string; games:number; scheduled:number; season:number[]; recent:number[]; seasonPct:number[]; recentPct:number[]; out?:boolean}
export const weekTenActual = {left:[70,145,28,44,17,185,73,42,15,10,24],right:[30,70,21,27,9,90,38,17,2,6,11]}

// Games follow Yahoo's daily starting lineups, for US Dec 30–Jan 3.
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
 make('Jalen Suggs','ORL',3,'4.5/11.3 .396 2.3/2.9 .791 1.7 13 5.5 5 1.5 .3 3.1','6/14.6 .412 4.9/5.6 .872 1.9 18.7 5.3 6.1 1.7 .1 3.4'),
 make('Deni Avdija','POR',1,'7.4/16.1 .461 5.8/8.5 .680 1.9 22.6 7.5 6.3 1.1 .5 3.7','5.6/16 .348 5.9/9.4 .621 .7 17.7 8.3 6.6 .9 .7 4.1'),
 make('Herbert Jones','NOP',3,'2.1/6.2 .335 .5/.8 .667 .9 5.5 2.6 1.4 1.3 .4 1.3','1.4/3.9 .370 .4/.6 .750 .6 3.9 1.6 .4 1.1 .9 1.1'),
 make('Obi Toppin','IND',2,'4.3/8.3 .523 1.2/1.5 .795 1.8 11.7 4 1.5 .4 .2 1','5/8.3 .603 .7/.9 .833 3 13.7 4 1.7 .4 .3 1'),
 make('Julius Randle','BKN',2,'7.8/16.1 .481 5.2/6.5 .802 1.8 22.5 6.7 4.2 .9 .1 3.5','8/17.1 .467 3.7/5.3 .703 2 21.7 8.1 3.6 .6 0 2.7'),
 make('Devin Vassell','SAS',3,'4.2/10.1 .417 1.8/2 .873 1.8 12.1 3.9 3 1.6 .5 .8','4.7/10.7 .440 1.4/1.7 .833 1.9 12.7 4.1 2.7 .9 .3 .4'),
 make('Brook Lopez','LAC',3,'4.8/9.5 .503 2/2.5 .772 2 13.5 5 1.6 .6 .9 1.1','4.6/9.4 .485 2.1/2.6 .833 3.3 14.6 4.4 1.3 .7 1.3 .7'),
 make('Nikola Vučević','ORL',3,'2/5 .396 .6/.8 .810 .6 5.2 4.8 1.6 .3 .4 .5','3.6/8.3 .431 1/1.4 .700 1.1 9.3 8.6 3.1 .7 .6 .7'),
 make('Jordan Goodwin','PHX',3,'2.8/6.9 .404 .5/.7 .750 1.7 7.8 4.4 2.6 1.2 .3 .6','2.7/6 .452 .7/1.1 .625 1.9 8 4.3 2.7 1.3 .4 .3'),
 make('Jarrett Allen','CLE',3,'5/7.7 .645 2.9/4.1 .699 .1 12.9 8.4 1.9 .7 1.2 1.2','5/7.6 .656 3.5/5.3 .667 0 13.5 8.6 2.5 .8 1 .8'),
 make('Adem Bona','PHI',2,'1.4/2.7 .508 .3/.5 .538 0 3 4.2 .6 .5 1 .5','1.6/2.6 .615 .4/.8 .500 0 3.6 3 .2 .8 1.2 .6'),
 make('Jalen Brunson','NYK',3,'9/21 .429 5.4/6.6 .814 2.3 25.7 3 6.1 .8 .3 2.3','9.2/20.2 .455 8.4/10 .840 1.4 28.2 2.8 7 .6 0 3.2'),
 make('Nikola Jokić','DEN',3,'9/17 .527 4.3/5 .846 1.4 23.5 9.9 8.9 1.5 .7 3.6','8.3/16.1 .512 4.8/6.4 .745 1.5 22.8 7.8 9 1.6 .5 3.5'),
 make('RJ Barrett','TOR',3,'7.7/16.7 .461 3.2/5.3 .612 1.4 20 6 4.2 .5 .3 2.5','7.4/17 .437 3.4/5.3 .649 1 19.3 6 4 .7 .1 3.7'),
 il('Tari Eason','HOU',3),il('Jimmy Butler III','GSW',2),il("De'Aaron Fox",'SAS',3),
]
export const weekTenTaipei:WeekTenPlayer[] = [
 make('Tre Jones','CHI',2,'4.5/8.8 .511 3.3/3.8 .864 .3 12.6 2.5 4.6 .9 .2 1.4','5.8/9.5 .614 3.5/3.8 .913 .3 15.5 2.7 5.7 .5 0 1.7'),
 make('Zach LaVine','SAC',3,'6.7/13.6 .489 3.7/4.4 .842 2.7 19.7 3.7 2.6 1.1 .5 2.1','5.8/12.5 .467 3.5/4 .875 2.8 18 2.8 2.3 1.3 .5 .8'),
 make('Buddy Hield','CHI',2,'3.8/7.8 .489 .4/.5 .800 2.6 10.6 3.2 2.1 .8 .2 1.1','3.5/8.2 .429 .3/.5 .667 2.5 9.8 3.3 2.7 1 .5 1'),
 make('Ronald Holland II','DET',3,'2.5/5.9 .429 1.6/2.2 .719 .6 7.2 3.5 1.6 .7 .5 .7','3.7/7.1 .520 2.7/3.6 .760 .7 10.9 3.1 1.3 .9 .6 .9'),
 make('Jaren Jackson Jr.','UTA',3,'4.7/10.5 .452 2.9/3.9 .744 1 13.4 4.5 1.8 .8 .8 1.9','4/9.7 .414 2.7/3.7 .727 .8 11.5 4.3 1.7 1.2 .7 1.2'),
 make('Caleb Martin','DAL',2,'3/6.3 .472 .6/.7 .933 1.5 8 3.4 2.8 1.2 .3 .9','4.5/9.7 .466 1.3/1.5 .889 2.2 12.5 3.5 2.8 .8 .8 1.3'),
 make('Karl-Anthony Towns','NYK',3,'7.6/13.6 .560 4.3/5.4 .801 1.7 21.2 13.4 4 .8 .8 2.8','7/11 .636 5/5.5 .909 1.3 20.3 14 3.8 .7 .7 2.7'),
 make('Daniel Gafford','DAL',2,'4.3/6.2 .684 1.7/2.7 .617 .3 10.5 6.4 2.1 1 1.4 1.5','4.7/6.8 .683 2/3.3 .600 .3 11.7 7.8 2.3 .5 .8 2.2'),
 make('Jaxson Hayes','UTA',3,'3.8/5.5 .681 2.3/3.2 .739 0 9.9 6.2 1.7 .7 1.1 1.3','3.7/5.3 .688 1.8/2.3 .786 0 9.2 5 1.7 .3 .8 1.5'),
 make('Duncan Robinson','DET',3,'4.7/11 .427 2.5/3 .851 3.4 15.2 2.1 2.4 1 .2 1.1','4.6/10 .457 1.6/2 .786 3.7 14.4 2.7 3.3 .6 0 1.1'),
 make('Zach Edey','MEM',1,'3.5/5.8 .602 2/2.3 .846 .1 9 7 .9 .3 1.2 1.2','3.4/5.6 .615 1.9/2.6 .722 .1 8.9 6.9 .9 .1 2 1.3'),
 make('Charles Bassey','GSW',2,'3.9/6 .642 1.3/1.8 .732 0 9.1 6.7 1.2 .4 .8 1.2','3.4/5.9 .574 .8/1 .750 0 7.5 7.1 1.8 .3 .8 .6'),
 make('Brandon Williams','GSW',2,'3.7/8.7 .425 3.5/4.2 .833 .8 11.6 2.2 2.3 .8 .3 1.3','3.8/9.1 .411 4.9/5.6 .867 .8 13.1 2.5 2.6 1.3 .3 1.4'),
 make('Landry Shamet','NYK',3,'3.8/8 .473 1.3/1.6 .800 2.5 11.4 2.4 1.9 .6 .1 .9','3.5/8.5 .412 1.5/2 .750 3 11.5 3 1.5 1 .5 0'),
 il('Trevon Brazile','DEN',3),il('Stephen Curry','GSW',2),
]
