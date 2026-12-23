/* Jiang Lab — Bilingual i18n, Interactive Research Stack, Annual Publication Chart,
   Citation/BibTeX Copy, Scroll-Spy, Reveal Animations, Mobile Drawer & Lightbox */

const TRANSLATIONS = {
  zh: {
    pageTitle: "江炳煌實驗室｜有機光電與薄膜介面研究｜明志科技大學",
    pageTitles: {
      home: "江炳煌實驗室｜有機光電與薄膜介面研究｜明志科技大學",
      research: "研究方向｜江炳煌實驗室｜明志科技大學",
      people: "主持人與團隊｜江炳煌實驗室｜明志科技大學",
      facilities: "實驗設備｜江炳煌實驗室｜明志科技大學",
      publications: "著作與專利｜江炳煌實驗室｜明志科技大學",
      teaching: "開設課程｜江炳煌實驗室｜明志科技大學",
      join: "加入與聯絡｜江炳煌實驗室｜明志科技大學"
    },
    skipLink: "跳至主要內容",
    brandName: "江炳煌實驗室",
    brandSub: "明志科技大學",
    brandSubFull: "明志科技大學",
    navHome: "首頁",
    navResearch: "研究方向",
    navPI: "主持人與團隊",
    navFacilities: "實驗設備",
    navPublications: "著作與專利",
    navTeaching: "開設課程",
    navJoin: "加入與聯絡",

    nextFacilities: "檢視實驗室與共用表徵設備",
    nextPublications: "檢視 68 篇著作與專利",
    nextJoin: "聯絡與申請加入",
    nextTeaching: "檢視開設課程",
    nextResearch: "瀏覽研究主軸",
    nextPeople: "認識主持人與研究團隊",
    nextIndustry: "檢視產學合作與技術驗證能力",

    joinGuideTitle: "來信與預約面談建議",
    joinGuide1: "大學部專題、碩士班與短期交換／TEEP 實習申請：請附上簡歷、修課紀錄或感興趣的 OPV／OPD 題目與預計時間。",
    joinGuide2: "產學與跨校合作：請簡述預計驗證的材料、薄膜製程需求或合作時程。",
    joinGuide3: "預約至綜合大樓 307-1 室討論前，建議先以電子信箱聯繫確認時間。",

    jumpTraining: "實作訓練",
    jumpTopics: "OPV／OPD 可選題目",
    jumpIndustry: "產學合作與驗證",
    jumpContact: "聯絡與面談",

    topicsHeading: "可選專題與碩論題目範例（OPV & OPD）",
    topicsLead: "以下主題皆聚焦於有機太陽能電池（OPV）與有機光偵測器（OPD），可依學生修課背景、預計停留時間與研究進度進一步調整範圍。",
    topic1Tag: "OPD｜低暗電流與介面工程",
    topic1Title: "SAM／Co-SAM 介面工程抑制 OPD 暗電流與雜訊",
    topic1Desc: "探討自組裝單分子層（SAM／Co-SAM）對有機光偵測器暗電流、載子注入阻擋與低頻雜訊之抑制機制，並建立試片批次再現性評估流程。",
    topic1Audience: "適用：大學部專題／碩士論文／短期實習",
    topic2Tag: "OPD｜近紅外與偏振感測元件",
    topic2Title: "全高分子與近紅外（NIR）偏振感測 OPD 元件開發",
    topic2Desc: "開發全高分子或近紅外有機光偵測器結構，系統性量測光譜響應度、比偵測度（D*）與偏振光學特性，連結主動層形貌與感測效能。",
    topic2Audience: "適用：碩士論文／短期交換・TEEP 實習",
    topic3Tag: "OPV｜高效率與高熱穩定共混微結構",
    topic3Title: "三元／全高分子 OPV 形貌調控與能量損失解析",
    topic3Desc: "調控三元或全高分子有機太陽能電池共混微結構以降低能量損失並提升熱穩定性，結合校內 XRD 與 NSRRC GIWAXS 解析分子堆疊與結晶配向。",
    topic3Audience: "適用：大學部專題／碩士論文",
    topic4Tag: "OPV & OPD｜半透明與室內光電元件",
    topic4Title: "光學微腔半透明 OPV 與弱光感測 OPD 設計",
    topic4Desc: "結合非富勒烯受體與光學微腔調控，探討半透明有機太陽能電池與室內弱光光偵測器之光電轉換與感測表現。",
    topic4Audience: "適用：大學部專題／碩士論文／短期交換・TEEP 實習",

    industryHeading: "產學合作與技術驗證能力",
    industryLead: "面向光電材料供應商、元件與感測器業者及跨校研發團隊，提供 OPV 與 OPD 薄膜製程、介面改質與元件再現性驗證支援。",
    ind1Title: "OPV／OPD 元件基準測試與配方驗證",
    ind1Desc: "執行 OPV 光電轉換效率與熱穩定性測試，以及 OPD 暗電流、光電流、線性動態範圍、雜訊與批次再現性驗證。",
    ind2Title: "SAM 與低損傷塗佈製程視窗評估",
    ind2Desc: "進行前驅物溶液配製、Laurell 旋塗成膜與 Co-SAM 介面改質，搭配試片編號與異常複測紀錄建立具可追溯性的數據。",
    ind3Title: "介面改質與長期熱／光穩定性評估",
    ind3Desc: "針對有機光電元件之電洞／電子傳輸介面與熱老化行為，進行壽命衰減追蹤與介面失效分析。",
    ind4Title: "微結構與結晶配向診斷（XRD／NSRRC）",
    ind4Desc: "結合校內 XRD 與國家同步輻射中心 GIWAXS／GISAXS 散射分析，解析薄膜結晶配向與相分離尺度，協助材料篩選與異常診斷。",
    collabStep1Title: "需求與指標對齊",
    collabStep1Desc: "確認待測材料體系、製程條件與關鍵驗證指標（效率、暗電流、雜訊或熱穩定性）。",
    collabStep2Title: "保密協議（NDA）與試片規劃",
    collabStep2Desc: "依需求簽署 NDA，規劃試片編號、對照組設計、重複數與合作時程。",
    collabStep3Title: "標準化量測與結果交付",
    collabStep3Desc: "交付元件特性數據、異常複測紀錄與結構分析報告，作為配方調整依據。",
    industryProofText: "研究與智財實績：累積 68 篇國際期刊與會議論文（2015–2026）及 3 件中華民國專利（TWI915297B、TWI888212、TWI819948B）。",
    industryProofLink: "檢視著作與專利清單",

    pillarsHeading: "核心研究主軸",
    pillarsAllLink: "深入檢視元件堆疊與機制",
    pillar1Kicker: "OPD 光偵測與智慧感測",
    pillar1Question: "如何抑制熱激發載子與介面漏電，實現超低暗電流、近紅外與偏振感測有機光偵測器？",
    pillar2Kicker: "OPV／OPD 介面工程",
    pillar2Question: "如何透過 SAM 與共自組裝單分子層（Co-SAM）調控功函數與介面偶極，強化電荷提取、鈍化缺陷並提升元件再現性？",
    pillar3Kicker: "OPV 光伏與同步輻射表徵",
    pillar3Question: "三元／全高分子共混微結構與分子堆疊如何透過 NSRRC GIWAXS／GISAXS 連結至 OPV 效率與熱穩定性？",

    rpQuestionLabel: "核心科學問題",
    rpOutputLabel: "代表性相關發表與平台",
    rpPubLink: "篩選檢視此領域著作",

    joinTrainingTitle: "在實驗室你將獲得的實作訓練",
    joinTrainingLead: "無論大學部專題或碩士班研究，成員皆會從材料配製、薄膜製程、元件量測到數據分析建立完整工程與研究訓練。",
    train1Title: "薄膜製程與介面改質",
    train1Desc: "熟練五位數分析天平前驅物配製、Laurell 旋轉塗佈成膜與 SAM／Co-SAM 介面工程，建立低損傷且可再現的薄膜製程能力。",
    train2Title: "光電量測與數據紀律",
    train2Desc: "操作 SourceMeter 進行暗電流、光電流與雜訊特性量測，建立試片編號、批次再現性評估與異常複測判讀能力。",
    train3Title: "同步輻射表徵與論文寫作",
    train3Desc: "接觸 XRD 結構分析與 NSRRC 同步輻射 GIWAXS／GISAXS 散射數據解讀，搭配 Origin 科學繪圖擬合與國際期刊發表訓練。",

    heroTitlePhrases: ["有機光電實驗室", "OPV & OPD 薄膜介面研究"],
    heroContext:
      "明志科技大學半導體材料與製程學士學位學程暨電漿與薄膜科技中心，由江炳煌助理教授主持。專注於有機太陽能電池（OPV）與有機光偵測器（OPD）之材料物理、主動層微結構調控、超低暗電流與 SAM／Co-SAM 介面工程。",
    heroCaption: "Blender 3D 實體渲染：置於精密鋁合金光學治具上之多層有機光偵測器（OPD）陣列元件。",
    ctaExplore: "瀏覽研究主軸",
    ctaJoin: "申請加入實驗室",
    ctaIndustry: "產學合作與技術驗證 →",

    newsHeading: "近期 OPV 與 OPD 發表動態",
    news1Title: "2026 偏振感測 OPD 陣列與全高分子 OPV 連續刊登於國際期刊",
    news1Desc: "發表於 ACS Appl. Opt. Mater. (2026, 4, 899–910)、Small (2026) 與 ACS Appl. Mater. Interfaces (2026)，同步獲准三元 OPV 專利 TWI915297B。",
    news2Title: "Co-SAM 介面工程與高熱穩定全高分子三元 OPV 刊登於 ACS AMI 與 JMCA",
    news2Desc: "共自組裝單分子層改善 OPV 電荷提取與形貌（ACS Appl. Mater. Interfaces 2025），全高分子三元共混提升熱穩定性（J. Mater. Chem. A 2025）。",
    news3Title: "超低暗電流全高分子 OPD 與 >1000 nm 近紅外光偵測器研究成果發表",
    news3Desc: "探討抑制熱激發載子與能量損失之超低暗電流機制，刊登於 Macromolecules (2025)、Adv. Opt. Mater. (2025) 與 Adv. Sci. (2025)。",
    news4Date: "持續招募",
    news4Title: "誠徵對 OPV、OPD 與薄膜介面有興趣之專題生與研究生",
    news4Desc: "歡迎材料、化工與光電背景同學加入有機光電研究團隊（綜合大樓 307-1 室）。",
    newsAllLink: "檢視全部 68 篇著作與專利",

    missionHeading: "深耕 OPV 與 OPD 材料物理，從微結構與介面控制突破元件極限",
    missionBody:
      "有機太陽能電池（OPV）的能量損失與長期熱穩定性，以及有機光偵測器（OPD）的超低暗電流與高偵測度，皆高度取決於主動層分子堆疊、相分離形貌與電極介面狀態。本實驗室結合高分子物理、共混形貌調控、SAM／Co-SAM 介面改質與 NSRRC 同步輻射 GIWAXS／GISAXS 表徵，系統性建立高效能 OPV 與低雜訊 OPD 元件設計。",
    fact1Value: "43 篇",
    fact1Label: "OPV 有機太陽能電池相關論文（2015–2026）",
    fact2Value: "15 篇",
    fact2Label: "OPD 有機光偵測器與光感測相關論文",
    fact3Value: "68 篇 · 3 專利",
    fact3Label: "累積國際論文發表（含 20 篇第一作者）與專利",

    researchHeading: "OPV 與 OPD 核心研究方向",
    researchLead: "依據 Google Scholar 累積發表成果，本實驗室聚焦於有機光偵測器（OPD）、有機太陽能電池（OPV）與其關鍵介面工程三大主軸。",
    tab1Title: "超低暗電流有機光偵測器與智慧光感測（OPD）",
    tab1Summary: "抑制熱激發載子與介面漏電，發展全高分子、近紅外、偏振感測與生理訊號監測 OPD。",
    tab2Title: "OPV／OPD 自組裝單分子層（SAM／Co-SAM）介面工程",
    tab2Summary: "開發 SAM 與 Co-SAM 介面改質策略，調控功函數與偶極層，強化電荷提取、抑制漏電與提升再現性。",
    tab3Title: "高效能與高熱穩定有機太陽能電池（OPV）",
    tab3Summary: "三元／全高分子共混、非富勒烯受體能量損失抑制、半透明 OPV 與 NSRRC GIWAXS 表徵。",

    piHeading: "主持人與研究團隊",
    piSubhead: "結合高分子物理背景與薄膜製程專長，帶領跨領域學生進行從材料配製、介面改質到元件量測之完整訓練。",
    piName: "江炳煌",
    piNameSub: "Bing-Huang Jiang, Ph.D.",
    piRole: "助理教授｜明志科技大學半導體材料與製程學士學位學程\n研究團隊成員｜明志科技大學電漿與薄膜科技中心",
    piLinkFaculty: "明志科大教師個人頁",
    piLinkScholar: "Google Scholar",
    cvEduTitle: "經歷",
    cvEdu1: "明志科技大學 半導體材料與製程學士學位學程 助理教授（現職）",
    cvEdu2: "明志科技大學 電漿與薄膜科技中心 研究團隊成員（2026–）",
    cvEdu3: "明志科技大學 材料工程系 兼任助理教授／博士後研究員（陳志平教授實驗室）",
    cvServiceTitle: "研究專長、學術服務與產業參與",
    cvService1: "研究專長：高分子材料、有機光感測器（OPD）、有機太陽能電池（OPV）",
    cvService2: "SCI 國際期刊審稿人（含 Materials Science in Semiconductor Processing，具 Trusted Reviewer 紀錄）",
    cvService3: "主持多年度「有機光偵測器（OPD）微結構缺陷解耦與低雜訊設計」研究計畫",
    cvService4: "參與經濟部產業發展署指導之初級與中級「能源電池技術工程師證照」認證標準與自評文件制定",
    openingsBadge: "誠徵夥伴",
    openingsCta: "查看可選題目與申請方式 →",
    teamOpeningsTitle: "研究團隊招募對象",
    open1Title: "碩士班研究生",
    open1Desc: "歡迎材料、化工、光電與半導體相關背景同學加入，投入 OPV／OPD、SAM 介面工程與同步輻射表徵。",
    open2Title: "大學部專題生",
    open2Desc: "提供薄膜旋塗、前驅物配製與光電量測實作訓練，建立紮實實驗數據紀律與研究能力。",
    open3Title: "產學與跨校合作",
    open3Desc: "開放有機光電材料驗證、低損傷製程開發與薄膜介面分析之學術與產業合作討論。",

    facilitiesHeading: "實驗室建置與共用表徵平台",
    labBenchCaption: "示意圖：前驅物溶液配製與旋塗成膜工作區（點擊可放大檢視）",
    facilitiesLocalTitle: "校內實驗室設備（2025–2026 建置）",
    facL1Title: "薄膜塗佈與製備工作站",
    facL1Desc: "Laurell 旋轉塗佈機、五位數分析天平、前驅物溶液製備工作站、機械真空幫浦與冷水機。",
    facL2Title: "光電量測與結構分析",
    facL2Desc: "智慧型電源量測器（SourceMeter）、自建光電量測工作站，以及 X 光繞射（XRD）配件。",
    facilitiesSharedTitle: "跨中心與國家級共用平台",
    facilitiesSharedIntro: "整合校內自建薄膜塗佈與光電量測設備、電漿與薄膜科技中心共用薄膜與表面分析平台，以及國家同步輻射中心（NSRRC）光束線資源。",
    facS1Title: "明志科大電漿與薄膜科技中心（共用薄膜平台）",
    facS1Desc: "支援薄膜沉積、表面改質處理與材料特性分析等跨領域共用製程與表徵資源。",
    facS2Title: "國家同步輻射研究中心（NSRRC）光束線",
    facS2Desc: "進行掠入射廣角／小角 X 光散射（GIWAXS／GISAXS），解析有機半導體薄膜結晶配向與相分離尺度。",

    pubHeading: "學術著作與專利",
    pubSummary:
      "2015 至 2026 年間於 Google Scholar 收錄 68 篇同儕審查國際期刊與會議論文（以 OPV 43 篇與 OPD／光感測 15 篇為核心，含 20 篇第一作者著作）及 3 件中華民國專利。",
    chartTitle: "歷年發表篇數（2015–2026）",
    chartHint: "點擊年份可篩選",
    journal1Topic: "OPV 介面工程、Co-SAM 與近紅外 OPD（9 篇）",
    journal2Topic: "三元／全高分子 OPV 與非富勒烯受體物理（12 篇）",
    journal3Topic: "超低暗電流 OPD 與智慧感測元件設計",
    journal4Topic: "高分子薄膜物理、熱穩定性與高效能 OPV／OPD",
    pubCatAll: "全部 (68)",
    pubCatOpv: "OPV 光伏 (43)",
    pubCatOpd: "OPD / 光感測 (15)",
    pubCatFirst: "第一作者 (20)",
    pubYearLabel: "年份篩選",
    pubYearAll: "所有年份 (2015–2026)",
    pubShowAll: "展開顯示全部符合著作",
    pubShowLess: "收合至前 12 篇",
    pubReset: "清除篩選",
    pubSearchPlaceholder: "搜尋標題、期刊或作者",
    patentsTitle: "中華民國專利（3 件）",
    pubBtnScholar: "前往 Google Scholar 完整清單",
    pubBtnFaculty: "明志科大官方師資頁面",

    teachingHeading: "開設課程與教學實務",
    teachingContext: "教學橫跨學士班實作與碩士班元件物理，強調實驗數據紀律、製程原理解析與職涯實務判斷。",
    courseSubjectsLabel: "涵蓋科目：",
    course1Term: "學士學程課程",
    course1Title: "半導體製程暨實驗（一）（三）與薄膜製程系列",
    course1Desc:
      "前半學期聚焦化學機械平坦化（CMP：研磨前後膜厚量測、材料移除速率、表面刮痕與顆粒判讀、異常測點複測）；後半學期進入薄膜沉積製程（薄膜沉積原理、膜厚量測與均勻性分析），以試片編號與固定測點複測紀錄銜接完整實驗訓練。",
    course1Subjects: "半導體製程暨實驗（一）（三）、真空技術與實務、電漿與薄膜製程、感測原理與應用",
    course2Term: "碩士學程課程",
    course2Title: "感測器元件與應用及半導體物理系列",
    course2Desc:
      "系統性探討各式光電與物理感測器運作原理，涵蓋量子井紅外線光偵測器（QWIP）等進階感測元件物理、高等材料分析與化合物半導體元件特性。",
    course2Subjects: "感測器元件與應用、高等材料分析、半導體元件與物理、化合物半導體元件",
    course3Term: "職涯與素養課程",
    course3Title: "工程倫理與職涯溝通",
    course3Desc:
      "從工讀與實習情境切入，探討交付責任、查證異常之合理暫停、報連相職場溝通、工時記錄與負荷評估，以及「先想生活，再選工作」的職涯價值觀與風險評估方法。",

    joinHeading: "加入實驗室與合作聯繫",
    joinContext:
      "我們歡迎明志科技大學大學部專題生、碩士班研究生、短期交換／TEEP 實習生，以及對有機光電（OPV／OPD）、SAM／Co-SAM 薄膜介面與光電感測有興趣的學術與產業夥伴聯繫討論。來信時建議附上簡短自我介紹、修課背景或研究興趣。",
    contactInstLabel: "所屬單位",
    contactInstValue: "明志科技大學 半導體材料與製程學士學位學程｜電漿與薄膜科技中心",
    contactAddrLabel: "校址",
    contactAddrValue: "243303 新北市泰山區工專路 84 號",
    contactOfficeLabel: "辦公室",
    contactOfficeValue: "綜合大樓 3 樓 307-1 室",
    contactPhoneLabel: "聯絡電話",
    contactPhoneValue: "(02) 2908-9899 分機 6334",
    contactEmailLabel: "電子信箱",
    copyEmail: "複製信箱",
    contactEnLinkLabel: "英文直達網址",
    contactEnLinkText: "index.html?lang=en",
    copyEnUrl: "複製英文連結",
    lightboxClose: "關閉 (Esc)",

    footerLeft: "© 2026 江炳煌實驗室（明志科技大學）",
    footerRight: "有機光電與薄膜介面研究｜綜合大樓 307-1 室"
  },

  en: {
    pageTitle: "Jiang Lab | Organic Optoelectronics & Thin-Film Interface Research | MCUT",
    pageTitles: {
      home: "Jiang Lab | Organic Optoelectronics & Thin-Film Interface Research | MCUT",
      research: "Research | Jiang Lab | MCUT",
      people: "PI & Group | Jiang Lab | MCUT",
      facilities: "Facilities | Jiang Lab | MCUT",
      publications: "Publications & Patents | Jiang Lab | MCUT",
      teaching: "Teaching | Jiang Lab | MCUT",
      join: "Join & Contact | Jiang Lab | MCUT"
    },
    skipLink: "Skip to main content",
    brandName: "Jiang Lab",
    brandSub: "MCUT",
    brandSubFull: "Ming Chi University of Technology",
    navHome: "Home",
    navResearch: "Research",
    navPI: "PI & Group",
    navFacilities: "Facilities",
    navPublications: "Publications",
    navTeaching: "Teaching",
    navJoin: "Contact",

    nextFacilities: "View lab & shared facilities",
    nextPublications: "Browse all 68 publications & patents",
    nextJoin: "Contact & join the lab",
    nextTeaching: "View teaching & courses",
    nextResearch: "Explore research directions",
    nextPeople: "Meet the PI & group",
    nextIndustry: "Industry collaboration & validation",

    joinGuideTitle: "Before You Email",
    joinGuide1: "Undergraduate, Master's & short-term exchange / TEEP interns: include a brief CV, relevant coursework, preferred OPV/OPD topics, and expected timeframe.",
    joinGuide2: "Academic & industry collaborators: briefly outline materials, thin-film process needs, or target timelines.",
    joinGuide3: "Please confirm an appointment by email before visiting Room 307-1, General Building.",

    jumpTraining: "Training",
    jumpTopics: "OPV / OPD Topics",
    jumpIndustry: "Industry Collaboration",
    jumpContact: "Contact",

    topicsHeading: "Selectable Project & Thesis Topics (OPV & OPD)",
    topicsLead: "All topics below focus on organic photovoltaics (OPVs) and organic photodetectors (OPDs), and can be scoped to match each student's background and duration.",
    topic1Tag: "OPD · Ultra-Low Dark Current & Interfaces",
    topic1Title: "SAM / Co-SAM Interface Engineering for Low-Noise OPDs",
    topic1Desc: "Investigate how self-assembled monolayers (SAM/co-SAMs) block carrier injection and suppress dark current and low-frequency noise in OPDs, with batch-reproducibility tracking.",
    topic1Audience: "Track: Undergrad Project / M.S. Thesis / Short-Term Intern",
    topic2Tag: "OPD · NIR & Polarization Sensing",
    topic2Title: "All-Polymer & Near-Infrared (NIR) Polarization-Sensitive OPDs",
    topic2Desc: "Fabricate all-polymer or NIR OPD stacks and characterize spectral responsivity, specific detectivity (D*), and polarization sensitivity linked to active-layer morphology.",
    topic2Audience: "Track: M.S. Thesis / Exchange & TEEP Intern",
    topic3Tag: "OPV · Efficiency & Thermal Stability",
    topic3Title: "Ternary & All-Polymer OPV Morphology and Energy-Loss Control",
    topic3Desc: "Tune ternary or all-polymer OPV blend microstructures to reduce energy loss and improve thermal stability, coupling XRD with NSRRC GIWAXS orientation analysis.",
    topic3Audience: "Track: Undergrad Project / M.S. Thesis",
    topic4Tag: "OPV & OPD · Semitransparent & Indoor Optoelectronics",
    topic4Title: "Optical-Microcavity Semitransparent OPVs & Low-Light OPDs",
    topic4Desc: "Combine non-fullerene acceptors with optical microcavity tuning to investigate power conversion and sensing performance in semitransparent OPVs and indoor low-light OPDs.",
    topic4Audience: "Track: Undergrad Project / M.S. Thesis / Exchange & TEEP Intern",

    industryHeading: "Industry Collaboration & Technical Validation",
    industryLead: "Supporting material suppliers, optoelectronic and sensing companies, and academic teams with OPV/OPD processing, interfacial engineering, and reproducibility validation.",
    ind1Title: "OPV / OPD Baseline Testing & Formulation Validation",
    ind1Desc: "Standardized OPV efficiency and thermal-stability testing, alongside OPD dark current, photocurrent, linear dynamic range, noise, and batch-reproducibility evaluation.",
    ind2Title: "SAM & Low-Damage Coating Process Window",
    ind2Desc: "Precision precursor formulation, Laurell spin coating, and co-SAM interface modification backed by wafer-ID tracking and anomaly re-measurement records.",
    ind3Title: "Interface Engineering & Thermal / Operational Stability",
    ind3Desc: "Track thermal aging, degradation kinetics, and interfacial failure modes across charge-transport layers in OPV and OPD devices.",
    ind4Title: "Microstructure & Orientation Diagnostics (XRD / NSRRC)",
    ind4Desc: "Combine in-house XRD with NSRRC GIWAXS/GISAXS scattering to resolve thin-film crystallinity, packing orientation, and domain scales for material screening and root-cause diagnostics.",
    collabStep1Title: "Scope & Metrics Alignment",
    collabStep1Desc: "Define material systems, processing conditions, and target metrics (efficiency, dark current, noise, or thermal stability).",
    collabStep2Title: "NDA & Test Matrix Planning",
    collabStep2Desc: "Execute NDA as needed and finalize wafer IDs, control baselines, sample counts, and timeline.",
    collabStep3Title: "Standardized Testing & Reporting",
    collabStep3Desc: "Deliver device datasets, re-measurement logs, and structural analysis reports to guide formulation tuning.",
    industryProofText: "Track Record: 68 peer-reviewed papers (2015–2026) and 3 granted ROC patents (TWI915297B, TWI888212, TWI819948B).",
    industryProofLink: "Browse publications & patents",

    pillarsHeading: "Core Research Pillars",
    pillarsAllLink: "Inspect device stacks & mechanisms",
    pillar1Kicker: "OPD & Intelligent Optical Sensing",
    pillar1Question: "How can thermally activated carrier generation and interfacial leakage be suppressed for ultra-low dark current, NIR, and polarization-sensitive OPDs?",
    pillar2Kicker: "OPV / OPD Interface Engineering",
    pillar2Question: "How do SAM and co-SAM dipole monolayers tune electrode work function, enhance charge extraction, passivate defects, and improve reproducibility?",
    pillar3Kicker: "OPV & Synchrotron Thin-Film Physics",
    pillar3Question: "How do ternary/all-polymer blend morphology and molecular packing probed by NSRRC GIWAXS/GISAXS govern OPV efficiency and thermal stability?",

    rpQuestionLabel: "Key Scientific Question",
    rpOutputLabel: "Representative Output & Platform",
    rpPubLink: "Filter publications in this area",

    joinTrainingTitle: "Hands-On Skills & Training You Will Gain",
    joinTrainingLead: "Undergraduate and graduate researchers build end-to-end experimental discipline across solution processing, device metrology, and scattering analysis.",
    train1Title: "Thin-Film & Interface Processing",
    train1Desc: "Precision precursor formulation (five-decimal balance), Laurell spin coating, and SAM/co-SAM interface engineering for low-damage, reproducible thin films.",
    train2Title: "Device Metrology & Data Discipline",
    train2Desc: "SourceMeter dark-current, photocurrent, and noise characterization with rigorous wafer tracking, batch reproducibility, and anomaly re-measurement.",
    train3Title: "Synchrotron Analysis & Publishing",
    train3Desc: "XRD analysis, NSRRC GIWAXS/GISAXS scattering interpretation, Origin data fitting, and scientific manuscript preparation.",

    heroTitlePhrases: ["Organic Optoelectronics Lab", "OPV & OPD Interface Research"],
    heroContext:
      "Led by Assistant Professor Bing-Huang Jiang at MCUT's Semiconductor Program and Center for Plasma and Thin Film Technologies. Focused on organic photovoltaics (OPVs) and organic photodetectors (OPDs): blend morphology, energy-loss suppression, ultra-low dark current, and SAM/co-SAM interface engineering.",
    heroCaption: "Blender 3D render: multi-layer organic photodetector (OPD) array seated on a brushed-aluminum optical alignment chuck.",
    ctaExplore: "Explore Research",
    ctaJoin: "Join the Lab",
    ctaIndustry: "Industry Collaboration →",

    newsHeading: "Recent OPV & OPD Highlights",
    news1Title: "2026 Polarization-Sensitive OPD Array & All-Polymer OPV Studies Published",
    news1Desc: "Published in ACS Appl. Opt. Mater. (2026, 4, 899–910), Small (2026), and ACS Appl. Mater. Interfaces (2026), alongside ROC Patent TWI915297B.",
    news2Title: "Co-SAM Interface Engineering & Thermally Stable All-Polymer Ternary OPVs",
    news2Desc: "Co-SAM charge extraction and morphology control in ACS Appl. Mater. Interfaces (2025) and all-polymer ternary blends in J. Mater. Chem. A (2025).",
    news3Title: "Ultra-Low Dark Current All-Polymer OPDs & >1000 nm NIR Photodetectors",
    news3Desc: "Suppressing thermally activated carriers and energy loss in Macromolecules (2025), Adv. Opt. Mater. (2025), and Adv. Sci. (2025).",
    news4Date: "Openings",
    news4Title: "Recruiting Undergraduate & Master's Researchers in OPV & OPD",
    news4Desc: "Students interested in organic semiconductors, thin-film processes, and device characterization are welcome to contact Rm. 307-1.",
    newsAllLink: "Browse all 68 publications & patents",

    missionHeading: "Advancing OPV & OPD physics through microstructure and interface control",
    missionBody:
      "Minimizing energy loss and improving thermal stability in organic photovoltaics (OPVs), while suppressing dark current and noise in organic photodetectors (OPDs), hinges on active-layer packing, phase separation, and electrode interfaces. Combining polymer physics, SAM/co-SAM interface engineering, and NSRRC GIWAXS/GISAXS scattering, our group builds high-efficiency OPVs and low-noise OPDs.",
    fact1Value: "43",
    fact1Label: "OPV (Organic Photovoltaic) publications (2015–2026)",
    fact2Value: "15",
    fact2Label: "OPD & organic optical sensing publications",
    fact3Value: "68 · 3 Patents",
    fact3Label: "Total peer-reviewed papers (20 first-author) & ROC patents",

    researchHeading: "OPV & OPD Core Research Directions",
    researchLead: "Grounded in our Google Scholar publication record, our research centers on organic photodetectors (OPDs), organic photovoltaics (OPVs), and interfacial engineering.",
    tab1Title: "Ultra-Low Dark Current OPDs & Intelligent Optical Sensing",
    tab1Summary: "Suppressing thermally activated carriers and leakage for all-polymer, NIR, polarization-sensitive, and biometric OPDs.",
    tab2Title: "OPV / OPD Interface Engineering: SAM & Co-SAM Monolayers",
    tab2Summary: "Tuning work function and interfacial dipoles with SAMs/co-SAMs to boost charge extraction, curb leakage, and improve reproducibility.",
    tab3Title: "High-Efficiency & Thermally Stable Organic Photovoltaics (OPVs)",
    tab3Summary: "Ternary & all-polymer blends, non-fullerene energy-loss suppression, semitransparent OPVs, and NSRRC GIWAXS physics.",

    piHeading: "Principal Investigator & Group",
    piSubhead: "Bridging polymer physics and thin-film semiconductor processing with hands-on training from precursor formulation to device metrology.",
    piName: "Bing-Huang Jiang",
    piNameSub: "Ph.D. · Principal Investigator",
    piRole: "Assistant Professor, Bachelor Program in Semiconductor Materials and Fabrication\nResearch Member, Center for Plasma and Thin Film Technologies, MCUT",
    piLinkFaculty: "MCUT Faculty Profile",
    piLinkScholar: "Google Scholar",
    cvEduTitle: "Experience",
    cvEdu1: "Assistant Professor, Bachelor Program in Semiconductor Materials and Fabrication, MCUT (Current)",
    cvEdu2: "Research Team Member, Center for Plasma and Thin Film Technologies, MCUT (2026–)",
    cvEdu3: "Adjunct Assistant Professor & Postdoctoral Fellow (Prof. Chih-Ping Chen's Lab), Dept. of Materials Engineering, MCUT",
    cvServiceTitle: "Specialties, Academic Service & Standards",
    cvService1: "Research Specialties: Polymer Materials, Organic Photodetectors (OPDs), Organic Photovoltaics (OPVs)",
    cvService2: "Peer reviewer for SCI journals, including Trusted Reviewer recognition for Materials Science in Semiconductor Processing",
    cvService3: "Principal Investigator of a multi-year research project on OPD microstructure defect decoupling and low-noise design",
    cvService4: "Contributor to certification standards and self-assessment frameworks for the MOEA Industrial Development Administration Energy Battery Engineer Certification (Basic & Intermediate)",
    openingsBadge: "Now Recruiting",
    openingsCta: "View topics & how to apply →",
    teamOpeningsTitle: "Open Group Roles",
    open1Title: "Master's Students",
    open1Desc: "Open to students in materials, chemical engineering, photonics, or semiconductors focusing on OPV/OPD, SAM interface engineering, and synchrotron analysis.",
    open2Title: "Undergraduate Researchers",
    open2Desc: "Structured hands-on training in spin coating, precursor preparation, and optoelectronic measurement with rigorous experimental discipline.",
    open3Title: "Industry & Academic Partners",
    open3Desc: "Welcoming collaborations on organic optoelectronic material validation, low-damage processes, and interfacial characterization.",

    facilitiesHeading: "Laboratory Facilities & Shared Platforms",
    labBenchCaption: "Illustrative visual: precursor preparation and spin-coating workstation (click to enlarge)",
    facilitiesLocalTitle: "In-House Lab Equipment (Established 2025–2026)",
    facL1Title: "Thin-Film Deposition & Solution Preparation",
    facL1Desc: "Laurell spin coater, five-decimal analytical balance, precursor preparation workstation, mechanical vacuum pump, and recirculating chiller.",
    facL2Title: "Optoelectronic & Structural Characterization",
    facL2Desc: "Precision SourceMeter unit, custom optoelectronic measurement station, and X-ray diffraction (XRD) accessories.",
    facilitiesSharedTitle: "Center & National User Facilities",
    facilitiesSharedIntro: "Combining in-house thin-film coating and electrical metrology with MCUT's shared thin-film center facilities and NSRRC synchrotron beamlines.",
    facS1Title: "MCUT Center for Plasma and Thin Film Technologies (Shared Thin-Film Platform)",
    facS1Desc: "Shared interdisciplinary resources supporting thin-film deposition, surface treatment, and materials characterization.",
    facS2Title: "National Synchrotron Radiation Research Center (NSRRC)",
    facS2Desc: "Grazing-incidence wide- and small-angle X-ray scattering (GIWAXS / GISAXS) for thin-film crystallinity, orientation, and domain-size analysis.",

    pubHeading: "Publications & Patents",
    pubSummary:
      "68 peer-reviewed journal and conference publications indexed on Google Scholar (2015–2026, led by 43 OPV and 15 OPD/sensing papers, including 20 first-author articles) and 3 ROC patents.",
    chartTitle: "Annual Publications (2015–2026)",
    chartHint: "Click bar to filter",
    journal1Topic: "OPV interface engineering, co-SAMs & NIR OPDs (9 papers)",
    journal2Topic: "Ternary/all-polymer OPVs & non-fullerene acceptors (12 papers)",
    journal3Topic: "Ultra-low dark current OPDs & intelligent sensing devices",
    journal4Topic: "Polymer film physics, thermal stability & OPV/OPD devices",
    pubCatAll: "All (68)",
    pubCatOpv: "OPV (43)",
    pubCatOpd: "OPD / Sensing (15)",
    pubCatFirst: "First Author (20)",
    pubYearLabel: "Filter by year",
    pubYearAll: "All Years (2015–2026)",
    pubShowAll: "Show all matching papers",
    pubShowLess: "Collapse to top 12",
    pubReset: "Reset filters",
    pubSearchPlaceholder: "Search title, journal, or author",
    patentsTitle: "ROC Patents (3)",
    pubBtnScholar: "View Full Google Scholar Profile",
    pubBtnFaculty: "Official MCUT Faculty Page",

    teachingHeading: "Teaching & Coursework",
    teachingContext: "Courses span undergraduate hands-on fabrication and graduate semiconductor device physics, emphasizing data discipline and practical engineering judgment.",
    courseSubjectsLabel: "Courses: ",
    course1Term: "Undergraduate Program",
    course1Title: "Semiconductor Process & Lab (I)(III) and Thin-Film Series",
    course1Desc:
      "Covers chemical mechanical planarization (CMP: pre/post film thickness, removal rate, scratch/particle inspection, and anomaly re-measurement) and thin-film deposition (deposition principles, thickness metrology, and uniformity analysis) linked via wafer IDs and fixed-point measurement tracking.",
    course1Subjects: "Semiconductor Process & Lab (I)(III), Vacuum Technology & Practice, Plasma & Thin-Film Processes, Sensing Principles & Applications",
    course2Term: "Graduate Program",
    course2Title: "Sensing Devices & Applications and Semiconductor Physics",
    course2Desc:
      "Explores device physics and applications of optoelectronic and physical sensors, including quantum well infrared photodetectors (QWIPs), advanced materials analysis, and compound semiconductor devices.",
    course2Subjects: "Sensing Devices & Applications, Advanced Materials Analysis, Semiconductor Devices & Physics, Compound Semiconductor Devices",
    course3Term: "Professional Ethics",
    course3Title: "Engineering Ethics and Career Communication",
    course3Desc:
      "Uses internship and workplace scenarios to examine delivery accountability, justified pauses for anomaly verification, Ho-Ren-So communication, workload tracking, and life-first career risk evaluation.",

    joinHeading: "Join the Lab & Contact",
    joinContext:
      "We welcome MCUT undergraduate project students, graduate applicants, short-term exchange / TEEP interns, and academic or industry collaborators interested in organic optoelectronics (OPV/OPD), SAM/co-SAM interfaces, and thin-film physics. Please include a brief background note and research interests when reaching out.",
    contactInstLabel: "Affiliation",
    contactInstValue: "Bachelor Program in Semiconductor Materials and Fabrication & Center for Plasma and Thin Film Technologies, MCUT",
    contactAddrLabel: "Address",
    contactAddrValue: "No. 84, Gongzhuan Rd., Taishan Dist., New Taipei City 243303, Taiwan",
    contactOfficeLabel: "Office",
    contactOfficeValue: "Room 307-1, 3F, General Building",
    contactPhoneLabel: "Phone",
    contactPhoneValue: "+886-2-2908-9899 ext. 6334",
    contactEmailLabel: "Email",
    copyEmail: "Copy email",
    contactEnLinkLabel: "Direct English URL",
    contactEnLinkText: "index.html?lang=en",
    copyEnUrl: "Copy English link",
    lightboxClose: "Close (Esc)",

    footerLeft: "© 2026 Jiang Lab, Ming Chi University of Technology",
    footerRight: "Organic Optoelectronics & Thin-Film Interface Research · Rm. 307-1"
  }
};

const PATENTS = [
  {
    year: 2026,
    code: "TWI915297B",
    zh: "陳志平、汪根欉、游淯淇、陳以昇、江炳煌，「應用具萘並雙三唑單元之小分子受體材料之三元有機光伏元件」，中華民國專利，公告號 TWI915297B。",
    en: "C.-P. Chen, K.-T. Wong, Y.-C. You, Y.-S. Chen, B.-H. Jiang, Ternary organic photovoltaic device using small-molecule acceptor containing naphthobistriazole unit, ROC Patent TWI915297B (2026)."
  },
  {
    year: 2024,
    code: "TWI888212",
    zh: "陳志平、汪根欉、江炳煌、高振傑、龍建宇，「基於雜并苯（heteroacene）核心之受體-供體-受體（A-D-A）型分子、及應用其之鈣鈦礦太陽能電池、有機光伏元件或有機光感測器元件」，中華民國專利，公告號 TWI888212。",
    en: "C.-P. Chen, K.-T. Wong, B.-H. Jiang, Z.-J. Gao, C.-Y. Lung, Heteroacene-core A-D-A molecules and their application in perovskite solar cells, organic photovoltaics, or organic photodetectors, ROC Patent TWI888212 (2024)."
  },
  {
    year: 2023,
    code: "TWI819948B",
    zh: "陳志平、汪根欉、江炳煌、游淯淇、林棣文，「具未稠合環核心結構之小分子受體材料、及應用其之有機光伏元件」，中華民國專利，公告號 TWI819948B。",
    en: "C.-P. Chen, K.-T. Wong, B.-H. Jiang, Y.-C. You, D.-W. Lin, Non-fused ring core small-molecule acceptor material and organic photovoltaic device using the same, ROC Patent TWI819948B (2023)."
  }
];

const RESEARCH_DETAILS = {
  opd: {
    focalLayer: "sam",
    pubCat: "OPD",
    zh: {
      title: "超低暗電流有機光偵測器與智慧光感測（OPD）",
      tag: "OPD 核心研究（15 篇相關發表）",
      question: "如何抑制有機光偵測器之熱激發載子生成、能量損失與介面缺陷漏電，同時拓展至近紅外、偏振與生理訊號監測應用？",
      body: "本主軸致力於解耦有機光偵測器（OPD）之微結構缺陷、熱激發載子生成與能量損失對暗電流的貢獻，並結合自組裝單分子層（SAM）介面改質與垂直相分離調控，實現超低暗電流密度、高特定偵測度與空氣熱穩定性；同時將元件延伸至可見光偏振偵測陣列、>1000 nm 近紅外感測、藍光危害偵測、生理監測及機器學習輔助室內植物生長監測。",
      points: [
        "抑制熱激發載子與能量損失，實現空氣穩定全高分子超低暗電流 OPD（Macromolecules 2025, Adv. Opt. Mater. 2025）",
        "可見光偏振感測 OPD 陣列與 >1000 nm 高靈敏近紅外光偵測器（ACS Appl. Opt. Mater. 2026, Adv. Sci. 2025）",
        "生理訊號監測、藍光危害偵測與智慧植物監測應用（ACS Appl. Mater. Interfaces 2023, Adv. Opt. Mater. 2023, Chem. Eng. J. 2022）"
      ],
      output: "代表作發表於 ACS Applied Optical Materials (2026)、Macromolecules (2025)、Advanced Optical Materials (2025, 2023) 與 Advanced Science (2025)。",
      stackRoles: {
        top: "頂層",
        active: "主動層",
        sam: "介面層",
        sub: "基板"
      },
      svgLabels: {
        top: "頂部電極 (Top Electrode)",
        active: "有機主動層 (OPD Bulk Heterojunction)",
        sam: "自組裝單分子層 (SAM 介面改質：抑制暗電流與雜訊)",
        sub: "底部電極 / ITO 基板"
      }
    },
    en: {
      title: "Ultra-Low Dark Current OPDs & Intelligent Optical Sensing",
      tag: "OPD Core Track (15 Publications)",
      question: "How can thermally activated carrier generation, energy loss, and interfacial trap leakage be suppressed to enable ultra-low dark current, NIR, and polarization-sensitive OPDs?",
      body: "This track decouples microstructural defects, thermally activated carrier generation, and energy-loss pathways governing dark current in organic photodetectors (OPDs). Combining SAM interface modification with vertical phase-separation control, we achieve ultra-low dark current density, high detectivity, and air/thermal stability across visible polarization arrays, >1000 nm NIR sensing, blue-light hazard detection, biometric monitoring, and ML-assisted indoor plant growth monitoring.",
      points: [
        "Minimizing thermally activated carrier generation and energy loss for ultra-low dark current all-polymer OPDs (Macromolecules 2025, Adv. Opt. Mater. 2025)",
        "Visible-range polarization detection arrays and >1000 nm NIR photodetectors (ACS Appl. Opt. Mater. 2026, Adv. Sci. 2025)",
        "Biometric monitoring, blue-light hazard detection, and intelligent plant growth sensing (ACS Appl. Mater. Interfaces 2023, Adv. Opt. Mater. 2023, Chem. Eng. J. 2022)"
      ],
      output: "Representative articles in ACS Applied Optical Materials (2026), Macromolecules (2025), Advanced Optical Materials (2025, 2023), and Advanced Science (2025).",
      stackRoles: {
        top: "Top",
        active: "Active",
        sam: "Interface",
        sub: "Substrate"
      },
      svgLabels: {
        top: "Top Electrode",
        active: "Organic Active Layer (OPD Bulk Heterojunction)",
        sam: "SAM Interface Layer (Dark-Current & Noise Suppression)",
        sub: "Bottom Electrode / ITO Substrate"
      }
    }
  },
  sam: {
    focalLayer: "sam",
    pubCat: "OPV",
    zh: {
      title: "OPV／OPD 自組裝單分子層（SAM／Co-SAM）介面工程",
      tag: "介面改質與電荷傳輸",
      question: "如何透過自組裝單分子層（SAM）與共組裝單分子層（Co-SAM）精準調控電極功函數、介面偶極與表面能，同時兼顧電荷提取效率、暗電流抑制與批次再現性？",
      body: "本方向聚焦於有機太陽能電池（OPV）與有機光偵測器（OPD）之電極介面改質，透過分子設計與共組裝單分子層（Co-SAM）調控表面潤濕性與偶極排列，鈍化電極介面缺陷態並優化能階對齊。此策略可促進載子順暢提取、調控主動層上層形貌並抑制漏電路徑，提升元件效能與製程再現性。",
      points: [
        "共自組裝單分子層（Co-SAM）提升 OPV 電荷提取效率與主動層形貌穩定性（ACS Appl. Mater. Interfaces 2025）",
        "介面偶極與功函數精準調控，鈍化電極缺陷並降低暗電流與漏電損失",
        "溶液法低損傷單分子層成膜製程視窗與批次一致性評估"
      ],
      output: "代表成果發表於 ACS Applied Materials & Interfaces (2025)，並延伸整合至 OPV 與 OPD 元件介面製程。",
      stackRoles: {
        top: "主動層",
        active: "介面偶極",
        sam: "SAM 改質層",
        sub: "導電基板"
      },
      svgLabels: {
        top: "有機主動層 (OPV / OPD Bulk Heterojunction)",
        active: "能階對齊與潤濕性調控介面",
        sam: "自組裝單分子層 (SAM / Co-SAM 均勻覆蓋)",
        sub: "ITO 導電玻璃基板"
      }
    },
    en: {
      title: "OPV / OPD Interface Engineering: SAM & Co-SAM Monolayers",
      tag: "Interface Modification & Charge Transport",
      question: "How can self-assembled monolayers (SAMs) and co-SAMs tune electrode work function, interfacial dipoles, and surface energy to simultaneously improve charge extraction, dark-current suppression, and batch reproducibility?",
      body: "This track focuses on electrode interface engineering for organic photovoltaics (OPVs) and organic photodetectors (OPDs). Through molecular selection and co-SAM mixing, we tune surface wettability and ordered dipole alignment to passivate interfacial traps and optimize energy-level matching—promoting clean charge extraction, guiding overlying active-layer morphology, and suppressing unwanted leakage pathways.",
      points: [
        "Co-SAM engineering for improved OPV charge extraction and blend morphology (ACS Appl. Mater. Interfaces 2025)",
        "Precise interfacial dipole and work-function tuning to passivate traps and curb leakage",
        "Low-damage solution-processed monolayer coating windows and batch-reproducibility evaluation"
      ],
      output: "Representative work published in ACS Applied Materials & Interfaces (2025), extending across OPV and OPD device stacks.",
      stackRoles: {
        top: "Active",
        active: "Dipole",
        sam: "SAM Layer",
        sub: "Substrate"
      },
      svgLabels: {
        top: "Organic Active Layer (OPV / OPD Bulk Heterojunction)",
        active: "Matched Energy-Level & Wettability Interface",
        sam: "Ordered SAM / Co-SAM Monolayer",
        sub: "ITO Conductive Substrate"
      }
    }
  },
  opv: {
    focalLayer: "active",
    pubCat: "OPV",
    zh: {
      title: "高效能與高熱穩定有機太陽能電池（OPV）",
      tag: "OPV 核心研究（43 篇相關發表）",
      question: "三元／全高分子共混微結構、非富勒烯受體分子堆疊與光學微腔設計，如何協同抑制能量損失並提升 OPV 效率與熱穩定性？",
      body: "以高分子物理與薄膜散射表徵（NSRRC GIWAXS／GISAXS）為基礎，本主軸系統性研究三元有機太陽能電池、全高分子有機光伏（all-polymer OPV）、未稠合環與苯並二吡咯類非富勒烯受體之分子堆疊調控與能量損失抑制，並開發高透光彩色微腔半透明 OPV，建立材料微結構、結晶配向與長期熱穩定性之完整關聯。",
      points: [
        "全高分子與三元共混 OPV 之高效率與優異熱穩定性（J. Mater. Chem. A 2025, Small 2026, Chem. Eng. J. 2022/2024）",
        "非富勒烯受體鹵素／側鏈工程抑制電荷複合與能量損失（Chem. Sci. 2025, ACS Appl. Mater. Interfaces 2026, J. Mater. Chem. C 2024）",
        "半透明彩色微腔 OPV 與 NSRRC GIWAXS／GISAXS 薄膜結晶微結構解析（Adv. Funct. Mater. 2018, ACS Appl. Mater. Interfaces 2020, Org. Electron. 2025）"
      ],
      output: "代表作發表於 J. Mater. Chem. A (2025)、Small (2026)、Chemical Science (2025)、Chemical Engineering Journal (2024, 2022) 與 3 件中華民國有機光伏專利。",
      stackRoles: {
        top: "X 光束",
        active: "主動層",
        sam: "傳輸層",
        sub: "基板"
      },
      svgLabels: {
        top: "NSRRC 同步輻射 X 光入射 (GIWAXS / GISAXS)",
        active: "高分子／非富勒烯有機薄膜（結晶配向與相分離）",
        sam: "電荷傳輸介面層 (HTL / ETL)",
        sub: "矽晶圓 / ITO 玻璃基板"
      }
    },
    en: {
      title: "High-Efficiency & Thermally Stable Organic Photovoltaics (OPVs)",
      tag: "OPV Core Track (43 Publications)",
      question: "How do ternary/all-polymer blend morphology, non-fullerene acceptor packing, and optical microcavities jointly suppress energy loss and enhance OPV efficiency and thermal stability?",
      body: "Grounded in polymer physics and synchrotron scattering (NSRRC GIWAXS/GISAXS), this track investigates ternary OPVs, thermally stable all-polymer OPVs, unfused-ring and benzodipyrrole-based non-fullerene acceptors for recombination and energy-loss suppression, as well as semitransparent/colorful microcavity OPVs—directly linking nanoscale crystallinity and phase separation to device performance.",
      points: [
        "High-efficiency, thermally stable all-polymer and ternary OPVs (J. Mater. Chem. A 2025, Small 2026, Chem. Eng. J. 2022/2024)",
        "Halogen/side-chain engineering of non-fullerene acceptors to suppress recombination and energy loss (Chem. Sci. 2025, ACS Appl. Mater. Interfaces 2026, J. Mater. Chem. C 2024)",
        "Semitransparent/colorful microcavity OPVs & NSRRC GIWAXS/GISAXS morphology analysis (Adv. Funct. Mater. 2018, ACS Appl. Mater. Interfaces 2020, Org. Electron. 2025)"
      ],
      output: "Representative studies in J. Mater. Chem. A (2025), Small (2026), Chemical Science (2025), Chemical Engineering Journal (2024, 2022), and 3 granted ROC OPV patents.",
      stackRoles: {
        top: "Beam",
        active: "Film",
        sam: "Transport",
        sub: "Substrate"
      },
      svgLabels: {
        top: "NSRRC Synchrotron X-Ray Beam (GIWAXS / GISAXS)",
        active: "Polymer / Non-Fullerene Blend Film (Packing & Domains)",
        sam: "Charge Transport Interlayer (HTL / ETL)",
        sub: "Si Wafer / ITO Glass Substrate"
      }
    }
  }
};

let currentLang = "zh";
let currentTrack = "opd";
let currentPubCat = "all";
let currentPubYear = "all";
let currentPubQuery = "";
let pubExpanded = false;
let toastTimer = null;
const PUB_INITIAL_LIMIT = 12;

function getCurrentPage() {
  return document.body.getAttribute("data-page") || "home";
}

function syncActiveNav() {
  const currentPage = getCurrentPage();
  document.querySelectorAll("a[data-page]").forEach((link) => {
    const isActive = link.getAttribute("data-page") === currentPage;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function getInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    if (urlLang === "en" || urlLang === "zh") return urlLang;
  } catch (_) {}

  const hash = (window.location.hash || "").toLowerCase();
  if (hash === "#lang=en") return "en";
  if (hash === "#lang=zh") return "zh";

  try {
    const saved = localStorage.getItem("jianglab-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch (_) {}
  return "zh";
}

function syncInternalLangLinks(lang) {
  document.querySelectorAll("a[href]").forEach((link) => {
    const rawHref = link.getAttribute("href") || "";
    if (
      !rawHref ||
      rawHref.startsWith("#") ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("http://") ||
      rawHref.startsWith("https://")
    ) {
      return;
    }
    const base = rawHref.split("#")[0].split("?")[0];
    if (!base.endsWith(".html") || base === "en.html") return;

    const hashIdx = rawHref.indexOf("#");
    const hash = hashIdx !== -1 ? rawHref.slice(hashIdx) : "";
    const queryPart = rawHref.slice(base.length, hashIdx !== -1 ? hashIdx : rawHref.length);
    const params = new URLSearchParams(queryPart.startsWith("?") ? queryPart.slice(1) : "");

    if (lang === "en") {
      params.set("lang", "en");
    } else {
      params.delete("lang");
    }

    const qs = params.toString();
    link.setAttribute("href", base + (qs ? "?" + qs : "") + hash);
  });
}

function syncCurrentUrlLang(lang) {
  try {
    const url = new URL(window.location.href);
    if (lang === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    const nextRelative = url.pathname.split("/").pop() + url.search + url.hash;
    window.history.replaceState(null, "", nextRelative || url.href);
  } catch (_) {}
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightPI(authors) {
  return escapeHtml(authors).replace(
    /Bing[\-\u2010-\u2015 ]+Huang Jiang[†*]*/gi,
    (match) => `<strong>${match}</strong>`
  );
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

function buildBibtex(pub) {
  const firstLast = (pub.authors.split(",")[0] || "jiang").trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, "");
  const firstWord = (pub.title.split(/\s+/)[0] || "paper").toLowerCase().replace(/[^a-z0-9]/g, "");
  const key = `${firstLast}${pub.year}${firstWord}`;
  const lines = [
    `@article{${key},`,
    `  author  = {${pub.authors}},`,
    `  title   = {${pub.title}},`,
    `  journal = {${pub.venue}},`,
    `  year    = {${pub.year}}`
  ];
  if (pub.detail) lines.push(`  note    = {${pub.detail}}`);
  if (pub.doi) {
    lines.push(`  doi     = {${pub.doi}}`);
    lines.push(`  url     = {https://doi.org/${pub.doi}}`);
  }
  const body = lines.slice(1).join(",\n");
  return `${lines[0]}\n${body}\n}`;
}

function buildPlainCitation(pub) {
  const detail = pub.detail ? `, ${pub.detail}` : "";
  const doiSuffix = pub.doi ? ` https://doi.org/${pub.doi}` : "";
  return `${pub.authors}. "${pub.title}." ${pub.venue}${detail} (${pub.year}).${doiSuffix}`;
}

function renderPubChart(lang = currentLang) {
  const svg = document.getElementById("pub-chart");
  const hintEl = document.getElementById("pub-chart-hint");
  if (!svg || typeof ALL_PUBLICATIONS === "undefined") return;

  if (hintEl) {
    if (currentPubYear === "all") {
      hintEl.textContent = TRANSLATIONS[lang].chartHint;
    } else {
      hintEl.textContent =
        lang === "zh"
          ? `已篩選 ${currentPubYear}（再點一次清除）`
          : `Filtered: ${currentPubYear} (click again to clear)`;
    }
  }

  const years = [];
  for (let y = 2015; y <= 2026; y++) years.push(y);

  const counts = {};
  years.forEach((y) => { counts[y] = 0; });
  ALL_PUBLICATIONS.forEach((p) => {
    if (counts[p.year] !== undefined) counts[p.year]++;
  });

  const maxCount = Math.max(...Object.values(counts), 1);
  const chartHeight = 98;
  const baseY = 124;
  const startX = 8;
  const colW = 44;
  const barW = 24;
  const barOffset = (colW - barW) / 2;

  let markup = `<line x1="${startX}" y1="${baseY}" x2="${startX + years.length * colW}" y2="${baseY}" stroke="rgba(21,24,30,0.16)" stroke-width="1" />`;

  years.forEach((year, i) => {
    const count = counts[year];
    const h = Math.max(5, Math.round((count / maxCount) * chartHeight));
    const colX = startX + i * colW;
    const barX = colX + barOffset;
    const barY = baseY - h;
    const isActive =
      year <= 2019
        ? currentPubYear === "2015-2019"
        : String(currentPubYear) === String(year);
    const isRecent = year >= 2022;
    const cls = `chart-bar-group${isActive ? " is-active" : ""}${isRecent ? " is-recent" : ""}`;
    const ariaLabel = lang === "zh" ? `${year} 年：${count} 篇` : `${year}: ${count} papers`;

    markup += `
      <g class="${cls}" data-chart-year="${year}" tabindex="0" role="button" aria-pressed="${String(isActive)}" aria-label="${ariaLabel}">
        <rect class="chart-hit" x="${colX + 2}" y="4" width="40" height="144" rx="3" />
        <rect class="chart-bar" x="${barX}" y="${barY}" width="${barW}" height="${h}" rx="2" />
        <text class="chart-val" x="${colX + colW / 2}" y="${barY - 6}" text-anchor="middle">${count}</text>
        <text class="chart-label" x="${colX + colW / 2}" y="${baseY + 19}" text-anchor="middle">${String(year).slice(2)}</text>
      </g>
    `;
  });

  svg.innerHTML = markup;

  svg.querySelectorAll("[data-chart-year]").forEach((g) => {
    const selectYear = () => {
      const y = g.getAttribute("data-chart-year");
      const yearSelect = document.getElementById("pub-year-select");
      if (Number(y) <= 2019) {
        currentPubYear = currentPubYear === "2015-2019" ? "all" : "2015-2019";
      } else {
        currentPubYear = currentPubYear === y ? "all" : y;
      }
      if (yearSelect) yearSelect.value = currentPubYear;
      pubExpanded = false;
      renderPubChart(currentLang);
      renderPublications(currentLang);
    };
    g.addEventListener("click", selectYear);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectYear();
      }
    });
  });
}

function resetPubFilters() {
  currentPubCat = "all";
  currentPubYear = "all";
  currentPubQuery = "";
  pubExpanded = false;

  document.querySelectorAll(".pub-filter-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === "all"));
  });
  const yearSelect = document.getElementById("pub-year-select");
  if (yearSelect) yearSelect.value = "all";
  const searchInput = document.getElementById("pub-search");
  if (searchInput) searchInput.value = "";

  renderPubChart(currentLang);
  renderPublications(currentLang);
}

function renderPublications(lang) {
  const listEl = document.getElementById("pub-list");
  const countEl = document.getElementById("pub-count");
  const resetBtn = document.getElementById("pub-reset-btn");
  const moreRow = document.getElementById("pub-more-row");
  const moreBtn = document.getElementById("pub-more-btn");
  if (!listEl || typeof ALL_PUBLICATIONS === "undefined") return;

  const q = currentPubQuery.trim().toLowerCase();
  const hasFilter = currentPubCat !== "all" || currentPubYear !== "all" || q.length > 0;
  if (resetBtn) resetBtn.hidden = !hasFilter;

  const filtered = ALL_PUBLICATIONS.filter((p) => {
    if (currentPubCat === "first" && !p.isFirst) return false;
    if (
      currentPubCat !== "all" &&
      currentPubCat !== "first" &&
      (!Array.isArray(p.topics) || !p.topics.includes(currentPubCat))
    ) {
      return false;
    }

    if (currentPubYear === "2015-2019") {
      if (p.year > 2019) return false;
    } else if (currentPubYear !== "all") {
      if (String(p.year) !== String(currentPubYear)) return false;
    }

    if (q) {
      const hay = `${p.title} ${p.authors} ${p.venue} ${p.year} ${p.doi || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  const visible = pubExpanded ? filtered : filtered.slice(0, PUB_INITIAL_LIMIT);

  listEl.innerHTML = "";
  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "pub-empty";
    const msg = document.createElement("span");
    msg.textContent =
      lang === "zh"
        ? "找不到符合篩選條件的著作，請嘗試其他關鍵字或年份。"
        : "No publications match the current filter. Try another keyword or year.";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cite-btn pub-empty-reset";
    btn.textContent = TRANSLATIONS[lang].pubReset || (lang === "zh" ? "清除篩選" : "Reset filters");
    btn.addEventListener("click", resetPubFilters);
    empty.appendChild(msg);
    empty.appendChild(btn);
    listEl.appendChild(empty);
  } else {
    const citeLabel = lang === "zh" ? "引用" : "Cite";
    visible.forEach((pub) => {
      const li = document.createElement("li");
      li.className = "pub-item";
      const detailPart = pub.detail ? `, ${escapeHtml(pub.detail)}` : "";
      const doiUrl = pub.doi ? `https://doi.org/${encodeURI(pub.doi)}` : "";
      const titleMarkup = doiUrl
        ? `<a class="pub-title pub-title-link" href="${escapeHtml(doiUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
        : `<span class="pub-title">${escapeHtml(pub.title)}</span>`;
      const doiBtnMarkup = doiUrl
        ? `<a class="cite-btn" href="${escapeHtml(doiUrl)}" target="_blank" rel="noopener noreferrer">DOI</a>`
        : "";
      li.innerHTML = `
        <span class="pub-year">${pub.year}</span>
        <div class="pub-citation">
          ${titleMarkup}
          <span class="pub-authors">${highlightPI(pub.authors)}</span>
          <div class="pub-footer-line">
            <span class="pub-meta-line">
              <span class="pub-venue">${escapeHtml(pub.venue)}</span>${detailPart} (${pub.year})
            </span>
            <span class="pub-cite-actions">
              ${doiBtnMarkup}
              <button type="button" class="cite-btn" data-action="cite">${citeLabel}</button>
              <button type="button" class="cite-btn" data-action="bibtex">BibTeX</button>
            </span>
          </div>
        </div>
      `;

      li.querySelector('[data-action="cite"]').addEventListener("click", () => {
        copyText(
          buildPlainCitation(pub),
          lang === "zh" ? "已複製引用格式" : "Citation copied to clipboard"
        );
      });
      li.querySelector('[data-action="bibtex"]').addEventListener("click", () => {
        copyText(
          buildBibtex(pub),
          lang === "zh" ? "已複製 BibTeX 格式" : "BibTeX copied to clipboard"
        );
      });

      listEl.appendChild(li);
    });
  }

  if (countEl) {
    countEl.textContent =
      lang === "zh"
        ? `顯示 ${visible.length} / 符合 ${filtered.length} 篇（共 ${ALL_PUBLICATIONS.length} 篇）`
        : `Showing ${visible.length} of ${filtered.length} matching (${ALL_PUBLICATIONS.length} total)`;
  }

  if (moreRow && moreBtn) {
    if (filtered.length > PUB_INITIAL_LIMIT) {
      moreRow.style.display = "block";
      moreBtn.textContent = pubExpanded
        ? TRANSLATIONS[lang].pubShowLess
        : lang === "zh"
          ? `展開顯示全部 ${filtered.length} 篇符合著作`
          : `Show all ${filtered.length} matching papers`;
    } else {
      moreRow.style.display = "none";
    }
  }
}

function renderPatents(lang) {
  const listEl = document.getElementById("patent-list");
  if (!listEl) return;
  listEl.innerHTML = "";
  const citeLabel = lang === "zh" ? "引用" : "Cite";
  PATENTS.forEach((pat) => {
    const li = document.createElement("li");
    li.className = "pub-item";
    li.innerHTML = `
      <span class="pub-year">${pat.year}</span>
      <div class="pub-citation">
        <span class="pub-patent-text">${escapeHtml(pat[lang])}</span>
        <div class="pub-footer-line pub-patent-footer">
          <span class="pub-meta-line">${escapeHtml(pat.code)}</span>
          <span class="pub-cite-actions">
            <button type="button" class="cite-btn" data-action="cite-patent">${citeLabel}</button>
          </span>
        </div>
      </div>
    `;
    li.querySelector('[data-action="cite-patent"]').addEventListener("click", () => {
      copyText(
        pat[lang],
        lang === "zh" ? "已複製專利引用格式" : "Patent citation copied"
      );
    });
    listEl.appendChild(li);
  });
}

function renderResearchPanel(trackKey, lang, animate = false) {
  const panel = document.getElementById("research-detail-panel");
  const track = RESEARCH_DETAILS[trackKey];
  if (!panel || !track) return;
  const data = track[lang];
  if (!data) return;

  const applyContent = () => {
    const titleEl = document.getElementById("rp-title");
    const tagEl = document.getElementById("rp-tag");
    const questionEl = document.getElementById("rp-question");
    const bodyEl = document.getElementById("rp-body");
    const listEl = document.getElementById("rp-points");
    const outputEl = document.getElementById("rp-output");
    const pubLinkEl = document.getElementById("rp-pub-link");

    if (panel) panel.setAttribute("aria-labelledby", `tab-${trackKey}`);
    if (titleEl) titleEl.textContent = data.title;
    if (tagEl) tagEl.textContent = data.tag;
    if (questionEl) questionEl.textContent = data.question || "";
    if (bodyEl) bodyEl.textContent = data.body;
    if (outputEl) outputEl.textContent = data.output || "";
    if (pubLinkEl && track.pubCat) {
      pubLinkEl.setAttribute(
        "href",
        `publications.html?cat=${encodeURIComponent(track.pubCat)}${lang === "en" ? "&lang=en" : ""}`
      );
    }

    if (listEl) {
      listEl.innerHTML = "";
      data.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        listEl.appendChild(li);
      });
    }

    const keys = ["top", "active", "sam", "sub"];
    keys.forEach((k) => {
      const roleEl = document.getElementById(`stack-role-${k}`);
      const labelEl = document.getElementById(`stack-label-${k}`);
      const layerEl = document.getElementById(`stack-layer-${k}`);
      if (roleEl) roleEl.textContent = data.stackRoles[k];
      if (labelEl) labelEl.textContent = data.svgLabels[k];
      if (layerEl) layerEl.classList.toggle("is-focal", track.focalLayer === k);
    });

    if (typeof window.updateSciAnimation === "function") {
      window.updateSciAnimation(trackKey, lang);
    }
  };

  if (animate && panel) {
    panel.classList.add("is-switching");
    setTimeout(() => {
      applyContent();
      panel.classList.remove("is-switching");
    }, 110);
  } else {
    applyContent();
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  const currentPage = getCurrentPage();
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.title = (dict.pageTitles && dict.pageTitles[currentPage]) || dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      if (el.hasAttribute("data-i18n-multiline")) {
        el.innerHTML = dict[key].replace(/\n/g, "<br>");
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll("[data-i18n-phrases]").forEach((el) => {
    const key = el.getAttribute("data-i18n-phrases");
    const phrases = dict[key];
    if (Array.isArray(phrases)) {
      el.textContent = "";
      phrases.forEach((phrase) => {
        const span = document.createElement("span");
        span.className = "title-phrase";
        span.textContent = phrase;
        el.appendChild(span);
      });
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isSelected = btn.getAttribute("data-lang") === lang;
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const searchInput = document.getElementById("pub-search");
  if (searchInput && dict.pubSearchPlaceholder) {
    searchInput.setAttribute("placeholder", dict.pubSearchPlaceholder);
  }

  renderResearchPanel(currentTrack, lang, false);
  renderPubChart(lang);
  renderPublications(lang);
  renderPatents(lang);
  syncInternalLangLinks(lang);
  syncCurrentUrlLang(lang);

  try {
    localStorage.setItem("jianglab-lang", lang);
  } catch (_) {}
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initPageTransitions() {
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-page-leaving");
  });

  if (prefersReducedMotion()) return;

  const supportsCrossDocVT =
    (window.location.protocol === "http:" || window.location.protocol === "https:") &&
    "onpageswap" in window &&
    typeof CSS !== "undefined" &&
    CSS.supports("view-transition-name", "none");

  if (supportsCrossDocVT) return;

  const mainEl = document.getElementById("main-content");
  try {
    if (sessionStorage.getItem("jianglab-page-transition") === "1") {
      sessionStorage.removeItem("jianglab-page-transition");
      if (mainEl) {
        mainEl.classList.add("is-page-entering");
        const clearEnter = () => mainEl.classList.remove("is-page-entering");
        mainEl.addEventListener("animationend", clearEnter, { once: true });
        setTimeout(clearEnter, 360);
      }
    }
  } catch (_) {}

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const link = e.target.closest("a[href]");
    if (!link) return;
    if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const rawHref = link.getAttribute("href") || "";
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
      return;
    }

    let targetUrl;
    try {
      targetUrl = new URL(link.href, window.location.href);
    } catch (_) {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (!targetUrl.pathname.endsWith(".html")) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
      return;
    }

    e.preventDefault();
    try {
      sessionStorage.setItem("jianglab-page-transition", "1");
    } catch (_) {}
    document.body.classList.add("is-page-leaving");
    setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 160);
  });
}

function initScrollUX() {
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window && !prefersReducedMotion()) {
      document.documentElement.classList.add("js-reveal");
      const markVisible = (el) => el.classList.add("is-visible");
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              markVisible(entry.target);
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px -12px 0px" }
      );
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
          markVisible(el);
        } else {
          revealObs.observe(el);
        }
      });
      setTimeout(() => {
        revealEls.forEach((el) => {
          if (!el.classList.contains("is-visible")) {
            markVisible(el);
            revealObs.unobserve(el);
          }
        });
      }, 1200);
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 480);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function initMobileDrawer() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktopMq = window.matchMedia("(min-width: 981px)");
  const onBreakpointChange = (e) => {
    if (e.matches && drawer.classList.contains("is-open")) {
      setOpen(false);
    }
  };
  if (typeof desktopMq.addEventListener === "function") {
    desktopMq.addEventListener("change", onBreakpointChange);
  }
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox || !imgEl) return;

  let lastTrigger = null;

  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      const src = btn.getAttribute("data-lightbox-src");
      const capKey = btn.getAttribute("data-lightbox-caption-key");
      const innerImg = btn.querySelector("img");
      imgEl.src = src;
      imgEl.alt = innerImg ? innerImg.alt : "";
      if (capEl && capKey && TRANSLATIONS[currentLang][capKey]) {
        capEl.textContent = TRANSLATIONS[currentLang][capKey];
      }
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
        const mainEl = document.getElementById("main-content");
        if (mainEl && !prefersReducedMotion()) {
          mainEl.classList.remove("is-lang-switching");
          void mainEl.offsetWidth;
          mainEl.classList.add("is-lang-switching");
          mainEl.addEventListener(
            "animationend",
            () => mainEl.classList.remove("is-lang-switching"),
            { once: true }
          );
        }
      }
    });
  });

  const tabs = Array.from(document.querySelectorAll(".research-tab"));
  const activateTab = (tab, moveFocus = false, animate = true) => {
    const track = tab.getAttribute("data-track");
    if (!track) return;
    currentTrack = track;
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.setAttribute("tabindex", selected ? "0" : "-1");
    });
    if (moveFocus) tab.focus();
    renderResearchPanel(currentTrack, currentLang, animate);
    if (!moveFocus && animate && window.innerWidth <= 980) {
      const panel = document.getElementById("research-detail-panel");
      if (panel) {
        panel.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
      }
    }
  };

  if (tabs.length > 0) {
    const applyTrackFromHash = () => {
      const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
      if (hash && RESEARCH_DETAILS[hash]) {
        const targetTab = tabs.find((t) => t.getAttribute("data-track") === hash);
        if (targetTab) activateTab(targetTab, false, false);
      }
    };
    applyTrackFromHash();
    window.addEventListener("hashchange", applyTrackFromHash);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab, false, true));
    tab.addEventListener("keydown", (e) => {
      let nextIdx = -1;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        nextIdx = (idx + 1) % tabs.length;
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        nextIdx = (idx - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = tabs.length - 1;
      }
      if (nextIdx !== -1) {
        e.preventDefault();
        activateTab(tabs[nextIdx], true, true);
      }
    });
  });

  const filterBtns = Array.from(document.querySelectorAll(".pub-filter-btn"));
  if (filterBtns.length > 0) {
    const urlCat = new URLSearchParams(window.location.search).get("cat");
    if (urlCat) {
      const matched = filterBtns.find((b) => b.getAttribute("data-cat") === urlCat);
      if (matched) {
        currentPubCat = urlCat;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === matched)));
      }
    }
  }
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat");
      if (!cat) return;
      currentPubCat = cat;
      pubExpanded = false;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderPublications(currentLang);
    });
  });

  const yearSelect = document.getElementById("pub-year-select");
  if (yearSelect) {
    yearSelect.addEventListener("change", () => {
      currentPubYear = yearSelect.value;
      pubExpanded = false;
      renderPubChart(currentLang);
      renderPublications(currentLang);
    });
  }

  const searchInput = document.getElementById("pub-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      currentPubQuery = searchInput.value;
      pubExpanded = false;
      renderPublications(currentLang);
    });
  }

  const moreBtn = document.getElementById("pub-more-btn");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      pubExpanded = !pubExpanded;
      renderPublications(currentLang);
    });
  }

  const resetBtn = document.getElementById("pub-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetPubFilters);
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyText(
        "bhjiang@mail.mcut.edu.tw",
        currentLang === "zh" ? "已複製電子信箱" : "Email copied to clipboard"
      );
    });
  }

  const copyEnUrlBtn = document.getElementById("copy-en-url-btn");
  if (copyEnUrlBtn) {
    copyEnUrlBtn.addEventListener("click", () => {
      let enUrl = "index.html?lang=en";
      try {
        enUrl = new URL("index.html?lang=en", window.location.href).href;
      } catch (_) {}
      copyText(
        enUrl,
        currentLang === "zh" ? "已複製英文版直達連結" : "English direct link copied"
      );
    });
  }

  // Unified bottom-right Play/Pause control for Hero 3D video
  document.querySelectorAll(".video-fab[data-video-target]").forEach((btn) => {
    const vid = document.getElementById(btn.getAttribute("data-video-target"));
    if (!vid) return;
    const syncState = () => {
      const paused = vid.paused;
      btn.setAttribute("aria-pressed", String(paused));
      const label = paused
        ? (currentLang === "zh" ? "播放動畫" : "Play animation")
        : (currentLang === "zh" ? "暫停動畫" : "Pause animation");
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    };
    if (prefersReducedMotion()) {
      vid.pause();
    }
    syncState();
    btn.addEventListener("click", () => {
      if (vid.paused) vid.play().catch(() => {});
      else vid.pause();
      syncState();
    });
    vid.addEventListener("play", syncState);
    vid.addEventListener("pause", syncState);
  });

  syncActiveNav();
  applyLanguage(getInitialLang());
  initPageTransitions();
  initScrollUX();
  initMobileDrawer();
  initLightbox();
});
