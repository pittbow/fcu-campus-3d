# 逢甲大學校園 3D 導覽

由逢甲學生製作的校園 3D 導覽，可以鳥瞰全校、步行、飛行導覽，也能點建築看樓層。

- **線上看最新版**：https://pittbow.github.io/fcu-campus-3d/
- **程式說明**：[說明.md](說明.md)。內容包括怎麼開、每個檔管什麼、拆檔規則，以及步行要改哪裡。動手前請先讀。

## 怎麼一起改

每個人在自己的分支改，改好送出「合併請求」（Pull Request），由老師看過再合併。這樣大家不會互相覆蓋。

### 第一次參與

1. 申請 GitHub 帳號，把帳號名稱告訴老師。老師會把你加成協作者，你會收到邀請信，按接受。
2. 把專案下載到自己電腦，二選一：
   - **GitHub Desktop**（不用打指令）：File → Clone repository，選 `pittbow/fcu-campus-3d`。
   - **指令**：`git clone https://github.com/pittbow/fcu-campus-3d.git`

### 每次要改東西

1. **先更新**：GitHub Desktop 按 Fetch origin，再按 Pull；指令是 `git pull`。
2. **開新分支**：分支名稱寫你要做的事，例如 `walk-start-points`。GitHub Desktop 在 Current branch → New branch；指令是 `git switch -c 分支名稱`。
3. **修改並測試**：用瀏覽器打開 `index.html` 確認能跑，並按 F12 看主控台有沒有紅字錯誤。開法見[說明.md](說明.md)。
4. **存檔上傳**：GitHub Desktop 填寫說明後按 Commit，再按 Publish branch 或 Push；指令是 `git add .`、`git commit -m "說明"`、`git push -u origin 分支名稱`。
5. **送出合併請求**：到 GitHub 網頁按 Compare & pull request，寫清楚改了什麼、怎麼測的。最好附截圖。
6. 老師看過後合併。幾分鐘後，上面的網址就會更新成新版。

### 規則

- 一個合併請求只做一件事，比較好審，也比較不會和別人衝突。
- 不要直接改 `main` 分支。
- 請保留[說明.md](說明.md)「送出修改時」列的 6 段文字。
- 不要從網路載入外部程式、字型或圖片。

## 資料來源與授權

- 地圖資料：© OpenStreetMap contributors，並參考校方平面圖。外觀與高度有部分是推估。
- Three.js r160（MIT 授權）。
