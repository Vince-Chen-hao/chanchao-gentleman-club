# Chanchao Gentleman Club｜/1 每日補強規則

只更新預測，Yahoo 一律唯讀。球員新增、釋出、交易、讓渡、先發、板凳及 IL 都由本人操作。不要把帳密、Cookie 或授權資料放進網站或 Git。

1. 台灣時間每日 15:00 先核對 GitHub `main`、工作區及上次快照，保留其他人的變更。若已有較新資料，不要覆寫。排程只由一台電腦負責，其他 AI 不要重複建立。
2. 用已登入的 Chrome 查看 [對戰](https://basketball.fantasysports.yahoo.com/nba/16495/matchup)、[阿肥隊伍 4](https://basketball.fantasysports.yahoo.com/nba/16495/4) 和 [自由市場](https://basketball.fantasysports.yahoo.com/nba/16495/players)。以 Yahoo 聯盟 16495 的美國比賽日、配對週期及生效日為準。台灣下午可能尚未換日，核對每日對手及開賽時間，包含收官日與尚未開打的場次。
3. 更新雙方最新陣容、整季與近 14 天平均、已完成九項及命中／出手。進行中的場次不要同時計入即時數據與整場預估。排除 IL。阿肥含可排入先發的 BN 並提示手動調整，對手按 Yahoo 逐日先發，標示不確定傷病。每天最多 11 人，依 PG、SG、G、SF、PF、F、C、C、Util × 3 配位。
4. 只評估換下仍在隊的 **Adem Bona、Ryan Kalkbrenner、Marvin Bagley III**。除非本人另行指定，不增加名單，新援也不自動取得可換資格。換入限生效日有比賽且排得進先發的 FA。排除讓渡、傷病及狀態不明者。逐場查 Game Log，球隊最近 **7 場** 至少上場 **5 場**，缺陣記 0。近 14 天場均時間須 **大於 17:00**。
5. 以近 14 天場均 × 可計分場次，加上已完成數據。每組只換一人，扣掉換出者未來貢獻並重新排位。FG% 和 FT% 分別以總命中除以總出手，TO 越少越好。與不換人比較 10,000 次同條件模擬，整週贏項多於輸項算勝。距最高勝率 0.5 個百分點內按平均勝項排序。頁尾列前五組互斥方案、收益與風險，額度用完或不足五組不湊數。提升未滿 5 個百分點建議保留額度。

## 更新與驗證

- `data/streaming.ts` 管理台灣更新時間、比賽日、額度、候選人與出勤。它引用當週名單檔（目前 `data/week-ten-rosters.ts`）。`dates` 由 0 起算，`days` 是賽程，`starts` 是計分日，`changeDay` 是換人開始生效的索引。近七場分鐘由新到舊。換週時一併核對 `pages/paymeforwin.vue` 的對手、週次、資料引用及下週預覽。
- 重用 `utils/streaming.ts` 的 `analyze` 與 `rankSwaps`。頁尾 `components/StreamingTopFive.vue` 自動取前五組，勿手填排名。不要修改無關頁面。
- 執行 `node --test tests/streaming.test.mjs`（Node 24）及 `pnpm build`。若資料無法核實、測試失敗或同步有衝突，保留正式版並回報。只提交必要檔案，排除 `public/home-final-battle.png`。推送 `main` 後在 [正式站 /1](https://chanchao-gentleman-club.netlify.app/1#top-five) 核對時間、比分、兩邊人次及每組「查看比較」。
