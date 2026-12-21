// Yahoo league 16495, 2026-12-20 US. FGM, FGA, FTM, FTA, 3PM, PTS, REB, AST, ST, BLK, TO.
// Schedule dates are Yahoo matchup dates (US); injury designation is a snapshot.
export type WeekNinePlayer = { name:string; nba:string; pos:string[]; rank:number; season:number[]; recent:number[]; seasonPct?:number[]; recentPct?:number[]; out?:boolean }
export const weekNineSchedules: Record<string, number[]> = {
 ORL:[21,23,26,27], UTA:[23,26,27], TOR:[22,23,26], HOU:[23,27], BKN:[21,23,26,27], SAS:[21,23,25,27], ATL:[23,26,27], LAC:[21,23,26,27], LAL:[21,23,25,27], CLE:[21,23,27], IND:[21,23,26,27], DEN:[21,23,25,27], POR:[21,23,26,27], NYK:[21,23,25,27], DET:[22,23,26,27], DAL:[22,23,26], PHI:[21,23,25,27], MIA:[21,23,25,27], MIL:[21,23,27], OKC:[22,23,25,27],
}
export const weekNineFei: WeekNinePlayer[] = [
 {name:'Jalen Suggs',nba:'ORL',pos:['PG','SG'],rank:172,season:[4.6,11.3,1.9,2.6,1.7,12.9,5.7,4.7,1.4,.4,3.3],recent:[7.3,15.1,3.3,4.3,2.3,20.1,6.4,4.6,1.3,.4,3.6]},
 {name:'Brice Sensabaugh',nba:'UTA',pos:['SG','SF','PF'],rank:170,season:[4.6,9.7,1.1,1.3,2.1,12.4,3.9,1.8,.6,.3,1.5],recent:[6.5,12.7,1.8,2.3,2.8,17.7,6,1,.5,.2,1.5]},
 {name:'RJ Barrett',nba:'TOR',pos:['SG','SF','PF'],rank:229,season:[7.6,16.3,3.3,5.4,1.5,20.1,5.9,4.2,.4,.4,2.1],recent:[6,13.8,3.8,5.8,1.5,17.3,4.3,4,.5,0,2.5]},
 {name:'Tari Eason',nba:'HOU',pos:['SG','SF','PF'],rank:80,season:[4.2,8.4,1,1.2,1.2,10.6,5.9,1.7,1,1,1.4],recent:[5.2,8,.5,.8,1.7,12.5,5.8,1.5,1.2,1.5,1.5]},
 {name:'Julius Randle',nba:'BKN',pos:['PF'],rank:79,season:[7.8,15.9,5.6,6.7,1.8,22.9,6.3,4.3,1,.1,3.7],recent:[9,18,6.3,7,2.2,26.5,7.8,3.2,1.3,0,4.5]},
 {name:'Devin Vassell',nba:'SAS',pos:['SG','SF'],rank:54,season:[4.1,10,1.9,2.1,1.8,11.9,3.7,2.9,1.7,.6,.9],recent:[4.8,10.2,1.6,2.2,1.8,13,3,2.2,1.8,.8,1.4]},
 {name:'Jock Landale',nba:'ATL',pos:['C'],rank:248,season:[2.7,5.2,1.1,1.6,.8,7.3,4.6,1.6,.4,.5,1.1],recent:[3.8,6,.8,1.3,1.5,9.8,5.3,1.8,.8,.5,.5]},
 {name:'Brook Lopez',nba:'LAC',pos:['C'],rank:121,season:[4.7,9.5,1.8,2.3,1.6,12.8,5,1.7,.5,.9,1.2],recent:[1.6,6,.8,1.2,.8,4.8,3.2,1.2,.6,1.2,.6]},
 {name:'Jarrett Allen',nba:'CLE',pos:['C'],rank:75,season:[4.9,7.7,2.8,4,.1,12.8,8.3,1.8,.7,1.2,1.4],recent:[4.2,6.7,2.7,3.8,0,11,7,2,.3,1.2,1.3]},
 {name:'Meleek Thomas',nba:'CLE',pos:['SG'],rank:137,season:[4.7,9.7,.5,.7,2.2,12,2.6,1.7,1.1,.2,1.1],recent:[4,8.3,1,1.3,1.8,10.8,2.5,1.3,.3,0,1]},
 {name:'Obi Toppin',nba:'IND',pos:['SF','PF'],rank:201,season:[4.2,8.3,1.3,1.6,1.5,11.1,3.9,1.5,.4,.2,1],recent:[4.2,7.8,.6,.8,2,11,4,1.6,1.2,.4,1.4]},
 {name:'Nikola Jokić',nba:'DEN',pos:['C'],rank:6,season:[9.2,17.3,4.4,5.2,1.3,24,10.2,8.7,1.5,.8,3.8],recent:[8.8,17,5,6.3,1.3,24,7,8.2,1.3,.5,4.7]},
 {name:'Deni Avdija',nba:'POR',pos:['SG','SF','PF'],rank:102,season:[7.8,16.2,6,8.7,2.2,23.7,7.4,6.3,1,.5,3.7],recent:[7.4,17.8,6.2,9.6,2,23,8.4,7.4,1.2,.6,5]},
 {name:'Ziaire Williams',nba:'LAL',pos:['SG','SF'],rank:167,season:[3,5.8,.8,1.1,1.7,8.6,2.7,1.5,1,.2,.6],recent:[2.8,5.2,.2,.2,1.8,7.7,3,1.3,.7,.5,1],seasonPct:[.524,.778],recentPct:[.548,1]},
 {name:'Jalen Brunson',nba:'NYK',pos:['PG'],rank:78,out:true,season:[9,21,4.9,6.2,2.4,25.4,2.9,6,.8,.3,2.1],recent:[9.3,21.3,5.2,6.8,1.7,25.5,2,6.2,.8,.3,2.5]},
]
export const weekNineVic: WeekNinePlayer[] = [
 {name:'Donovan Mitchell',nba:'CLE',pos:['PG','SG'],rank:22,season:[9.2,18.8,4.3,5.4,2.6,25.3,4.4,5.2,1.6,.4,2.8],recent:[9.7,19.2,3.5,4.3,3.2,26,4.3,5.3,1.3,0,2.2]},
 {name:'Kevin Huerter',nba:'DET',pos:['SG','SF'],rank:197,season:[3.9,8.8,.9,1.2,1.3,10,3.1,3.1,.8,.7,1.7],recent:[4.4,9,.6,.6,1.4,10.8,2.8,3.4,1,.4,2.4]},
 {name:'Darius Garland',nba:'LAC',pos:['PG'],rank:139,season:[7,14.9,3.1,3.7,2.4,19.6,2.1,6.7,.7,.2,3.8],recent:[7.4,14,1.8,2.6,1.8,18.4,1.8,6.8,1.2,0,4.2]},
 {name:'Kenrich Williams',nba:'OKC',pos:['PF','C'],rank:194,season:[3.2,7.1,.7,1.1,1.6,8.7,4,1.6,.8,.3,.5],recent:[3.4,8.4,1.2,2,1.2,9.2,4,2.2,.6,.2,.6]},
 {name:'Bennett Stirtz',nba:'OKC',pos:['PG'],rank:191,season:[3,6.6,.8,.9,2,8.8,1.8,1.6,.8,.1,.4],recent:[4,8.2,1,1.2,2.4,11.4,2.8,2.2,1,0,.4]},
 {name:'Jaylen Brown',nba:'PHI',pos:['SG','SF','PF'],rank:99,season:[7.6,15.9,3.5,4.9,1.6,20.5,5.8,3.4,1.2,.4,2.2],recent:[3,11,0,0,0,6,3,2,0,0,1]},
 {name:'Pelle Larsson',nba:'MIA',pos:['SG','SF'],rank:163,season:[3.5,7.2,2.7,3,1.2,10.9,3,3.2,1.1,.1,2],recent:[3.8,7.6,3.2,3.2,.6,11.4,3.2,2.8,1.2,.2,1.8]},
 {name:"Day'Ron Sharpe",nba:'BKN',pos:['C'],rank:45,season:[3.4,6.3,1.8,2.4,.3,9,8.1,4,1.2,1.3,1.6],recent:[2.3,5.3,2.2,3,.2,7,10.5,3.8,1.5,1.5,1.3]},
 {name:'Ace Bailey',nba:'UTA',pos:['SF','PF'],rank:81,season:[5.7,12,1.1,1.5,1.7,14.2,5.4,2,1.1,.9,1.7],recent:[6.3,11.5,1.2,1.7,1.8,15.7,2.8,1.8,1,.5,.8]},
 {name:'Kyle Kuzma',nba:'MIL',pos:['SF','PF'],rank:231,season:[4.8,10.6,1.5,2.8,1.8,12.9,5,2.4,.7,.5,1.5],recent:[3.7,7.7,2.3,3.7,.7,10.3,2.3,2.3,0,.7,1]},
 {name:'Stephon Castle',nba:'SAS',pos:['PG','SG','SF'],rank:51,season:[6.2,14.2,3,3.9,2.4,17.8,5.4,6.9,1.2,.5,2.6],recent:[5.8,13.8,6,8.2,1.6,19.2,4.4,8.4,1.8,.8,3.2]},
 {name:'Naji Marshall',nba:'DAL',pos:['SG','SF','PF'],rank:185,season:[3.9,8.6,1.8,2.3,.9,10.5,2.5,2.9,1.6,.1,1.5],recent:[4.2,8,2.8,3.2,1,12.2,2.6,1.4,1.6,0,1.4]},
 {name:'Cameron Johnson',nba:'DEN',pos:['SF','PF'],rank:127,season:[4.3,9.9,1.5,1.9,2,12.1,3.4,2.3,1.3,.2,1.2],recent:[3.3,8,1.5,1.7,1.8,10,3.3,2.2,1.5,.5,.7]},
 {name:'Kevin Porter Jr.',nba:'ORL',pos:['PG','SG'],rank:256,season:[3.4,8,3,3.5,.9,10.6,3.6,2.3,.8,0,1.9],recent:[3.9,8.4,3.4,4,1,12.1,3.4,2.1,.9,0,2.1]},
]

// Yahoo's displayed FG%/FT% use unrounded totals; per-game makes and
// attempts above are rounded to one decimal and cannot reproduce them exactly.
const yahooPercentages: Record<string, [number[], number[]]> = {
 'Jalen Suggs': [[.409,.735],[.481,.767]],
 'Brice Sensabaugh': [[.479,.816],[.513,.786]],
 'RJ Barrett': [[.466,.619],[.436,.652]],
 'Tari Eason': [[.500,.853],[.646,.600]],
 'Julius Randle': [[.490,.830],[.500,.905]],
 'Devin Vassell': [[.416,.862],[.471,.727]],
 'Jock Landale': [[.521,.652],[.625,.600]],
 'Brook Lopez': [[.496,.754],[.267,.667]],
 'Jarrett Allen': [[.641,.710],[.625,.696]],
 'Meleek Thomas': [[.478,.733],[.485,.800]],
 'Obi Toppin': [[.503,.789],[.538,.750]],
 'Nikola Jokić': [[.528,.858],[.520,.789]],
 'Deni Avdija': [[.481,.693],[.416,.646]],
 'Ziaire Williams': [[.524,.778],[.548,1]],
 'Jalen Brunson': [[.428,.798],[.438,.756]],
 'Donovan Mitchell': [[.489,.796],[.504,.808]],
 'Kevin Huerter': [[.441,.750],[.489,1]],
 'Darius Garland': [[.473,.844],[.529,.692]],
 'Kenrich Williams': [[.450,.613],[.405,.600]],
 'Bennett Stirtz': [[.462,.875],[.488,.833]],
 'Jaylen Brown': [[.481,.714],[.273,0]],
 'Pelle Larsson': [[.491,.912],[.500,1]],
 "Day'Ron Sharpe": [[.547,.742],[.438,.722]],
 'Ace Bailey': [[.476,.767],[.551,.700]],
 'Kyle Kuzma': [[.457,.545],[.478,.636]],
 'Stephon Castle': [[.438,.771],[.420,.732]],
 'Naji Marshall': [[.449,.768],[.525,.875]],
 'Cameron Johnson': [[.434,.814],[.417,.900]],
 'Kevin Porter Jr.': [[.422,.857],[.458,.857]],
}
for (const player of [...weekNineFei, ...weekNineVic]) {
  const percentages = yahooPercentages[player.name]
  if (percentages) [player.seasonPct, player.recentPct] = percentages
}
