const importedCostumes = [
  ['LNG-0105','藏青色內衣套裝・薄紗長筒絲襪'],['LNG-0106','黑色內衣套裝・蕾絲腰帶'],['LNG-0107','象牙白內衣套裝・黑色絲絨蝴蝶結'],['LNG-0108','紫色內衣套裝・蕾絲飾邊'],['LNG-0109','象牙白內衣套裝・蕾絲長筒絲襪'],['LNG-0110','酒紅色內衣套裝・絲絨蕾絲腰帶'],['LNG-0111','藏青色內衣套裝・緞面蕾絲腰帶'],['LNG-0112','紅色內衣套裝・蕾絲碎花腰帶'],['LNG-0113','橄欖綠內衣套裝・長筒絲襪'],['LNG-0114','薰衣草紫內衣套裝・蕾絲長筒絲襪'],['LNG-0115','黑色內衣套裝・蕾絲長筒絲襪'],['LNG-0116','內衣套裝・蕾絲長筒絲襪・項鏈'],['LNG-0117','白色內衣套裝・蕾絲腰帶'],['LNG-0120','內衣套裝・薄紗長筒絲襪'],['LNG-0121','內衣套裝・緞面蕾絲長筒絲襪'],['LNG-0122','黑色內衣套裝・網紗長筒絲襪'],['LNG-0123','內衣套裝・緞面飾邊・金色項鏈'],['LNG-0124','粉色內衣套裝・緞面蕾絲'],['LNG-0125','薄荷綠內衣套裝・蕾絲長筒絲襪'],['LNG-0126','紫色內衣套裝・網紗飾邊'],
  ['SXY-0001','粉色針織高領迷你洋裝'],['SXY-0002','白色緞面迷你洋裝・手套'],['SXY-0004','黑紅半身裙・靴子'],['SXY-0005','迷你洋裝・束腰胸衣・蕾絲短襪'],['SXY-0006','白色迷你洋裝・紅色長筒絲襪'],['SXY-0007','紅色絲絨束腰迷你洋裝'],['SXY-0009','黑色洋裝・紅色蝴蝶結・白色圍裙'],['SXY-0010','迷你洋裝・白色荷葉邊圍裙'],['SXY-0012','象牙白絲絨束腰迷你洋裝'],['SXY-0013','薄荷綠頸鏈・蝴蝶結・迷你裙'],['SXY-0015','黑紅半身裙・靴子 02'],['SXY-0016','象牙白緞面迷你洋裝'],['SXY-0018','米色絲絨束腰迷你洋裝'],['SXY-0019','白色洋裝・黑色長筒絲襪'],['SXY-0020','薰衣草紫迷你洋裝・束腰胸衣'],['SXY-0021','白色頸鏈・蝴蝶結・迷你裙'],['SXY-0022','薰衣草紫束腰迷你洋裝'],['SXY-0023','米色絲絨迷你洋裝・手套'],['SXY-0025','白色迷你洋裝・紅色長筒絲襪 02'],['SXY-0026','藏青色針織高領迷你洋裝'],['SXY-0027','黑色針織高領洋裝'],['SXY-0028','象牙白絲絨束腰迷你洋裝 02'],['SXY-0029','象牙白束腰迷你洋裝・荷葉邊'],['SXY-0030','白色緞面迷你洋裝・手套 02'],['SXY-0031','薄荷綠頸鏈・蝴蝶結・迷你裙 02'],
].map(([id, name]) => ({ id: 'costume-ref-' + id, file: 'costume-ref-' + id + '.webp', name, detail: id.startsWith('LNG-') ? '穿上這套內衣睡衣參考穿搭，保留完整服裝細節、絲襪與鞋履配件' : '穿上這套性感穿搭參考服裝，保留完整洋裝、裙裝與配件細節' , tags: id.startsWith('LNG-') ? ['內衣','睡衣'] : ['性感','穿搭'] }));

const importedSummerCostumes = [{"id":"summer-SUM-0162","file":"summer-costume-SUM-0162.webp","name":"白色衬衫・黑色短裤・短袜・连裤袜・乐福鞋・迷你包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0163","file":"summer-costume-SUM-0163.webp","name":"棕色针织吊带中长连衣裙・黑色衬衫夹克・凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0164","file":"summer-costume-SUM-0164.webp","name":"蓝色衬衫裙・黑色凉鞋・皮质托特包・墨镜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0165","file":"summer-costume-SUM-0165.webp","name":"象牙白黑色中长半身裙・凉鞋・迷你・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0166","file":"summer-costume-SUM-0166.webp","name":"灰色针织迷你连衣裙・白色开衫・黑色连裤袜・凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0167","file":"summer-costume-SUM-0167.webp","name":"缎面吊带中长连衣裙・黑色针织开衫・运动鞋・皮质迷你包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0168","file":"summer-costume-SUM-0168.webp","name":"黑色网纱衬衫・灰色皮质迷你包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0169","file":"summer-costume-SUM-0169.webp","name":"白色女衫・米色长裤・黑色乐福鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0170","file":"summer-costume-SUM-0170.webp","name":"黑色针织衫・牛仔短裤・长筒丝袜・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0171","file":"summer-costume-SUM-0171.webp","name":"棕色衬衫・象牙白吊带衫・黑色凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0172","file":"summer-costume-SUM-0172.webp","name":"白色蕾丝衬衫・黑色长裤・凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0173","file":"summer-costume-SUM-0173.webp","name":"象牙白蕾丝缎面吊带衫・蓝色衬衫・牛仔牛仔裤・黑色运动鞋","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0174","file":"summer-costume-SUM-0174.webp","name":"白色衬衫・黑色百褶短裤・连裤袜・凉鞋・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0175","file":"summer-costume-SUM-0175.webp","name":"黑色针织衫・缎面中长半身裙・皮质包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0176","file":"summer-costume-SUM-0176.webp","name":"藏青色衬衫・黑色缎面长裤・凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0177","file":"summer-costume-SUM-0177.webp","name":"白色衬衫・棕色缎面长裤・黑色凉鞋・皮质包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0178","file":"summer-costume-SUM-0178.webp","name":"棕色白色衬衫・黑色蕾丝吊带衫・牛仔短裤・连裤袜・皮质","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0179","file":"summer-costume-SUM-0179.webp","name":"黑色针织迷你连衣裙・开衫・连裤袜・凉鞋・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0180","file":"summer-costume-SUM-0180.webp","name":"白色黑色针织短裤・连裤袜・靴子・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0181","file":"summer-costume-SUM-0181.webp","name":"黑色吊带迷你连衣裙・白色针织开衫・连裤袜・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0182","file":"summer-costume-SUM-0182.webp","name":"白色针织衫・牛仔迷你半身裙・黑色长筒丝袜・乐福鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0183","file":"summer-costume-SUM-0183.webp","name":"灰色衬衫・牛仔长款半身裙・黑色凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0184","file":"summer-costume-SUM-0184.webp","name":"黑色衬衫・吊带衫・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0186","file":"summer-costume-SUM-0186.webp","name":"灰色针织衫・长款半身裙・黑色皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0187","file":"summer-costume-SUM-0187.webp","name":"黑色针织衫・牛仔迷你半身裙・长筒丝袜・乐福鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0188","file":"summer-costume-SUM-0188.webp","name":"黑色吊带衫・卡其色长裤・腰带・运动鞋・包・银色颈链・墨镜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0189","file":"summer-costume-SUM-0189.webp","name":"黑色开衫・百褶包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0190","file":"summer-costume-SUM-0190.webp","name":"象牙白针织马甲・藏青色百褶雪纺半身裙・黑色皮质迷你包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0191","file":"summer-costume-SUM-0191.webp","name":"棕色连帽卫衣・白色黑色蕾丝短裤・连裤袜・靴子・包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0192","file":"summer-costume-SUM-0192.webp","name":"黑色白色迷你包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0193","file":"summer-costume-SUM-0193.webp","name":"白色针织衫・牛仔中长半身裙・黑色凉鞋・迷你包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0194","file":"summer-costume-SUM-0194.webp","name":"藏青色白色波点吊带中长连衣裙・黑色凉鞋・包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0195","file":"summer-costume-SUM-0195.webp","name":"象牙白针织衫・黑色凉鞋・皮质包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0196","file":"summer-costume-SUM-0196.webp","name":"白色女衫・黑色金色皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0197","file":"summer-costume-SUM-0197.webp","name":"黑色中长半身裙・运动鞋・银色颈链・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0198","file":"summer-costume-SUM-0198.webp","name":"黑色吊带衫・长裤・迷你包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0199","file":"summer-costume-SUM-0199.webp","name":"象牙白网纱针织衫・灰色长款半身裙・黑色凉鞋・皮质・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0200","file":"summer-costume-SUM-0200.webp","name":"象牙白开衫・黑色百褶包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0201","file":"summer-costume-SUM-0201.webp","name":"白色女衫・黑色牛仔牛仔裤・皮质迷你包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0202","file":"summer-costume-SUM-0202.webp","name":"蓝色衬衫・白色灰色麂皮运动鞋・黑色包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0203","file":"summer-costume-SUM-0203.webp","name":"蓝色白色衬衫・象牙白蕾丝吊带衫・牛仔短裤・黑色连裤袜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0204","file":"summer-costume-SUM-0204.webp","name":"黑色针织衫・米色迷你半身裙・长筒丝袜・乐福鞋・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0205","file":"summer-costume-SUM-0205.webp","name":"白色黑色波点衬衫・吊带衫・牛仔牛仔裤・凉鞋・棕色皮质","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0206","file":"summer-costume-SUM-0206.webp","name":"黑色衬衫・绿色缎面中长半身裙・运动鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0207","file":"summer-costume-SUM-0207.webp","name":"白色网纱衬衫・米色黑色皮质迷你包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0208","file":"summer-costume-SUM-0208.webp","name":"黑色缎面吊带中长连衣裙・灰色针织开衫・运动鞋・皮质","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0209","file":"summer-costume-SUM-0209.webp","name":"白色衬衫・卡其色长裤・黑色运动鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0210","file":"summer-costume-SUM-0210.webp","name":"黑色开衫・蓝色牛仔牛仔裤・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0211","file":"summer-costume-SUM-0211.webp","name":"灰色连帽卫衣・黑色蕾丝短裤・连裤袜・靴子・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0212","file":"summer-costume-SUM-0212.webp","name":"黑色牛仔牛仔裤・蝴蝶结・凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0213","file":"summer-costume-SUM-0213.webp","name":"黑色女衫・灰色长裤・乐福鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0214","file":"summer-costume-SUM-0214.webp","name":"灰色针织马甲・黑色百褶雪纺半身裙・皮质迷你包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0215","file":"summer-costume-SUM-0215.webp","name":"黑色卡其色中长半身裙・凉鞋・迷你・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0216","file":"summer-costume-SUM-0216.webp","name":"棕色网纱针织衫・黑色长款半身裙・凉鞋・皮质・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0217","file":"summer-costume-SUM-0217.webp","name":"卡其色黑色凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0218","file":"summer-costume-SUM-0218.webp","name":"白色象牙白中长半身裙・黑色运动鞋・银色颈链・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0219","file":"summer-costume-SUM-0219.webp","name":"黑色白色波点衬衫・吊带衫・牛仔牛仔裤・凉鞋・棕色皮质","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0220","file":"summer-costume-SUM-0220.webp","name":"藏青色女衫・蓝色牛仔牛仔裤・黑色凉鞋・包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0221","file":"summer-costume-SUM-0221.webp","name":"黑色白色衬衫・蓝色牛仔牛仔裤・凉鞋・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0222","file":"summer-costume-SUM-0222.webp","name":"白色衬衫・黑色缎面中长半身裙・运动鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0223","file":"summer-costume-SUM-0223.webp","name":"藏青色针织衫・白色迷你半身裙・黑色长筒丝袜・乐福鞋・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0224","file":"summer-costume-SUM-0224.webp","name":"白色黑色百褶中长半身裙・开衫・凉鞋・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0225","file":"summer-costume-SUM-0225.webp","name":"黑色针织衫・白色凉鞋・皮质托特包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0226","file":"summer-costume-SUM-0226.webp","name":"黑色针织衫・象牙白凉鞋・皮质包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0227","file":"summer-costume-SUM-0227.webp","name":"黑色针织开衫・灰色中长半身裙・皮质包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0228","file":"summer-costume-SUM-0228.webp","name":"黑色蕾丝女衫・牛仔裤・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0229","file":"summer-costume-SUM-0229.webp","name":"灰色女衫・牛仔牛仔裤・黑色皮质迷你包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0230","file":"summer-costume-SUM-0230.webp","name":"黑色凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0231","file":"summer-costume-SUM-0231.webp","name":"灰色连帽卫衣・黑色波点百褶迷你半身裙・连裤袜・运动鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0232","file":"summer-costume-SUM-0232.webp","name":"白色牛仔裤・黑色皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0233","file":"summer-costume-SUM-0233.webp","name":"黑色连衣裙・灰色开衫・凉鞋・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0234","file":"summer-costume-SUM-0234.webp","name":"白色针织衫・黑色长款半身裙・皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0235","file":"summer-costume-SUM-0235.webp","name":"黑色蕾丝衬衫・棕色长裤・凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0236","file":"summer-costume-SUM-0236.webp","name":"蓝色衬衫・米色短裤・黑色短袜・连裤袜・乐福鞋・迷你包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0237","file":"summer-costume-SUM-0237.webp","name":"白色针织衫・牛仔短裤・黑色长筒丝袜・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0238","file":"summer-costume-SUM-0238.webp","name":"白色蕾丝女衫・牛仔裤・黑色凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0239","file":"summer-costume-SUM-0239.webp","name":"蝴蝶结针织衫・白色米色长裤・棕色黑色皮质包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0240","file":"summer-costume-SUM-0240.webp","name":"黑色灰色针织短裤・连裤袜・靴子・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0241","file":"summer-costume-SUM-0241.webp","name":"绿色衬衫・白色长裤・皮质凉鞋・托特包・墨镜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0242","file":"summer-costume-SUM-0242.webp","name":"棕色黑色缎面女衫・凉鞋・皮质包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0243","file":"summer-costume-SUM-0243.webp","name":"黑色针织衫・白色蕾丝半身裙・靴子・皮质包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0244","file":"summer-costume-SUM-0244.webp","name":"黑色白色波点吊带中长连衣裙・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0245","file":"summer-costume-SUM-0245.webp","name":"黑色长款连衣裙・凉鞋・棕色皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0247","file":"summer-costume-SUM-0247.webp","name":"黑色灰色牛仔裤・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0249","file":"summer-costume-SUM-0249.webp","name":"白色黑色衬衫・牛仔牛仔裤・凉鞋・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0250","file":"summer-costume-SUM-0250.webp","name":"棕色长款连衣裙・黑色凉鞋・皮质包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0251","file":"summer-costume-SUM-0251.webp","name":"黑色吊带长款连衣裙・白色开衫・棕色皮质凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0252","file":"summer-costume-SUM-0252.webp","name":"白色针织衫・黑色长款半身裙・凉鞋・皮质托特包・墨镜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0253","file":"summer-costume-SUM-0253.webp","name":"卡其色衬衫裙・黑色凉鞋・皮质托特包・墨镜","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0254","file":"summer-costume-SUM-0254.webp","name":"白色衬衫・黑色牛仔长款半身裙・凉鞋・包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0255","file":"summer-costume-SUM-0255.webp","name":"白色衬衫・牛仔牛仔裤・黑色凉鞋・包・银色颈链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0256","file":"summer-costume-SUM-0256.webp","name":"针织衫・白色衬衫・牛仔牛仔裤・黑色乐福鞋・皮质包・银色饰品","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0257","file":"summer-costume-SUM-0257.webp","name":"黑色针织吊带中长连衣裙・白色衬衫夹克・凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0258","file":"summer-costume-SUM-0258.webp","name":"黑色针织衫・牛仔中长半身裙・凉鞋・迷你包・银色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0260","file":"summer-costume-SUM-0260.webp","name":"棕色吊带长款连衣裙・象牙白开衫・黑色皮质凉鞋・包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0001","file":"summer-costume-SUM-0001.webp","name":"橙色黄色长裤・衬衫・白色运动鞋・迷你包・金色项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0002","file":"summer-costume-SUM-0002.webp","name":"蓝色黑色牛仔短裤・白色短袜・凉鞋・蝴蝶结・包・项链","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0003","file":"summer-costume-SUM-0003.webp","name":"白色蕾丝饰边・藏青色百褶迷你裙裤・衬衫・短袜・凉鞋","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0004","file":"summer-costume-SUM-0004.webp","name":"蓝色开衫・粉色牛仔迷你半身裙・蕾丝短袜・凉鞋・托特包","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]},{"id":"summer-SUM-0005","file":"summer-costume-SUM-0005.webp","name":"橙色白色迷你半身裙・开衫・蕾丝短袜・凉鞋・托特包・礼帽","detail":"夏季穿搭參考服裝，保留完整服裝、色彩與配件細節","tags":["夏季穿搭","參考服裝"]}];

const ref100CostumeIds = 'SPR-0001 SPR-0002 SPR-0003 SPR-0004 SPR-0005 SPR-0006 SPR-0007 SPR-0008 SPR-0009 SPR-0010 SPR-0011 SPR-0013 SPR-0014 SPR-0015 SPR-0016 SPR-0017 SPR-0018 SPR-0020 SPR-0021 SPR-0022 SPR-0023 SPR-0024 SPR-0025 SPR-0026 SPR-0028 SPR-0029 SPR-0030 SPR-0031 SPR-0032 SPR-0034 SPR-0035 SPR-0037 SPR-0038 SPR-0039 SPR-0040 SPR-0041 SPR-0042 SPR-0043 SPR-0044 SPR-0045 SPR-0046 SPR-0048 SPR-0049 SPR-0050 SPR-0051 SPR-0052 SPR-0053 SPR-0055 SPR-0056 SPR-0057 SPR-0058 SPR-0059 SPR-0060 SPR-0061 SPR-0062 SPR-0063 SPR-0064 SPR-0065 SPR-0066 SPR-0067 SPR-0068 SPR-0069 SPR-0070 SPR-0071 SPR-0072 SPR-0073 SPR-0075 SPR-0076 SPR-0077 SPR-0078 SPR-0079 SPR-0080 SPR-0081 SPR-0082 SPR-0083 SPR-0084 SPR-0085 SPR-0086 SPR-0087 SPR-0089 SPR-0090 SPR-0091 SPR-0092 SPR-0094 SPR-0095 SPR-0096 SPR-0097 SPR-0098 SPR-0099 SPR-0100 SPR-0101 SPR-0102 SPR-0103 SPR-0104 SPR-0106 SPR-0108 SPR-0109 SPR-0111 SPR-0112 SPR-0113'.split(' ');
const ref100FaceIds = 'f71f980dde3 f009cba9893 f06fe4f6b36 f15a069b8a3 f29201630d2 f3ef523a678 f4d351992b2 f5c8b24ac02 f66941b6c0a f7d389edb01 fa66e42698e fa709ec65c6 faa41cb8657 fab22650b64 fb223f53ef2 fb5e6f52fec fbeb4f2938f fdb8f2d120d fe28a9d95cc fe51568733e ff580239863 f05f855023c f08cf714921 f16f0738092 f1de83b5df8 f4b67e18748 f8ac622520d f9c4277fe1f fac96077717 fc842dc0aaa ff297594750 ffadc16064c f192f568573 f1e311bcb14 f33b6ff4ec4 f4c7fe54721 f539f0b7a85 f55a616c292 f5ba92049d6 f7dd71e6af7 f82336b7e54 f87b6f88b79 fa89e192ef7 fafd457d4fd fd2777813cd fdfe475f0b4 fe2f1934a9c fed20d658f4 f1648ddafc0 f1e32d8270a f27211b49a2 f41b7e509bf f4c7fe54721 f5151b66914 f53fab5a5c5 f655f760e43 faaef64f5bc fe0dc8fc40c ff681e06f28 f31fd3f3647 f33f6ba9e0f f505b75519d f5b0ab81d82 f68a85506cc f7e67f9d223 fa51362c487 fb9e5e8d08d fd7860983a3 fe04d692187 fe25edbae95 fed345cd9bd f1e239fc6cc f57c322665e f5d6915f5db f65d502ff02 f797062ee95 f8bcb4bf995 fa837d6aa8e fe54d32f191 ff47e9094a3 ffb69f357ef ffd9adb168d ffff16f4e35 f14bde4965d f192f2c75b3 f364d683c6a f39eafade6e f3f2a97e721 f41a30abc1f f5435e8dac8 f579bd67608 f7d5c2b329d f8364b69040 f8d90709326 f9547d03d2a fb526ab6573 fb79d405a51 fbbabdf581f fc967c569fc fcac0bab2dd'.split(' ');
ref100FaceIds.push('f4b7083011e');
const ref100PoseIds = [];
for (let n = 1; n <= 20; n++) { const p = String(n).padStart(3, '0'); for (const angle of ['front', 'high', 'low', 'side', 'diag']) ref100PoseIds.push(`full_single_P${p}_${angle}`); }
const importedBulkCostumes = ref100CostumeIds.map(id => ({ id: 'bulk-costume-' + id, file: 'ref100-costume-' + id + '.webp', name: '參考服裝・' + id, detail: '參考網站前一百套服裝，保留原圖的穿搭、色彩與配件細節', tags: ['參考服裝'] }));
const importedBulkFaces = ref100FaceIds.map((id, index) => ({ id: 'bulk-face-' + id + '-' + index, file: 'ref100-face-' + id + '.webp', name: '參考臉孔・' + String(index + 1).padStart(3, '0'), detail: '參考這張人像的五官、臉型、髮型與膚質', tags: ['參考臉孔'] }));
const generatedFaceIds = ['02', '03', '04', '06', '07', '08', '09', '12', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29'];
const generatedFaceNames = { '09': '金佳垠', '10': '林襄', '11': '李晧禎', '12': '一粒', '13': '全恩菲', '14': '允泠', '15': 'Karina（aespa）', '16': 'Tzuyu（TWICE）', '17': 'Sullyoon（NMIXX）', '18': 'Sakura（LE SSERAFIM）', '19': 'Anna（MEOVV）', '20': '李晧禎', '21': '林襄', '22': '全恩菲', '23': '權恩妃（Kwon Eun-bi）', '24': '李多慧', '25': '韓韶禧', '26': '金智媛', '27': '高允貞', '28': '檸檬愛Vic', '29': 'sex檸檬' };
const generatedFaceItems = generatedFaceIds.map(id => ({
  id: 'face-generated-' + id,
  file: 'face-generated-' + id + '.png',
  name: generatedFaceNames[id] || '生成臉孔・' + id,
  detail: '清新正面證件照風格，參考這張臉孔的五官、臉型、髮型與自然膚質',
  tags: ['生成臉孔', '正面', '清新證件照']
}));
const importedBulkPoses = ref100PoseIds.map((id, index) => ({ id: 'bulk-pose-' + id, file: 'ref100-pose-' + id + '.jpg', name: '參考姿勢・' + String(index + 1).padStart(3, '0'), detail: '採用參考網站這張姿勢圖的身體動作與拍攝角度', tags: ['參考姿勢'] }));
const importedStandingPoses = [{"id":"standing-full_sexy_P001_front","file":"standing-pose-full_sexy_P001_front.png","name":"站姿・full_sexy_P001_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P001_high","file":"standing-pose-full_sexy_P001_high.png","name":"站姿・full_sexy_P001_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P001_low","file":"standing-pose-full_sexy_P001_low.png","name":"站姿・full_sexy_P001_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P001_side","file":"standing-pose-full_sexy_P001_side.png","name":"站姿・full_sexy_P001_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P001_diag","file":"standing-pose-full_sexy_P001_diag.png","name":"站姿・full_sexy_P001_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P002_front","file":"standing-pose-full_sexy_P002_front.png","name":"站姿・full_sexy_P002_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P002_high","file":"standing-pose-full_sexy_P002_high.png","name":"站姿・full_sexy_P002_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P002_low","file":"standing-pose-full_sexy_P002_low.png","name":"站姿・full_sexy_P002_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P002_side","file":"standing-pose-full_sexy_P002_side.png","name":"站姿・full_sexy_P002_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P002_diag","file":"standing-pose-full_sexy_P002_diag.png","name":"站姿・full_sexy_P002_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P003_front","file":"standing-pose-full_sexy_P003_front.png","name":"站姿・full_sexy_P003_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P003_high","file":"standing-pose-full_sexy_P003_high.png","name":"站姿・full_sexy_P003_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P003_low","file":"standing-pose-full_sexy_P003_low.png","name":"站姿・full_sexy_P003_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P003_side","file":"standing-pose-full_sexy_P003_side.png","name":"站姿・full_sexy_P003_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P003_diag","file":"standing-pose-full_sexy_P003_diag.png","name":"站姿・full_sexy_P003_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P004_front","file":"standing-pose-full_sexy_P004_front.png","name":"站姿・full_sexy_P004_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P004_high","file":"standing-pose-full_sexy_P004_high.png","name":"站姿・full_sexy_P004_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P004_low","file":"standing-pose-full_sexy_P004_low.png","name":"站姿・full_sexy_P004_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P004_side","file":"standing-pose-full_sexy_P004_side.png","name":"站姿・full_sexy_P004_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P004_diag","file":"standing-pose-full_sexy_P004_diag.png","name":"站姿・full_sexy_P004_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P005_front","file":"standing-pose-full_sexy_P005_front.png","name":"站姿・full_sexy_P005_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P005_high","file":"standing-pose-full_sexy_P005_high.png","name":"站姿・full_sexy_P005_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P005_low","file":"standing-pose-full_sexy_P005_low.png","name":"站姿・full_sexy_P005_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P005_side","file":"standing-pose-full_sexy_P005_side.png","name":"站姿・full_sexy_P005_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P005_diag","file":"standing-pose-full_sexy_P005_diag.png","name":"站姿・full_sexy_P005_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P006_front","file":"standing-pose-full_sexy_P006_front.png","name":"站姿・full_sexy_P006_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P006_high","file":"standing-pose-full_sexy_P006_high.png","name":"站姿・full_sexy_P006_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P006_low","file":"standing-pose-full_sexy_P006_low.png","name":"站姿・full_sexy_P006_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P006_side","file":"standing-pose-full_sexy_P006_side.png","name":"站姿・full_sexy_P006_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P006_diag","file":"standing-pose-full_sexy_P006_diag.png","name":"站姿・full_sexy_P006_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P007_front","file":"standing-pose-full_sexy_P007_front.png","name":"站姿・full_sexy_P007_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P007_high","file":"standing-pose-full_sexy_P007_high.png","name":"站姿・full_sexy_P007_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P007_low","file":"standing-pose-full_sexy_P007_low.png","name":"站姿・full_sexy_P007_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P007_side","file":"standing-pose-full_sexy_P007_side.png","name":"站姿・full_sexy_P007_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P007_diag","file":"standing-pose-full_sexy_P007_diag.png","name":"站姿・full_sexy_P007_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P008_front","file":"standing-pose-full_sexy_P008_front.png","name":"站姿・full_sexy_P008_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P008_high","file":"standing-pose-full_sexy_P008_high.png","name":"站姿・full_sexy_P008_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P008_low","file":"standing-pose-full_sexy_P008_low.png","name":"站姿・full_sexy_P008_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P008_side","file":"standing-pose-full_sexy_P008_side.png","name":"站姿・full_sexy_P008_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P008_diag","file":"standing-pose-full_sexy_P008_diag.png","name":"站姿・full_sexy_P008_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P009_front","file":"standing-pose-full_sexy_P009_front.png","name":"站姿・full_sexy_P009_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P009_high","file":"standing-pose-full_sexy_P009_high.png","name":"站姿・full_sexy_P009_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P009_low","file":"standing-pose-full_sexy_P009_low.png","name":"站姿・full_sexy_P009_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P009_side","file":"standing-pose-full_sexy_P009_side.png","name":"站姿・full_sexy_P009_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P009_diag","file":"standing-pose-full_sexy_P009_diag.png","name":"站姿・full_sexy_P009_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P010_front","file":"standing-pose-full_sexy_P010_front.png","name":"站姿・full_sexy_P010_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P010_high","file":"standing-pose-full_sexy_P010_high.png","name":"站姿・full_sexy_P010_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P010_low","file":"standing-pose-full_sexy_P010_low.png","name":"站姿・full_sexy_P010_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P010_side","file":"standing-pose-full_sexy_P010_side.png","name":"站姿・full_sexy_P010_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P010_diag","file":"standing-pose-full_sexy_P010_diag.png","name":"站姿・full_sexy_P010_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P011_front","file":"standing-pose-full_sexy_P011_front.png","name":"站姿・full_sexy_P011_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P011_high","file":"standing-pose-full_sexy_P011_high.png","name":"站姿・full_sexy_P011_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P011_low","file":"standing-pose-full_sexy_P011_low.png","name":"站姿・full_sexy_P011_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P011_side","file":"standing-pose-full_sexy_P011_side.png","name":"站姿・full_sexy_P011_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P011_diag","file":"standing-pose-full_sexy_P011_diag.png","name":"站姿・full_sexy_P011_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P012_front","file":"standing-pose-full_sexy_P012_front.png","name":"站姿・full_sexy_P012_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P012_high","file":"standing-pose-full_sexy_P012_high.png","name":"站姿・full_sexy_P012_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P012_low","file":"standing-pose-full_sexy_P012_low.png","name":"站姿・full_sexy_P012_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P012_side","file":"standing-pose-full_sexy_P012_side.png","name":"站姿・full_sexy_P012_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P012_diag","file":"standing-pose-full_sexy_P012_diag.png","name":"站姿・full_sexy_P012_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P013_front","file":"standing-pose-full_sexy_P013_front.png","name":"站姿・full_sexy_P013_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P013_high","file":"standing-pose-full_sexy_P013_high.png","name":"站姿・full_sexy_P013_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P013_low","file":"standing-pose-full_sexy_P013_low.png","name":"站姿・full_sexy_P013_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P013_side","file":"standing-pose-full_sexy_P013_side.png","name":"站姿・full_sexy_P013_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P013_diag","file":"standing-pose-full_sexy_P013_diag.png","name":"站姿・full_sexy_P013_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P014_front","file":"standing-pose-full_sexy_P014_front.png","name":"站姿・full_sexy_P014_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P014_high","file":"standing-pose-full_sexy_P014_high.png","name":"站姿・full_sexy_P014_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P014_low","file":"standing-pose-full_sexy_P014_low.png","name":"站姿・full_sexy_P014_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P014_side","file":"standing-pose-full_sexy_P014_side.png","name":"站姿・full_sexy_P014_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P014_diag","file":"standing-pose-full_sexy_P014_diag.png","name":"站姿・full_sexy_P014_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_sexy_P015_front","file":"standing-pose-full_sexy_P015_front.png","name":"站姿・full_sexy_P015_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_sexy_P015_high","file":"standing-pose-full_sexy_P015_high.png","name":"站姿・full_sexy_P015_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_sexy_P015_low","file":"standing-pose-full_sexy_P015_low.png","name":"站姿・full_sexy_P015_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_sexy_P015_side","file":"standing-pose-full_sexy_P015_side.png","name":"站姿・full_sexy_P015_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_sexy_P015_diag","file":"standing-pose-full_sexy_P015_diag.png","name":"站姿・full_sexy_P015_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P015_front","file":"standing-pose-full_single_P015_front.png","name":"站姿・full_single_P015_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P015_high","file":"standing-pose-full_single_P015_high.png","name":"站姿・full_single_P015_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P015_low","file":"standing-pose-full_single_P015_low.png","name":"站姿・full_single_P015_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P015_side","file":"standing-pose-full_single_P015_side.png","name":"站姿・full_single_P015_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P015_diag","file":"standing-pose-full_single_P015_diag.png","name":"站姿・full_single_P015_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P016_front","file":"standing-pose-full_single_P016_front.png","name":"站姿・full_single_P016_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P016_high","file":"standing-pose-full_single_P016_high.png","name":"站姿・full_single_P016_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P016_low","file":"standing-pose-full_single_P016_low.png","name":"站姿・full_single_P016_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P016_side","file":"standing-pose-full_single_P016_side.png","name":"站姿・full_single_P016_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P016_diag","file":"standing-pose-full_single_P016_diag.png","name":"站姿・full_single_P016_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P017_front","file":"standing-pose-full_single_P017_front.png","name":"站姿・full_single_P017_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P017_high","file":"standing-pose-full_single_P017_high.png","name":"站姿・full_single_P017_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P017_low","file":"standing-pose-full_single_P017_low.png","name":"站姿・full_single_P017_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P017_side","file":"standing-pose-full_single_P017_side.png","name":"站姿・full_single_P017_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P017_diag","file":"standing-pose-full_single_P017_diag.png","name":"站姿・full_single_P017_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P018_front","file":"standing-pose-full_single_P018_front.png","name":"站姿・full_single_P018_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P018_high","file":"standing-pose-full_single_P018_high.png","name":"站姿・full_single_P018_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P018_low","file":"standing-pose-full_single_P018_low.png","name":"站姿・full_single_P018_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P018_side","file":"standing-pose-full_single_P018_side.png","name":"站姿・full_single_P018_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P018_diag","file":"standing-pose-full_single_P018_diag.png","name":"站姿・full_single_P018_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P019_front","file":"standing-pose-full_single_P019_front.png","name":"站姿・full_single_P019_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P019_high","file":"standing-pose-full_single_P019_high.png","name":"站姿・full_single_P019_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P019_low","file":"standing-pose-full_single_P019_low.png","name":"站姿・full_single_P019_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P019_side","file":"standing-pose-full_single_P019_side.png","name":"站姿・full_single_P019_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P019_diag","file":"standing-pose-full_single_P019_diag.png","name":"站姿・full_single_P019_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P020_front","file":"standing-pose-full_single_P020_front.png","name":"站姿・full_single_P020_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P020_high","file":"standing-pose-full_single_P020_high.png","name":"站姿・full_single_P020_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P020_low","file":"standing-pose-full_single_P020_low.png","name":"站姿・full_single_P020_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P020_side","file":"standing-pose-full_single_P020_side.png","name":"站姿・full_single_P020_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P020_diag","file":"standing-pose-full_single_P020_diag.png","name":"站姿・full_single_P020_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P021_front","file":"standing-pose-full_single_P021_front.png","name":"站姿・full_single_P021_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P021_high","file":"standing-pose-full_single_P021_high.png","name":"站姿・full_single_P021_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P021_low","file":"standing-pose-full_single_P021_low.png","name":"站姿・full_single_P021_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P021_side","file":"standing-pose-full_single_P021_side.png","name":"站姿・full_single_P021_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P021_diag","file":"standing-pose-full_single_P021_diag.png","name":"站姿・full_single_P021_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P022_front","file":"standing-pose-full_single_P022_front.png","name":"站姿・full_single_P022_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P022_high","file":"standing-pose-full_single_P022_high.png","name":"站姿・full_single_P022_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P022_low","file":"standing-pose-full_single_P022_low.png","name":"站姿・full_single_P022_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P022_side","file":"standing-pose-full_single_P022_side.png","name":"站姿・full_single_P022_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P022_diag","file":"standing-pose-full_single_P022_diag.png","name":"站姿・full_single_P022_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P024_front","file":"standing-pose-full_single_P024_front.png","name":"站姿・full_single_P024_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P024_high","file":"standing-pose-full_single_P024_high.png","name":"站姿・full_single_P024_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P024_low","file":"standing-pose-full_single_P024_low.png","name":"站姿・full_single_P024_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P024_side","file":"standing-pose-full_single_P024_side.png","name":"站姿・full_single_P024_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P024_diag","file":"standing-pose-full_single_P024_diag.png","name":"站姿・full_single_P024_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P025_front","file":"standing-pose-full_single_P025_front.png","name":"站姿・full_single_P025_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P025_high","file":"standing-pose-full_single_P025_high.png","name":"站姿・full_single_P025_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P025_low","file":"standing-pose-full_single_P025_low.png","name":"站姿・full_single_P025_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P025_side","file":"standing-pose-full_single_P025_side.png","name":"站姿・full_single_P025_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P025_diag","file":"standing-pose-full_single_P025_diag.png","name":"站姿・full_single_P025_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P026_front","file":"standing-pose-full_single_P026_front.png","name":"站姿・full_single_P026_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P026_high","file":"standing-pose-full_single_P026_high.png","name":"站姿・full_single_P026_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P026_low","file":"standing-pose-full_single_P026_low.png","name":"站姿・full_single_P026_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P026_side","file":"standing-pose-full_single_P026_side.png","name":"站姿・full_single_P026_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P026_diag","file":"standing-pose-full_single_P026_diag.png","name":"站姿・full_single_P026_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P027_front","file":"standing-pose-full_single_P027_front.png","name":"站姿・full_single_P027_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P027_high","file":"standing-pose-full_single_P027_high.png","name":"站姿・full_single_P027_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P027_low","file":"standing-pose-full_single_P027_low.png","name":"站姿・full_single_P027_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P027_side","file":"standing-pose-full_single_P027_side.png","name":"站姿・full_single_P027_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P027_diag","file":"standing-pose-full_single_P027_diag.png","name":"站姿・full_single_P027_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P029_front","file":"standing-pose-full_single_P029_front.png","name":"站姿・full_single_P029_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P029_high","file":"standing-pose-full_single_P029_high.png","name":"站姿・full_single_P029_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P029_low","file":"standing-pose-full_single_P029_low.png","name":"站姿・full_single_P029_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P029_side","file":"standing-pose-full_single_P029_side.png","name":"站姿・full_single_P029_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P029_diag","file":"standing-pose-full_single_P029_diag.png","name":"站姿・full_single_P029_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]},{"id":"standing-full_single_P030_front","file":"standing-pose-full_single_P030_front.png","name":"站姿・full_single_P030_front・正面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","正面"]},{"id":"standing-full_single_P030_high","file":"standing-pose-full_single_P030_high.png","name":"站姿・full_single_P030_high・俯视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","俯视"]},{"id":"standing-full_single_P030_low","file":"standing-pose-full_single_P030_low.png","name":"站姿・full_single_P030_low・仰视","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","仰视"]},{"id":"standing-full_single_P030_side","file":"standing-pose-full_single_P030_side.png","name":"站姿・full_single_P030_side・侧面","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","侧面"]},{"id":"standing-full_single_P030_diag","file":"standing-pose-full_single_P030_diag.png","name":"站姿・full_single_P030_diag・斜侧","detail":"參考網站站姿，保留人物站立動作、身體角度與鏡頭視角","tags":["站姿","參考姿勢","斜侧"]}];

const standingAngleLabels = { front: '正面', high: '俯視', low: '仰視', side: '側面', diag: '斜側' };
for (const item of importedStandingPoses) {
  const match = item.id.match(/^standing-full_(sexy|single)_(P\\d+)_(front|high|low|side|diag)$/);
  if (match) item.name = (match[1] === 'sexy' ? '性感' : '標準') + standingAngleLabels[match[3]] + '站姿・' + match[2];
}

const groups = [
  {
    key: 'face', name: '臉孔', en: 'FACE',
    items: [
      ...generatedFaceItems,
      { id: 'portrait-default-user', file: 'portrait-default-user.png', name: '預設女生・長髮瀏海', detail: '參考這張正臉的五官、臉型、棕色長髮與空氣瀏海' },
      { id: 'portrait-f009cba9893', name: '收腰感短髮・空氣瀏海', detail: '參考這張正臉的五官、短髮長度、髮尾與空氣瀏海' },
      { id: 'portrait-f06fe4f6b36', name: '收腰感短髮・空氣瀏海 02', detail: '參考這張正臉的五官、短髮輪廓、髮色與自然膚質' },
      { id: 'portrait-user-f71f980dde3', file: 'portrait-user-f71f980dde3.webp', name: '短髮・標準款', detail: '參考這張正臉的五官、短髮輪廓與自然妝感' },
      { id: 'portrait-user-f15a069b8a3', file: 'portrait-user-f15a069b8a3.webp', name: '短髮・空氣瀏海 03', detail: '參考這張正臉的五官、短髮長度與空氣瀏海' },
      { id: 'portrait-user-f05f855023c', file: 'portrait-user-f05f855023c.webp', name: '短髮・濕髮感長瀏海', detail: '參考這張正臉的五官、濕髮感短波波頭與長瀏海' },
      { id: 'portrait-user-f192f568573', file: 'portrait-user-f192f568573.webp', name: '短髮・迷你狼尾', detail: '參考這張正臉的五官、短款狼尾頭與髮尾層次' },
      { id: 'portrait-user-f1648ddafc0', file: 'portrait-user-f1648ddafc0.webp', name: '短髮・螺旋卷波波頭', detail: '參考這張正臉的五官、黑色螺旋卷短波波頭' },
      { id: 'portrait-user-f31fd3f3647', file: 'portrait-user-f31fd3f3647.webp', name: '短髮・奶茶色波波頭', detail: '參考這張正臉的五官、淺亮奶茶色短波波頭' },
      { id: 'portrait-user-f1de83b5df8', file: 'portrait-user-f1de83b5df8.webp', name: '短髮・濕髮感波波頭 02', detail: '參考這張正臉的五官、濕髮感短波波頭與自然膚質' },
      ...importedBulkFaces,
    ],
  },
  {
    key: 'clothes', name: '服裝', en: 'OUTFIT',
    items: [
      { id: 'costume-SPR-0001', name: '荷葉邊針織衫・牛仔裙', detail: '穿上這套象牙白荷葉邊針織衫、牛仔迷你裙、大衣、短襪與白色運動鞋' },
      { id: 'costume-SPR-0002', name: '碎花吊帶衫・粉色百褶裙', detail: '穿上這套黃色碎花吊帶衫、開衫、粉色百褶迷你裙、大衣與象牙白配飾' },
      { id: 'costume-SPR-0003', name: '奶油女衫・象牙白裙褲', detail: '穿上這套奶油色女衫、蝴蝶結、象牙白迷你裙褲、夾克與米色褲襪' },
      { id: 'costume-user-blue-shirt', file: 'costume-user-blue-shirt.webp', name: '淺藍襯衫・蕾絲背心・寬褲', detail: '穿上淺藍寬鬆襯衫、象牙白蕾絲背心、深藍寬褲，搭配黑色肩背包' },
      { id: 'costume-user-black-lace-dress', file: 'costume-user-black-lace-dress.webp', name: '黑色蕾絲長洋裝', detail: '穿上黑色透膚蕾絲高領長洋裝，搭配銀色手提包與銀色高跟鞋' },
      { id: 'costume-user-black-corset', file: 'costume-user-black-corset.webp', name: '黑色短版套裝・透膚袖', detail: '穿上黑色短版紋理上衣、黑色短裙／短褲與透膚長袖，搭配黑色手提包' },
      { id: 'costume-user-wrap-skirt', file: 'costume-user-wrap-skirt.webp', name: '象牙白裹身上衣・黑色魚尾裙', detail: '穿上象牙白羅紋裹身上衣、黑色魚尾長裙，搭配黑色鍊條包與黑色高跟鞋' },
      { id: 'costume-user-gray-lace', file: 'costume-user-gray-lace.webp', name: '灰色蕾絲上衣・黑短褲', detail: '穿上灰色鏤空綁帶蕾絲上衣、黑色短褲、紅色肩背包與黑色高跟鞋' },
      { id: 'costume-user-demon-sxy-0034', file: 'costume-user-demon-sxy-0034.webp', name: '惡魔風黑色束腰短裙套裝', detail: '穿上黑色惡魔風束腰上衣、百褶短裙、翅膀造型配件、尾巴與綁帶長靴' },
      ...importedCostumes,
      ...importedSummerCostumes,
      ...importedBulkCostumes,
    ],
  },
  {
    key: 'pose', name: '姿勢', en: 'POSE',
    items: [
      { id: 'pose-generated-hands-clasped', file: 'pose-generated-hands-clasped.png', name: '直立正面・雙手交握', detail: '細線人體參考圖：正面直立，雙手自然交握於身前，雙腳平行' },
      { id: 'pose-generated-wrist-hold', file: 'pose-generated-wrist-hold.png', name: '直立正面・輕扶手腕', detail: '細線人體參考圖：正面直立，一手輕扶另一側手腕，動作自然' },
      { id: 'pose-generated-step-forward', file: 'pose-generated-step-forward.png', name: '直立正面・一腳向前', detail: '細線人體參考圖：正面直立，一腳微微向前，雙手自然下垂' },
      { id: 'pose-generated-neutral-standing', file: 'pose-generated-neutral-standing.png', name: '直立正面・自然站姿', detail: '細線人體參考圖：正面直立，雙手自然下垂，雙腳平行，姿勢簡潔自然' },
      { id: 'pose-P001-front', name: '後仰坐・單膝立起', detail: '採用圖中的後仰坐姿、單膝立起動作，成品維持正面拍攝' },
      { id: 'pose-P002-front', name: '單手支撐・雙腿斜伸', detail: '採用圖中的單手支撐坐姿與雙腿斜向前伸動作，成品維持正面拍攝' },
      { id: 'pose-P003-front', name: '雙手後撐挺胸', detail: '採用圖中的雙手後撐與挺胸坐姿，成品維持正面拍攝' },
      { id: 'pose-user-front-knees', file: 'pose-user-front-knees.png', name: '正面站姿・雙手扶膝', detail: '採用正面站姿，雙腿分開並微屈膝，雙手自然扶在膝蓋上' },
      { id: 'pose-user-three-quarter-hip', file: 'pose-user-three-quarter-hip.png', name: '三分之四側身・手扶腰', detail: '採用三分之四側身站姿，身體微微扭轉，一手放在腰後' },
      { id: 'pose-user-kneeling-hands-head', file: 'pose-user-kneeling-hands-head.png', name: '跪坐・雙手抱頭', detail: '採用跪坐姿勢，雙腿收在身後，雙手抬起放在頭部兩側' },
      { id: 'pose-user-hand-on-hip', file: 'pose-user-hand-on-hip.png', name: '站姿・單手叉腰', detail: '採用正面站姿，一手叉腰，另一手自然下垂，重心微偏一側' },
      { id: 'pose-user-seated-closeup', file: 'pose-user-seated-closeup.png', name: '坐姿近景・雙手下垂', detail: '採用坐姿近景構圖，雙腿屈起，雙手自然垂放在身體兩側' },
      ...importedBulkPoses,
      ...importedStandingPoses,
    ],
  },
];

const $ = (id) => document.getElementById(id);
const selected = new Map(groups.map(group => [group.key, group.items[0]]));
const customItems = new Map(groups.map(group => [group.key, []]));
const images = new Map();
const features = {
  'portrait-default-user': ['長髮', '正臉', '瀏海'], 'portrait-f009cba9893': ['短髮', '瀏海'], 'portrait-f06fe4f6b36': ['短髮', '瀏海'],
  'portrait-user-f71f980dde3': ['短髮', '正臉'], 'portrait-user-f15a069b8a3': ['短髮', '正臉', '瀏海'], 'portrait-user-f05f855023c': ['短髮', '正臉'], 'portrait-user-f192f568573': ['短髮', '正臉'], 'portrait-user-f1648ddafc0': ['短髮', '正臉'], 'portrait-user-f31fd3f3647': ['短髮', '正臉'], 'portrait-user-f1de83b5df8': ['短髮', '正臉'],
  'costume-SPR-0001': ['春季', '針織', '牛仔'], 'costume-SPR-0002': ['春季', '碎花', '百褶'], 'costume-SPR-0003': ['春季', '女衫', '蝴蝶結'],
  'costume-user-blue-shirt': ['休閒', '牛仔', '襯衫'], 'costume-user-black-lace-dress': ['正式', '蕾絲', '洋裝'], 'costume-user-black-corset': ['派對', '黑色', '短版'], 'costume-user-wrap-skirt': ['正式', '針織', '長裙'], 'costume-user-gray-lace': ['休閒', '蕾絲', '短褲'],
  'costume-user-demon-sxy-0034': ['性感', '角色扮演', '黑色'],
  'pose-generated-hands-clasped': ['站姿', '正面', '自然', '雙手交握'],
  'pose-generated-wrist-hold': ['站姿', '正面', '自然', '輕扶手腕'],
  'pose-generated-step-forward': ['站姿', '正面', '自然', '一腳向前'],
  'pose-generated-neutral-standing': ['站姿', '正面', '自然'],
  'pose-P001-front': ['坐姿', '正面'], 'pose-P002-front': ['坐姿', '正面'], 'pose-P003-front': ['坐姿', '正面'],
  'pose-user-front-knees': ['站姿', '正面', '扶膝'], 'pose-user-three-quarter-hip': ['站姿', '側身', '手扶腰'], 'pose-user-kneeling-hands-head': ['跪坐', '抱頭'], 'pose-user-hand-on-hip': ['站姿', '正面', '叉腰'], 'pose-user-seated-closeup': ['坐姿', '近景'],
};
for (const item of importedCostumes) features[item.id] = item.tags;
for (const item of [...generatedFaceItems, ...importedCostumes, ...importedSummerCostumes, ...importedBulkCostumes, ...importedBulkFaces, ...importedBulkPoses, ...importedStandingPoses]) features[item.id] = item.tags;
let activeGroup = groups[0];
let activeTag = '';
let renderVersion = 0;
let statusTimer;

function icon(id) {
  return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
}
function asset(item) {
  if (item.src) return item.src;
  if (item.file) return '/girl/source-assets/' + item.file + '.webp';
  const ext = item.id.startsWith('pose-') ? '.png' : '.webp';
  return '/girl/source-assets/' + item.id + ext + '.webp';
}
function itemsFor(group) {
  return [...group.items, ...(customItems.get(group.key) || [])];
}
function notify(message) {
  clearTimeout(statusTimer);
  $('status').textContent = message;
  statusTimer = setTimeout(() => { $('status').textContent = ''; }, 3800);
}

function showCategory(group) {
  activeGroup = group;
  activeTag = '';
  $('search').value = '';
  $('upload-input').disabled = !group;
  $('upload-label').setAttribute('aria-disabled', String(!group));
  $('upload-label').firstChild.textContent = group ? '上傳' + group.name + '圖片' : '先選分類再上傳';
  for (const button of $('categories').children) {
    button.setAttribute('aria-pressed', String(button.dataset.key === group.key));
  }
  $('tags').replaceChildren();
  if (group) {
    const tags = new Set(itemsFor(group).flatMap(item => features[item.id] || []));
    for (const tag of ['', ...tags]) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = tag || '所有特徵';
      chip.setAttribute('aria-pressed', String(!tag));
      chip.onclick = () => {
        activeTag = tag;
        for (const other of $('tags').children) other.setAttribute('aria-pressed', String(other === chip));
        renderGrid();
      };
      $('tags').append(chip);
    }
  }
  renderGrid();
}
function renderGrid() {
  const query = $('search').value.trim().toLowerCase();
  const legend = document.createElement('legend');
  legend.className = 'sr-only';
  legend.textContent = (activeGroup?.name || '全部') + '素材';
  $('choices').replaceChildren(legend);
  let count = 0;
  for (const group of [activeGroup]) {
  for (const item of itemsFor(group)) {
    const labels = features[item.id] || [];
    if (activeTag && !labels.includes(activeTag)) continue;
    if (![group.name, item.name, item.detail, ...labels].join(' ').toLowerCase().includes(query)) continue;
    count++;
    const label = document.createElement('label');
    label.className = 'choice';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'reference-' + group.key;
    radio.className = 'sr-only';
    radio.checked = selected.get(group.key) === item;
    radio.addEventListener('change', () => {
      selected.set(group.key, item);
      refreshOutput();
    });
    const card = document.createElement('span');
    card.className = 'card';
    const photo = new Image();
    photo.src = asset(item);
    photo.alt = '';
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.width = photo.height = 416;
    const name = document.createElement('span');
    name.className = 'card-name';
    name.textContent = item.name;
    const check = document.createElement('span');
    check.className = 'check';
    check.innerHTML = icon('check');
    card.append(photo, name, check);
    label.append(radio, card);
    $('choices').append(label);
  }
  }
  $('count').textContent = count + ' 項素材';
  $('empty').hidden = count !== 0;
}

function loadImage(item) {
  if (!images.has(item.id)) {
    const img = new Image();
    img.src = asset(item);
    images.set(item.id, img.decode().then(() => img).catch(error => {
      images.delete(item.id);
      throw error;
    }));
  }
  return images.get(item.id);
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 2) {
  const lines = [];
  let line = '';
  for (const char of text) {
    if (line && ctx.measureText(line + char).width > maxWidth) {
      lines.push(line);
      line = '';
    }
    line += char;
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

function paintSheet(picks, photos, prompt) {
  const canvas = $('sheet');
  const ctx = canvas.getContext('2d');
  const sans = '"Microsoft JhengHei", "PingFang TC", sans-serif';
  const bodyFont = '36px ' + sans;
  ctx.font = bodyFont;
  const lines = [];
  for (const paragraph of prompt.split('\n')) {
    let line = '';
    for (const char of paragraph) {
      if (line && ctx.measureText(line + char).width > 1344) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
    lines.push(line);
  }
  const imageAreaTop = 145;
  const imageAreaHeight = 540;
  const imageWidth = 436;
  const imageBottom = imageAreaTop + imageAreaHeight;
  const dividerY = imageBottom + 160;
  const instructionHeadingY = dividerY + 69;
  const instructionStartY = instructionHeadingY + 66;
  canvas.height = instructionStartY + lines.length * 56 + 42;
  $('sheet-size').textContent = canvas.width + ' × ' + canvas.height + ' px';
  ctx.fillStyle = '#f6f3e9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ba462a';
  ctx.fillRect(40, 42, 13, 55);
  ctx.fillStyle = '#222821';
  ctx.font = 'bold 57px Arial, sans-serif';
  ctx.fillText('Reference Sheet', 70, 89);
  ctx.textAlign = 'right';
  ctx.font = 'bold 33px Arial, sans-serif';
  ctx.fillText('Framekit', 1400, 84);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#b0b1a6';
  ctx.fillRect(40, 119, 1360, 2);
  const columnGap = 26;
  picks.forEach((item, i) => {
    const x = 40 + i * (imageWidth + columnGap);
    const photo = photos[i];
    const scale = Math.min(imageWidth / photo.naturalWidth, imageAreaHeight / photo.naturalHeight);
    const drawWidth = photo.naturalWidth * scale;
    const drawHeight = photo.naturalHeight * scale;
    const drawX = x + (imageWidth - drawWidth) / 2;
    const drawY = imageAreaTop + (imageAreaHeight - drawHeight) / 2;
    ctx.fillStyle = '#ebe9df';
    ctx.fillRect(x, imageAreaTop, imageWidth, imageAreaHeight);
    ctx.drawImage(photo, drawX, drawY, drawWidth, drawHeight);
    ctx.fillStyle = '#a13a21';
    ctx.font = 'bold 29px Arial, sans-serif';
    ctx.fillText(groups[i].en, x, imageBottom + 38);
    ctx.fillStyle = '#222821';
    ctx.font = 'bold 39px ' + sans;
    const nameLines = wrapCanvasText(ctx, item.name, imageWidth, 2);
    nameLines.forEach((line, lineIndex) => ctx.fillText(line, x, imageBottom + 94 + lineIndex * 47));
  });
  ctx.fillStyle = '#b0b1a6';
  ctx.fillRect(40, dividerY, 1360, 2);
  ctx.fillStyle = '#a13a21';
  ctx.font = 'bold 38px ' + sans;
  ctx.fillText('角色生成指令', 48, instructionHeadingY);
  ctx.fillStyle = '#222821';
  ctx.font = bodyFont;
  lines.forEach((line, index) => ctx.fillText(line, 48, instructionStartY + index * 56));
}

async function refreshOutput() {
  const version = ++renderVersion;
  const picks = groups.map(group => selected.get(group.key));
  const [face, clothes, pose] = picks;
  for (const [i, group] of groups.entries()) {
    const slot = $('slots').children[i];
    slot.querySelector('img').src = asset(picks[i]);
    slot.querySelector('strong').textContent = picks[i].name;
    slot.setAttribute('aria-label', '更換' + group.name + '：' + picks[i].name);
  }
  const featureText = item => (features[item.id] || []).filter(Boolean).join('、');
  const prompt = [
    '請畫一張寫實全身照：讓左圖的人穿上中圖的整套服裝，擺出右圖的姿勢。',
    '人物參考：' + face.name + '；' + face.detail + (featureText(face) ? '；特徵：' + featureText(face) : '') + '。',
    '服裝參考：' + clothes.name + '；' + clothes.detail + (featureText(clothes) ? '；分類／特徵：' + featureText(clothes) : '') + '。',
    '姿勢參考：' + pose.name + '；' + pose.detail + (featureText(pose) ? '；分類／角度：' + featureText(pose) : '') + '。',
    '成品是一張完整的單人照片，採用柔和自然光，背景簡潔，畫面中不加拼圖邊框或文字。',
  ].join('\n');
  $('prompt').textContent = prompt;
  $('download').disabled = true;
  $('quick-download').disabled = true;
  $('sheet').setAttribute('aria-label', '由左至右：' + picks.map(item => item.name).join('、'));
  try {
    const photos = await Promise.all(picks.map(loadImage));
    if (version !== renderVersion) return;
    paintSheet(picks, photos, prompt);
    $('download').disabled = false;
    $('quick-download').disabled = false;
  } catch {
    if (version !== renderVersion) return;
    $('sheet').getContext('2d').clearRect(0, 0, $('sheet').width, $('sheet').height);
    notify('參考圖載入失敗，請重新整理頁面。');
  }
}

function downloadSheet() {
  const name = groups.map(group => selected.get(group.key).id).join('_');
  $('sheet').toBlob(blob => {
    if (!blob) return notify('無法建立拼圖，請再試一次。');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'framekit_' + name + '.png';
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    notify('參考拼圖已匯出');
  }, 'image/png');
}
$('download').addEventListener('click', downloadSheet);
$('quick-download').addEventListener('click', downloadSheet);

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('prompt').textContent);
    notify('已複製角色提示詞');
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('prompt'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notify(document.execCommand('copy') ? '已複製角色提示詞' : '已選取提示詞，可使用系統的複製功能。');
  }
});

$('about-open').addEventListener('click', () => $('sources').showModal());
$('about-close').addEventListener('click', () => $('sources').close());
$('preview-open').onclick = () => $('preview').showModal();
$('preview-close').onclick = () => $('preview').close();
$('search').oninput = renderGrid;
$('upload-input').addEventListener('change', event => {
  if (!activeGroup) return;
  const files = [...event.target.files].filter(file => file.type.startsWith('image/'));
  for (const file of files) {
    const item = {
      id: 'custom-' + activeGroup.key + '-' + Date.now() + '-' + Math.random().toString(36).slice(2),
      name: file.name,
      detail: '使用上傳圖片中的' + activeGroup.name + '作為參考',
      src: URL.createObjectURL(file),
    };
    customItems.get(activeGroup.key).push(item);
    features[item.id] = ['自訂'];
    selected.set(activeGroup.key, item);
  }
  event.target.value = '';
  renderGrid();
  refreshOutput();
  if (files.length) notify('已加入 ' + files.length + ' 張自訂' + activeGroup.name + '圖片');
});
for (const group of groups) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'category';
  button.dataset.key = group.key;
  button.innerHTML = icon(group.key) + group.name;
  button.addEventListener('click', () => showCategory(group));
  $('categories').append(button);
  if (group) {
    const slot = document.createElement('button');
    slot.className = 'slot';
    slot.type = 'button';
    slot.innerHTML = '<img alt=""><span><small>' + group.name + '</small><strong></strong></span>';
    slot.onclick = () => showCategory(group);
    $('slots').append(slot);
  }
}
showCategory(activeGroup);
refreshOutput();
