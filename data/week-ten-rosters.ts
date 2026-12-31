// Yahoo league 16495, snapshot taken Taiwan 2026-12-31 20:40 after US Dec 30 games.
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
 make("Jalen Suggs","ORL",3,"4.5/11.3 .395 2.3/3 .775 1.7 12.9 5.4 5 1.6 .3 3.1","6.3/14.4 .436 4.3/5.3 .811 1.7 18.6 5.3 5.6 2 .1 3"),
 make("Devin Vassell","SAS",3,"4.2/10.2 .413 1.7/2 .873 1.8 11.9 3.9 3.1 1.5 .6 .8","4.5/11.5 .391 .8/.8 1 1.5 11.3 4.7 3.8 .7 .5 .3"),
 make("Jalen Brunson","NYK",2,"9/21.1 .426 5.4/6.7 .804 2.3 25.7 3 6.1 .8 .3 2.3","9.2/21.8 .422 8/10.2 .784 1.4 27.8 3.4 5.8 .6 0 3"),
 make("Obi Toppin","IND",2,"4.4/8.3 .528 1.2/1.5 .804 1.8 11.9 4 1.6 .4 .2 .9","5/8.6 .583 1/1.1 .875 3.1 14.1 3.9 2 .3 .1 .9"),
 make("Julius Randle","BKN",2,"7.8/16.2 .481 5.1/6.4 .797 1.8 22.6 6.7 4.2 1 .1 3.5","8.1/18 .452 3/4.9 .618 2.1 21.4 8.3 3.7 .6 0 2.7"),
 make("Marvin Bagley III","DEN",3,"2.5/4.6 .542 .9/1.3 .707 .3 6.2 3.6 .5 .3 .5 .3","2.9/5.3 .541 1/1.3 .778 0 6.7 4.3 .6 .3 .9 .3"),
 make("Brook Lopez","LAC",3,"4.7/9.3 .498 1.9/2.5 .775 1.9 13.2 5.1 1.7 .6 1 1.1","4.3/8.4 .508 2.3/2.7 .842 3.1 14 5 1.6 .9 1.3 1"),
 make("Nikola Vučević","ORL",3,"2/5.1 .401 .6/.8 .783 .7 5.4 4.9 1.6 .3 .4 .5","3.4/8.3 .414 .9/1.4 .600 1.3 9 8.7 3 .9 .7 .7"),
 make("Jarrett Allen","CLE",3,"5/7.7 .645 2.9/4.1 .699 .1 12.9 8.4 1.9 .7 1.2 1.2","4.7/7 .667 3.8/5.5 .697 0 13.2 8.3 2.5 1 1 .7"),
 make("Nikola Jokić","DEN",3,"9/17 .527 4.3/5 .846 1.4 23.5 9.9 8.9 1.5 .7 3.6","8.1/15.6 .523 3.9/5 .771 1.6 21.7 8.1 9.4 1.7 .6 3.7"),
 make("Ryan Kalkbrenner","CHA",3,"2/3 .674 .9/1.1 .829 0 5 5.3 1.6 .4 1.2 .9","3/4.4 .677 .7/1 .714 .1 6.9 6.7 2.4 .3 1.4 1.1"),
 make("Deni Avdija","POR",1,"7.6/16.2 .470 5.8/8.5 .683 1.9 22.9 7.6 6.3 1.1 .5 3.7","6.7/17 .395 4.6/7.6 .604 1 19 9.1 6.7 .9 .4 4"),
 make("RJ Barrett","TOR",2,"7.9/16.8 .468 3.5/5.6 .619 1.4 20.6 5.9 4.3 .5 .3 2.5","8.4/18.4 .457 4/6.1 .651 1 21.9 6.1 4.6 .7 .1 3.6"),
 make("Adem Bona","PHI",1,"1.4/2.8 .493 .3/.6 .533 0 3.1 4.6 .6 .5 1 .5","1.6/3 .524 .4/.9 .500 0 3.6 4.9 .1 .9 1.3 .4"),
 il("Tari Eason","HOU",2),il("Jimmy Butler III","GSW",2),il("De'Aaron Fox","SAS",3),
]
export const weekTenTaipei:WeekTenPlayer[] = [
 make("Tre Jones","CHI",1,"4.5/8.9 .505 3.3/3.8 .865 .3 12.6 2.5 4.5 1 .2 1.5","5.4/10 .543 3.9/4.3 .900 .4 15.1 2.9 4.4 .7 0 1.6"),
 make("Zach LaVine","SAC",3,"6.5/13.4 .481 3.6/4.3 .845 2.6 19.2 3.8 2.5 1 .5 2","5.3/12.3 .432 3.8/4.3 .885 2.3 16.8 3.2 2 1 .5 1"),
 make("Landry Shamet","NYK",2,"3.7/7.9 .469 1.3/1.7 .813 2.4 11.2 2.4 1.8 .7 .1 .9","1.5/5.5 .273 1.5/1.5 1 1 5.5 2.5 1 1.5 0 0"),
 make("Ronald Holland II","DET",2,"2.6/6 .430 1.6/2.2 .727 .6 7.4 3.6 1.5 .7 .5 .7","3.7/7 .531 2.7/3.6 .760 .7 10.9 3.6 1 .7 .7 1"),
 make("Jaren Jackson Jr.","UTA",2,"4.7/10.5 .444 2.7/3.8 .711 .9 12.9 4.5 1.8 .8 .8 1.8","3.8/9.3 .411 2.5/3.8 .652 .7 10.8 4.8 1.8 .7 .2 1"),
 make("Caleb Martin","DAL",2,"2.9/6.2 .466 .6/.6 .933 1.5 7.8 3.5 2.8 1.1 .3 .9","4/9.2 .436 1.2/1.2 1 2 11.2 3.7 2.8 .7 1 1.3"),
 make("Karl-Anthony Towns","NYK",2,"7.5/13.4 .564 4.4/5.4 .810 1.7 21.2 13.4 4.1 .8 .8 2.8","7.2/10.8 .662 5.3/5.7 .941 1.3 21 14.3 4.5 .8 .7 2.7"),
 make("Charles Bassey","GSW",1,"3.9/6.2 .629 1.3/1.8 .732 0 9 6.9 1.2 .4 .8 1.2","3.6/6.3 .580 .8/1 .750 0 8 7.8 1.8 .3 .9 .6"),
 make("Duncan Robinson","DET",2,"4.7/10.9 .428 2.4/2.8 .851 3.3 15.1 2.1 2.3 1 .3 1.2","4.6/9.9 .464 .7/.9 .833 3.7 13.6 2.4 2.7 .6 .4 1.3"),
 make("Brandon Williams","GSW",1,"3.7/9 .417 3.6/4.3 .836 .8 11.9 2.2 2.3 .7 .3 1.3","4/10.4 .386 5.3/6.1 .857 .8 14 2.4 2.9 1.1 .3 1.3"),
 make("Buddy Hield","CHI",1,"3.7/7.8 .479 .5/.6 .850 2.5 10.6 3.2 2 .8 .2 1.1","3/8.1 .368 1/1.1 .875 2.3 9.3 3.1 2.3 1.1 .4 1.1"),
 make("Zach Edey","MEM",1,"3.5/6 .590 1.9/2.3 .824 .1 9 7 .9 .3 1.2 1.2","3.9/6.6 .587 1.7/2.7 .632 .1 9.6 6.7 .9 .1 2 1.3"),
 make("Daniel Gafford","DAL",2,"4.2/6.2 .672 1.7/2.7 .612 .3 10.3 6.3 2.1 .9 1.5 1.5","4.3/6.7 .650 1.8/3 .611 .3 10.8 7.3 2.2 .5 .8 2.3"),
 il("Trevon Brazile","DEN",3),il("Stephen Curry","GSW",2),il("Jaxson Hayes","UTA",2),
]
