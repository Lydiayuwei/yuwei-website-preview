/* ============================================================
   網站的資料都在這個檔案。
   1. 只改引號 "" 裡的文字，逗號與括號要留著。
   2. 還不知道的內容寫 "TODO"（或以 TODO 開頭的提醒）；畫面一律不顯示。
   3. 每筆都可加 demo: true，畫面會標「（示範）」，由 showDemo 一次開關。
   4. 每個欄位說明下方有一筆「格式範例」，複製後拿掉前面的 // 再改內容。
   5. 文字要分段時，在兩段之間打 \n\n。
   各頁的瀏覽器標題與搜尋描述寫在各 .html 檔最上方。
   ============================================================ */
const SITE_DATA = {

  /* 是否顯示示範資料。示範項目目前只剩衛教文章與講席照片；要看排版時可暫時改成 true */
  showDemo: false,

  /* ---------- 各頁名稱 ----------
     id 頁面代號（請勿更動）；file 檔名；nav 導覽列文字；heading 頁名；lead 頁名下的一行說明 */
  pages: [
    { id: "home",         file: "index.html",        nav: "",         heading: "行醫與講學", lead: "" },
    { id: "about",        file: "about.html",        nav: "關於醫師", heading: "關於醫師", lead: "學習與行醫的歷程，以及專業資格。" },
    { id: "treatments",   file: "treatments.html",   nav: "治療項目", heading: "治療項目", lead: "看診科別與各項療法的說明。" },
    { id: "articles",     file: "articles.html",     nav: "衛教文章", heading: "衛教文章", lead: "寫給患者與家屬的中醫健康資訊。" },
    { id: "publications", file: "publications.html", nav: "著述",     heading: "著述",     lead: "專書、期刊論文與研討會發表。" },
    { id: "lectures",     file: "lectures.html",     nav: "講席名錄", heading: "講席名錄", lead: "歷年受邀授課與演講的紀錄。" },
  ],

  /* ---------- 醫師基本資料 ----------
     tagline 標語；intro 首頁簡介；introLong 關於頁簡介；footerIntro 頁尾介紹（約 80 字）
     portrait 形象照（直式 4:5）；teachingSince 開始授課的西元年，用來計算授課年資
     specialties 專長；highlights 首頁重點，label 小標、text 內容 */
  profile: {
    name: "王雨薇醫師",
    tagline: "先聽清楚，再談治療。",
    intro: "王雨薇醫師先後就讀心理學與中醫學，現任清渠中醫診所院長，看診範圍為中醫內科、婦科、兒科、皮膚科與針灸，並學習浮針、AMCT 與礒谷式力學療法。",
    introLong: "王雨薇醫師畢業於東吳大學心理學系，於中正大學心理學系取得碩士學位，研究主題為眼動；其後就讀中國醫藥大學學士後中醫學系。曾執業於大成風澤中醫診所，並曾任楊梅風澤中醫診所院長與負責醫師，現任清渠中醫診所院長。\n\n看診範圍為中醫內科、婦科、兒科、皮膚科與針灸，並學習浮針、AMCT 與礒谷式力學療法。2026 年取得日本礒谷式力學療法正師範，同年於日本京都 World Congress of Neurotalk 口頭發表眼肌型重症肌無力，師承李政育醫師中西醫結合神經學脈絡。",
    footerIntro: "王雨薇醫師具心理學與中醫學背景，看診範圍為中醫內科、婦科、兒科、皮膚科與針灸，並學習浮針、AMCT 與礒谷式力學療法。治療方式依個別狀況而異，請於看診時與醫師討論。",
    portrait: "assets/portrait.jpg",
    teachingSince: "2021",
    specialties: ["內科", "婦科", "兒科", "皮膚科", "針灸", "浮針", "AMCT", "礒谷式力學療法"],
    highlights: [
      { label: "現任", text: "清渠中醫診所 院長" },
      { label: "經歷", text: "楊梅風澤中醫診所 院長" },
      { label: "專科", text: "中醫內科、肥胖症中醫、美顏針專科醫師" },
      { label: "著述", text: "《中西醫共治免疫性疾病（上）》\n《中西結合共治肝膽病（上）》\n《中西醫共治腦腫瘤》\n共同作者" },
      { label: "學歷", text: "中國醫藥大學學士後中醫學系\n中正大學心理學系碩士\n東吳大學心理學系學士" },
    ],
  },

  /* ---------- 看診院所（可放多間） ----------
     name 院所全名；shortName 簡稱（兩間以上時，班表格子會顯示簡稱）；role 職稱
     address 地址；phone 預約電話；bookingUrl 線上掛號網址；scheduleFrom 班表起始年月，例如 "2027 年 1 月"
     schedule 班表：day 星期（"一"～"六"）、session 時段（"早"、"午"、"晚"）、time 時間、note 備註 */
  clinics: [
    // 格式範例：
    // { name: "○○中醫診所", shortName: "○○", role: "主治醫師", address: "○○市○○路 1 號", phone: "03-000-0000",
    //   bookingUrl: "https://example.com", scheduleFrom: "2027 年 1 月",
    //   schedule: [ { day: "一", session: "早", time: "09:00–12:00", note: "" } ] },
    { name: "清渠中醫診所", shortName: "清渠", role: "院長", address: "新竹縣竹北市嘉豐十一路二段12號", phone: "TODO",
      bookingUrl: "https://lin.ee/RzG8T9f", scheduleFrom: "TODO",
      schedule: [
        { day: "一", session: "午", time: "14:00–17:30", note: "自費" },
        { day: "一", session: "晚", time: "18:00–21:30", note: "" },
        { day: "二", session: "早", time: "09:00–12:30", note: "" },
        { day: "二", session: "午", time: "14:00–17:30", note: "" },
        { day: "四", session: "早", time: "09:00–12:30", note: "" },
        { day: "四", session: "午", time: "14:00–17:30", note: "" },
        { day: "五", session: "晚", time: "18:00–21:30", note: "" },
        { day: "六", session: "早", time: "09:00–12:30", note: "" },
      ] },
  ],

  /* ---------- 社群連結 ----------
     type facebook／instagram／youtube／line／email；url 網址（email 直接填信箱）。沒有的不顯示 */
  social: [
    // 格式範例：{ type: "facebook", url: "https://www.facebook.com/○○" },
    { type: "facebook",  url: "TODO" },
    { type: "instagram", url: "TODO" },
    { type: "youtube",   url: "TODO" },
    { type: "line",      url: "https://lin.ee/RzG8T9f" },
    { type: "email",     url: "TODO" },
  ],

  /* ---------- 頁尾聲明 ----------
     institution 醫療機構名稱；notice 聲明文字 */
  legal: {
    // 格式範例：institution: "○○中醫診所", notice: "禁止轉錄。",
    institution: "清渠中醫診所",
    notice: "本網站為一般衛教資訊，不能取代看診。文字與圖片禁止任何網際網路服務業者轉錄其內容供人點閱。",
  },

  /* ---------- 治療項目 ----------
     id 網址代號（英文小寫，不可重複）；group "看診科別" 或 "特色療法"；name 名稱；summary 一句話說明
     what 這是什麼；suitable 適合哪些情況；process 看診流程；notes 注意事項 */
  treatments: [
    // 格式範例：{ id: "example", group: "看診科別", name: "○○科", summary: "一句話說明。", what: "", suitable: "", process: "", notes: "" },
    { id: "internal", group: "看診科別", name: "內科", summary: "呼吸道疾病、肝膽腸胃道疾病、慢性腎衰竭、暈眩、頭痛、失眠、三高調理、眼耳鼻疾病、神經相關疾病、免疫疾病、癌症化放療中西醫整合調理。",
      what: "以望、聞、問、切了解作息、飲食與壓力來源，評估臟腑與氣血的狀態，再開立方藥並給予生活調整建議。",
      suitable: "",
      process: "醫師會先了解症狀、病史與目前用藥，診察後說明用藥與調整方向。初診建議攜帶近期健檢報告與用藥清單。",
      notes: "若正在服用西藥、保健食品，或有慢性病與過敏史，請於看診時告知；原有的治療與追蹤請勿自行停止。" },
    { id: "gynecology", group: "看診科別", name: "婦科", summary: "痛經、月經失調、更年期障礙、助孕養胎、產後調理。",
      what: "依月經週期與當下的身體狀態，討論循序漸進的調理計畫。",
      suitable: "",
      process: "醫師會詢問月經週期、經期狀況與生活作息，診察後說明調理方式。",
      notes: "懷孕、備孕或哺乳中，請於看診時先告知醫師。" },
    { id: "pediatrics", group: "看診科別", name: "兒科", summary: "兒童體質調理與青春期轉骨。",
      what: "依孩子的體質與成長階段調理，也關注青春期的體力、作息與身心變化。",
      suitable: "",
      process: "醫師診察後，依年齡與體重斟酌用藥劑量，並考量孩子的服藥習慣。",
      notes: "請告知孩子的過敏史、目前用藥與就醫紀錄。" },
    { id: "dermatology", group: "看診科別", name: "皮膚科", summary: "青春痘、濕疹、蕁麻疹、乾癬。",
      what: "中醫看皮膚，不只看患部，也看整體體質。診療時除了觀察患部的位置、型態與變化，也會了解飲食、睡眠、情緒與生活習慣，從臟腑氣血、陰陽寒熱整體辨證。\n\n辨證之後，再找出可能影響皮膚狀態的內在因素，依個人體質與症狀，擬定用藥與生活調理的方向，兼顧局部症狀與全身的平衡。",
      suitable: "",
      process: "看診時醫師會詢問發作時間、可能的誘發因素、過去的治療與目前用藥，診察後說明調理方式。",
      notes: "看診當天患部請盡量不要上妝，以便觀察。若有過敏史，或正在使用外用藥膏、口服藥，請先告知醫師，原有用藥請勿自行停用。若皮疹快速擴散，或伴隨發燒、眼唇腫脹、呼吸不順，請立即就醫。" },
    { id: "acupuncture", group: "看診科別", name: "針灸", summary: "從經絡穴位與肌肉骨骼一併評估的針刺治療。",
      what: "以細針刺入穴位的治療方式。醫師會從經絡穴位與肌肉骨骼結構一併觀察。",
      suitable: "常見的就診原因包括肩頸僵硬、腰背痠痛、久坐久站的筋骨不適，以及運動拉傷與扭傷。",
      process: "醫師先評估受力與活動方式，再決定取穴與施作，並說明日常姿勢與伸展的注意事項。",
      notes: "空腹或過度疲倦時不宜針灸。若懷孕、有出血傾向、服用抗凝血藥物或裝有心律調節器，請先告知醫師。" },
    { id: "decoction", group: "特色療法", name: "客製化水煎藥", summary: "依個別處方調配並代煎的中藥。",
      what: "醫師依診察結果斟酌藥材、配伍與劑量，擬定個人的水煎藥處方，並隨身體狀態調整。",
      suitable: "可用於病程較長、症候較複雜，或需要細緻調整用藥的情況。水煎藥與科學中藥各有特點，劑型由醫師與您討論。",
      process: "看診後由診所依處方煎煮，分裝成每次服用的藥包，可宅配到府。",
      notes: "保存與服用方式於取藥時說明。若有過敏史或正在服用其他藥物，請先告知醫師。" },
    { id: "facial", group: "特色療法", name: "美顏針", summary: "F.A.C.E. 美顏針、稜鏡效應顏面針法。",
      what: "美顏針是以細針施作於頭、頸與臉部的針灸方式。F.A.C.E. 是 Facial Acupuncture for Charm and Elegance 的縮寫，由韓國宋貞和醫師在 2000 年前後提出，將傳統針灸與臉部肌肉、筋膜的解剖觀念結合。",
      suitable: "",
      process: "醫師先了解體質與臉部狀況，再依臉型與肌肉分布，決定進針的位置、方向與深度。使用的針很細，直徑約 0.10–0.14 公釐，過程中可能有短暫的痠脹感。",
      notes: "自費項目，施作前由醫師評估是否適合。施作後可能有少量出血或小範圍瘀青。若懷孕、服用抗凝血藥物、凝血功能異常、有蟹足腫體質、容易暈針，或臉部皮膚有傷口與感染，請先告知醫師。" },
    { id: "fsn", group: "特色療法", name: "浮針", summary: "在皮下淺筋膜層操作的針法。",
      what: "浮針由符仲華博士於 1996 年創立。使用特製套管針平行皮膚刺入，留置在皮下疏鬆結締組織層，以扇形「掃散」手法操作，不深入肌肉層。",
      suitable: "常應用於肩頸僵硬、五十肩、網球肘、媽媽手、下背痛、膝部不適與足底筋膜疼痛。",
      process: "醫師依患部肌肉的狀態選擇進針位置，並引導患部進行適當的肢體活動（再灌注活動）。",
      notes: "自費項目，施作前由醫師評估是否適合。若懷孕、有出血傾向、服用抗凝血藥物，或施作部位有傷口與感染，請先告知醫師。" },
    { id: "amct", group: "特色療法", name: "AMCT", summary: "以活化器進行的脊骨神經調整手法。",
      what: "AMCT 是 Activator Methods Chiropractic Technique 的縮寫，結合動態長短腳檢測與活化器的脈衝調整，過程不需要大幅度扭轉或快速施力。",
      suitable: "常見的就診原因包括長期肩頸、胸背、腰部痠痛，骨盆不適與姿勢失衡；兒童與青少年可先做姿勢評估。",
      process: "先觀察長短腳的變化，評估脊椎、骨盆與關節的活動狀態，再以活化器調整。",
      notes: "自費項目，施作前由醫師評估是否適合，並說明調整方式。若有骨質疏鬆、近期骨折或曾接受脊椎手術，請先告知醫師。" },
    { id: "isogai", group: "特色療法", name: "礒谷式力學療法", summary: "源自日本，以髖關節力學為核心的調整方法。",
      what: "由日本的礒谷公良於 1951 年提出，重視左右髖關節角度與下肢排列的關係。",
      suitable: "常見的評估項目包括髖關節、骨盆、下肢排列、脊椎曲線與姿勢平衡。",
      process: "先觀察兩側肢體長度與姿勢變化，再依年齡與身體狀態，選擇綁帶調整、壓膝矯正、骨盆調整、正坐法或陶枕矯正法等方式。",
      notes: "自費項目，施作前由醫師評估是否適合。若曾接受髖關節手術、近期骨折或正在懷孕，請先告知醫師。" },
  ],

  /* ---------- 衛教文章 ----------
     id 文章代號（英文或數字，不可重複，會成為網址）；date 日期 "2027-01-05"；category 分類
     title 標題；summary 摘要；body 全文 */
  articles: [
    // 格式範例：{ id: "sleep-01", date: "2027-01-05", category: "內科", title: "標題", summary: "摘要", body: "第一段。\n\n第二段。" },
    { id: "demo-1", date: "2026-11-20", category: "分類甲", title: "文章標題一", summary: "這裡是文章摘要。", body: "這裡是示範內文的第一段，用來確認字級、行距與段落間距。\n\n這裡是示範內文的第二段。", demo: true },
    { id: "demo-2", date: "2026-10-15", category: "分類乙", title: "文章標題二", summary: "這裡是文章摘要。", body: "這裡是示範內文。", demo: true },
    { id: "demo-3", date: "2026-09-10", category: "分類甲", title: "文章標題三", summary: "這裡是文章摘要。", body: "這裡是示範內文。", demo: true },
    { id: "demo-4", date: "2026-08-05", category: "分類丙", title: "文章標題四", summary: "這裡是文章摘要。", body: "這裡是示範內文。", demo: true },
  ],

  /* ---------- 經絡年表 ----------
     只放約 8–14 個關鍵轉折，畫面順序就是這裡的順序。
     year 年份，可寫 "2019 年起"；month 月份；category 分類小標
     type career（學經歷）／book（著作）／talk（演講與發表）；title 標題；desc 說明 */
  milestones: [
    // 格式範例：{ year: "2027", month: "3", category: "著作", type: "book", title: "《書名》", desc: "○○出版社" },
    { year: "", month: "", category: "學歷", type: "career", title: "東吳大學", desc: "心理學系 學士" },
    { year: "", month: "", category: "學歷", type: "career", title: "中正大學", desc: "心理學系 碩士（眼動研究）" },
    { year: "", month: "", category: "學歷", type: "career", title: "中國醫藥大學", desc: "學士後中醫學系" },
    { year: "2019", month: "", category: "經歷", type: "career", title: "楊梅風澤中醫診所", desc: "曾任院長／負責醫師（曾執業於大成風澤中醫診所）" },
    { year: "2021", month: "3", category: "演講", type: "talk", title: "台北國際中醫藥學術論壇", desc: "喉癌的中西醫治療及病例分析" },
    { year: "2021 年起", month: "", category: "教職", type: "career", title: "勞動部勞動力發展署桃竹苗分署", desc: "講師（傳統整復推拿與腳底按摩調理課程）" },
    { year: "2022", month: "12", category: "專科", type: "career", title: "美顏針專科醫師", desc: "台灣顏面針灸醫學會" },
    { year: "2023", month: "", category: "著作", type: "book", title: "專書合著出版", desc: "《中西醫共治腦腫瘤》、《中西結合共治肝膽病（上）》" },
    { year: "2024", month: "12", category: "指導醫師", type: "career", title: "臨床醫學指導教師", desc: "中醫醫療機構負責醫師訓練" },
    { year: "2026", month: "7", category: "培訓", type: "career", title: "礒谷式力學療法 正師範", desc: "日本礒谷式力学療法宗家" },
    { year: "2026", month: "9", category: "國際發表", type: "talk", title: "World Congress of Neurotalk", desc: "日本京都，眼肌型重症肌無力口頭發表" },
    { year: "2026", month: "12", category: "專科", type: "career", title: "肥胖症中醫專科醫師", desc: "中華民國肥胖研究學會" },
    { year: "2027", month: "1", category: "專科", type: "career", title: "中醫內科專科醫師", desc: "中華民國中醫內科醫學會" },
    { year: "", month: "", category: "現職", type: "career", title: "清渠中醫診所", desc: "院長" },
  ],

  /* ---------- 專業資質 ----------
     group "醫師與專科資格"／"臨床技術與講師認證"／"學會職務與教職"
     name 名稱；issuer 發證單位；year 年份（有年份時顯示年份，沒有才顯示發證單位）；每組由舊到新排列 */
  credentials: [
    // 格式範例：{ group: "醫師與專科資格", name: "○○專科醫師", issuer: "○○醫學會", year: "2020" },
    { group: "醫師與專科資格", name: "中醫師", issuer: "衛生福利部", year: "2019" },
    { group: "醫師與專科資格", name: "美顏針專科醫師", issuer: "台灣顏面針灸醫學會", year: "2022" },
    { group: "醫師與專科資格", name: "臨床醫學指導教師：內科、針灸科", issuer: "台灣中醫醫學教育學會", year: "2024" },
    { group: "醫師與專科資格", name: "肥胖症中醫專科醫師", issuer: "中華民國肥胖研究學會", year: "2026" },
    { group: "醫師與專科資格", name: "中醫內科專科醫師", issuer: "中華民國中醫內科醫學會", year: "2027" },
    { group: "臨床技術與講師認證", name: "浮針醫學巡講班 研習", issuer: "台灣浮針醫學會", year: "2023" },
    { group: "臨床技術與講師認證", name: "國際小顏矯正師", issuer: "日本小顏矯正師認定協會", year: "2025" },
    { group: "臨床技術與講師認證", name: "礒谷式力學療法 健康指導員", issuer: "礒谷式力学療法総本部", year: "2026" },
    { group: "臨床技術與講師認證", name: "ISAT AMCT 活化器脊骨神經整療 檢定合格", issuer: "世界脊柱健康醫學聯合總會", year: "2026" },
    { group: "臨床技術與講師認證", name: "國際骨盤矯正師", issuer: "日本小顏矯正師認定協會", year: "2026" },
    { group: "臨床技術與講師認證", name: "礒谷式力學療法 法術師正師範", issuer: "礒谷式力学療法宗家", year: "2026" },
    { group: "臨床技術與講師認證", name: "稜鏡效應顏面針法認證醫師", issuer: "", year: "2026" },
    { group: "學會職務與教職", name: "勞動部勞動力發展署桃竹苗分署 講師", issuer: "", year: "2021 年起" },
    { group: "學會職務與教職", name: "中華民國中西結合神經醫學會 理事", issuer: "", year: "2021–2024" },
    { group: "學會職務與教職", name: "中醫癌症醫學會 理事", issuer: "", year: "2024–2027" },
    { group: "學會職務與教職", name: "中醫肝病醫學會 監事", issuer: "", year: "2024–2027" },
    { group: "學會職務與教職", name: "中國鍼灸學會 理事", issuer: "", year: "2025–2028" },
  ],

  /* ---------- 專書與合著 ----------
     title 書名；year 年份；role 角色（作者、合著…）；chapters 撰寫章節；publisher 出版社；isbn ISBN
     cover 直式書封 3:4，例如 "assets/book-1.jpg"；summary 摘要；link 連結 */
  books: [
    // 格式範例：{ title: "《書名》", year: "2027", role: "合著", chapters: "第三章", publisher: "○○出版社", isbn: "", cover: "assets/book-1.jpg", summary: "", link: "" },
    { title: "《中西醫共治免疫性疾病（上）》", year: "2024", role: "共同作者", chapters: "第 10 章 類風濕性關節炎", publisher: "元氣齋", isbn: "9786269842421", cover: "assets/book-immune.jpg", summary: "", link: "https://www.books.com.tw/products/0011008180" },
    { title: "《中西結合共治肝膽病（上）》", year: "2023", role: "共同作者", chapters: "第二章：病毒感染之急慢性肝炎；藥物、毒物性急性肝炎；肝硬化、腹水及其他併發症", publisher: "元氣齋", isbn: "9786269715725", cover: "assets/book-liver.jpg", summary: "", link: "https://www.books.com.tw/products/0010961399" },
    { title: "《中西醫共治腦腫瘤》", year: "2023", role: "共同作者", chapters: "第九章 腦下垂體及下視丘疾病", publisher: "元氣齋", isbn: "9789869875998", cover: "assets/book-brain.jpg", summary: "", link: "https://www.books.com.tw/products/0010944912" },
  ],

  /* ---------- 期刊論文 ----------
     year 年；month 月；title 篇名；authors 作者（依序）；role 角色（第一作者…）
     journal 期刊；volume 卷期；pages 頁碼；link 連結 */
  papers: [
    // 格式範例：{ year: "2027", month: "", title: "篇名", authors: "王雨薇、○○○", role: "第一作者", journal: "○○雜誌", volume: "12(3)", pages: "45–52", link: "" },
    { year: "2026", month: "12", title: "中西醫結合治療西醫長期用藥無法緩解的免疫性胸腺濾泡型眼肌型重症肌無力：以育生補中益氣湯加方促使抗體提高、症狀改善、遞減西藥，再配合育生溫膽湯合併育生免疫過亢方動態靈活穿插運用的病例報告", authors: "王雨薇、柯中龍、李政育", role: "第一作者", journal: "中西結合神經醫學雜誌", volume: "19(2)", pages: "79–89", link: "https://www.tcwmna.org.tw/u5/20261128/06-20261128.pdf" },
    { year: "2026", month: "6", title: "探討眼瞼下垂（Blepharoptosis/Ptosis）臨床之中西醫結合之鑑別診斷與療效之醫案研究", authors: "", role: "第一作者", journal: "中國鍼灸學雜誌", volume: "14(1)", pages: "53–72", link: "https://www.airitilibrary.com/Publication/alDetailedMesh?DocID=23119683-N202607080009-00003" },
    { year: "2026", month: "6", title: "嗅幻覺之中醫辨證治療：病例報告與病機探討", authors: "", role: "第三作者", journal: "中國鍼灸學雜誌", volume: "14(1)", pages: "73–87", link: "https://www.airitilibrary.com/Publication/alDetailedMesh?DocID=23119683-N202607080009-00004" },
    { year: "2022", month: "6", title: "中醫治療嬰兒腸絞痛：文獻回顧", authors: "王雨薇、何信諄、施沛志、侯耀華、王鵬鈞、姜智釗", role: "第一作者", journal: "中醫家庭醫學雜誌", volume: "1(1)", pages: "3–19", link: "" },
    { year: "2020", month: "12", title: "從晉代到近代：中草藥外敷燒燙傷效果及不良反應之系統性文獻回顧", authors: "古佳穎、王雨薇、林佳葦、陳瑋羚、葉兼碩", role: "第二作者", journal: "中醫藥研究論叢", volume: "23(3)", pages: "111–127", link: "https://tpl.ncl.edu.tw/NclService/JournalContentDetail?SysId=A2022273712" },
  ],

  /* ---------- 研討會發表 ----------
     year 年；month 月；event 會議名稱；place 地點；title 題目；format 形式（口頭發表、壁報…）；link 連結 */
  conferences: [
    // 格式範例：{ year: "2027", month: "5", event: "○○年會", place: "台北", title: "題目", format: "壁報", link: "" },
    { year: "2026", month: "9", event: "16th Annual World Congress of Neurotalk", place: "日本京都", title: "Ocular Myasthenia Gravis: A Traditional Chinese Medicine Perspective on Immunopathology and Disease Progression", format: "口頭發表", link: "" },
  ],

  /* ---------- 講席名錄 ----------
     year 年；month 月；unit 邀請單位；unitType 公會／學會／學校／政府單位／國際會議；topic 講題；theme 主題；course: true 表示持續授課，不計入演講場次 */
  lectures: [
    // 格式範例：{ year: "2027", month: "3", unit: "○○公會", unitType: "公會", topic: "講題", theme: "婦科" },
    { year: "2026", month: "12", unit: "中國鍼灸學會", unitType: "學會", topic: "不只是「瞼廢」：從神經修復看眼瞼下垂的中西醫治療", theme: "神經眼科" },
    { year: "2026", month: "12", unit: "中華民國中西結合神經醫學會", unitType: "學會", topic: "中西醫結合治療西醫長期用藥無法緩解的免疫性胸腺濾泡型眼肌型重症肌無力病例報告", theme: "神經免疫" },
    { year: "2026", month: "9", unit: "16th Annual World Congress of Neurotalk", unitType: "國際會議", topic: "Ocular Myasthenia Gravis: A Traditional Chinese Medicine Perspective on Immunopathology and Disease Progression（日本京都，口頭發表）", theme: "神經免疫" },
    { year: "2024", month: "7", unit: "台北市中醫師公會", unitType: "公會", topic: "中醫治療類風濕關節炎的特點與方法", theme: "免疫" },
    { year: "2024", month: "6", unit: "新北市中醫師公會", unitType: "公會", topic: "肝炎及肝硬化（「肝膽疾病」帶狀研討會）", theme: "肝病" },
    { year: "2023", month: "3", unit: "新北市中醫師公會", unitType: "公會", topic: "李政育腦腫瘤的中醫治療思想經驗傳承（第 93 屆國醫節 2023 中醫藥臨床學術大會，與李政育醫師共同主講）", theme: "腫瘤" },
    { year: "2021 年起", month: "", unit: "勞動部勞動力發展署桃竹苗分署", unitType: "政府單位", course: true, topic: "基礎經絡理論（傳統整復推拿與腳底按摩調理課程）", theme: "經絡" },
    { year: "2021", month: "12", unit: "中華民國中西結合神經醫學會", unitType: "學會", topic: "喉癌及其化放療併發症之中西醫診治", theme: "腫瘤" },
    { year: "2021", month: "8", unit: "桃園市中醫師公會", unitType: "公會", topic: "中醫專家門診在內分泌疾病的中西醫結合治療（帶狀課程）", theme: "內分泌" },
    { year: "2021", month: "3", unit: "台北市中醫師公會", unitType: "公會", topic: "喉癌的中西醫治療及病例分析（第 13 屆台北國際中醫藥學術論壇）", theme: "腫瘤" },
  ],

  /* ---------- 講席掠影 ----------
     src 照片路徑（橫式 3:2）；alt 照片說明 */
  photos: [
    // caption 是照片下方的小字；alt 描述畫面。新照片往下加一行，排列會自動調整。
    { src: "assets/lecture-2026-acupuncture.jpg", caption: "2026 中國鍼灸學會", alt: "王雨薇醫師站在講台後演講，右側投影幕上是眼瞼下垂的初診決策流程圖" },
    { src: "assets/lecture-2026-neurology.jpg", caption: "2026 中華民國中西結合神經醫學會", alt: "王雨薇醫師演講後手持感謝狀，與兩位與會者在投影幕前合影" },
    { src: "assets/lecture-2026-kyoto-talk.jpg", caption: "2026 京都 Neurotalk", alt: "王雨薇醫師在講台後以英文投影片演講，右側投影幕標題為 The TCM Lens: Built for a Moving Target" },
    { src: "assets/lecture-2024-newtaipei.jpg", caption: "2024 新北市中醫師公會", alt: "王雨薇醫師站在投影幕旁講課，畫面為肝硬化課程的報告大綱" },
    { src: "assets/lecture-2023-newtaipei.jpg", caption: "2023 新北市中醫師公會", alt: "王雨薇醫師手持麥克風站在講台旁，望向投影幕演講，講台上擺著花束" },
    { src: "assets/lecture-2021-taipei.jpg", caption: "2021 台北市中醫師公會", alt: "王雨薇醫師戴著口罩站在講台後，左側投影幕上是講題「喉癌的中西醫治療與病例分析」" },
  ],
};
