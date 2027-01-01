# Chanchao Gentleman Club｜/1 每日補強規則

<!-- public-rules:start -->
只更新預測並提供換人建議。Yahoo 一律唯讀，球員新增、釋出、交易、讓渡、先發、板凳及 IL 都由本人操作。不要把帳密、Cookie 或授權資料放進網站或 Git。

### 更新前先核對版本

台灣時間每日 15:00 更新前，先核對 [GitHub 專案](https://github.com/Vince-Chen-hao/chanchao-gentleman-club) 的 `main`、工作區及上次資料時間。保留其他人的變更，若已有較新資料就不要覆寫。排程只由一台電腦負責，其他 AI 不要重複建立。

### 核對 Yahoo 對戰與剩餘賽程

用已登入的 Chrome 查看 Yahoo 聯盟 16495 的 [對戰](https://basketball.fantasysports.yahoo.com/nba/16495/matchup)、[阿肥隊伍 4](https://basketball.fantasysports.yahoo.com/nba/16495/4) 和 [自由市場](https://basketball.fantasysports.yahoo.com/nba/16495/players)。以 Yahoo 的美國比賽日、配對週期及換人生效日為準。台灣下午可能尚未換日，逐日核對對手與開賽時間，計入當天尚未開打的比賽及收官日。

### 逐日排出可計分陣容

更新雙方名單、整季與近 14 天場均、已完成九項及命中／出手。進行中的比賽避免重複計入即時數據與整場預估。排除雙方 IL，標示不確定傷病。每日最多 **11 人**，按 PG、SG、G、SF、PF、F、C、C、Util × 3 配位。阿肥先排原先發，再計入能補空位的 BN 並提示手動調整。對手預設按 Yahoo 逐日先發。

### 篩選可換球員與自由球員

只評估換下仍在隊的 **Adem Bona、Ryan Kalkbrenner、Marvin Bagley III**。除非本人另行指定，不增加名單，新援也不自動取得可換資格。先在 Yahoo 確認換入者為健康的 FA，生效日有比賽且排得進先發。排除讓渡、傷病及狀態不明者。逐場查 Game Log，**球隊最近 7 場至少上場 5 場**，缺陣記 0。近 14 天場均時間須 **大於 17:00**。

### 計算九項與換人差距

本週預測分別用整季、近 14 天場均試算。補強分析固定用 **近 14 天場均 × 可計分場次**，加上已完成數據。每組只換一人，保留生效前成績，扣掉換出者未來貢獻，重新逐日排位後與不換人比較。FG% 和 FT% 各用全隊總命中除以總出手。3PTM、PTS、REB、AST、ST、BLK 越多越好，TO 越少越好。

### 模擬勝率與選出前五組

每組與不換人做 **10,000 次**同條件模擬，相同球員場次共用抽樣。整週贏項多於輸項算勝。按整週勝率排序，距最高勝率 **0.5 個百分點**以內的方案優先比較平均勝項。頁尾最多列五組互斥方案，列出可追項目、可能犧牲的優勢與場次風險。額度用完就不推薦，不足五組不湊數。勝率提升未滿 **5 個百分點**時建議保留額度。

### 更新資料與重算排名

更新 `data/streaming.ts` 的台灣更新時間、比賽日、額度、候選人、出勤及其引用的當週名單檔。`dates` 由 0 起算，`days` 是賽程，`starts` 是原先發日，`changeDay` 是換人生效日索引。近七場分鐘由新到舊。換週時核對 `pages/paymeforwin.vue` 的對手、週次、資料引用及下週預覽。重用 `utils/streaming.ts` 的 `analyze` 與 `rankSwaps`，由 `components/StreamingTopFive.vue` 自動取前五組，勿手填排名。

### 驗證與發布

使用 Node 24 執行 `node --test tests/streaming.test.mjs` 及 `pnpm build`。若資料無法核實、測試失敗或同步有衝突，保留正式版並回報。不要修改無關頁面，只提交必要檔案，排除 `public/home-final-battle.png`。推送 `main` 後在 [正式站 /1](https://chanchao-gentleman-club.netlify.app/1#top-five) 核對時間、比分、兩邊人次及每組「查看比較」。
<!-- public-rules:end -->
