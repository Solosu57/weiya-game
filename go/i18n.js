"use strict";
const CN = { 傑化: "Jiehua", 明儒: "Mingru", 宸瑨: "Chengjin", 阿哲: "A-Che" };
const EN = {
  "開始拉霸，抽衣服": "Start slot machine",
  "跳過拉霸，直接應援賽": "Skip to the race",
  "開始集氣": "Start pumping",
  "回到進場": "Back to lobby",
  "直接拉下去": "Pull now",
  "集氣中": "Pumping",
  "拉霸中": "Spinning",
  "接著：教練介紹": "Next: meet the coaches",
  "最後一獎：抽手錶": "Last prize: the watch",
  "開始淘汰": "Start eliminating",
  "淘汰中": "Eliminating",
  "公布得獎名單": "Show winners",
  "全部結束，重新開場": "Finish and restart",
  "名單會清空，再按一次確定": "This clears everyone. Press again",
  "名單會清空，再按一次": "Clears everyone. Press again",
  "兌換：開放中": "Check-off: open",
  "兌換：已截止": "Check-off: closed",
  "福利社拉霸機": "Snack Shop Slots",
  "福利社拉霸": "SLOTS",
  "最後亮著的手機": "Last Phone Standing",
  "還亮著": "Still lit",
  "支": "phones",
  "學員": "Member",
  "親友": "Friend",
  "合作廠商": "Partner",
  "先填名字": "Enter your name",
  "點一下你的身分": "Who are you?",
  "幫 Solo 拉！": "Help Solo!",
  "快點這裡，狂點！": "Tap here, fast!",
  "再快一點！": "Faster!",
  "拉桿在動了！": "It’s moving!",
  "整個畫面都能點，看大螢幕": "Tap anywhere, watch the big screen",
  "拿起手機，狂點「幫 Solo 拉」！": "Grab your phone and tap like crazy!",
  "有在動，繼續點！": "It’s moving, keep tapping!",
  "太猛了，Solo 快拉動了！": "Wow! Solo almost has it!",
  "Solo 拉不動，跌倒了！再用力點！": "Solo fell over! Tap harder!",
  "拉下去啦！": "Here it goes!",
  "第 1 件": "Shirt 1",
  "第 2 件": "Shirt 2",
  "第 3 件": "Shirt 3",
  "從缺": "None",
  "恭喜！上台領 10 週年衣服": "Congrats! Come get your 10th anniversary shirt",
  "你中了！": "You won!",
  "上台領 10 週年衣服": "Come get your 10th anniversary shirt",
  "拉霸轉動中": "Spinning",
  "會是你嗎？": "Will it be you?",
  "恭喜得獎的人！": "Congrats to the winners!",
  "下一獎還有機會": "More prizes coming",
  "接著是教練應援賽。": "Next up: the coach race.",
  "等一下狂點手機，幫 Solo 拉拉桿！": "Get ready to tap and help Solo pull the lever!",
  "你還在！": "Still in!",
  "祈禱": "Pray",
  "一直點，心誠則靈（純氣氛）": "Keep tapping. It’s just for fun",
  "下次再來": "Next time",
  "看大螢幕": "Watch the big screen",
  "帶走 Garmin 手錶！": "wins the Garmin watch!",
  "今晚得獎名單": "Tonight’s winners",
  "還沒抽": "Not drawn yet",
  "記得找工作人員領獎": "See the staff to claim your prize",
  "記得領獎！": "Claim your prize!",
  "謝謝你來！": "Thanks for coming!",
  "抽獎機會": "Prize chances",
  "次": "",
  "賓果 還沒": "Bingo: no",
  "任務 還沒": "Task: no",
  "賓果 ✓": "Bingo ✓",
  "任務 ✓": "Task ✓",
  "改名字、身分或教練": "Change my details",
  "嗯…": "Hmm…",
  "踢誰好呢？": "Who gets it?",
  "騙你的！": "Just kidding!",
  "他要踢走其中一個": "One of them is getting kicked",
  "Garmin 手錶": "Garmin watch",
  "adidas 跑鞋": "adidas shoes",
  "10 週年衣服": "10th anniversary shirt",
  "每一輪會自動往下走。": "Rounds run automatically.",
  "工作人員已經幫你登記好了。": "The staff has checked you off.",
  "完成賓果或任務後，到兌換處請工作人員打勾。": "Finish bingo or the task, then see the prize desk.",
  "兌換已經截止，等一下看大螢幕抽獎。": "Check-off is closed. Watch the big screen for the draw.",
  "可以先鎖螢幕，遊戲開始再打開這頁。": "You can lock your phone and reopen this page later.",
  "抽 3 件 10 週年衣服": "3 anniversary shirts to win",
  "大家一起狂點，幫 Solo 把拉桿拉下來！": "Everyone tap to help Solo pull the lever!",
  "完成賓果或任務的學員，兩個都完成機會加倍": "Members who did bingo or the task. Both = double chance",
  "最後一支拿走 Garmin 手錶": "The last one takes the Garmin watch",
  "最後亮著的手機就是你。": "Yours is the last phone standing.",
  "上台領 Garmin 手錶！": "Come get your Garmin watch!",
  "你的手機暗掉了。": "Your phone went dark.",
  "抬頭看誰撐到最後！": "See who makes it to the end!",
  "這一獎是完成賓果或任務的學員才能抽，": "This one is for members who did bingo or the task.",
  "幫你朋友加油吧！": "Cheer for your friends!",
  // 上方與主持人
  "教練對決應援賽": "Coach Battle: Cheer Race",
  "教練對決應援賽 試玩版": "Coach Battle (demo)",
  "教練對決": "Coach Battle",
  "連線中": "Connecting",
  "連線中斷": "Disconnected",
  "等待手機連線": "Waiting for phones",
  "主持人代碼不對": "Wrong host code",
  "連不上，重試中": "Can’t connect, retrying",
  "單機試玩": "Offline demo",
  "只開大螢幕": "Big screen only",
  "音效：開": "Sound: on",
  "音效：關": "Sound: off",
  "電腦觀眾：開": "Bots: on",
  "電腦觀眾：關": "Bots: off",
  "複製數據": "Copy data",
  "已複製！": "Copied!",
  "請手動複製": "Copy it by hand",
  "全螢幕": "Full screen",
  "關閉": "Close",
  "現場投影的大螢幕": "Big screen",
  "觀眾的手機（你來玩這支）": "Player’s phone (try this one)",
  "開始比賽": "Start",
  "下一位": "Next",
  "倒數中": "Counting down",
  "比賽進行中": "Race in progress",
  "衝線": "Finish",
  "等教練比完": "Waiting for the coaches",
  "登上冠軍台": "Crowning",
  "轉動大轉盤": "Spin the wheel",
  "抽獎中": "Drawing",
  "再玩一場": "Play again",
  "重新開始": "Restart",
  "選錯教練，重選": "Wrong coach, pick again",
  "不在場，重抽": "Not here, draw again",
  "介紹完了，開始比賽": "Intros done, start the race",
  "（空白鍵也可以）": " (or press Space)",
  // 進場
  "手機掃我進場": "Scan to join",
  "手機打開": "Open the",
  "同一個連結": "same link",
  "就能進場": "to join",
  "已進場": "Joined:",
  "人": "",
  "人押": "bets",
  "應援團": "Fans:",
  "教練": "Coach",
  "一": "1",
  "二": "2",
  "三": "3",
  "膠": "G",
  "準備": "Get ready",
  "傑": "J",
  "明": "M",
  "宸": "C",
  "阿": "A",
  // 教練介紹
  "不死鳳凰": "The Undying Phoenix",
  "阿基里斯腱差點撕裂，照樣飛回賽場": "Nearly tore his Achilles. Flew right back.",
  "雄中田徑隊 菁英選手": "Kaohsiung High track team elite",
  "大專盃 健美先生": "College bodybuilding champion",
  "Garmin 特約贊助 HYROX 混合訓練選手": "Garmin-sponsored HYROX athlete",
  "靦腆小鮮肉": "The Shy Heartthrob",
  "場下害羞，場上不留情": "Shy off the track, ruthless on it",
  "現役室內賽 王者": "Reigning indoor champion",
  "800 公尺 1:59.59": "800 m in 1:59.59",
  "HYROX 明日之星": "HYROX rising star",
  "長跑一哥": "King of Distance",
  "馬拉松界，聽到名字就聞風喪膽": "Marathoners hear his name and tremble",
  "台北馬全馬 2:31:39": "Taipei Marathon 2:31:39",
  "今年重返 馬拉松百傑榮耀": "Back in Taiwan’s marathon Top 100",
  "海軍陸戰隊 兩棲偵搜大隊": "Marine Corps Amphibious Recon",
  "奪牌推手": "The Medal Maker",
  "五分割帽不離頭，出國比賽不空手": "Never without his cap, or a medal",
  "左營國訓中心 專業教練": "National Training Center coach",
  "帶台灣國手出國奪牌": "Takes Team Taiwan to medals abroad",
  "獎牌背後的 關鍵人物": "The key man behind the medals",
  // 三關
  "一二三木頭人": "Red Light, Green Light",
  "綠框狂點 ▲ 跑，教官回頭就停手": "Green: tap ▲ run. He turns: stop!",
  "手機整個畫面都能點，看大螢幕就好": "Tap anywhere on your phone, eyes on the big screen",
  "教官轉身時狂點，回頭時不准動！": "Tap like crazy when his back is turned. Freeze when he looks!",
  "亂動被抓，教練要罰站": "Move and get caught? Your coach stands still.",
  "福利社道具戰": "Item Battle",
  "幫自己人 ▲ 變快，整對手 ▼ 變慢": "Boost yours ▲ faster, hit rivals ▼ slower",
  "手機會發道具，選一個丟出去": "Your phone deals items. Pick one and throw it.",
  "能量膠、Solo 親一下 ▲　跨欄、老人 ▼": "Energy gel, Solo’s kiss ▲   Hurdle, old man ▼",
  "看大螢幕，你的名字會跟著道具飛": "Watch the big screen: your name flies with it",
  "最後衝刺": "Final Sprint",
  "左右輪流狂點，越快 ▲ 教練越快": "Tap left, right! Faster taps ▲ faster coach",
  "兩隻拇指左右輪流狂點": "Two thumbs: left, right, left, right",
  "點越快，教練衝越快！": "The faster you tap, the faster your coach!",
  "不用看手機，點就對了": "Don’t look down, just tap",
  // 比賽中
  "▼ 罰站": "▼ Frozen",
  "▲ 變快": "▲ Fast",
  "▼ 變慢": "▼ Slow",
  "▼ 摔倒": "▼ Fell",
  "▼ 閃老人": "▼ Dodge",
  "▼ 跨欄": "▼ Hurdle",
  "▲ 被親到": "▲ Kissed",
  "▲ 加速": "▲ Boost",
  "領先": "Leader",
  "普通": "Normal",
  "散步中，借過": "Just strolling…",
  "啪！": "SPLAT!",
  "爬起來繼續跑": "Up and running again",
  "哎唷！": "Ouch!",
  "喂！": "Hey!",
  "誰推我！": "Who pushed me!",
  "又是你！": "You again!",
  "哎！": "Argh!",
  "嘿嘿": "Hehe",
  "走開啦": "Move it",
  "借過～": "Excuse me~",
  "送你一程": "Off you go",
  // 結尾
  "應援賽冠軍": "Cheer Race winner",
  "木頭王": "Freeze King",
  "道具王": "Item King",
  "狂點王": "Tap King",
  "沒有人押": "No bets",
  "真人對決，誰是冠軍？": "Real-life battle: who won?",
  "確定": "Is ",
  "是冠軍？": " the champion?",
  "沒有人押他，按確認後全場一起抽": "Nobody bet on him, so everyone is in the draw",
  "確認": "Confirm",
  "選錯了": "Go back",
  "閒雜人等全部清場": "Everyone else, off the stage!",
  "沒有人押中，全場一起抽 adidas 跑鞋": "Nobody got it right. Everyone can win adidas shoes!",
  "恭喜抽中 adidas 跑鞋": "You won adidas running shoes!",
  // 主持人提示
  "用手機打開同一個連結就能進場，你會變成看台上的小人。": "Open the same link on a phone to join.",
  "大家掃 QR code 進場。人到齊再按開始。": "Everyone scans the QR code. Press Start when all are in.",
  "念完再按，不會自動跳。": "Press when you’re done talking. It won’t skip by itself.",
  "拿手機玩，抬頭看大螢幕就好。": "Play on your phone, eyes on the big screen.",
  "四位教練比完後，在大螢幕點冠軍的名字，再按確認。放著不動也沒關係。": "After the coaches finish, click the champion’s name and confirm. It can wait as long as you like.",
  "只從押中的人裡面抽。": "Only people who bet right are in.",
  "抽到的人不在場，可以重抽。": "Winner not here? Draw again.",
  // 手機
  "活動還沒開始，先等一下。": "Not started yet, hang on.",
  "主持人一開場，這裡會自動進去。": "You’ll get in automatically when the host opens.",
  "連線中…": "Connecting…",
  "連線比較慢，正在重試…": "Slow connection, retrying…",
  "網路不太穩。請換成 4G／5G 或現場 Wi-Fi，會自動再連。": "Shaky network. Try mobile data or the venue Wi-Fi. It reconnects by itself.",
  "找大螢幕…": "Looking for the big screen…",
  "請在電腦上打開同一個連結，大螢幕一開就會自動連上。": "Open the same link on a computer.",
  "請先在電腦上打開同一個連結。": "Open the same link on a computer first.",
  "這個畫面要從 Claude 的連結打開，才連得到大螢幕。": "Open this from the Claude link.",
  "連不上。請確認這支手機登入的是同一個 Claude 帳號，再重新整理。": "Can’t connect. Use the same Claude account and refresh.",
  "你押哪一位教練？": "Pick your coach",
  "你的名字（會掛在小人身上）": "Your name (shown on your fan)",
  "大家認得出來的名字": "A name people will know",
  "點一位教練": "Tap a coach",
  "這一場已經開始了": "This race has started",
  "看大螢幕幫忙加油，下一場再進場。": "Cheer along and join the next one.",
  "抬頭看大螢幕，": "Look at the big screen.",
  "看台上掛著你名字的小人就是你。": "The fan with your name is you.",
  "我要改押別人": "Change my bet",
  "我押的教練": "My coach",
  "看大螢幕，教練出場": "Eyes up, here come the coaches",
  "手指準備": "Fingers ready",
  "第一關：一二三木頭人": "Stage 1: Red Light, Green Light",
  "整個畫面都能點，看大螢幕就好。": "Tap anywhere, eyes on the big screen.",
  "抬頭看大螢幕": "Eyes on the big screen",
  "教官轉身就狂點，回頭就停手": "His back is turned: tap! He looks: stop!",
  "跑！": "GO!",
  "快點這裡！": "Tap here!",
  "▲ 有在動，再快一點": "▲ Moving, go faster",
  "整個畫面都能點": "Tap anywhere",
  "停！": "STOP!",
  "手放開，不准動": "Hands off, don’t move",
  "教官正在看你": "He’s looking at you",
  "被抓了": "CAUGHT",
  "下一輪再加油": "Get it next round",
  "丟完抬頭看大螢幕": "Throw it, then look up",
  "看大螢幕！": "Look up!",
  "▼ 要跨欄，會變慢": "▼ Has to jump, slows down",
  "▼ 要閃人，會變慢": "▼ Has to dodge, slows down",
  "真人數據": "Player data",
  "大螢幕": "Big screen",
  "觀眾手機": "Player phone",
  "補貨中…": "Restocking…",
  "要整誰？": "Who gets it?",
  "選一個道具": "Pick an item",
  "▼ 對手變慢": "▼ Slow a rival",
  "抬頭看！": "LOOK UP!",
  "你的道具正在飛": "Your item is in the air",
  "綠色幫自己人，藍色整對手": "Green helps your coach, blue hits a rival",
  "下一個道具準備中…": "Next item coming…",
  "送到了！": "Delivered!",
  "打中了！": "Hit!",
  "能量膠": "Energy gel",
  "Solo 親一下": "Solo’s kiss",
  "跨欄": "Hurdle",
  "操場老人": "Old man",
  "▲ 全身充滿力量": "▲ Full of power",
  "▲ 正在加速": "▲ Speeding up",
  "三個跨欄排好了！": "Three hurdles in a row!",
  "▼ 要繞路": "▼ Has to go around",
  "左右輪流狂點！": "Left, right, left, right!",
  "左": "L",
  "右": "R",
  "輪流點": "Take turns",
  "換另一腳": "Other foot",
  "左腳": "Left foot",
  "右腳": "Right foot",
  "贏了！": "WON!",
  "好拚！": "Great effort!",
  "真人對決": "Real battle",
  "放下手機，大聲幫他加油！": "Put the phone down and cheer!",
  "可以先鎖螢幕，抽獎時再打開就好。": "You can lock it and come back for the draw.",
  "押中了！": "You got it!",
  "就是你！": "It’s you!",
  "中獎": "WINNER",
  "快上台領 adidas 跑鞋。": "Go get your adidas shoes.",
  "謝謝你的應援！": "Thanks for cheering!",
  "你在抽獎名單裡！": "You’re in the draw!",
  "看大螢幕。": "Watch the big screen.",
  "這次沒押中": "Not this time"
};
const K = "(傑化|明儒|宸瑨|阿哲)", ENR = [
  [/^可抽獎 (\d+) 人$/, (m) => `In the draw: ${m[1]}`],
  [/^(\d+) 支手機亮著，每一輪暗掉一半$/, (m) => `${m[1]} phones lit, half go dark each round`],
  [/^(\d+) 支手機亮著$/, (m) => `${m[1]} phones lit`],
  [/^還剩 (\d+) 支$/, (m) => `${m[1]} left`],
  [/^完成賓果或任務的 (\d+) 人都在裡面，兩個都完成機會加倍$/, (m) => `${m[1]} people qualified. Both done = double chance`],
  [/^(.+)教練 來了！$/, (m) => `Here comes Coach ${CN[m[1]] || m[1]}!`],
  [/^Garmin 手錶 被 (.+) 帶走了。$/, (m) => `${m[1]} won the Garmin watch.`],
  [`^已連上 (\\d+) 支手機$`, (m) => `${m[1]} phone${m[1] === "1" ? "" : "s"} connected`],
  [`^下一位：${K}$`, (m) => `Next: ${CN[m[1]]}`],
  [`^確認：${K}是冠軍$`, (m) => `Confirm: ${CN[m[1]]} wins`],
  [`^第 (\\d) 關$`, (m) => `STAGE ${m[1]}`],
  [`^第 (\\d) 關　(.+)$`, (m) => `Stage ${m[1]}: ${T(m[2])}`],
  [`^第 (\\d+) / (\\d+) 圈$`, (m) => `Lap ${m[1]} / ${m[2]}`],
  [`^差 ([\\d.]+) m$`, (m) => `-${m[1]} m`],
  [`^(\\d+) 人$`, (m) => m[1]],
  [`^${K}教練$`, (m) => `Coach ${CN[m[1]]}`],
  [`^${K}教練 衝線！$`, (m) => `${CN[m[1]]} finishes first!`],
  [`^${K}教練是冠軍！$`, (m) => `Coach ${CN[m[1]]} is the champion!`],
  [`^${K}教練獲勝！$`, (m) => `Coach ${CN[m[1]]} wins!`],
  [`^冠軍是 ${K}教練！$`, (m) => `Champion: Coach ${CN[m[1]]}!`],
  [`^押 ${K}教練$`, (m) => `Bet on Coach ${CN[m[1]]}`],
  [`^獲勝的是 ${K}教練。$`, (m) => `Coach ${CN[m[1]]} won.`],
  [`^應援賽冠軍：${K}$`, (m) => `Cheer Race winner: ${CN[m[1]]}`],
  [`^第 (\\d) 名・(\\d+) 人押$`, (m) => `#${m[1]} · ${m[2]} bet${m[2] === "1" ? "" : "s"}`],
  [`^點 (\\d+) 下，一次都沒被抓$`, (m) => `${m[1]} taps, never caught`],
  [`^點 (\\d+) 下，被抓 (\\d+) 次$`, (m) => `${m[1]} taps, caught ${m[2]}x`],
  [`^丟了 (\\d+) 個道具$`, (m) => `${m[1]} items thrown`],
  [`^衝刺 (\\d+) 步，每秒 ([\\d.]+) 下$`, (m) => `${m[1]} steps, ${m[2]} a second`],
  [`^按確認後，他會登上冠軍台，再從押他的 (\\d+) 人裡面抽獎$`, (m) => `He takes the podium, then we draw from his ${m[1]} fan${m[1] === "1" ? "" : "s"}`],
  [`^押中的 (\\d+) 人，抽 adidas 跑鞋$`, (m) => `${m[1]} right bet${m[1] === "1" ? "" : "s"}, one pair of adidas shoes`],
  [`^亂動被抓，${K}$`, (m) => `moved! ${CN[m[1]]}`],
  [`^請 Solo 親 ${K}$`, (m) => `sent Solo to kiss ${CN[m[1]]}`],
  [`^餵 ${K} 能量膠$`, (m) => `gave ${CN[m[1]]} a gel`],
  [`^在 ${K} 前面擺跨欄$`, (m) => `put a hurdle before ${CN[m[1]]}`],
  [`^請老人擋 ${K}$`, (m) => `sent an old man at ${CN[m[1]]}`],
  [`^(.+) 亂動！$`, (m) => `${m[1]} moved!`],
  [`^(.+) ▲ 啾！$`, (m) => `${m[1]} ▲ Mwah!`],
  [`^(.+) ▲ 加速$`, (m) => `${m[1]} ▲ Boost`],
  [`^(.+) ▼ (跨欄|操場老人)$`, (m) => `${m[1]} ▼ ${EN[m[2]]}`],
  [`^(.+) 押 ${K}$`, (m) => `${m[1]} → ${CN[m[2]]}`],
  [`^擺在 ${K} 前面$`, (m) => `Put before ${CN[m[1]]}`],
  [`^擋住 ${K}$`, (m) => `Block ${CN[m[1]]}`],
  [`^${K} 小心跨欄！$`, (m) => `${CN[m[1]]}, watch the hurdles!`],
  [`^(.+) 擺上最後一個$`, (m) => `${m[1]} added the last one`],
  [`^老人散步中，${K} 快閃！$`, (m) => `Old men strolling. Dodge, ${CN[m[1]]}!`],
  [`^(.+) 請來最後一位$`, (m) => `${m[1]} called in the last one`],
  [`^${K} 摔了！$`, (m) => `${CN[m[1]]} is down!`],
  [`^Solo 親了 ${K}！$`, (m) => `Solo kissed ${CN[m[1]]}!`],
  [`^${K} 吃到了！$`, (m) => `${CN[m[1]]} got it!`],
  [`^命中 ${K}，▼ 變慢$`, (m) => `Hit ${CN[m[1]]}, ▼ slower`],
  [`^▼ ${K} 要摔了$`, (m) => `▼ ${CN[m[1]]} is going down`],
  [`^老人擋住 ${K}！$`, (m) => `Old men are blocking ${CN[m[1]]}!`],
  [`^(能量膠|Solo 親一下|跨欄|操場老人) 飛向 ${K}…$`, (m) => `${EN[m[1]]} flying to ${CN[m[2]]}…`],
  [`^選了${K}，再填名字$`, (m) => `${CN[m[1]]} it is. Now your name`],
  [`^押 ${K}，進場！$`, (m) => `Bet on ${CN[m[1]]}, let’s go!`],
  [`^(.+)，你進場了！$`, (m) => `${m[1]}, you’re in!`],
  [`^你讓${K}：$`, (m) => `${CN[m[1]]} is `],
  [`^你讓${K}：普通$`, (m) => `${CN[m[1]]} is Normal`],
  [`^▲ ${K} 變快了！$`, (m) => `▲ ${CN[m[1]]} is faster!`],
  [`^▲ ${K} 變快$`, (m) => `▲ ${CN[m[1]]} faster`],
  [`^▲ ${K}變快了$`, (m) => `▲ ${CN[m[1]]} is faster`],
  [`^▼ ${K}變慢了$`, (m) => `▼ ${CN[m[1]]} is slower`],
  [`^▼ ${K} 要罰站$`, (m) => `▼ ${CN[m[1]]} has to freeze`],
  [`^${K} 前面$`, (m) => `In front of ${CN[m[1]]}`],
  [`^你的(能量膠|Solo 親一下|跨欄|操場老人)(送到了|命中)$`, (m) => `Your ${EN[m[1]].replace("Solo’s", "Solo")} ${m[2] === "命中" ? "hit" : "arrived"}`],
  [`^(\\d+) 步！$`, (m) => `${m[1]} steps!`],
  [`^(\\d+) 步！再快一點$`, (m) => `${m[1]} steps! Faster!`],
  [`^(\\d+) 步！${K} 正在加速$`, (m) => `${m[1]} steps! ${CN[m[2]]} speeds up`],
  [`^${K} 跑第 (\\d) 名$`, (m) => `${CN[m[1]]} came #${m[2]}`],
  [`^${K} 應援賽第 (.) 名$`, (m) => `${CN[m[1]]}: #${m[2]} in the Cheer Race`],
  [`^第一關被抓 (\\d+) 次，用了 (\\d+) 個道具，$`, (m) => `Caught ${m[1]}x, ${m[2]} items thrown,`],
  [`^最後衝刺 (\\d+) 步。$`, (m) => `${m[1]} steps in the sprint.`],
  [`^這次是 (.*)$`, (m) => `The winner is ${m[1]}`]
].map(([p, f]) => [new RegExp(p), f]);
let LG = "zh";
const CJK = /[\u4e00-\u9fff（）]/;
const TC = /* @__PURE__ */ new Map();
function T(s) {
  if (!CJK.test(s)) return s;
  let o = TC.get(s);
  if (o !== void 0) return o;
  const c = s.trim(), a = s.slice(0, s.indexOf(c[0])), b = s.slice(a.length + c.length);
  o = null;
  if (c in EN) o = EN[c];
  else if (CN[c]) o = CN[c];
  else {
    for (const [r, f] of ENR) {
      const m = c.match(r);
      if (m) {
        o = f(m);
        break;
      }
    }
    if (o === null && c.endsWith("（空白鍵也可以）")) {
      const q = c.slice(0, -"（空白鍵也可以）".length);
      o = T(q) + EN["（空白鍵也可以）"];
    }
  }
  o = o === null ? s : a + o + b;
  if (TC.size > 3e3) TC.clear();
  TC.set(s, o);
  return o;
}
(() => {
  const skip = (n) => {
    const p = n.parentElement;
    return !p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName) || p.closest("[data-raw]");
  };
  const text = (n) => {
    if (skip(n)) return;
    if (n.__en !== void 0 && n.data === n.__en) return;
    const z = n.data, d = n.parentElement.dataset.en;
    const e = d !== void 0 ? d : T(z);
    if (e !== z) {
      n.__zh = z;
      n.__en = e;
      n.data = e;
    }
  };
  const attr = (n, k) => {
    const z = n.getAttribute(k);
    if (z && CJK.test(z)) {
      const e = T(z);
      if (e !== z) {
        (n.__za = n.__za || {})[k] = z;
        n.setAttribute(k, e);
      }
    }
  };
  const walk = (r) => {
    if (r.nodeType === 3) return text(r);
    if (r.nodeType !== 1) return;
    for (const k of ["placeholder", "aria-label"]) attr(r, k);
    const w = document.createTreeWalker(r, 5);
    let n;
    while (n = w.nextNode()) {
      if (n.nodeType === 3) text(n);
      else for (const k of ["placeholder", "aria-label"]) attr(n, k);
    }
  };
  const back = () => {
    const w = document.createTreeWalker(document.body, 5);
    let n;
    while (n = w.nextNode()) {
      if (n.nodeType === 3) {
        if (n.__en !== void 0 && n.data === n.__en) n.data = n.__zh;
        n.__en = n.__zh = void 0;
      } else if (n.__za) {
        for (const k in n.__za) n.setAttribute(k, n.__za[k]);
        n.__za = null;
      }
    }
  };
  new MutationObserver((ms) => {
    if (LG !== "en") return;
    for (const m of ms) {
      if (m.type === "characterData") text(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  window.setLang = (l) => {
    l = l === "en" ? "en" : "zh";
    if (l === LG) return;
    LG = l;
    document.documentElement.lang = l === "en" ? "en" : "zh-Hant";
    if (l === "en") walk(document.body);
    else back();
    document.title = l === "en" ? "Coach Battle" : "教練對決應援賽";
    document.querySelectorAll(".lgb").forEach((b) => {
      b.textContent = l === "en" ? "中文" : "English";
    });
  };
})();
const cutName = (s) => {
  s = String(s).normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\u2800\u3164\ufeff\uffa0]/g, "").replace(/(\p{M})\p{M}+/gu, "$1").trim();
  s = [...s].join("");
  return /^[\x20-\x7e\u00c0-\u024f]+$/.test(s) ? s.slice(0, 10).trim() : [...s].slice(0, 6).join("").slice(0, 12);
};
