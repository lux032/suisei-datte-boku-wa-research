# 星街すいせい《だって僕は》动画导演、作画主创与制作团队作者性剥离研究报告（研究组 F · S 级官方元数据修订版）

> **研究对象**：星街すいせい（Hoshimachi Suisei）主流出道单曲《だって僕は》（英文官方标签：`Because I Am...`，YouTube ID: `vPuFd6XJcM4`，2026-12-09 发行，Sony Music Labels / Echoes）  
> **双层 S 级一手核验真源**：
> 1. **第一层（4K 原片演职员画面）**：[uhd_03m49s_credits_full.png](../research/shots/narrative_uhd/uhd_03m49s_credits_full.png)
> 2. **第二层（YouTube 官方简介完整元数据）**：[youtube_official_meta.json](../data/youtube_official_meta.json)（2026-12-24 实时抓取：播放 3,004,696 / 点赞 84,467 / 订阅 294 万，含完整 **Executive Producer: Hoshimachi Suisei**、**株式会社 NERD 七人企划班底**、**Aobadai studio 录音工程链**、**双小号与中音萨克斯全员实录名单**及 **Piapro 免费伴奏链接**）
> 3. **量化对照基线**：[discography_credits.json](../research/phase1_snapshot/data/discography_credits.json)、[visual_summary.json](../research/phase1_snapshot/data/visual_summary.json)、[forensics_bitstream.json](../research/phase1_snapshot/data/forensics_bitstream.json)  
> **配套结构化数据库**：[group_F_staff_filmography.json](../data/group_F_staff_filmography.json)  
> **核验日期**：2026 年 12 月 24 日

---

## 一、研究立场、双层署名架构与十项关键勘误审计

### 1.1 反“单一作者幻觉”的独立科研立场

在偶像与 VTuber 音乐录影带的粉丝考据与媒体批评中，普遍存在两种极端偏误：一端是**“艺术家全知归因偏误”**，将整支 MV 的每道光斑、每根线条、每种排版与每处和声都简单归功于歌手本人“亲自藏梗”；另一端则可能因为仅检视画面内片尾字幕而忽略艺人在经纪与制片层面的真实主导权。

随着 [youtube_official_meta.json](../data/youtube_official_meta.json) 的 S 级官方真源到位，本研究组首次完整还原了《だって僕は》的**“双层署名结构”**——4K 画面片尾仅列音乐与动画创作一线名单，而 YouTube 官方简介进一步揭示了 **`Executive Producer：Hoshimachi Suisei`**、运营 Studio STELLAR 的独立艺人经纪公司 **`株式会社 NERD` 七人核心企划班底**，以及 **`Aobadai studio` 全实录乐手与后期工程链**。据此，本研究严格采用**四层治理与三元作者性剥离（Governance & Auteur Disentanglement）**框架，全部结论执行五级证据标定：

| 证据等级 | 判定标准 | 典型信源例示 |
| :---: | :--- | :--- |
| **S 级** | 一手直接确证 | YouTube 官方简介元数据（`youtube_official_meta.json`）、4K 原片逐帧/署名直视、官方通稿、本人/主创直接访谈原话、无损码流/帧率实测 |
| **A 级** | 跨作品一级档案互证 | 本人官网/所属社档案（`wakumoto.work`、`epoch-inc.jp`、`noonsyo5.com`、`studio-atmos.jp`、`nerd-creation.com`、`lit.link`、`obake.blue`、`toki.work`）、官方作品集、过往工艺专访 |
| **B 级** | 多作风格三角互证 | 结合至少两部已核实过往作品与本作 4K 画面特征进行的风格/结构归纳（尚无针对本作该镜头的直接主创发言） |
| **C 级** | 合理工作假设 | 具备叙事或工艺逻辑相关性，但缺乏直接制作记录或主创口述佐证 |
| **D 级** | 未证实/盲区/误植驳回 | 仅见于二手抓取站或机器回译的错误姓名，或受限于 X 平台登录墙无法核验的担当卡/推文 |

### 1.2 双层署名核验与对第一阶段快照的十项关键修正（E01–E10）

| 编号 | 第一阶段/次级文献状态 | 研究组 F S 级实证修正结论 | 等级 |
| :---: | :--- | :--- | :---: |
| **E01** | `06_career_biography_analysis.md` L105 提及星街“以执行制作人介入”但未附原始署名；4K 片尾画面亦未列该职衔 | **S 级确证并精细分层**：[youtube_official_meta.json](../data/youtube_official_meta.json) 末尾正式署名 **`Executive Producer：Hoshimachi Suisei`**（且位居 NERD CEO 髙橋政記 `Creative Producer` 与 COO 大澤創太 `Creative Director` 之上！）。星街的执行制作人最高拍板权属 S 级确凿事实；但学术分析仍须把**执行治理权（Tier 1）**与 **NERD 创意统筹（Tier 2）**、**涌元/syo5/Niwa/TAKU INOUE 独立艺术转译（Tier 3）**、**团队跨作品常规工艺（Tier 4）**严格剥离，杜绝“因为是 EP 所以一切光学与画法都是星街手把手指定”的滑坡谬误。 | **S** |
| **E02** | `discography_credits.json` 误将 Lyric Designer 写作 `Kazuhiro Niwa (丹羽一広)`（另有 AI 摘要误作 `丹羽和博/和宏/一浩/一裕/和広`） | **正名纠偏**：全部五种汉字变体跨站零匹配。YouTube 官方简介、4K 片尾及 `obake.blue` / `signif.jp` / `ribbon-world.art` / `demoreel.mov` / RADWIMPS《汝、星のごとく》均统一使用英文 **`Kazuhiro Niwa`**（一次汉字表记未确定）。 | **S** |
| **E03** | `discography_credits.json` 将 `GRAPH77` 混列于个人原画师与色彩指定名单 | **主体正名**：`GRAPH77` 为 FLAGSHIP LINE 设立的商业动画公司 **`STUDIO GRAPH77`**（`graph77.com`），解释其同时署名 `ANIMATOR` 与 `COLORIST`。 | **A** |
| **E04** | `discography_credits.json` 仅记 `syo5` 为「东京艺大设计科毕业」 | **履历补全**：经 `noonsyo5.com` 与 `geidai.ac.jp` 核实，syo5 系**东京艺术大学设计科毕业＋大学院映像研究科动画专攻修了**（代表自主动画《微睡みのヴェヴァラ》）。 | **A** |
| **E05** | 第一阶段遗漏涌元トモタカ最具决定性的摄影监督与导演代表作 | **谱系补全**：曾任 **loundraw / FLAT STUDIO《サマーゴースト》（2021）摄影监督**、Z会《一番近くて遠い星》（2021）摄影、**《ガールズバンドクライ》（2024）视觉监督**，及花譜・春猿火・ChroNoiR 多支头部 VTuber MV 导演，**2025 年 6 月加入 EPOCH / OSERU IMG.**。 | **A** |
| **E06** | 次级站与 AI 摘要出现多处严重错译/张冠李戴 | **逐一驳正**：① 导演为**涌元トモタカ**（非「脇本知拓 / 湧本智也」）；② 工作室为**スタジオ春となり**；③ `Ayaka Sakoh` = **酒向彩香**（《藍の約束》背景、东北艺工大日本画出身）；④ YouTube 官方简介原字确证 **`Arai Kana(studioAtmos)`** = **新井佳奈**，动画背景公司 **`Studio Atmos`（`studio-atmos.jp`）**代表（非大阪室内设计公司 `studioatmos.jp`）；⑤ **`go-shu`** = 多摩美大媒体艺术出身（《Defonima》）、Coloso Blender×2D 讲师、春となり《夏でした。》主创，**绝非《电锯人》ED 导演シュウ浩嵩（周浩松）**。 | **S** |
| **E07** | 第一阶段未发现 `Yuika Koyama (KAKE)` 与 `Kazuhiro Niwa` 的既有星街系渊源 | **体制延续发现**：① **小山唯香（Yuika Koyama / KAKE）**系 2026 巡演 ***Once Upon a Stellar* 的 Art Director**；② **Kazuhiro Niwa** 系 **MGO 1st LIVE《Midnight Mission》的 Motion Graphics Designer**。 | **A** |
| **E08** | 第一阶段 `discography_credits.json` Tier 3 排除了次级搜索中的“第二铜管乐手 `斎藤葵`” | **S 级还原真相**：YouTube 官方简介确证本作实录铜管为**双小号编制**——除吉澤達彦外，确有第二小号手 **`Trumpet：Rintaro Saito`（斎藤凜太郎**，国立音乐大学/Newtide Jazz Orchestra 首席小号出身），第一阶段次级片段中的「斎藤葵」实为「斎藤凜太郎」的误植！ | **S** |
| **E09** | 第一阶段 `discography_credits.json` 与 `04_lyrics_intertextuality.md` 均记为 `Tenor Saxophone: 橋本和也` | **S 级乐器纠错**：YouTube 官方简介原文明确署名为 **`Alto Saxophone：Kazuya Hashimoto`**（中音萨克斯，**非次中音萨克斯**）。实录管乐四重奏为 `2 小号 + 1 长号 + 1 中音萨克斯`。 | **S** |
| **E10** | 第一阶段完全遗漏 **株式会社 NERD 七人制作班底** 与 **`Aobadai studio` 实录录音室工程团队** | **S 级全量补录**：完整建立 **NERD（髙橋政記 / 大澤創太 / 中山卓哉 / 岩野徹 / 西輝明日実 / 高橋理子 / Masafumi Sato）**与 **青叶台录音室（Minori Ishikawa / Momone Watanabe）→ 前青叶台工程师土岐彩香（BLOCKPARTY LLC.）→ 山崎翼（Flugel Mastering）**的完整产业链档案。 | **S** |

---

## 二、四层治理与三网交汇的制作生态拓扑（Governance & Ecosystem Topology）

结合 YouTube 官方简介与全员跨作品履历，《だって僕は》并非“歌手单人直连外包画师”，而是一套高度成熟的**“四层治理 × 三网交汇”**当代顶级日本音乐影像生产架构：

```mermaid
flowchart TB
    subgraph T1["Tier 1｜最高执行与概念主权（S 级确证）"]
        EP["星街すいせい (Hoshimachi Suisei)<br/>Executive Producer / Vocal / Co-Lyrics<br/>歌名拟定・四年 Echoes 磋商・Piapro 免费伴奏・hololive 延续"]
    end

    subgraph T2["Tier 2｜Studio STELLAR 运营主体：株式会社 NERD 创意与音乐统筹"]
        N1["髙橋政記 Masaki Takahashi (CEO)<br/>Creative Producer（《ビビデバ》制片）"]
        N2["大澤創太 Sohta Ozawa (COO / 前 CHOCOLATE)<br/>Creative Director（《ビビデバ》/ MGO《Hyper Vip》CD）"]
        N3["中山卓哉 & 岩野徹 (Music Directors)<br/>西輝明日実 / 高橋理子 / Masafumi Sato (Business Producers)"]
    end

    subgraph T3["Tier 3｜双核心作者网络（网络 A 连续体 × 网络 B 视觉作者群）"]
        NetA["网络 A：星街 / MGO / 巡演连续体<br/>TAKU INOUE × 永山ひろなお (曲/编/钢琴)<br/>Yuika Koyama 小山唯香 (Once Upon a Stellar AD → Designer)<br/>Kazuhiro Niwa (MGO 1st Live 动态设计 → Lyric Designer)"]
        NetB["网络 B：THINKR / FLAT STUDIO / 神椿 / EPOCH<br/>涌元トモタカ (Summer Ghost 摄影监督 / GBC 视觉监督 → 导演/分镜/摄影)<br/>syo5 (东京艺大动画修了 / V.W.P / 学マス → 人设/总作监/封面)<br/>Milk scope (映像作家100人 → Blender CG)"]
    end

    subgraph T4["Tier 4｜精密生产执行管线（网络 C 动画管线 ＋ 青叶台实录声学链）"]
        NetC["网络 C：Studio Harutonari 独立管线 + 商业品控/Holo 圈<br/>TIMTOM + 春となり直系 (MatsuSora / go-shu / 酒向彩香 / Massy / Ai Yoneto / Tonio / Seikatsuon / sarilita / Harunosuke)<br/>商业品控：だねまる (A-1/CloverWorks 作监) / STUDIO GRAPH77 / Studio Atmos (新井佳奈)<br/>实力原画：huamichiki / gashika / 神多洋 / usahori / higoAraki / NENU / Ray"]
        Audio["Aobadai studio 实录声学链<br/>录音：Minori Ishikawa / Momone Watanabe (青叶台)<br/>全实录：BOBO / 佐藤帆乃佳弦乐 / 多久潤一朗长笛 / 吉澤達彦・斎藤凜太郎双小号・高井天音长号・橋本和也中音萨克斯<br/>混音：土岐彩香 (BLOCKPARTY LLC. / 前青叶台) → 母带：山崎翼 (Flugel Mastering)"]
    end

    T1 --> T2
    T2 --> NetA
    T2 --> NetB
    NetA --> Audio
    NetB --> NetC
    NetC --> OUT["《だって僕は / Because I Am...》4K Official MV (2026-12-09)<br/>Echoes (Sony Music Labels) × Studio STELLAR × COVER 协业"]
    Audio --> OUT
```

### 关键新增发现：株式会社 NERD（`nerd-creation.com`）的中枢作者性

经由 YouTube 官方简介与日文商业/媒体档案（`nerd-creation.com`、`cover-corp.com`、`hololivepro.com`、`gamebiz.jp`、`tech.ac.jp`、`pics.tokyo`）交叉核验，**株式会社 NERD** 绝非普通行政经纪公司，而是本作最关键的**中枢创意架构师**：
- **公司架构**：2025 年 8 月由 **髙橋政記（代表取缔役 CEO）**与 **大澤創太（取缔役 COO / 1996 年生 / 前 CHOCOLATE Inc. 创意总监）**共同创立；2026 年 3 月起正式负责运营星街个人事务所 **Studio STELLAR**，并获 **COVER 株式会社出资与共同事业契约**支持，同时担任 Midnight Grand Orchestra 经纪代理。
- **创作履历直连**：髙橋政記与大澤創太正是 2024 年现象级爆款 **星街すいせい《ビビデバ》MV**、**PARCO《SPECIAL IN YOU.》**广告及 **MGO《Hyper Vip》MV** 的幕后推手（常与影像名厂 **P.I.C.S.** 深度联动）。
- **权力位阶的微妙演进（S 级洞见）**：在过往 MGO 企划（如《Hyper Vip》）中，NERD CEO **髙橋政記** 担任 `Executive Producer`；而在主流出道单曲《だって僕は》中，**星街すいせい本人首次独占 `Executive Producer` 署名**，髙橋政記退任 `Creative Producer`、大澤創太出任 `Creative Director`、中山卓哉与岩野徹双任 `Music Director`。这一署名位次的变化，用最硬的行业语法印证了 **Studio STELLAR 体制下星街本人作为独立艺人对主流出道核心项目的最高决定权**；同时亦说明：**在她与导演涌元トモタカ / 人设 syo5 之间，存在着大澤創太等顶级创意总监的媒介统筹层**，并非艺人直接取代专业导演介入每个镜头细节。

---

## 三、核心主创全谱系与跨作品视觉/音乐语法深挖

### 3.1 涌元トモタカ（Tomotaka Wakumoto / WAQ / EPOCH）——导演 / 分镜 / 联合摄影合成

- **规范身份与履历**（证据等级 **A**，信源：`wakumoto.work`、`epoch-inc.jp`、`eizo100.jp`、`allcinema.net`、`flatstudio.jp`）：
  - **1991 年生于大阪府**，**爱知县立艺术大学美术学部油画科专攻毕业**。
  - 起步于东京动画制作公司**摄影部门（撮影スタッフ）**；历任 **THINKR** 与 loundraw 创立的 **FLAT STUDIO**；2022 年独立（入选 **《映像作家100人》2023、2024**）；**2025 年 6 月加入 EPOCH Inc.**（兼属 **OSERU IMG.**）。另以 **WAQ** 名义任 Eurodance / Hardstyle DJ。
- **关键过往代表作谱系**：

| 年份 | 作品与艺人 | 担当职位 | 与《だって僕は》的视觉语法关联 |
| :---: | :--- | :--- | :--- |
| 2020–2021 | **花譜** 2nd ONE-MAN LIVE「不可解弐Q1」ED 动画《物語を君へ》 | 共同监督（与 asano66 / FLAT STUDIO） | 虚拟歌手演唱会终章叙事动画早期实践 |
| 2021 | **Z会 × loundraw**《一番近くて遠い星》 | 撮影（摄影） | 极高互文前作：仰望星空、青春孤独、清透逆光与通往未来之光 |
| 2021 | 短篇剧场动画 **《サマーゴースト（Summer Ghost）》**（loundraw / FLAT STUDIO） | **撮影監督（摄影监督）** | **核心光学母本**：黄昏至深夜靛蓝空气感、烟花/星尘粒子溢光、镜头光斑与 `透過光` |
| 2022 | TV 动画《てっぺんっ!!!!!!!!!!!!!!!》OP | コンポジット（合成） | 商业动画高密度片头合成 |
| 2024 | TV 动画 **《ガールズバンドクライ（Girls Band Cry）》**（东映动画）及トゲナシトゲアリ MV（《爆ぜて咲く》《極私的極彩色アンサー》） | **ビジュアルディレクター（视觉监督）/ Live 演出 / 映像制作** | 3D/2D 融合、乐队高燃情绪节奏与光影强反差调度 |
| 2024 | **ChroNoiR（叶・葛葉）**《Torpor》MV（词曲：キタニタツヤ） | 监督 / 演出 / コンポジット | 高对比冷暗色板、霓虹光效、抽象动态图形与虚拟主播心理刻画 |
| 2024–2025 | **春猿火**《神作》《逆転》《台風の眼》、**そらるとりぶ**《ユウマガドキ》、**i☆Ris**《Let you know!》、**te'resa**《#01 Drippin'》、**苺りなはむ**《楽煙》《存分》 | 监督 / 摄影合成 | 横跨神椿虚拟歌手、声优偶像与唱见的混合媒介导演经验 |
| 2025 | **花譜**《ありふれてたい》MV（TV 动画《アルマちゃんは家族になりたい》ED） | **监督** | 居家窗边自然光、柔和光粒、生活质感与温暖治愈系合成——与《だって僕は》开篇卧室及终场情绪高度同源 |

- **涌元的一贯个人视觉语法（经 4K 帧与码流实测互证）**：
  1. **FLAT STUDIO 血统的水平变形光斑与 `透過光`**：[uhd_03m21s_meadow_hoshi_dakara.png](../research/shots/narrative_uhd/uhd_03m21s_meadow_hoshi_dakara.png) 与 [uhd_03m42s_pillar_of_light.png](../research/shots/narrative_uhd/uhd_03m42s_pillar_of_light.png) 呈现双层锋利**水平变形光斑**与柔和逆光溢散，与《サマーゴースト》摄影手法一脉相承。
  2. **零噪点极净数字基底**：[forensics_bitstream.json](../research/phase1_snapshot/data/forensics_bitstream.json) 实测 `film_grain_flag = 0`，全片 5,769 帧中有 **1,232 帧（21.36%）为严格像素零变动静态帧**。
  3. **跨媒介空间穿梭与有机分屏**：`02:07` 有机 S 曲线分屏（[uhd_02m07s_split_pocketwatch.png](../research/shots/narrative_uhd/uhd_02m07s_split_pocketwatch.png)）、Shot #25 穿透车顶直抵银河的 8.54s 上摇，以及 **Shot #69 长达 19.542 s（469 帧，87.2% 为 24fps 1 拍运镜）的草原→群山→浮月→巨型星环史诗长拉远**。
- **2026 年 12 月公开说明核查**：截至 2026-12-24，开放网络未收录涌元针对本作的长篇导演解说；X 平台动态受登录墙阻断（盲区 **B01**）。

---

### 3.2 syo5——角色设计 / 总作画监督 / 单曲封面插画

- **规范身份与履历**（证据等级 **A**，信源：`noonsyo5.com`、`geidai.ac.jp`、`bookwall.jp`、`eizo100.jp`、`kai-you.net`）：
  - **东京艺术大学美术学部设计科毕业，同大学大学院映像研究科动画专攻修了**（在学短片**《微睡みのヴェヴァラ》**），入选《映像作家100人》。
- **关键过往代表作谱系**：カンザキイオリ《不器用な男》MV（2021.06，Anim. Dir.）、**V.W.P《再会》MV**（2022，Anim. Dir.，神椿圈交汇）、TAK《numb numb》MV（Char. Design / CAD）、《偶像大师 闪耀色彩》アンティーカ×シーズ《Pioneer Impact》2DMV（2025.06）、以及与本作同年首尾呼应的 **初星学园 / 月村手毬《一体いつから》Official MV**（2026.01，监督/插画/动画）。
- **syo5 的一贯美学纲领与 4K 像素实证**：
  - **一手访谈实证（`bookwall.jp` 前后篇专访）**：面对编辑“画盛开向日葵”的提议，syo5 坚持提出**「少し憂いの表情、少し影がありつつも希望がさしてくるようなイメージ（略带一丝忧郁的表情、怀有少许阴影却仍有希望光芒洒落进来的意象）」**，并强调创作者必须不断自问「自分だったらどうする？（换成自己会怎么做）」。
  - **4K 原片逐像素指征**：① **无纯黑轮廓的暖珊瑚色トレス**（[uhd_00m45s_floor_lyrics_sprawl.png](../research/shots/narrative_uhd/uhd_00m45s_floor_lyrics_sprawl.png)、[uhd_03m13s_running_dawn_smile.png](../research/shots/narrative_uhd/uhd_03m13s_running_dawn_smile.png)）；② **脸颊 8 道清晰竖斜向铅笔感颊红排线（`///|///`）**（`03:13`）；③ **瞳孔下部放射状短铅笔排线（`|||||`）叠加双星芒高光与纤细下睫毛**（[uhd_00m54s_eye_star_tear.png](../research/shots/narrative_uhd/uhd_00m54s_eye_star_tear.png)）。
- **2026 年 12 月公开说明核查**：`ototoy.jp`、`lisani.jp` 确证封面为 syo5 描き下ろし；X 平台设定稿/发言受登录墙限制（盲区 **B02**）。

---

### 3.3 Studio Harutonari（スタジオ春となり）× TIMTOM × Danemaru × Milk scope × Massy

- **Studio Harutonari 与 TIMTOM 的谱系及班底重合实证**（证据等级 **A**，信源：`animeanime.jp`、`branc.jp`、`creators-station.jp`、`animestyle.jp`）：
  - 由导演**新渡つもり**与制片/音乐人 **TIMTOM** 领衔，标杆前作为众筹自主短片**《藍の約束（The Boy and the Witch）》**（2024.09）与原创动画 MV **《夏でした。》**（2025.09，导演 TIMTOM & MatsuSora）。
  - **成建制直系班底重合**：`TIMTOM`（制片）、`MatsuSora`（《夏でした。》共同监督 /《藍の約束》二原・动画・上色）、`go-shu`（《夏でした。》角色原案・分镜・一原・3D）、`酒向彩香`（《藍の約束》背景）、`まっしー / Massy`（《藍の約束》摄影首位）、`Ai Yoneto`（《藍の約束》上色 `よねと / あい`），以及春となり MV 圈成员 `Tonio`、`Seikatsuon`、`sarilita`、`Harunosuke`。
- **工作流基因实证（访谈文献 × Phase I 量化取证双印证）**：
  - *アニメ！アニメ！* 与 *Branc* 专访披露其三大招牌工艺：① **「3D 素材のレタッチ（3D 底模哑光手绘加笔）」**（本作 [uhd_02m39s_tracks_end.png](../research/shots/narrative_uhd/uhd_02m39s_tracks_end.png) 蓝金装饰艺术列车与枕木即典型范例）；② **原画阶段直绘高光/照り返し/リムライト**；③ **24fps 摄影基底叠 2/3 拍原画**——由 [visual_summary.json](../research/phase1_snapshot/data/visual_summary.json) 精确量化证实：**43.61%（2,516 帧）为 24fps 1 拍 CG/运镜**，高活跃 1 拍手绘仅占 **4.04%（233 帧）**，其余为 **23.19% 2 拍（12 fps）＋ 11.18% 3 拍（8 fps）＋ 17.98% 定格**，剔除 1 拍 CG 后的有效手绘刷新率为 **`8.60 fps`**。
- **三大技术支柱**：
  - **Danemaru（だねまる，作画监督，S 级确认自官方 `lit.link`）**：A-1 Pictures / CloverWorks 商业主力（《Fate/strange Fake》副人设/作监/总作监），担纲将 12 组原画师画风精准收束至 syo5 总作监基准的商业品控中枢。
  - **Milk scope（CG Artist）**：*映像作家100人* Blender 3DCG 专家（星野源《Glitch》、原因は自分にある。《ニヒリズムプリズム》），提供列车、浑天仪（Shot #52）与三维空间底座。
  - **Massy（まっしー，Compositor）**：Studio Harutonari 御用摄影主干，与涌元联合完成最终合成。

---

### 3.4 平面与动态歌词设计：Kazuhiro Niwa（Lyric Designer）与 Yuika Koyama（小山唯香 / KAKE）

- **Yuika Koyama（小山唯香 / KAKE，Designer）**（证据等级 **A**）：
  - **重大制度延续发现**：小山唯香正是星街 2026 竞技场巡演 **《Once Upon a Stellar》的 Art Director**，直连巡演童话星象视觉体系与本作漂浮彗尾手书标题徽标 **`だって僕は`**（[uhd_00m16s_title_kneeling.png](../research/shots/narrative_uhd/uhd_00m16s_title_kneeling.png)）及片尾复古花体首字母衬线排版（[uhd_03m49s_credits_full.png](../research/shots/narrative_uhd/uhd_03m49s_credits_full.png)）。
- **Kazuhiro Niwa（Lyric Designer）**（证据等级 **S/A**）：
  - 全一手渠道均署英文 **`Kazuhiro Niwa`**（无实证汉字）。
  - **重大渊源发现**：曾任 **Midnight Grand Orchestra 1st LIVE《Midnight Mission》Motion Graphics Designer**（`obake.blue` / `SIGNIF` / `FALCEMA`）；常与东京前沿团队 **RIBBON**（HUMAN MADE × SHAKE SHACK、Kao《MEMEME》、i.Adore《IDOLIZE》）及 **CEKAI** 合作；并于 **2026 年 10 月**担任 **RADWIMPS《汝、星のごとく》Official MV Title Design**。
  - **双层归因检验（基于 [lyrics_aligned.json](../research/phase1_snapshot/data/lyrics_aligned.json) 全 42 句与 4K 画面）**：
    - **属于个人/业界常规极简语法（层 ③）**：无装饰极细白明朝体 + 居中人物两侧 11 组 `L | R` 负空间留白分栏（真正标点括号仅按歌词原字出现在 L26 `「らしい」` 与 L30 `“大切なもの”`，而非“暗藏牢笼括弧”）。
    - **属于与涌元分镜咬合的本作特制发明（层 ②）**：全片仅在恰好 **4 处心理转折枢纽**切换**纵排（縦書き）**——L03 划稿（`00:28`）、**L21 S 曲线分屏 `だからいまもここにいる`（`02:07`，主动推翻歌词库 `綺麗な言葉じゃ足りないことだから / いまもここにいる` 的跨行断句以精确贴合星街换气停顿！）**、L27–28 落副歌双侧纵排（`02:31–02:34`）、L31–32 耳语 `ねえ / ねえ 聞いてよ`（`02:47–02:51`）。*(与 RADWIMPS《汝、星のごとく》的逐帧像素对照暂记为盲区 **B05**。)*

---

### 3.5 12 组原画师、5 名背景美术与 5 组色彩指定全员谱系审计

#### （一）12 组原画师（ANIMATOR）全员档案

| 4K/YT 署名 | 主体性质 | 所属生态簇 | 已核实核心履历与过往代表作 | 春となり重合 | Holo 先前合作 | 2026-12 担当卡/原画状态 | 等级 |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| **`go-shu`** | 个人 | 网络 C（春となり主力） | 多摩美大信息设计学科媒体艺术毕业（优秀毕设《Defonima》）；Coloso Blender×2D 讲师；春となり《夏でした。》角色原案/分镜/一原/3D。*(已排除与周浩松混淆)* | **是** | 否 | X 登录墙盲区 | **A** |
| **`MatsuSora`** | 个人 | 网络 C（春となり核心） | 动画师/3DCG/导演；春となり《夏でした。》**共同监督**、《藍の約束》二原/动画/上色。 | **是** | 否 | X 登录墙盲区 | **A** |
| **`gashika`** | 个人 | 网络 C（Holo/独立 MV） | 独立/MV 动画师（がしか）；参与 **hololive dreams《怪宴スペクタクル》MV**。 | 否 | **是** | X 登录墙盲区 | **A** |
| **`kanda you`** | 个人（神多洋） | 网络 B/C 桥梁 | 商业动画与 MV 原画：《【我推的孩子】》S3、《光逝去的夏天》、《神之庭院楠木邸》OP 原画、**FGO 10 周年影片**（原画/色指定）、**神椿春猿火《心獣》**插画、**学园偶像大师 MV**。 | 否 | 否 | X 登录墙盲区 | **A** |
| **`huamichiki`** | 个人（ふあみちき） | 网络 C（Holo MV 熟手） | Hololive MV 原画主力：**尾丸ポルカ《燦然燃焼》MV 原画**、**hololive dreams《怪宴スペクタクル》MV**。 | 否 | **是** | X 登录墙盲区 | **A** |
| **`Tonio`** | 个人 | 网络 C（春となり圈） | 本作兼任 **Animator & Colorist**；活跃于 Studio Harutonari MV 协作圈。 | **是** | 否 | X 登录墙盲区 | **B** |
| **`Seikatsuon`** | 个人（生活音） | 网络 C（春となり协作） | 独立动画作家；参与春となり相关动画 MV（如《Shooting Star (MV)》原画）。 | **是** | 否 | X 登录墙盲区 | **A** |
| **`NENU`** | 个人 | 网络 C（商业/独立原画） | 活跃于海内外商业与独立动画的一原/二原自由动画师（`bangumi.tv`）。 | 否 | 否 | X 登录墙盲区 | **B** |
| **`GRAPH77`** | **商业工作室** | 网络 C（商业外包产能） | **STUDIO GRAPH77**（FLAGSHIP LINE 设立，`graph77.com`），承接 TV 动画与 MV 作画/上色；双署 **ANIMATOR & COLORIST**。 | 否 | 否 | 公司署名无分卡 | **A** |
| **`usahori`** | 个人（ウサホリ） | 网络 C（Web 系实力派） | 入选 **《映像作家100人》**；东方同人名作（《鬼は逃走》《hitohira》）及**《原神》官方 PV《満ちる月影の彼方》高潮原画**。 | 否 | 否 | X 登录墙盲区 | **A** |
| **`Ray`** | 个人 | 网络 C（消歧盲区） | 4K 与 YouTube 官方确认署名；三字母通用名，避免强行消歧误配。 | 未明 | 未明 | 消歧盲区（**B04**） | **D** |
| **`higoAraki`** | 个人 | 网络 C（剧场版实力派） | 参与**《剧场版 怪化猫：唐伞》（2024）**原画（`keyframe-staff-list.com`）。 | 否 | 否 | X 登录墙盲区 | **A** |

#### （二）5 名背景美术与 5 组色彩指定

- **背景美术（5 名）**：
  - **`Arai Kana(studioAtmos)`（新井佳奈 / Studio Atmos 代表，S 级官方括号确证）**：动画背景公司 **`Studio Atmos`（`studio-atmos.jp`）**创始人。履历涵盖 **hololive DEV_IS ReGLOSS《Midsummer Citrus》MV 美术监督**、《ざつ旅》美术监督、《蓝色监狱》第 13–23 话美术监督辅佐、《胜利女神：NIKKE》2026 夏季 PV 美术监督、**FGO 10 周年 PV 背景美术**（与原画神多洋同项目重合）、Aqours Finale Live 主视觉背景。
  - **`Ayaka Sakoh`（酒向彩香，A 级）**：**东北艺术工科大学日本画课程出身**（`turn-around.jp`），**Studio Harutonari《藍の約束》背景**及四宫义俊动画圈背景/上色。
  - **`Sanmen` / `Mizuki Hoshino` / `Yoakeno`（D 级）**：4K 与 YouTube 署名确凿，但非 X 平台独立商业动画档案未见公开索引（盲区 **B04**）。
- **色彩指定/上色（5 组）**：`sarilita`、`Ai Yoneto`（《藍の約束》上色 `よねと / あい`）、`GRAPH77`（商业上色团队 STUDIO GRAPH77）、`Tonio`（兼原画）、`Harunosuke`（春となり上色班底）——呈现“春となり自有仕上げ班底 4 席 ＋ 商业公司 STUDIO GRAPH77 兜底 1 席”的稳健产能配置。

---

### 3.6 音乐制作端作者性：TAKU INOUE × 永山ひろなお × 青叶台录音室声学链（S 级全面修订）

1. **TAKU INOUE × 永山ひろなお 的跨艺人常设管弦流行拍档（证据等级 S）**：
   二人绝非“仅此一次为星街临时组建的管弦编曲组”，而是横跨 2022–2026 年服务于多组艺人的成熟常设拍档：包括 **Midnight Grand Orchestra**（《Highway》《Midnight Mission》《Starpeggio》）、**kz × TAKU INOUE《クロスロード》**、**さくらみこ《PON-DERFUL!!!》**，以及 **2026 年两部重磅非星街作品**——**Orangestar《Petals / 花筏》**（2026.05，共同编曲，*音楽ナタリー* 专访实证）与 **《ray 超かぐや姫！Version》**（2026，TAKU INOUE 编曲 × 永山弦编，CHICA Strings 实录，Niconico 动画大赏 2026 大赏）。
2. **核心工艺原话与和声习惯（证据等级 S/A）**：
   - *Real Sound* Ableton Live 专访实证：TAKU INOUE 向永山下达**「複雑怪奇にしてほしい（编得复杂怪奇）」**的弦编要求，同时对实录弦乐大胆施展**「トメハネ（干脆顿挫切音）」**波形剪裁以维持疾走律动；
   - 跨作品（《Stellar Stellar》《3時12分》、偶像大师灰姑娘系列）高频运用 **maj7 / add9 浮游张力和弦与未完全解决尾奏**——因此本作 `03:45–03:53` 永山高音区钢琴停悬于 **未解决 `D♭maj7`**，是二人固有和声语汇（层 ③）与回响《Stellar Stellar》钢琴引子/“未来未完待续”主题（层 ②）的精准耦合。
3. **S 级实录编制与青叶台录音室产业链补正（基于 `youtube_official_meta.json`）**：
   - **完整 4 人实录管乐声部**：**双小号（吉澤達彦 ＋ 斎藤凜太郎 / Rintaro Saito**，国立音乐大学/Newtide Jazz Orchestra 首席小号出身，彻底解决第一阶段「斎藤葵」悬案！）＋ **长号（高井天音）** ＋ **中音萨克斯（橋本和也 / Alto Saxophone**，修正第一阶段误记为 Tenor Saxophone！），叠加 **多久潤一朗（长笛/短笛）**、**佐藤帆乃佳弦乐三重奏（小提/中提/大提）**与 **BOBO（实录鼓组）**。
   - **青叶台录音室 → 前青叶台混音师 → Flugel 母带铁三角**：全曲于东京顶级声学录音室 **`Aobadai studio`（青叶台スタジオ）**由 **`Minori Ishikawa（石川実乃里）`**与助理 **`Momone Watanabe`** 实录，随后交由**前青叶台录音室出身**的独立混音师 **`Ayaka Toki（土岐彩香 / BLOCKPARTY LLC.，`toki.work`）`**混音，再由星街/TAKU INOUE 长期御用母带师 **`Tsubasa Yamazaki（山崎翼 / Flugel Mastering，`tsubasayamazaki.jp`）`**完成母带处理。这种同源声学录音与混音链条，正是本作在 `176 BPM` 高密度满编下仍能维持实录铜管、弦乐与星街强混人声高度分离度与温暖空间感的技术基石。

---

## 四、【核心学术建构】创意归因三元剥离模型（22 项 S/A/B/C/D 实证矩阵）

完整机器可读数据见 [group_F_staff_filmography.json](../data/group_F_staff_filmography.json) `tripartite_attribution_matrix`。

### 4.1 归因层 ①：明确源自星街すいせい本人经历、执行决策与企划诉求

| 编号 | 要素内容 | 主导归属 | 等级 | 实证依据与边界界定 |
| :---: | :--- | :--- | :---: | :--- |
| **A01** | **正式署名 `Executive Producer：Hoshimachi Suisei` 的最高执行拍板权** | 星街すいせい | **S** | YouTube 官方简介原字确证，位居 NERD CEO/COO 之上；标志 Studio STELLAR 体制下艺人对主流出道全局的正式执行主导权（但须与一线分镜/工艺执行层区分）。 |
| **A02** | 歌名《だって僕は》（`Because I Am...`）亲自拟定与《Stellar Stellar》回响曲定位 | 星街すいせい | **S** | *音楽ナタリー* / *OTOTOY* / *BARKS* / YouTube 标签交叉确证：由本人拟题，正面回应《Stellar Stellar》“真正重要的东西肉眼看不见”之问。 |
| **A03** | 约半数歌词亲笔自白与《綺麗事》反虚饰谱系延续 | 星街すいせい（与 TAKU INOUE 共作） | **S** | 官方共作署名与本人发言证实；仍须保留 TAKU INOUE 作为对等共同作词人的律动结构贡献。 |
| **A04** | **坚守 VTuber 身份与守护「歌ってみた」翻唱文化**（四年磋商底线） | 星街すいせい | **S** | 双重 S 级确证：访谈证言 ＋ YouTube 官方简介直接附 **`Inst：https://piapro.jp/t/m4r_ 商業利用を除き、ご自由にお使いください。`** 与 **`https://hololivepro.com/request-to-minors/`**。 |
| **A05** | **【混合 ①+②】** **株式会社 NERD 创意与音乐统筹层**（大澤創太 CD / 髙橋政記 CP / 中山卓哉 & 岩野徹 MD） | NERD 团队（受星街 EP 统领） | **S** | YouTube 官方简介确证：《ビビデバ》原班创意掌舵团队承担了将星街愿景转化为外部顶级导演/设计班底委约的中枢桥梁。 |
| **A06** | **【混合 ①+②】** 保留 2019 手島nari 经典格纹常规服基因的现代不对称新衣装 | 星街/NERD 定位延续（①）＋ syo5 剪裁重构（②） | **A** | 格纹、领带、皇冠贝雷帽、星形颈链承袭初心符号；不对称流线长摆与冷靛色彩出自 syo5 人设美学。 |
| **A07** | **【混合 ①+②】** 16 张真实八年生涯切片（俄罗斯方块、喉疾、武道馆等） | 星街 EP / Studio STELLAR 史料审定（①）＋ 涌元蒙太奇剪辑（②） | **A** | 在 EP 身份确证后，星街与 NERD 参与生涯事件素材审定高度可信；但 `0.375s` 闪回节奏与悬空软木板结构仍属导演涌元转译（具体选片会议记录为盲区 B06）。 |
| **A08** | **【混合 ①+②】** 巡演 *Once Upon a Stellar* 到单曲的视觉体系衔接 | Studio STELLAR / NERD 统筹（①）＋ 小山唯香 KAKE 延续（②） | **A** | 巡演 Art Director 小山唯香直接衔接入组任 MV Designer，确保巡演到单曲的品牌视觉闭环。 |

### 4.2 归因层 ②：源自导演涌元トモタカ / syo5 / Niwa / TAKU INOUE 的独立艺术转译与发明

| 编号 | 要素内容 | 主导作者 | 等级 | 实证依据与作者性阐释 |
| :---: | :--- | :--- | :---: | :--- |
| **A09** | **核心电影空间拓扑**：卧室 ≡ 银河列车 → 断轨月台 → 徒步迈入黎明花海 → `19.54s` 单镜拉远至星环 | **涌元トモタカ**（导演 / 分镜） | **A** | 全曲 42 句歌词**从未出现**“列车”“断轨”“月台”“花海”；将迷茫与再出发转译为“铁轨尽头下车徒步开路”是纯粹导演分镜发明（不可误作星街本人歌词明引宫泽贤治）。 |
| **A10** | **记忆容器视觉闭环**：片头星图书桌 → 软木板 → 怀表星盘 → 片尾 7.14s 静音软木板 | **涌元トモタカ** × syo5 / 美术组 | **B** | 视觉档案盒式叙事框架，将生涯切片转化为可凝视的时空结构。 |
| **A11** | **02:07 有机 S 曲线分屏与 L20–L21 跨行纵排重写** | **涌元トモタカ** × **Kazuhiro Niwa** | **S** | 4K 与声学逐帧核验：Niwa 沿涌元 S 曲线将 `だからいまもここにいる` 独立纵排，推翻歌词库分行、紧锁星街人声换气停顿——属导演与歌词设计师主动诠释级共创。 |
| **A12** | **全片恰好 4 处心理转折纵排（縦書き）排版剧本** | **Kazuhiro Niwa** × **涌元トモタカ** | **A** | L03（划稿）、L21（S分屏宣言）、L27–L28（落副歌）、L31–L32（耳语 `ねえ 聞いてよ`）四处精准锁点。 |
| **A13** | **终副歌零升调克制（`r=0.962`）与延迟 200.2 秒的歌名揭晓结构** | **TAKU INOUE** × 星街すいせい | **S** | 摒弃常规 J-POP 终副歌升半音煽情套路，全曲 A♭ 大调稳态蓄压至 `03:20` 完成歌名主干。 |
| **A14** | **【混合 ②+③】** 「忧郁阴影与希望微光并存」的人物微演技与封面叙事定调 | **syo5** | **A** | 既贴合本作主题（②），又与 syo5 `bookwall.jp` 访谈自述及 2026.01《一体いつから》完全同频（③）。 |

### 4.3 归因层 ③：源自制作团队跨作品一贯常规视觉/音乐语法（附 8 项过度解读纠偏清单）

| 编号 | 作品可见特征 | 真实归属（团队跨作品常规工艺） | 等级 | 常见过度解读误区与纠偏结论 |
| :---: | :--- | :--- | :---: | :--- |
| **A15** | 水平变形光斑（`03:21`, `03:42`）、逆光 `透過光` 与星尘粒子 | **涌元トモタカ**（FLAT STUDIO / 《サマーゴースト》摄影监督直系语法） | **A** | **【纠偏】** 勿将每道水平长光斑误读为“专为彗星定制的星尾加密符号”——系涌元承袭 loundraw 工作室的一贯光学语法。 |
| **A16** | 零胶片颗粒极净画面（`film_grain_flag=0`）与 21.36% 严格静态帧 | **涌元トモタカ & Massy**（现代数字极净摄影流程） | **S** | **【纠偏】** 勿强行哲学化为“象征虚拟存在的无瑕纯度”——属当代日本数字动画 MV 标准洁净基底。 |
| **A17** | 暖珊瑚色トレス、8 道竖斜向颊红短排线、瞳孔下缘放射短线 | **syo5**（个人跨作品一贯画风手迹） | **A** | **【纠偏】** 在《一体いつから》《Pioneer Impact》与小说装帧中均可见同等笔触，系 syo5 个人手绘指纹，非本作专属泪痕密码。 |
| **A18** | 3D 底模＋手绘哑光加笔的卧室与装饰艺术列车 | **Studio Harutonari**（`3D素材のレタッチ` 流程）＋ **Milk scope** ＋ **酒向彩香 / Studio Atmos** | **A** | **【纠偏】** 勿牵强附会为“3D 虚拟外壳与 2D 灵魂碰撞”——《藍の約束》访谈已明确其为平衡透视效率与色相融合的工作室常规管线。 |
| **A19** | 24fps 丝滑运镜基底（43.61% 1 拍）叠 2/3 拍原画（8.60 fps 有效手绘刷新） | **Studio Harutonari × 涌元トモタカ**（当代混合动画标准节拍解耦） | **S** | **【纠偏】** 勿将“背景 24 帧、人物 8–12 帧”过度解读为“宇宙永恒时间与凡人肉身时间的撕裂隐喻”——属现代动画合成工业常态。 |
| **A20** | 极细白明朝体与居中人物两侧的左右分栏负空间留白 | **Kazuhiro Niwa**（RIBBON / SIGNIF / CEKAI 极简动态排版素养） | **B** | **【纠偏】** 左右分栏系负空间避让人物面部的经典版式（非“括号牢笼加密”）；真正属于本作特制叙事创意的是 4 处纵排枢纽（A11–A12）。 |
| **A21** | 宏大实录弦乐/双小号铜管/木管编制、「トメハネ」弦乐切音与青叶台声学清晰度 | **TAKU INOUE × 永山ひろなお** ＋ **青叶台录音室→土岐彩香→山崎翼**常设制作链 | **S** | **【纠偏】** 2026 年二人已在 Orangestar《Petals / 花筏》与《ray 超かぐや姫！Version》反复采用同等管弦摇滚范式，且青叶台→前青叶台混音师土岐彩香→山崎翼是成熟常规录音工程体系。 |
| **A22** | **【混合 ②+③】** 尾奏未解决 `D♭maj7` 浮游钢琴残响 | **TAKU INOUE** 跨作品 `maj7` 浮游终止癖好（③）＋ 面向《Stellar Stellar》的定向再语境化（②） | **A** | **【平衡评判】** 既肯定其传神营造了“旅途未完待续”的听觉余韵，也须指明浮游 `maj7` 本就属于 TAKU INOUE 的核心和声母语。 |

---

## 五、诚实边界审计：检索盲区与不可证伪项清单

截至 **2026 年 12 月 24 日**，以下 **6 类信息**在开放互联网中尚无法核验，严禁编造：

1. **盲区 B01（涌元トモタカ X 原帖与官网更新）**：X 登录墙阻断对其 2026-12-09 后推文的抓取；`wakumoto.work` 与 `epoch-inc.jp` 尚未发布本作单页制作解说。
2. **盲区 B02（syo5 设定稿与封面创作谈）**：`noonsyo5.com` 与日媒尚未发布本作设定画集或人设访谈；X 原帖受限。
3. **盲区 B03（12 名原画师与 5 名背景师的逐镜担当卡 / 原画稿）**：截至 2026-12-24，`sakugabooru.com` 与 `keyframe-staff-list.com` 仅收录总演职员名单，**未检索到经实证的逐秒个人担当切分**，严禁主观指派某原画师负责某特定镜头。
4. **盲区 B04（低曝光成员档案与汉字）**：原画 **`Ray`**、背景 **`Sanmen` / `Mizuki Hoshino` / `Yoakeno`** 缺乏可无歧义消歧的非 X 履历，以及 **`Masafumi Sato (NERD)`** 一次汉字表记未在开放网查实，均据实留白标定。
5. **盲区 B05（Kazuhiro Niwa 外部 MV 逐帧版式实比）**：RADWIMPS《汝、星のごとく》（2026.10）与 MGO 1st Live 均已确证署名，但本地无外部视频逐帧采样，其跨作品明朝体/纵排复用度维持 **B 级**。
6. **盲区 B06（16 张生涯照片选材会议的具体分工记录）**：虽已 S 级确证星街为 `Executive Producer`、大澤創太（NERD）为 `Creative Director`、涌元为 `Director`，但尚未公开三方具体选片会议口述记录。

---

## 六、意外重大发现与开放式延伸研究线索

1. **线索 L01｜从《ビビデバ》（2024）到《だって僕は》（2026）：NERD（大澤創太 × 髙橋政記）创意总监路线的戏剧性转向**：同一对创意掌舵组合在两年间从超高速实拍×2D 魔性病毒舞蹈 MV（《ビビデバ》）转向极度克制的剧场级抒情动画 MV（《だって僕は》），同时伴随着星街本人正式登上 `Executive Producer` 席位，极具当代日本艺人品牌升级研究价值。
2. **线索 L02｜从 *Once Upon a Stellar* 到《だって僕は》的 Art Direction 暗线（小山唯香 / KAKE）**：系统对照巡演视觉周边、徽章与本作手书标题及片尾星形麦克风。
3. **线索 L03｜MGO 现场视觉基因的回归（Kazuhiro Niwa）**：调阅 MGO 1st LIVE《Midnight Mission》演出映像，核验星空动态排版基因的迁移。
4. **线索 L04｜loundraw × 涌元トモタカ《一番近くて遠い星》（2021）与本作的光学互文**：对比两作水平光斑、靛蓝—金曙光色温曲线与星粒合成。
5. **线索 L05｜syo5 的“2026 双偶像内省 MV”自然对照实验**：对照 2026.01 初星学园・月村手毬《一体いつから》与 2026.12 星街すいせい《だって僕は》，精确剥离 syo5 个人作者性与不同偶像 IP 文本的边界。

---

## 七、原始信源索引（核验日期：2026-12-24）

0. **S 级一手官方元数据 (`youtube_official_meta.json`)**：[だって僕は / 星街すいせい(official) YouTube Official Description (`vPuFd6XJcM4`)](../data/youtube_official_meta.json) ｜ [4K 片尾演职员帧 (`uhd_03m49s_credits_full.png`)](../research/shots/narrative_uhd/uhd_03m49s_credits_full.png)
1. **株式会社 NERD 与 Studio STELLAR 体制档案 (`nerd-creation.com` / `cover-corp.com` / `hololivepro.com` / `tech.ac.jp` / `gamebiz.jp` / `pics.tokyo`)**：[株式会社NERD 官方主页](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF1W3i7cy6GV2raFJjIB_1FKYBYsC6fkWI8rBCn4BZAqUZzajbJ9uMabxegLlrI72RfTgSGIb9L5bn-GS4Zaawkj93ECVqB1vdoOAVlFLfsHA==) ｜ [大澤創太（NERD COO/CD）履历与《ビビデバ》采访 (`tech.ac.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG8mtW_COMGAPnQdamUeR43GB8qX7hG0aBuaV77AmDnR47TIcuBbnmsfpZfT5xwPPWmCAp48ihrUxZfPxfKiHr0kHNTWjb_419MYF1DvAMfHDWnM9M61Q-NOa7N700=) ｜ [COVER 株式会社出资与 Studio STELLAR 协业公告 (`cover-corp.com`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHqdghoTUaMRdODeNNqe3olg-DHMTgLDIqw0O_dK2VPmu-I5TBbRfBDAlfDIOCRsJCsJKNpEEV9G_YLnKWPGq3o8VMP86Wzaj1nXvID_gXQkSiLITz0WQw26V9oFmgWZ4_ImovB)
2. **涌元トモタカ官方与影视资料 (`wakumoto.work` / `epoch-inc.jp` / `flatstudio.jp` / `allcinema.net` / `eizo100.jp`)**：[wakumoto.work](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGwcyAbB1WK5G3gr6rFsXqpl8nP717ah8C9uiDPuZ0QqFNX3Ime3KnUyztLirfLndlvhToEs5yMptDq8WPhaXGmaoNjzM8wUMhf7ENG) ｜ [EPOCH 成员页 (`epoch-inc.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFV6cqvVfKduV4MXGYh5uK_m8x-yA7c_MJt3nWxeIo0k4_iTrFkelBlPYr8Lom36sn_xUgqxrRFwApAzQTSt0zgwU-7Kwh2aKPdOsdku3r2Fffz9v2JJyUVwQ==) ｜ [FLAT STUDIO (`flatstudio.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHJAvnPYpumRKY_wK1hbUDqXIvdbL4wqLLzRIMaYxQQXIll7KQLP8GrNdldS5VihF05pxz6NqrGJJuorOQlqCTHLsqXLC7GaSMbGk2n_u0uRvB9VQeLU4FCh5jDR97RBxcheLXPO-ZGOS5UQYw5r3_MEQruqkAWv_s=) ｜ [allcinema](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHgjmpI00z1b0oLNUwwVmPl2BIQVpM4j00LjVP21vdIMMnTo66gf_Q1u93yicSYnheZbOKyItEwwr4PRoyYUTSCpiLmDyCkAzyp8RIFRsBSdkl0HLAgB4Q5Trih8FQ9)
3. **syo5 官方与深度访谈 (`noonsyo5.com` / `geidai.ac.jp` / `bookwall.jp` / `eizo100.jp`)**：[noonsyo5.com](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF0Jj2zFUxH3KNpcXOnPh_7dQiTejWzdcJF0bz9q84bZczlfUUa6-C2L348UcobpMFVFbxzl0qzxmeo7P1eQWKB6VDXtGoQeaksyiBQ0buKoKg=) ｜ [bookwall 专访前/后篇 (`bookwall.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGVQIDDnUimMaOI1moI-crQUGCXxK5hISJTdc638BFHdWnEmYZPVbKmEoowv6LotO4Pqb0jiiDwz_Ti3LRYnG1JTRKHmxQJZ23GnHUIv3EEVAc7ouMjzh7Qq3-NTaVZK58=) ｜ [东京艺大动画专攻记录 (`geidai.ac.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHhY1eCKifQW9IbKbjvo_63CaRu_DEj0IkzGuCkQktIi7h7nW9iU3Og9llzhDiZhodn03wABpH7THZhsqqizn36zJjB--ZA3NdB7m3BijH6G8nhgYArs09hSAmUCQGpL9ynjXCrOmtk)
4. **Studio Harutonari / TIMTOM / だねまる / Milk scope (`animeanime.jp` / `branc.jp` / `lit.link` / `eizo100.jp`)**：[アニメ！アニメ！『藍の約束』制作专访](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQErzUttIJh60TNNjrJfnfRPMHPZ3HfZOTtWj0RdfvR4DU15BoWHGcvTAK6t1zFkMtStrcES9LC_WZyZasodhxwJuGbTYMptJXNOtJeCt5Rw8dpArddy8BNoQLyUbwQb3rZMtIz0UY4QLZM=) ｜ [Branc 专题](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFEKJbWXYRS0ONYd8tvsOBheOmRjeLryoQbEZ6eknjW-FLE01T4l-8atuMQTghLdn889xGcOebr0ZhC_o3mTe80MgxVQZ3mv3oFtWN2QZPI_b3ZoM5br7AhGKLspbnZl7lGWyo=) ｜ [だねまる公式 `lit.link`](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFhSYOWrVUZW5yEoLp9MR4h1SPUll6u114XN9iJwKZEcy2ydIzPwuYY8QL0WphaAPLYF_YNOs-AY_0_yG2HoN0qDdRkfxhf_2Wv0-HLD1Wz)
5. **Kazuhiro Niwa & 小山唯香 (KAKE) (`obake.blue` / `ribbon-world.art` / `youtube.com` / `wikipedia.org`)**：[MGO 1st LIVE Credits (`obake.blue`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQENSAivbZUsFq0MYJ-fxVOd2nEe6xjIX2jiPqJmh6GquL44f_vMubUpsekPl2EE1EJeBhZ5Al_x5u04cgjxHTTz3KpoZfUfdQ_B2YeDNzi7RDHYAT3hHIlGycvq4WD2yw==) ｜ [RIBBON 作品集](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFhOmn7SgLQ4aofpNVyqcOmUHx5aXyavAoCxO-RJVOHdNstWvOGdUjy-bo-VhCHdDq7nnQxzNs6xT7A1jEypl0Xjpn-Mat5_w5IDkrdB8E=) ｜ [RADWIMPS『汝、星のごとく』MV](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFGJHQ0YrH4caRSxUAmopbOFVlSapWl9DK5EG7nULo0IcJse3Ri5uKUXVvx3W1zvQMF69_0Rdlz9N9j1MDNLiYGaTR3hUIpTSYeiT68Dhm8Jee8MrgCbV86XHyZNbIYDxLr) ｜ [小山唯香 *Once Upon a Stellar* AD](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF9LVM-pnGMe5H-AOcXCTG17LgdNEEKrbMfjrUziJDmxuXKAWnw9EyO8xFU27BZylMb3cl2cQMchju9_s_roEFM1EPAC-cUTkpUIyMN942Hpra0mw3n4bCJRexustJ1Ilc9gmzEbiG3O4uhdQifmONjyGcRZRfIgNBsDao5YVn3_9ZUkFpw_5BRPA==)
6. **原画与背景工作室 (`studio-atmos.jp` / `graph77.com` / `coloso.jp` / `turn-around.jp` / `keyframe-staff-list.com`)**：[Studio Atmos 新井佳奈](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEkEU9Rt8W7bQMjVlppwxzRQHl6B6e1lPQigrirKDilHeFnW-TAvYN2FIoUPekXf4fFGnDaRu7zxdELaFduXfuuzQkw3KkLfmPJjevGCg==) ｜ [STUDIO GRAPH77](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGcQiN0GngcywmjWKcO2oDwPoe4ZwLGcxQaT4svrg1dlsiXH7qcjWe98aAk7jlQk20VkTtooFmdBEE44CwIsugF1h_Q4bJaB-3riujkDEZOCfhDKGZWonvZ_DueRqXNhifmJDGh) ｜ [go-shu Coloso & 多摩美](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFrRhADgedowSxbhlw28UMLjO9AhlFCv6Evdmt18ktPC745oNj0VbVAIz9ixVkYGDP0fscZoM7MWxTYaLIDI3jo74GsqaAD4rbkNKk8mb2RH-cUh9Guc0nUh-UeaTSOS46FevRDtEp_qA==) ｜ [酒向彩香 (`turn-around.jp`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGuz8V2sFQaN-pyX7-J3tpEGbSznvfLfH-Kk1HeKJshSnNDRISXcaPRexEVV6AI3PIsAOtoTe1VY3A8FdpoEh7Fluy01zKm9fh_F5SpV2Pk2lBhnbnh8EhNHt9VRr0W) ｜ [keyframe-staff-list.com](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEHTUdqXKbKb67CMrY8lliWlqvCoYpzwXQIg8HatoHuero1M8rEbzL4526L0oz3yu0z4D1IVdiinUICjE7vtrzHkdqbIhPGyjssfdQlYT3N7Q63DudVEPP6yJ1XoykGfo6gGy2UT0nN4zGGaa1q)
7. **音乐制作、乐手与录音工程链 (`realsound.jp` / `natalie.mu` / `vgmdb.net` / `aobadaistudio.co.jp` / `toki.work` / `tsubasayamazaki.jp`)**：[Real Sound TAKU INOUE 专访](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH0DBjxBTr7i0Mfb41pF2Sw7AM0ZYSS1TdDgvFezTXgM703q_GDj-UOI6Tm49VG5BPSB6QGzt1aqO1DZ2c6mDK39-zOTQWEIwfcTfbRAl6_1uwj39Fz8K9QxZxme-A8DcNEcHKTlipZ8Q==) ｜ [音楽ナタリー Orangestar『Petals / 花筏』专访](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFivses6ohMh-gtSDXg-uZYQ_f1nddevZPZic5OmZRw8nWM7BsSXxB91fqye2Gk8EMpfnrHf5Ku0TtdJVpRnlskhQ-4MtOwOd-KdxmaB-pr8SQH33L7n0by1NAIWJ7RAVXEZ31T-g==) ｜ [斎藤凜太郎 (`vgmdb.net`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFN4_1l30hqOqC8X6P2TN37PTE9f_Othlw7opB3nT7TVwKm5TRaTw5UNEP69PwDyGSUVR4rJVrCcZuj4g-YTlCPV1g9DicLirrVtebt2xUkzoXoaMs=) ｜ [土岐彩香 / BLOCKPARTY LLC. (`toki.work`)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGnQSys-H4ZdrRqeySQW39-Wp3q_mdirs4EuKr2Sw9p7tKZyEQdWo5wzuAHHhik1Cq0RNQ-bKzys2YcSv7x5zdBljvQMY1ospytu196IPU=) ｜ [音楽ナタリー『だって僕は』特集](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGF6NQgTxb1IGHXPZrczdT_COH8fIhwKlQI1RZb22mkYlknoSA7rP1Cv4dOh-YTdoUtQigHAgDjrhq6i18PlQMLfr7dooS_4UqYwdQku3ECsxgwKn9BGonUgul99q-4VZ4JzLi0PAQlxKPcGenKYg==)
