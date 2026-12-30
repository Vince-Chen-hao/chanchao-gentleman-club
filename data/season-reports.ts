// Completed weekly totals from Yahoo Fantasy Basketball, league 16495, 2026–27.
const weekOneMatchups = [
  { left: '阿肥加班幹大事', leftScore: 5, right: 'Gyuumao', rightScore: 3 },
  { left: '字母主委', leftScore: 5, right: '台北胯下大暖流艦隊', rightScore: 4 },
  { left: '浪子踢球', leftScore: 6, right: '傻逼維特向前衝', rightScore: 3 },
  { left: '卡店老闆的斑馬PSA10', leftScore: 7, right: '尬電鮪魚', rightScore: 2 },
  { left: '哈利吸K', leftScore: 5, right: 'Wintersoldier', rightScore: 4 },
  { left: 'ALOMAR', leftScore: 2, right: 'Wei Too Strong', rightScore: 7 },
  { left: '蟻人雄兵', leftScore: 7, right: '80年次男性', rightScore: 2 },
]
const weekTwoMatchups = [
  { left: '阿肥加班幹大事', leftScore: 6, right: '浪子踢球', rightScore: 3 },
  { left: '字母主委', leftScore: 4, right: '卡店老闆的斑馬PSA10', rightScore: 5 },
  { left: '傻逼維特向前衝', leftScore: 5, right: '哈利吸K', rightScore: 4 },
  { left: 'Gyuumao', leftScore: 5, right: '尬電鮪魚', rightScore: 4 },
  { left: 'ALOMAR', leftScore: 7, right: '台北胯下大暖流艦隊', rightScore: 2 },
  { left: 'Wei Too Strong', leftScore: 7, right: '蟻人快歸來', rightScore: 2 },
  { left: 'Wintersoldier', leftScore: 3, right: '80年次男性', rightScore: 5 },
]
const weekThreeMatchups = [
  { left: '阿肥加班幹大事', leftScore: 8, right: '哈利吸K', rightScore: 1 },
  { left: '字母主委', leftScore: 5, right: 'Gyuumao', rightScore: 4 },
  { left: '浪子踢球', leftScore: 2, right: '尬電鮪魚', rightScore: 7 },
  { left: '傻逼維特向前衝', leftScore: 5, right: '80年次男性屬羊', rightScore: 4 },
  { left: '卡店老闆的斑馬PSA10', leftScore: 7, right: '台北胯下大暖流艦隊', rightScore: 2 },
  { left: 'ALOMAR', leftScore: 5, right: '螞蟻雄兵閃身步絕地大反擊', rightScore: 4 },
  { left: 'Wei Too Strong', leftScore: 4, right: 'Wintersoldier', rightScore: 5 },
]
const weekFourMatchups = [
  { left: '阿肥加班幹大事', leftScore: 6, right: '80年次男性屬羊', rightScore: 3 },
  { left: '字母主委', leftScore: 5, right: '浪子踢球', rightScore: 4 },
  { left: '傻逼維特向前衝', leftScore: 3, right: 'Wei Too Strong', rightScore: 6 },
  { left: 'Gyuumao', leftScore: 5, right: '卡店老闆的斑馬PSA10', rightScore: 4 },
  { left: '哈利吸K', leftScore: 6, right: '尬電鮪魚', rightScore: 3 },
  { left: 'ALOMAR', leftScore: 8, right: 'Wintersoldier', rightScore: 1 },
  { left: '螞蟻雄兵閃身步絕地大反擊', leftScore: 4, right: '台北胯下大暖流艦隊', rightScore: 5 },
]
const weekFiveMatchups = [
  { left: '阿肥加班幹大事', leftScore: 6, right: 'Wei Too Strong', rightScore: 3 },
  { left: '字母主委', leftScore: 4, right: '哈利吸K', rightScore: 5 },
  { left: '浪子踢球', leftScore: 3, right: '卡店老闆的斑馬PSA10', rightScore: 6 },
  { left: '傻逼維特向前衝', leftScore: 4, right: 'ALOMAR', rightScore: 5 },
  { left: 'Gyuumao', leftScore: 4, right: '台北胯下大暖流艦隊', rightScore: 5 },
  { left: '螞蟻雄兵閃身步絕地大反擊', leftScore: 4, right: 'Wintersoldier', rightScore: 5 },
  { left: '80年次男性', leftScore: 2, right: '尬電鮪魚', rightScore: 7 },
]
const weekSixMatchups = [
  { left: '阿肥加班幹大事', leftScore: 4, right: 'ALOMAR', rightScore: 5 },
  { left: '字母主委', leftScore: 5, right: '80年次男性', rightScore: 4 },
  { left: '浪子踢球', leftScore: 6, right: 'Gyuumao', rightScore: 3 },
  { left: '傻逼維特向前衝', leftScore: 7, right: '螞蟻雄兵閃身步絕地大反擊', rightScore: 2 },
  { left: '卡店老闆的斑馬PSA10', leftScore: 5, right: '哈利吸K', rightScore: 4 },
  { left: 'Wei Too Strong', leftScore: 2, right: '尬電鮪魚', rightScore: 7 },
  { left: 'Wintersoldier', leftScore: 5, right: '台北胯下大暖流艦隊', rightScore: 4 },
]
const weekSevenMatchups = [
  { left: '阿肥加班幹大事', leftScore: 4, right: '螞蟻雄兵閃身步絕地大反擊', rightScore: 4 },
  { left: '字母主委', leftScore: 4, right: '好吐魯斯', rightScore: 5 },
  { left: '浪子踢球', leftScore: 2, right: '台北胯下大暖流艦隊', rightScore: 6 },
  { left: '傻逼維特向前衝', leftScore: 3, right: 'Wintersoldier', rightScore: 5 },
  { left: 'Gyuumao', leftScore: 5, right: '哈利吸K', rightScore: 4 },
  { left: '卡店老闆的斑馬PSA10', leftScore: 4, right: '80年次男性', rightScore: 5 },
  { left: 'ALOMAR', leftScore: 4, right: '尬電鮪魚', rightScore: 5 },
]
// Yahoo shows Week 8 as in progress despite all seven matchups having zero remaining games.
const weekEightMatchups = [
  { left: '阿肥加班幹大事', leftScore: 6, right: 'Wintersoldier', rightScore: 3 },
  { left: '字母主委', leftScore: 6, right: 'ALOMAR', rightScore: 3 },
  { left: '浪子踢球', leftScore: 4, right: '哈利吸K', rightScore: 5 },
  { left: '傻逼維特向前衝', leftScore: 2, right: '台北胯下大暖流艦隊', rightScore: 7 },
  { left: 'Gyuumao', leftScore: 3, right: '80年次男性', rightScore: 6 },
  { left: '卡店老闆的斑馬PSA10', leftScore: 3, right: '好吐魯斯', rightScore: 5 },
  { left: '螞蟻雄兵閃身步絕地大反擊', leftScore: 4, right: '尬電鮪魚', rightScore: 4 },
]
const weekNineMatchups = [
  { left:'阿肥加班幹大事', leftScore:7, right:'傻逼維特向前衝', rightScore:2 },
  { left:'字母主委', leftScore:6, right:'螞蟻雄兵閃身步絕地大反擊', rightScore:3 },
  { left:'浪子踢球', leftScore:4, right:'80年次男性', rightScore:5 },
  { left:'Gyuumao', leftScore:4, right:'好吐魯斯', rightScore:5 },
  { left:'卡店老闆的斑馬PSA10', leftScore:7, right:'ALOMAR', rightScore:2 },
  { left:'哈利吸K', leftScore:5, right:'台北胯下大暖流艦隊', rightScore:4 },
  { left:'Wintersoldier', leftScore:3, right:'尬電鮪魚', rightScore:6 },
]

const weekOneTeamStats = [
  { team: '阿肥加班幹大事', gp: 41, fgm: '214/447', ftm: '121/161', stats: ['.479', '.752', '47', '596', '195', '138', '41', '26', '81'] },
  { team: 'Gyuumao', gp: 39, fgm: '193/413', ftm: '108/142', stats: ['.467', '.761', '47', '541', '180', '111', '46', '18', '73'] },
  { team: '字母主委', gp: 39, fgm: '224/422', ftm: '95/127', stats: ['.531', '.748', '50', '593', '214', '133', '34', '27', '69'] },
  { team: '台北胯下大暖流艦隊', gp: 41, fgm: '166/352', ftm: '94/124', stats: ['.472', '.758', '42', '468', '203', '81', '39', '31', '65'] },
  { team: '浪子踢球', gp: 42, fgm: '170/363', ftm: '78/99', stats: ['.468', '.788', '68', '486', '205', '146', '50', '38', '96'] },
  { team: '傻逼維特向前衝', gp: 42, fgm: '229/522', ftm: '100/127', stats: ['.439', '.787', '64', '622', '249', '149', '49', '24', '111'] },
  { team: '卡店老闆的斑馬PSA10', gp: 42, fgm: '205/453', ftm: '98/133', stats: ['.453', '.737', '59', '567', '217', '117', '33', '28', '68'] },
  { team: '尬電鮪魚', gp: 34, fgm: '174/403', ftm: '112/140', stats: ['.432', '.800', '50', '510', '198', '116', '37', '25', '72'] },
  { team: '哈利吸K', gp: 38, fgm: '197/419', ftm: '98/130', stats: ['.470', '.754', '69', '561', '200', '116', '35', '15', '67'] },
  { team: 'Wintersoldier', gp: 41, fgm: '187/424', ftm: '106/135', stats: ['.441', '.785', '63', '543', '167', '104', '39', '25', '50'] },
  { team: 'ALOMAR', gp: 43, fgm: '208/451', ftm: '99/129', stats: ['.461', '.767', '73', '588', '226', '138', '39', '14', '81'] },
  { team: 'Wei Too Strong', gp: 45, fgm: '232/485', ftm: '106/137', stats: ['.478', '.774', '47', '617', '255', '110', '50', '27', '72'] },
  { team: '蟻人雄兵', gp: 41, fgm: '175/380', ftm: '107/125', stats: ['.461', '.856', '47', '504', '154', '93', '41', '23', '68'] },
  { team: '80年次男性', gp: 35, fgm: '164/367', ftm: '103/129', stats: ['.447', '.798', '44', '475', '172', '171', '35', '15', '74'] },
]
const weekTwoTeamStats = [
  { team: '阿肥加班幹大事', gp: 48, fgm: '234/528', ftm: '128/164', stats: ['.443', '.780', '71', '667', '252', '185', '43', '29', '93'] },
  { team: '浪子踢球', gp: 48, fgm: '192/452', ftm: '97/117', stats: ['.425', '.829', '65', '546', '247', '146', '50', '41', '109'] },
  { team: '字母主委', gp: 46, fgm: '213/441', ftm: '66/96', stats: ['.483', '.688', '49', '541', '224', '158', '43', '22', '77'] },
  { team: '卡店老闆的斑馬PSA10', gp: 47, fgm: '278/579', ftm: '126/160', stats: ['.480', '.787', '85', '767', '258', '135', '36', '31', '82'] },
  { team: '傻逼維特向前衝', gp: 39, fgm: '226/464', ftm: '119/136', stats: ['.487', '.875', '63', '634', '216', '147', '39', '26', '87'] },
  { team: '哈利吸K', gp: 46, fgm: '215/490', ftm: '115/147', stats: ['.439', '.782', '81', '626', '268', '135', '49', '30', '88'] },
  { team: 'Gyuumao', gp: 46, fgm: '246/496', ftm: '106/130', stats: ['.496', '.815', '79', '677', '240', '148', '49', '24', '76'] },
  { team: '尬電鮪魚', gp: 43, fgm: '234/491', ftm: '107/145', stats: ['.477', '.738', '87', '662', '278', '151', '39', '38', '81'] },
  { team: 'ALOMAR', gp: 45, fgm: '211/449', ftm: '90/108', stats: ['.470', '.833', '76', '588', '214', '147', '41', '23', '78'] },
  { team: '台北胯下大暖流艦隊', gp: 37, fgm: '172/336', ftm: '84/101', stats: ['.512', '.832', '58', '486', '180', '77', '30', '19', '61'] },
  { team: 'Wei Too Strong', gp: 45, fgm: '206/458', ftm: '82/106', stats: ['.450', '.774', '63', '557', '213', '127', '47', '13', '45'] },
  { team: '蟻人快歸來', gp: 45, fgm: '192/410', ftm: '74/106', stats: ['.468', '.698', '55', '513', '155', '102', '36', '22', '70'] },
  { team: 'Wintersoldier', gp: 48, fgm: '235/514', ftm: '108/134', stats: ['.457', '.806', '88', '666', '181', '127', '37', '20', '80'] },
  { team: '80年次男性', gp: 51, fgm: '229/525', ftm: '177/213', stats: ['.436', '.831', '67', '702', '241', '201', '40', '20', '97'] },
]
const weekThreeTeamStats = [
  { team: '阿肥加班幹大事', gp: 48, fgm: '236/510', ftm: '144/195', stats: ['.463', '.738', '68', '684', '233', '159', '38', '21', '73'] },
  { team: '哈利吸K', gp: 47, fgm: '186/427', ftm: '88/125', stats: ['.436', '.704', '72', '532', '214', '145', '34', '20', '76'] },
  { team: '字母主委', gp: 46, fgm: '255/538', ftm: '110/145', stats: ['.474', '.759', '66', '686', '251', '182', '43', '39', '96'] },
  { team: 'Gyuumao', gp: 49, fgm: '230/548', ftm: '139/176', stats: ['.420', '.790', '63', '662', '277', '177', '53', '20', '81'] },
  { team: '浪子踢球', gp: 47, fgm: '183/421', ftm: '79/100', stats: ['.435', '.790', '69', '514', '225', '137', '54', '36', '83'] },
  { team: '尬電鮪魚', gp: 45, fgm: '235/498', ftm: '119/146', stats: ['.472', '.815', '78', '667', '246', '140', '40', '30', '76'] },
  { team: '傻逼維特向前衝', gp: 45, fgm: '245/536', ftm: '116/159', stats: ['.457', '.730', '70', '676', '245', '180', '40', '19', '94'] },
  { team: '80年次男性屬羊', gp: 46, fgm: '212/475', ftm: '125/155', stats: ['.446', '.806', '66', '615', '237', '186', '44', '23', '95'] },
  { team: '卡店老闆的斑馬PSA10', gp: 52, fgm: '258/547', ftm: '148/186', stats: ['.472', '.796', '65', '729', '287', '162', '46', '50', '91'] },
  { team: '台北胯下大暖流艦隊', gp: 46, fgm: '190/365', ftm: '88/114', stats: ['.521', '.772', '53', '521', '222', '77', '28', '33', '62'] },
  { team: 'ALOMAR', gp: 42, fgm: '256/551', ftm: '117/145', stats: ['.465', '.807', '87', '716', '203', '148', '42', '26', '89'] },
  { team: '螞蟻雄兵閃身步絕地大反擊', gp: 45, fgm: '216/448', ftm: '130/153', stats: ['.482', '.850', '51', '613', '211', '109', '35', '14', '54'] },
  { team: 'Wei Too Strong', gp: 48, fgm: '195/411', ftm: '86/103', stats: ['.474', '.835', '52', '528', '230', '146', '49', '18', '67'] },
  { team: 'Wintersoldier', gp: 48, fgm: '256/597', ftm: '149/185', stats: ['.429', '.805', '96', '757', '234', '157', '36', '26', '92'] },
]
const weekFourTeamStats = [
  { team: '字母主委', gp: 46, fgm: '248/473', ftm: '113/158', stats: ['.524', '.715', '58', '667', '267', '159', '30', '42', '78'] },
  { team: '浪子踢球', gp: 47, fgm: '200/444', ftm: '110/125', stats: ['.450', '.880', '91', '601', '232', '138', '40', '35', '73'] },
  { team: '阿肥加班幹大事', gp: 50, fgm: '291/584', ftm: '104/134', stats: ['.498', '.776', '77', '763', '241', '176', '48', '21', '70'] },
  { team: '傻逼維特向前衝', gp: 47, fgm: '257/550', ftm: '108/139', stats: ['.467', '.777', '75', '697', '239', '160', '44', '27', '94'] },
  { team: 'Gyuumao', gp: 50, fgm: '265/575', ftm: '119/143', stats: ['.461', '.832', '91', '740', '263', '170', '43', '20', '91'] },
  { team: '卡店老闆的斑馬PSA10', gp: 50, fgm: '265/578', ftm: '137/168', stats: ['.458', '.815', '88', '755', '256', '166', '49', '38', '78'] },
  { team: '哈利吸K', gp: 48, fgm: '204/471', ftm: '142/170', stats: ['.433', '.835', '83', '633', '178', '170', '47', '22', '82'] },
  { team: 'ALOMAR', gp: 46, fgm: '254/540', ftm: '106/138', stats: ['.470', '.768', '105', '719', '231', '166', '42', '39', '87'] },
  { team: 'Wei Too Strong', gp: 50, fgm: '213/440', ftm: '98/123', stats: ['.484', '.797', '55', '579', '261', '163', '52', '23', '56'] },
  { team: '螞蟻雄兵閃身步絕地大反擊', gp: 46, fgm: '167/361', ftm: '88/107', stats: ['.463', '.822', '40', '462', '140', '107', '32', '18', '48'] },
  { team: 'Wintersoldier', gp: 50, fgm: '233/515', ftm: '124/149', stats: ['.452', '.832', '67', '657', '206', '131', '40', '29', '90'] },
  { team: '台北胯下大暖流艦隊', gp: 52, fgm: '195/383', ftm: '86/114', stats: ['.509', '.754', '67', '543', '248', '104', '27', '31', '59'] },
  { team: '80年次男性屬羊', gp: 50, fgm: '243/528', ftm: '167/195', stats: ['.460', '.856', '82', '735', '227', '197', '41', '19', '84'] },
  { team: '尬電鮪魚', gp: 44, fgm: '230/482', ftm: '93/119', stats: ['.477', '.782', '75', '628', '226', '124', '43', '33', '90'] },
]
const weekFiveTeamStats = [
  { team: '字母主委', gp: 48, fgm: '210/416', ftm: '93/117', stats: ['.505', '.795', '62', '575', '219', '135', '40', '38', '74'] },
  { team: '哈利吸K', gp: 50, fgm: '244/557', ftm: '92/129', stats: ['.438', '.713', '95', '675', '248', '152', '49', '26', '97'] },
  { team: '浪子踢球', gp: 50, fgm: '184/411', ftm: '47/66', stats: ['.448', '.712', '55', '470', '263', '159', '52', '30', '81'] },
  { team: '卡店老闆的斑馬PSA10', gp: 53, fgm: '302/641', ftm: '123/153', stats: ['.471', '.804', '84', '811', '292', '169', '44', '23', '94'] },
  { team: '傻逼維特向前衝', gp: 45, fgm: '220/461', ftm: '104/130', stats: ['.477', '.800', '67', '611', '179', '147', '44', '20', '84'] },
  { team: 'ALOMAR', gp: 46, fgm: '231/522', ftm: '106/141', stats: ['.443', '.752', '72', '640', '250', '176', '43', '22', '90'] },
  { team: '阿肥加班幹大事', gp: 45, fgm: '234/467', ftm: '101/124', stats: ['.501', '.815', '69', '638', '242', '160', '37', '22', '88'] },
  { team: 'Wei Too Strong', gp: 49, fgm: '192/401', ftm: '88/109', stats: ['.479', '.807', '59', '531', '214', '134', '59', '25', '68'] },
  { team: 'Gyuumao', gp: 41, fgm: '222/500', ftm: '100/142', stats: ['.444', '.704', '84', '628', '208', '168', '33', '16', '76'] },
  { team: '台北胯下大暖流艦隊', gp: 50, fgm: '198/375', ftm: '73/104', stats: ['.528', '.702', '45', '514', '230', '110', '44', '21', '61'] },
  { team: '螞蟻雄兵閃身步絕地大反擊', gp: 45, fgm: '195/388', ftm: '106/131', stats: ['.503', '.809', '46', '542', '206', '116', '39', '23', '51'] },
  { team: 'Wintersoldier', gp: 48, fgm: '273/550', ftm: '114/143', stats: ['.496', '.797', '90', '752', '221', '128', '29', '24', '90'] },
  { team: '80年次男性', gp: 48, fgm: '254/557', ftm: '140/180', stats: ['.456', '.778', '93', '741', '246', '226', '57', '24', '97'] },
  { team: '尬電鮪魚', gp: 52, fgm: '301/615', ftm: '117/145', stats: ['.489', '.807', '115', '834', '280', '174', '47', '28', '95'] },
]
const weekSixTeamStats = [
  { team: '阿肥加班幹大事', gp: 50, fgm: '248/512', ftm: '101/124', stats: ['.484', '.815', '78', '675', '231', '158', '49', '12', '93'] },
  { team: 'ALOMAR', gp: 48, fgm: '267/620', ftm: '129/154', stats: ['.431', '.838', '85', '748', '229', '182', '45', '24', '100'] },
  { team: '字母主委', gp: 46, fgm: '214/448', ftm: '100/135', stats: ['.478', '.741', '53', '581', '267', '147', '45', '27', '79'] },
  { team: '80年次男性', gp: 44, fgm: '244/545', ftm: '156/191', stats: ['.448', '.817', '75', '719', '227', '169', '41', '22', '89'] },
  { team: '浪子踢球', gp: 50, fgm: '179/347', ftm: '53/67', stats: ['.516', '.791', '72', '483', '238', '104', '39', '42', '57'] },
  { team: 'Gyuumao', gp: 44, fgm: '231/534', ftm: '101/140', stats: ['.433', '.721', '63', '626', '254', '180', '33', '15', '69'] },
  { team: '傻逼維特向前衝', gp: 46, fgm: '268/552', ftm: '103/126', stats: ['.486', '.817', '74', '713', '177', '184', '44', '31', '79'] },
  { team: '螞蟻雄兵閃身步絕地大反擊', gp: 46, fgm: '149/336', ftm: '61/83', stats: ['.443', '.735', '44', '403', '192', '102', '29', '19', '64'] },
  { team: '卡店老闆的斑馬PSA10', gp: 47, fgm: '241/515', ftm: '102/135', stats: ['.468', '.756', '70', '654', '206', '118', '46', '27', '84'] },
  { team: '哈利吸K', gp: 48, fgm: '223/500', ftm: '83/122', stats: ['.446', '.680', '73', '602', '232', '159', '37', '30', '85'] },
  { team: 'Wei Too Strong', gp: 45, fgm: '197/395', ftm: '78/101', stats: ['.499', '.772', '58', '530', '214', '143', '42', '15', '59'] },
  { team: '尬電鮪魚', gp: 46, fgm: '238/523', ftm: '131/149', stats: ['.455', '.879', '97', '704', '250', '153', '40', '32', '55'] },
  { team: 'Wintersoldier', gp: 43, fgm: '221/489', ftm: '108/140', stats: ['.452', '.771', '60', '610', '205', '111', '44', '25', '69'] },
  { team: '台北胯下大暖流艦隊', gp: 46, fgm: '140/303', ftm: '53/74', stats: ['.462', '.716', '34', '367', '209', '89', '31', '27', '47'] },
]

const weekSevenTeamStats = [
  { team: '阿肥加班幹大事', gp: 65, fgm: '333/720', ftm: '146/194', stats: ['.463', '.753', '98', '910', '350', '218', '67', '41', '133'] },
  { team: '螞蟻雄兵閃身步絕地大反擊', gp: 63, fgm: '331/658', ftm: '148/189', stats: ['.503', '.783', '99', '909', '272', '173', '51', '41', '106'] },
  { team: '字母主委', gp: 71, fgm: '328/648', ftm: '107/153', stats: ['.506', '.699', '68', '831', '386', '246', '64', '43', '123'] },
  { team: '好吐魯斯', gp: 73, fgm: '286/618', ftm: '154/204', stats: ['.463', '.755', '59', '785', '398', '215', '80', '48', '98'] },
  { team: '浪子踢球', gp: 68, fgm: '226/511', ftm: '88/129', stats: ['.442', '.682', '81', '621', '302', '111', '64', '36', '71'] },
  { team: '台北胯下大暖流艦隊', gp: 69, fgm: '283/568', ftm: '154/196', stats: ['.498', '.786', '81', '801', '341', '131', '49', '39', '93'] },
  { team: '傻逼維特向前衝', gp: 71, fgm: '379/793', ftm: '173/214', stats: ['.478', '.808', '79', '1010', '317', '220', '79', '38', '115'] },
  { team: 'Wintersoldier', gp: 70, fgm: '328/768', ftm: '200/241', stats: ['.427', '.830', '92', '948', '354', '220', '56', '49', '89'] },
  { team: 'Gyuumao', gp: 68, fgm: '361/771', ftm: '145/187', stats: ['.468', '.775', '114', '981', '361', '239', '73', '31', '120'] },
  { team: '哈利吸K', gp: 70, fgm: '346/750', ftm: '160/213', stats: ['.461', '.751', '154', '1006', '324', '233', '55', '42', '110'] },
  { team: '卡店老闆的斑馬PSA10', gp: 72, fgm: '359/762', ftm: '206/248', stats: ['.471', '.831', '113', '1037', '254', '223', '70', '32', '132'] },
  { team: '80年次男性', gp: 70, fgm: '365/820', ftm: '193/239', stats: ['.445', '.808', '155', '1078', '341', '331', '58', '34', '159'] },
  { team: 'ALOMAR', gp: 70, fgm: '368/857', ftm: '204/248', stats: ['.429', '.823', '127', '1067', '335', '248', '58', '35', '151'] },
  { team: '尬電鮪魚', gp: 69, fgm: '360/711', ftm: '118/145', stats: ['.506', '.814', '137', '975', '351', '220', '56', '40', '111'] },
]

// Yahoo matchup totals captured 2026-12-21 Taipei; subject to stat corrections.
const weekEightTeamStats = [
  { team:'阿肥加班幹大事', gp:54, fgm:'294/618', ftm:'170/234', stats:['.476','.726','77','835','298','172','44','33','114'] },
  { team:'Wintersoldier', gp:47, fgm:'217/530', ftm:'127/152', stats:['.409','.836','88','649','220','122','41','30','84'] },
  { team:'字母主委', gp:48, fgm:'224/428', ftm:'84/118', stats:['.523','.712','42','574','273','178','51','41','84'] },
  { team:'ALOMAR', gp:49, fgm:'287/575', ftm:'95/119', stats:['.499','.798','98','767','214','164','43','12','102'] },
  { team:'浪子踢球', gp:48, fgm:'195/438', ftm:'65/80', stats:['.445','.812','58','513','198','98','44','21','59'] },
  { team:'哈利吸K', gp:50, fgm:'217/504', ftm:'99/124', stats:['.431','.798','86','619','219','147','37','24','60'] },
  { team:'傻逼維特向前衝', gp:48, fgm:'217/485', ftm:'121/155', stats:['.447','.781','57','612','212','180','49','17','72'] },
  { team:'台北胯下大暖流艦隊', gp:52, fgm:'219/398', ftm:'121/151', stats:['.550','.801','61','620','266','130','30','33','55'] },
  { team:'Gyuumao', gp:51, fgm:'259/559', ftm:'128/159', stats:['.463','.805','77','723','280','197','39','38','80'] },
  { team:'80年次男性', gp:53, fgm:'312/651', ftm:'196/232', stats:['.479','.845','117','937','259','215','48','19','118'] },
  { team:'卡店老闆的斑馬PSA10', gp:50, fgm:'250/549', ftm:'111/148', stats:['.455','.750','76','687','206','153','24','34','98'] },
  { team:'好吐魯斯', gp:49, fgm:'185/377', ftm:'99/132', stats:['.491','.750','58','527','258','159','65','23','75'] },
  { team:'螞蟻雄兵閃身步絕地大反擊', gp:50, fgm:'255/553', ftm:'157/186', stats:['.461','.844','86','753','217','140','39','15','89'] },
  { team:'尬電鮪魚', gp:52, fgm:'233/541', ftm:'110/135', stats:['.431','.815','90','666','245','140','50','32','92'] },
]

// Yahoo Week 9 final results, checked 2026-12-30 Taipei.
const weekNineTeamStats = [
  { team:'阿肥加班幹大事', gp:48, fgm:'234/534', ftm:'126/166', stats:['.438','.759','65','659','280','189','48','19','80'] },
  { team:'傻逼維特向前衝', gp:48, fgm:'202/428', ftm:'95/128', stats:['.472','.742','61','560','182','129','38','15','73'] },
  { team:'字母主委', gp:46, fgm:'220/439', ftm:'68/103', stats:['.501','.660','50','558','256','140','58','37','69'] },
  { team:'螞蟻雄兵閃身步絕地大反擊', gp:51, fgm:'177/412', ftm:'94/113', stats:['.430','.832','62','510','163','146','41','18','81'] },
  { team:'浪子踢球', gp:47, fgm:'207/388', ftm:'54/83', stats:['.534','.651','57','525','235','115','43','30','68'] },
  { team:'80年次男性', gp:46, fgm:'238/551', ftm:'141/171', stats:['.432','.825','88','705','178','198','49','20','111'] },
  { team:'Gyuumao', gp:41, fgm:'207/498', ftm:'152/186', stats:['.416','.817','62','628','239','155','30','27','82'] },
  { team:'好吐魯斯', gp:46, fgm:'196/408', ftm:'68/81', stats:['.480','.840','67','527','219','121','47','22','61'] },
  { team:'卡店老闆的斑馬PSA10', gp:48, fgm:'263/581', ftm:'139/184', stats:['.453','.755','78','743','279','172','37','25','73'] },
  { team:'ALOMAR', gp:45, fgm:'202/481', ftm:'111/139', stats:['.420','.799','75','590','183','132','38','19','75'] },
  { team:'哈利吸K', gp:48, fgm:'244/526', ftm:'146/187', stats:['.464','.781','93','727','273','161','45','24','101'] },
  { team:'台北胯下大暖流艦隊', gp:46, fgm:'214/426', ftm:'124/148', stats:['.502','.838','65','617','253','109','35','33','73'] },
  { team:'Wintersoldier', gp:44, fgm:'215/464', ftm:'121/145', stats:['.463','.834','59','610','190','125','42','44','69'] },
  { team:'尬電鮪魚', gp:48, fgm:'243/518', ftm:'101/133', stats:['.469','.759','78','665','219','159','44','31','84'] },
]

export const currentWeekData = {
  '1': {
    label: 'WEEK 1 · FINAL', title: '開幕週結算，先記一筆', detail: '10/20–10/25 · 九項分類 · 14 隊完成首週交手', caption: 'WEEK 1 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekOneTeamStats, matchups: weekOneMatchups,
  },
  '2': {
    label: 'WEEK 2 · FINAL', title: '第二週結算，排名落袋', detail: '10/26–11/01 · 九項分類 · 14 隊完成第二週交手', caption: 'WEEK 2 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekTwoTeamStats, matchups: weekTwoMatchups,
  },
  '3': {
    label: 'WEEK 3 · FINAL', title: '第三週結算，戰績入帳', detail: '11/02–11/08 · 九項分類 · 14 隊完成第三週交手', caption: 'WEEK 3 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekThreeTeamStats, matchups: weekThreeMatchups,
  },
  '4': {
    label: 'WEEK 4 · FINAL', title: '第四週結算，數據定案', detail: '11/09–11/15 · 九項分類 · 14 隊完成第四週交手', caption: 'WEEK 4 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekFourTeamStats, matchups: weekFourMatchups,
  },
  '5': {
    label: 'WEEK 5 · FINAL', title: '第五週結算，戰績入帳', detail: '11/16–11/22 · 九項分類 · 14 隊完成第五週交手', caption: 'WEEK 5 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekFiveTeamStats, matchups: weekFiveMatchups,
  },
  '6': {
    label: 'WEEK 6 · FINAL', title: '第六週戰報，四場對決只差一項', detail: '11/23–11/29 · 九項分類 · 14 隊完賽', caption: 'WEEK 6 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekSixTeamStats, matchups: weekSixMatchups,
  },
  '7': {
    label: 'WEEK 7 · FINAL', title: '第七週結算，兩週賽程落幕', detail: '11/30–12/13 · 九項分類 · 14 隊完賽', caption: 'WEEK 7 · 2026–27 TEAM STATS', status: '完賽數據',
    stats: weekSevenTeamStats, matchups: weekSevenMatchups,
  },
  '8': {
    label: 'WEEK 8 · PROVISIONAL', title: '第八週完賽，戰報更新', detail: '12/14–12/20 · 九項分類 · Yahoo 尚待結算與數據修正', caption: 'WEEK 8 · 2026–27 TEAM STATS', status: '完賽暫定數據',
    stats: weekEightTeamStats, matchups: weekEightMatchups,
  },
  '9': {
    label: 'WEEK 9 · FINAL', title: '第九週結算，戰報更新', detail: '12/21–12/27 · 九項分類 · 14 隊完賽', caption: 'WEEK 9 · 2026–27 TEAM STATS', status: '最終結果',
    stats: weekNineTeamStats, matchups: weekNineMatchups,
  },
} as const
export const currentWeeks = Object.keys(currentWeekData) as (keyof typeof currentWeekData)[]
export const latestCurrentWeek = currentWeeks[currentWeeks.length - 1]!

const teamAliases: Record<string, string> = {
  '蟻人雄兵': '螞蟻雄兵閃身步絕地大反擊',
  '蟻人快歸來': '螞蟻雄兵閃身步絕地大反擊',
  '80年次男性': '80年次男性屬羊',
  '好吐魯斯': 'Wei Too Strong',
}

export const canonicalTeam = (name: string) => teamAliases[name] ?? name
