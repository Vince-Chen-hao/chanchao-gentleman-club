// Yahoo league 16495 snapshot after US Dec 23. Values are FGM, FGA, FTM, FTA,
// 3PM, PTS, REB, AST, ST, BLK, TO; remaining games follow Yahoo's daily lineups.
export type WeekNinePlayer = { name:string; nba:string; pos:string[]; rank:number; season:number[]; recent:number[]; seasonPct:number[]; recentPct:number[]; games:number; scheduled:number; out?:boolean }
export const weekNineSchedules: Record<string, number[]> = {}
export const weekNineActual = {
 left:[109,246,50,63,35,303,130,99,19,8,35],
 right:[105,207,50,70,30,290,77,74,20,6,38],
}
export const weekNineFei: WeekNinePlayer[] = [
 {name:'Jalen Suggs',nba:'ORL',pos:['PG','SG'],rank:139,games:2,scheduled:2,season:[4.7,11.3,2.3,3,1.8,13.4,5.5,5.1,1.4,.4,3.2],recent:[7.3,15.4,4.4,5.4,2.4,21.4,6,6,1.1,.3,3.6],seasonPct:[.412,.780],recentPct:[.472,.816]},
 {name:'RJ Barrett',nba:'TOR',pos:['SG','SF','PF'],rank:232,games:1,scheduled:1,season:[7.4,16.3,3.2,5.2,1.4,19.3,6.1,4.2,.6,.4,2.3],recent:[5.7,14.5,3.2,4.8,1.2,15.7,5.2,3.8,1,0,3.2],seasonPct:[.451,.621],recentPct:[.391,.655]},
 {name:'Deni Avdija',nba:'POR',pos:['SG','SF','PF'],rank:117,games:2,scheduled:2,season:[7.7,16.3,5.9,8.6,2.1,23.3,7.4,6.3,1,.5,3.6],recent:[7,18.2,5.5,9.2,1.7,21.2,8,7.2,1.2,.5,4.3],seasonPct:[.470,.681],recentPct:[.385,.600]},
 {name:'Brice Sensabaugh',nba:'UTA',pos:['SG','SF','PF'],rank:189,games:2,scheduled:2,season:[4.6,9.6,1,1.3,2.1,12.3,3.9,1.7,.6,.3,1.5],recent:[5.8,11.7,1.8,2.5,2.5,16,5.7,1,.5,.2,1.3],seasonPct:[.478,.795],recentPct:[.500,.733]},
 {name:'Tari Eason',nba:'HOU',pos:['SG','SF','PF'],rank:87,games:1,scheduled:1,season:[4.2,8.5,1,1.2,1.2,10.7,5.8,1.7,1,1,1.4],recent:[5.5,9,.3,.5,2,13.3,5.3,1.8,1.5,1.7,1.5],seasonPct:[.500,.853],recentPct:[.611,.667]},
 {name:'Julius Randle',nba:'BKN',pos:['PF'],rank:98,games:2,scheduled:2,season:[7.6,15.7,5.3,6.5,1.8,22.2,6.3,4.3,1,.1,3.6],recent:[8.3,16.6,4.3,5.4,2,22.9,7.4,3.4,.7,0,4],seasonPct:[.484,.814],recentPct:[.500,.789]},
 {name:'Brook Lopez',nba:'LAC',pos:['C'],rank:107,games:2,scheduled:2,season:[4.8,9.5,1.8,2.4,1.8,13,4.9,1.6,.6,.9,1.1],recent:[3.2,7.3,1.2,1.5,1.8,9.3,2.8,1.2,.7,1,.5],seasonPct:[.502,.758],recentPct:[.432,.778]},
 {name:'Nikola Jokić',nba:'DEN',pos:['C'],rank:5,games:1,scheduled:2,season:[9,17.1,4.3,5,1.3,23.6,10.1,8.9,1.5,.7,3.7],recent:[7.8,14.8,4.3,5.7,1.2,21.2,6.2,8.5,1.5,.3,4.3],seasonPct:[.529,.858],recentPct:[.528,.765]},
 {name:'Jarrett Allen',nba:'CLE',pos:['C'],rank:63,games:1,scheduled:1,season:[4.9,7.6,2.9,4,.1,12.7,8.3,1.9,.7,1.3,1.3],recent:[3.9,6.3,2.9,4.3,0,10.6,7,1.9,.4,1.1,.9],seasonPct:[.636,.706],recentPct:[.614,.667]},
 {name:'Devin Vassell',nba:'SAS',pos:['SG','SF'],rank:43,games:2,scheduled:2,season:[4.3,10.1,1.9,2.1,1.8,12.3,3.8,3,1.7,.5,.8],recent:[5.2,11,1.8,2.4,1.8,14,3.6,2.2,1.6,.2,.8],seasonPct:[.423,.867],recentPct:[.473,.750]},
 {name:'Jalen Brunson',nba:'NYK',pos:['PG'],rank:82,games:2,scheduled:2,season:[9,21,4.9,6.2,2.4,25.4,2.9,6,.8,.3,2.1],recent:[8.2,20.4,5.4,7.2,1.4,23.2,1.8,6,.8,.4,2.4],seasonPct:[.428,.798],recentPct:[.402,.750]},
 {name:'Obi Toppin',nba:'IND',pos:['SF','PF'],rank:197,games:2,scheduled:2,season:[4.3,8.3,1.2,1.5,1.6,11.3,4,1.6,.4,.2,1],recent:[4.7,8.2,0,0,2.3,11.7,4.3,2,1,.2,1],seasonPct:[.512,.789],recentPct:[.571,0]},
 {name:'Nikola Vučević',nba:'ORL',pos:['C'],rank:304,games:2,scheduled:2,season:[1.8,4.6,.6,.7,.6,4.8,4.3,1.4,.2,.3,.5],recent:[2.4,6.3,.9,1.1,.6,6.3,6.4,2.3,.3,.1,.3],seasonPct:[.397,.824],recentPct:[.386,.750]},
 {name:'Baylor Scheierman',nba:'BOS',pos:['SG','SF'],rank:212,games:1,scheduled:1,season:[2.3,5.4,.9,.9,1.4,6.9,4.4,1.6,.9,0,1.1],recent:[4.5,8.3,1.5,1.5,2.8,13.3,8.8,2.8,1,0,2.3],seasonPct:[.430,1],recentPct:[.545,1]},
]
export const weekNineVic: WeekNinePlayer[] = [
 {name:'Stephon Castle',nba:'SAS',pos:['PG','SG','SF'],rank:58,games:2,scheduled:2,season:[6.3,14.5,2.9,3.8,2.4,18,5.3,6.9,1.2,.5,2.7],recent:[6.8,16,3.8,5.8,2,19.5,4.2,8.8,1.8,.7,3.7],seasonPct:[.436,.763],recentPct:[.427,.657]},
 {name:'Jaylen Brown',nba:'PHI',pos:['SG','SF','PF'],rank:110,games:2,scheduled:2,season:[7.7,16.1,3.7,5.3,1.6,20.7,5.7,3.3,1.2,.4,2.1],recent:[6,15,3,5.5,.5,15.5,3,2,.5,.5,1],seasonPct:[.481,.695],recentPct:[.400,.545]},
 {name:'Darius Garland',nba:'LAC',pos:['PG'],rank:146,games:2,scheduled:2,season:[7.1,15.1,3,3.6,2.3,19.5,2.1,7,.7,.2,3.8],recent:[7.8,15.8,1.4,2.2,1.8,18.8,2.2,8,1,0,3.4],seasonPct:[.468,.845],recentPct:[.494,.636]},
 {name:'Ace Bailey',nba:'UTA',pos:['SF','PF'],rank:83,games:2,scheduled:2,season:[5.8,12,1.1,1.5,1.8,14.5,5.4,1.9,1,.9,1.7],recent:[6.2,10.8,1.2,1.8,2.3,15.8,2.7,1.5,.8,.3,1],seasonPct:[.483,.756],recentPct:[.569,.636]},
 {name:'Cameron Johnson',nba:'DEN',pos:['SF','PF'],rank:123,games:2,scheduled:2,season:[4.3,9.8,1.5,1.8,2,12.1,3.4,2.3,1.3,.2,1.2],recent:[4,8.7,1.5,1.7,2,11.5,3.3,2,1.3,.3,.5],seasonPct:[.443,.814],recentPct:[.462,.900]},
 {name:'Pelle Larsson',nba:'MIA',pos:['SG','SF'],rank:173,games:1,scheduled:2,season:[3.6,7.3,2.7,3.1,1.2,11.2,3.4,3,1,.1,1.9],recent:[4.2,7.7,2.5,3.2,1,11.8,4,2.3,.7,.2,1.8],seasonPct:[.500,.870],recentPct:[.543,.789]},
 {name:'Cameron Boozer',nba:'MEM',pos:['PF','C'],rank:52,games:2,scheduled:2,season:[5.4,12.9,3.8,4.3,1.7,16.2,9,5.1,.8,.8,3],recent:[3,9,5,6,0,11,6,2,0,1,2],seasonPct:[.414,.890],recentPct:[.333,.833]},
 {name:'Kenrich Williams',nba:'OKC',pos:['PF','C'],rank:199,games:2,scheduled:2,season:[3.3,7.1,.7,1.1,1.6,8.9,4,1.5,.7,.3,.4],recent:[3.8,8,1,1.7,1.3,10,3.7,1.8,.5,.2,.5],seasonPct:[.466,.613],recentPct:[.479,.600]},
 {name:"Day'Ron Sharpe",nba:'BKN',pos:['C'],rank:48,games:2,scheduled:2,season:[3.5,6.3,1.8,2.4,.3,9.1,8,3.9,1.2,1.2,1.6],recent:[2.8,5.8,2.2,3,.3,8.2,9.8,3.3,1.3,1.2,1.2],seasonPct:[.554,.742],recentPct:[.486,.722]},
 {name:'Donovan Mitchell',nba:'CLE',pos:['PG','SG'],rank:21,games:1,scheduled:1,season:[9,18.7,4.4,5.4,2.6,25.1,4.3,5.2,1.6,.4,2.8],recent:[8.9,18.4,3.6,4.1,3.1,24.4,3.9,5,1.6,0,2.6],seasonPct:[.484,.810],recentPct:[.481,.862]},
 {name:'Kevin Porter Jr.',nba:'ORL',pos:['PG','SG'],rank:252,games:1,scheduled:2,season:[3.2,8,3.4,4,.9,10.8,3.6,2.2,.9,0,1.8],recent:[3.9,9,4.3,4.9,1.1,13.1,3.3,2.1,1.1,0,2.1],seasonPct:[.403,.861],recentPct:[.429,.882]},
 {name:'Kevin Huerter',nba:'DET',pos:['SG','SF'],rank:163,games:2,scheduled:2,season:[4,8.8,.9,1.1,1.4,10.1,3,3.1,.9,.7,1.6],recent:[4.6,8.9,.4,.4,1.4,11,2.7,3.6,1.1,.4,2],seasonPct:[.451,.750],recentPct:[.516,1]},
 {name:'Kyle Kuzma',nba:'MIL',pos:['SF','PF'],rank:263,games:0,scheduled:1,season:[4.7,10.6,1.5,2.9,1.7,12.7,4.9,2.5,.7,.4,1.5],recent:[4,9.7,2.3,5,1,11.3,3.7,3.7,.3,.3,1],seasonPct:[.447,.528],recentPct:[.414,.467]},
 {name:'Luguentz Dort',nba:'ATL',pos:['SG','SF'],rank:213,games:2,scheduled:2,season:[3.2,8.5,1.7,2.2,1.6,9.7,3.2,1.3,1.3,.2,.9],recent:[2.8,9.5,2.3,2.5,1.5,9.3,4.3,1.8,1.5,.3,.8],seasonPct:[.377,.804],recentPct:[.289,.900]},
]
