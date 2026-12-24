# 研究组 J（独立反方审稿与过度解读审查专家）Part 1 审稿报告
## ——对星街すいせい《だって僕は》（`vPuFd6XJcM4`）第一阶段（Phase I）全部成果的无情科学打假与证据重检

- **审稿主体**：研究组 J — 独立反方审稿与过度解读审查专家（Adversarial Skeptic Auditor）
- **审稿原则**：严格科学怀疑主义（Falsification-First）——绝不因叙事感人而宽容任何像素幻觉、统计混淆、史实估值、乐手误植或前端缺陷；同时对经一手像素/波形/元数据严格证实的发现客观予以维持，杜绝“为了反对而反对”的伪怀疑论。
- **审稿真源**：
  - 原始 4K AV1 影片：[`だって僕は ⧸ 星街すいせい(official) [vPuFd6XJcM4].mp4`]([local-4k-source-mp4])
  - 原始无损解码音轨：[`original_24bit.wav`](../research/audio/original_24bit.wav) / [`original_16bit.wav`](../research/audio/original_16bit.wav)
  - 一手 YouTube 官方元数据与简介：[`youtube_official_meta.json`](../data/youtube_official_meta.json)
  - Phase I 完整快照与网站：[`research/phase1_snapshot/`](../research/phase1_snapshot)
  - 本组独立无损 4K 裁切与对齐取证图库：[`research/phase2/scratch/group_J_crops/`](../scratch/group_J_crops)
  - 结构化机读审稿数据库：[`group_J_phase1_audit.json`](../data/group_J_phase1_audit.json)

---

## 执行摘要：Part 1 裁决总览与十大最震撼打假/降级发现

Phase I 虽声称历经“独立同行评审闭环通过（Peer Review Approved），全库零残留矛盾”，但经本组**亲自逐像素重查 4K 无损裁切、独立重跑音频窄带频谱与 AAC 预热敏感性置换检验、亲自切片精听人声极值、独立联网查核日文一手史料与官方 YouTube 简介、并穿透审计前端代码与底层 JSON**，共对 **36 项核心主张与 10 项网站/数据缺陷**下达正式裁决：

| 裁决结论 | 项数 | 占比 | 典型代表项 |
| :--- | :---: | :---: | :--- |
| **`[证伪推翻 Refuted]`** | **9** | 25.0% | `2019.05 ~15k` 订阅虚构、萨克斯错标 `Tenor`（实为 `Alto`）、误删第二小号手 `Rintaro Saito` 致“10人乐队”计数错误、`162.8s` `G3` 八度误判、“音域拓宽1半音证伪术后重建”因果谬误、“6ms 叠化静音精度”虚假精度、网站 P14 `undefined` / `web_assets/index.html` 100% 断链 / `cut_bins` 求和=49≠51 |
| **`[降级限缩 Downgraded]`** | **12** | 33.3% | `00:20 PAJAMA PARTY` 白绒卫衣≠2026.07官方前开襟衬衫睡衣周边、`204.9s H2 +16.04 dB` 混音中置串扰与单点樱桃采摘、`00:28` 手稿遮挡/虚焦、`00:05 COMET` 遮挡、`02:01 診断結果` 屏内无病名、六大“过度象征化”工业常规基线 |
| **`[证据不足 Insufficient]`** | **2** | 5.6% | **“1–2 帧导演心理声学视觉抢拍（12.5:1）”被未补偿 47.89 ms AAC 预热延迟彻底混淆**、`00:05 ink` 墨水瓶双关 INNK |
| **`[维持成立 Upheld]`** | **13** | 36.1% | P02 `Stellar Stellar (1/2)`、P04 AviUtl 与三便利贴、P10 `めざせ CHAMP`、P13 `Suisei Channel` 银盾、P14 Project Winter 全 HUD、**P16 武道馆确压于 03:55 P17 正下方（但 90.1% 被遮挡，须补强取证图！）**、宏观 4/4 小节同步与 BH-FDR 连续耦合、核心里程碑与榜单日期 |

### 十大最具杀伤力的独立打假/纠偏发现速报

1. **【统计大翻车】“12.5:1 导演级心理声学 1–2 帧视觉抢拍”被 47.89 ms 未补偿 AAC 预热延迟彻底击穿**：Phase I 检出 `elst media_time = 0` 且 `initial_padding = 0`，却仅试探性扣除 `23.22 ms`（1024 样点）。本组实测：一旦补偿 YouTube itag 140 / Apple AAC-LC 标准 **`2,112` 样点（`47.89 ms` = `1.15` 帧）**未裁切编码预热延迟，叙事切点 **`12.5:1`（`p = 5.65×10⁻⁶`）抢拍神话瞬间瓦解为 `1.21:1`（`17 vs 14`, 二项 `p = 0.720`, 完全不显著！）**，中位偏移缩至 `-11.3 ms`（`0.27` 帧），同时全 70 切点对 801 强瞬态对齐从不显著（`p=0.066–0.084`）跃升为**高度显著（`p = 0.0070`）**，三大宏观切点原始波形差归零至 `-12 / +3 / -2 ms`！在无母带 WAV/ProRes 对照下，该“重大发现”属于**教科书级编码延迟混淆**。
2. **【一手元数据直接打假】官方 YouTube 简介坐实 Phase I 两大乐手硬伤**：[`youtube_official_meta.json`](../data/youtube_official_meta.json) 确证：① 橋本和也演奏的是 **`Alto Saxophone`（中音萨克斯）**，Phase I（甚至 `@sync_reviewer` PR-02 专项“修订”）全部误写为 `Tenor Saxophone（次中音萨克斯）`；② 确实存在第二位小号手 **`Trumpet：Rintaro Saito`**，Phase I 在 Tier 3 误将其剔除并致使全库反复误称“10 人实录管弦乐队”（实际为 **11 人**）。同时补齐 `Executive Producer：Hoshimachi Suisei`、`Aobadai studio` 两位录音师与 7 位 NERD 制片人。
3. **【周边实物打假】`00:20` `PAJAMA PARTY` 白绒拉链连帽衫 ≠ 2026.07 官方周边睡衣**：4K 裁剪证实左胸 `PAJAMA PARTY` 刺绣确清晰无幻觉，但独立日文检索证实 2026 年 7 月『星詠み ぱじゃまぱーてぃー Vol.1』官方周边「パジャマセット」为**前开襟衬衫+长裤上下套装**（*「パーカーではなく、前開きのシャツ（上下セット）タイプ」*），并非白色毛绒拉链卫衣！Phase I 把服装本体标为 `[Confirmed]` 属于明确**过度确证**，必须降级为 B/C 级“活动名主题呼应”。
4. **【史实订阅曲线打假】`2019.05 ~15k` 与 `2018.11 = 8k` 均为无依据虚构**：独立查证证实星街すいせい 2019 年 1 月仅约 5,000 订阅，直到 **`2019 年 6 月 5 日`**（加入 INNK 17 天后！）才首次达成 **1 万人订阅**！Phase I 在 `suisei_career_timeline.json`、`fig12` 和 `index.html` 中把 `2019.05.19` 编造为 `15k（约1万余）`、把 `2018.11` 标为 `8k`，不仅严重失实，且网站 4 个里程碑圆点悬浮脱离曲线高达 `+141.2k`！
5. **【声学 DSP 与听觉双重打假】`162.8 s` `G3` 为八度误判，“术后音域拓宽 1 半音”系因果谬误**：窄带频谱与直接音频切片精听（`clip_161_165_ochabi.wav`）证伪 `162.8 s` 存在 `G3`——实唱为高八度的 **`G4 (393 Hz)`**；`58.75–58.90 s` `G3` 仅系 `A♭3` 音节「る」内持续 ~150 ms 的瞬时经过下滑（且揪出 `lyrics_aligned.json` L08 提早 0.9 s 截断的错误）；更致命的是，星街在 **2022 手术前的旧作**《comet》(2018)、《天球》(2019)、《GHOST》(2021) 早已低至 **`F♯3`**（比 `G3` 更低），《NEXT COLOR PLANET》(2020) 假声早已远超 `F5`，拿两首不同曲目的旋律跨度宣称“证明术后发声重建拓展音域”完全不成立！
6. **【混音分轨盲区打假】`204.9 s` `H2 +16.04 dB` 无法排除中置管弦/和声串扰与 EQ 贡献，且原算法存在 `+227.5 dB` 数值崩坏**：在 `204.9 s` 中置声道中，伴奏和弦音 `A♭4 (417.2 Hz)` 竟达 `51.94 dB`（`S-M = -18.84 dB` 强居中置），比星街基频 `H1 (43.08 dB)` 还高 **`+8.86 dB`**！且在同一 2.7 s 长音中，`Mid H2-H1` 由 `+16.90 dB` 剧烈波动至 `206.4 s` 的 **`+4.41 dB`**，而 Phase I 的 `sqrt(max(M²-1.5S²,0))` 掩膜在 `206.4 s` 发生灾难性零值钳位畸变至 `+227.51 dB`。无纯干声分轨下将其归为“教科书级声道共振峰调谐”属严重越界。
7. **【虚假精度打假】“片尾 23 帧叠化与钢琴归零仅差 6 毫秒”纯属阈值巧合**：实测表明将任意静音门限从 `-60 dBFS` 调至 `-50 dBFS` 偏差即暴增至 `437 ms`，调至 `-40 dBFS` 达 `1,667 ms`，叠加 `23–48 ms` AAC 预热与 `41.67 ms` 单帧步长，“6 毫秒精度”毫无科学意义。
8. **【高遮挡像素级仲裁 — 拒绝盲目推翻】`03:55` 终场软木板 P16 武道馆确实在 P17 正下方，但 90.1% 被遮挡！**：本组并未草率附和“看不到就是幻觉”的预设，而是将 [`uhd_03m55s_corkboard_finale.png`](../research/shots/narrative_uhd/uhd_03m55s_corkboard_finale.png) 逆旋 `-6.8°` 制作逐像素对齐图 [`p16_vs_03m55s_comparison.png`](../scratch/group_J_crops/p16_vs_03m55s_comparison.png)，在仅存 **`9.9%`（`80,601 px`）未遮挡内图细条**上对全部 16 张写真做掩膜相关测算，**P16 以 `r = +0.4559` 独居第 1**，披风白边、蓝裙褶、左音箱剪影与青光束 1:1 吻合！裁决为**维持成立（A 级），但严厉批评 Phase I 隐去 90.1% 极端遮挡且未附对齐证据图**。
9. **【彩蛋勘误】`02:00` P04 桌边「comet」手稿正文非“示意笔触”**：4K 放大（[`crop_photo04_comet_paper.png`](../research/shots/biography_uhd/crops/crop_photo04_comet_paper.png)）实为可直接辨读的英文通用手写占位信纹理（*`I really hope you ... Sorry for my terrible handwriting ... computer for over a year ... a beautifull day!`*）。
10. **【前端与数据 10 大实锤 Bug】**：除精准锁定用户点名的 **`P14` 缺失 `year` 键渲染 `undefined`**（[`index.html#L1243`](../phase1/index.html#L1243)）外，另揪出 **`research/web_assets/index.html` 全部 28/28 图片 404 断链**（且被 `READER_EDITION` 推荐为打开入口！）、**`file://` 直接打开 CORS 崩溃瘫痪**、**`viz_data.json` `cut_bins` 计数求和为 `49` 而非宣称的 `51`**、**`68.2%`（5.10 MB）冗余死图片**及多项移动端溢出缺陷。

---

## 一、支柱一：4K“可读文字”与微距画面防幻觉逐项重审

所有审定均直接基于原始 4K PNG 与本组无损原生像素裁切（严禁任何 AI 超分），完整裁剪图存档于 [`research/phase2/scratch/group_J_crops/`](../scratch/group_J_crops)。

| 编号 | 时间 / 镜头 | 核查对象 | 4K 客观肉眼可见事实（零脑补） | 幻觉/过度确证诊断 | 裁决与新评级 |
| :-: | :---: | :--- | :--- | :--- | :---: |
| **V-01** | `00:05` `#2` | `COMET` / `dreamy ...ily taie.` | [`00m05s_top_right_ink_comet.png`](../scratch/group_J_crops/00m05s_top_right_ink_comet.png)：`COME` 清晰，但 `T` 约 85% 被蓝钻遮挡（仅隐约见极微左缘，须记作 `COME[T]`）；`dreamy` 与 `ily taie.`（手绘变形体，非标准 `fairy tale.`）客观可见。 | 将 `dreamy ...ily taie.` 直接标为 `[Confirmed]` 对应 2026 巡演『Once Upon a Stellar』缺乏文本依据，属过度关联。 | **`[降级限缩 Downgraded]`**<br>字面 `A-` / 巡演映射 `C` |
| **V-02** | `00:05` `#2` | `...ght ... was ... star` & `Ink` 瓶 | [`crop_00m05s_bottom_right.png`](../research/shots/biography_uhd/crops/crop_00m05s_bottom_right.png) 见 `...ght`、`was`（`a` 仅露顶边）、`star`；[`00m05s_top_right_ink_comet.png`](../scratch/group_J_crops/00m05s_top_right_ink_comet.png) 见墨水瓶实印小写花体 **`ink`**。 | 文字实读准确（仅大小写微调为 `ink`）；双关 INNK 维持 `Hypothesis`。 | **`[维持成立 Upheld]`**<br>读字 `A` / INNK 假说 `D` |
| **V-03** | `00:20` `#6` | 睡衣 `PAJAMA PARTY` 与 2026.07 周边 | [`00m20s_pajama_chest.png`](../scratch/group_J_crops/00m20s_pajama_chest.png)：白色毛绒连帽拉链卫衣左胸淡蓝刺绣 **`PAJAMA PARTY`** + 金色八角星拉链头，100% 锐利可读。 | **【重大过度确证！】** 独立查证 2026.07『星詠み ぱじゃまぱーてぃー Vol.1』官方周边「パジャマセット」实为**前开襟衬衫+长裤套装**（*「パーカーではなく、前開きのシャツ（上下セット）タイプ」*），并非白绒连帽卫衣！Phase I 在 4 份报告中标为 `[Confirmed]` 1:1 周边实证属越界确证。 | **`[降级限缩 Downgraded]`**<br>读字 `S` / 周边映射 **`B–C`**（主题名呼应，非实物复刻） |
| **V-04** | `00:28` `#8` | 钢笔英文手稿 | [`uhd_00m28s_pen_handwriting.png`](../research/shots/narrative_uhd/uhd_00m28s_pen_handwriting.png)：`Holding open`（`H` 左缘微裁）、`There w`、`Too`、`...wn.` 清晰；**`ere` 被金色钢笔尖遮挡，`many` 处于浅景深虚焦区仅弱可辨**。 | Phase I 笼统宣称“4K 清晰直读 `There were Too many`”隐去了笔尖遮挡与虚焦推补。 | **`[降级限缩 Downgraded]`**<br>`B` |
| **V-05** | `01:59` `#35` | P02 `Stellar Stellar` 歌词纸 | [`crop_photo02_stellar_sheet.png`](../research/shots/biography_uhd/crops/crop_photo02_stellar_sheet.png)：标题 **`Stellar Stellar`**、页码 **`1/2`** 及超过 15 行原版日语歌词（含 `ふっと香り立つ朝の匂いが`、`太陽なんていらないから 明けないでいて`、`シンデレラじゃないさ`、`王子様だ`、`星だから`）均客观清晰可读。 | **无 AI 补脑幻觉**（仅下方最左 2–3 字受拇指/麦线遮挡）。 | **`[维持成立 Upheld]`**<br>`S` |
| **V-06** | `02:00` `#37` | P04 AviUtl、三便利贴与桌稿 | [`crop_photo04_comet_stickies.png`](../research/shots/biography_uhd/crops/crop_photo04_comet_stickies.png) & [`02m00s_p04_aviutl_tight.png`](../scratch/group_J_crops/02m00s_p04_aviutl_tight.png)：三便利贴 `私のこと見ていてね☆` / `「comet」` / `彗星のスターライト`、AviUtl 界面（`Root`/`Layer 1–5`/`自動スクロール`/`文字毎に個別オブジェクト`/`RGB(0,146,255)`/`Noto Sans CJK [JP] Black` 及文本框 `はじめまして`）真实可辨。 | **额外勘误**：[`crop_photo04_comet_paper.png`](../research/shots/biography_uhd/crops/crop_photo04_comet_paper.png) 桌纸「comet」下方正文并非“无意义美术示意笔触”，而是通用英文手写信素材（`I really hope you ... Sorry for my terrible handwriting ... computer for over a year ... a beautifull day!`）。 | **`[维持成立 Upheld]`**<br>`S`（附桌纸英文纹理纠偏） |
| **V-07** | `02:01` `#38` | P05 手机 `診断結果` 与红标日历 | [`crop_photo05_phone_diagnosis.png`](../research/shots/biography_uhd/crops/crop_photo05_phone_diagnosis.png)：医疗十字、`診断結果` 四汉字、红底 `!` 横幅、红色上扬折线、7×5 月历（左上 1 格深红+其余淡粉）均客观存在。 | **屏幕中不含“声帯結節”“2022”或具体疗养日程字样**，红条旁为模糊占位线；映射至 2022.09 声带结节依托的是生平唯一公开手术休止期的强语境推论，而非屏幕直写病名。 | **`[降级限缩 Downgraded]`**<br>读字 `A` / 病名映射 `A-`（语境确证） |
| **V-08** | `02:10` `#44` | P10 `HOSHIMACHI SUISEI` & `めざせ CHAMP` | [`02m10s_p10_chair.png`](../scratch/group_J_crops/02m10s_p10_chair.png) 与镜像反转图 [`02m10s_p10_sticky_mirrored.png`](../scratch/group_J_crops/02m10s_p10_sticky_mirrored.png)：两处均 100% 清晰可读；邻近两张便利贴模糊不可辨，Phase I 未盲猜。 | 无幻觉。 | **`[维持成立 Upheld]`**<br>`S` |
| **V-09** | `02:12–02:13` `#47–#48` | P13 银盾 & P14 Project Winter HUD | [`02m12s_p13_plaque.png`](../scratch/group_J_crops/02m12s_p13_plaque.png) 实读 `Suisei Channel`；[`02m13s_p14_TL.png`](../scratch/group_J_crops/02m13s_p14_TL.png)–[`BR.png`](../scratch/group_J_crops/02m13s_p14_BR.png) 逐词核验全部英文 HUD 100% 精确。 | 仅微调细节：小队 4 圆头像中第 2、3 个标红叉（精确对应 `2 survivors down`）。 | **`[维持成立 Upheld]`**<br>`S` |
| **V-10** | `03:55` `#72` | **重点专项审查：终场软木板与 P16 武道馆** | 见下节专题几何+像素相关性法医检验。 | **P16 确实物理存在于 P17 正下方，但 90.1% 内图被遮挡**（武道馆八角看台 100% 不可见），Phase I 未附任何对齐证据图且裁切图漏切了关键匹配区。 | **`[维持成立 Upheld]`**<br>`A`（须附高遮挡证据图整改） |

### 1.1 专题法医仲裁：`03:55` 终场软木板正中主照（P17）下方到底有没有 P16 武道馆？

本项为协调官重点点名打假靶标。初看 [`uhd_03m55s_corkboard_finale.png`](../research/shots/narrative_uhd/uhd_03m55s_corkboard_finale.png) 时，四周可轻易辨识出 P01–P15 全部 15 张写真，却完全看不到武道馆标志性的八角形蓝海看台——极易令人怀疑 Phase I 发生了“凭想象编造 P16 在底下”的幻觉。

为避免草率误判，本组在坐标网格图 [`03m55s_center_grid.png`](../scratch/group_J_crops/03m55s_center_grid.png) 上精确定位了 P17 正下方逆时针倾斜约 `6.8°` 的白色相框四角（外框 `TL(1195,895)–BL(1285,1672)–BR(2505,1528)–TR(2415,751)`），进行了两项独立检验：
1. **旋转校正逐像素肉眼比对**：将 `03:55` 旋转 `-6.8°` 水平摆正，与 `uhd_02m14s_photo16_arena_budokan.png` 底端 33% 及 `01:57` 软木板中下部并排拼接于 [`p16_vs_03m55s_comparison.png`](../scratch/group_J_crops/p16_vs_03m55s_comparison.png)（并见 [`03m55s_under_leveled.png`](../scratch/group_J_crops/03m55s_under_leveled.png)）。可见：**左缘黑色弧形返听音箱剪影、深蓝舞台前沿挡板、正中星街背影左侧白色垂边、暗蓝竖缝、青蓝裙褶高光与右侧两道斜向裙摆，以及左上缘斜向青光束，均与 P16 实现 1:1 像素级吻合！**（且其左压 P13/日程表、右压 P12/P14 的层叠邻接关系与 `02:14` P16 单帧完全一致！）
2. **全 16 张写真掩膜像素相关盲测**：在严格扣除 P17 相框及投影后，测得 P16 外框被 P17 遮挡 **`83.7%`**，**内图被遮挡高达 `90.1%`**（仅余 `80,601 px` = **`9.9%`** 的底边与左缘细条）。将全部 16 张写真透视映射至该矩形并在仅此 `9.9%` 未遮挡区域上计算皮尔逊像素相关系数：
   - **第 1 名：`P16 武道馆` `r = +0.4559`**（稳居全库榜首）
   - 第 2 名：`P08 舞台` `r = +0.3473`；第 3 名：`P01 俄罗斯方块` `r = +0.2491`；其余 13 张介于 `-0.2155` 至 `+0.0757`。

**科学裁决**：**`[维持成立 Upheld]`（A 级，附高遮挡整改指令）**。P16 武道馆**确凿物理压在 P17 正下方**，并非幻觉；但 Phase I 的 `crop_03m55s_center_stage.png` 并未给出对齐取证图，且隐瞒了 `90.1%` 极端遮挡（武道馆八角看台完全不可见）的实情。Phase II 必须附上 [`p16_vs_03m55s_comparison.png`](../scratch/group_J_crops/p16_vs_03m55s_comparison.png) 并明示 `9.9%` 可见细条的法医比对依据。

---

## 二、支柱二：外部史实、订阅曲线、商业榜单与一手官方元数据打假

### 2.1 一手 YouTube 官方元数据（`youtube_official_meta.json`）坐实的 Phase I 硬伤

借助用户 cookies 获取的 `vPuFd6XJcM4` 一手官方简介与实时元数据（[`youtube_official_meta.json`](../data/youtube_official_meta.json)），直接揭露了 Phase I 此前因依赖二手搜索摘要与 Apple Music 残缺转述而造成的**两项明确事实错误与四项关键遗漏**：

| 编号 | 核查项 | Phase I 原文错误/遗漏 | 官方 YouTube 简介一手真源 | 裁决与新评级 |
| :-: | :--- | :--- | :--- | :---: |
| **F-04** | **萨克斯乐器种类** | `00_MASTER`、`01`、`04`、`05 (PR-02 专项“纠偏”!)`、`discography_credits.json` 全部写作 **`Tenor Saxophone（次中音萨克斯）`** | **`Alto Saxophone：Kazuya Hashimoto`**（中音萨克斯） | **`[证伪推翻 Refuted]` (`D`)** |
| **F-05** | **第二位小号手与实录乐手人数** | `04` Tier 3 与 `discography_credits.json` 剔除第二位铜管手（误将次级摘录乱译为“斎藤葵”后排除），全库宣称 **“10 人实录管弦乐队”** | 明确列明双小号：**`Trumpet：Tatsuhiko Yoshizawa`** + **`Trumpet：Rintaro Saito`**；全实录乐手实为 **11 人**（9 名特邀乐手 + TAKU INOUE + 永山ひろなお）；另官方简介仅列 `Flute：Junichiro Taku`（未写 Piccolo） | **`[证伪推翻 Refuted]` (`D`)** |
| **F-05b** | **执行制作人、录音棚与 NERD 制作班底** | `06` 口头称星街以执行制作人介入但无署名出处；`01` 仅猜测录音棚“如 Aobadai Studio”；全库遗漏 NERD 7 人制作组与官方伴奏授权 | 明确署名 **`Executive Producer：Hoshimachi Suisei`**、**`Recording Studio：Aobadai studio`**（`Minori Ishikawa` / `Momone Watanabe`）、`Mixed by：Ayaka Toki (BLOCKPARTY LLC.)`、`Mastering：Tsubasa Yamazaki (Flugel Mastering)`、`Arai Kana (studioAtmos)`、NERD 7 位制片/音乐总监，及官方 `piapro` 非商用免费伴奏链接（`https://piapro.jp/t/m4r_`） | **补全纳入 Phase II `S` 级真源** |

### 2.2 订阅增长曲线与外部日期/榜单逐项独立核查

| 编号 | 核查项 | Phase I 宣称数值/日期 | 独立联网查证结果（优先日文权威源） | 裁决与新评级 |
| :-: | :--- | :--- | :--- | :---: |
| **F-01** | **订阅曲线：`2019.05 ~15k` 与 `2018.11 = 8k`** | `suisei_career_timeline.json` 记 `2019-05-19: 15k (约1万余)`；`index.html` 另标 `2018.11: 8k` 及 4 个未注明来源的 2021–2025 插值 | **严重失实！** 独立查证确证星街 2019 年 1 月仅约 **5,000 订阅**，直到 **`2019 年 6 月 5 日`**（加入 INNK Music 17 天之后！）才首次突破 **1 万人订阅**！`2019.05 = 15k` 虚高 50%–150%，`2018.11 = 8k` 更倒挂高于 2019.01！ | **`[证伪推翻 Refuted]` (`D`)** |
| **F-02** | **订阅大里程碑与实时数** | `2018.03` 出道、`2020.01.31` 10万、`2020.09.27` 50万、`2021.06.26` 100万、`2023.09.27` 200万、`2026.12` 约 294 万 | Wikipedia JP、PANORA、KAI-YOU、SeesaaWiki 及 `youtube_official_meta.json` 实时数据（`2,940,000` 订阅 / `3,004,696` 播放 / `84,467` 点赞）100% 吻合。 | **`[维持成立 Upheld]` (`S`)** |
| **F-03a** | **关键生涯与演出日期** | 声带结节宣布 `2022.09.15` / 休止 `09.16` / 复归 `11.04`；武道馆 `2025.02.01`；Studio STELLAR `2026.03.22`；ぱじゃまぱーてぃー `2026.07.08/13`；Echoes/WME `2026.11.12`；《だって僕は》 `2026.12.09`；TFT #734 `12.11` / #736 `12.23` | 经 Real Sound、ITmedia、KAI-YOU、COVER 官宣、PR TIMES、THE FIRST TIMES、USEN、CDJournal 独立多源交叉核验，全部精确无误。 | **`[维持成立 Upheld]` (`S`)** |
| **F-03b** | **Oricon 与 Billboard 榜单** | Oricon 数字单曲 `#2`（~`3,677` DL）、Oricon 实体 CD `#10`（~`12,174` 枚，`2026.12.21` 付 `12/07–12/13`）、Billboard Japan Hot 100 `#51` | ORICON NEWS 与 Billboard JAPAN 独立核验完全属实；另补充核得 Oricon 周间合算单曲 **`#24`（`15,515 PT`）**、Billboard Japan Top Singles Sales **`#11`**（`12/16` 公开，`12/08–12/14` 统计期）。 | **`[维持成立 Upheld]` (`S`)** |

---

## 三、支柱三：声学、跨模态算法与过度象征化深度挑刺

### 3.1 `204.9 s` C5 强混 `H2 = +16.04 dB`：混音串扰掩盖、单点采摘与掩膜公式崩坏

Phase I 仅基于立体声混音（无纯干声分轨）就将 `204.9 s` 处 `H2` 高出 `H1` `+16.04 dB` 盛赞为“教科书级声道共振峰调谐（Formant Tuning）”。本组对 [`original_24bit.wav`](../research/audio/original_24bit.wav) 执行了独立的 Mid/Side 逐频点分解与 `204.2–207.2 s` 全时段扫描，揭露三大致命局限：

1. **强中置伴奏与和声串扰实锤**：在 `204.9 s` 中心声道（Mid）最强频谱峰中，非基频倍频的和弦音 **`A♭4 (417.2 Hz)` 高达 `51.94 dB`（`S-M = -18.84 dB` 强居中置！）**，竟然比星街主唱基频 `H1 (524.9 Hz, 43.08 dB)` **高出 `+8.86 dB`**！此外 `A♭5 (829.0 Hz, S-M = -14.66 dB)` 与 `A♭6 (1,666.1 Hz, S-M = -24.20 dB)` 同样强烈居中。这证明在 `-4.4 LUFS` 满编高潮音墙下，中置声道内叠加了极高能量的**真管弦（小号、长笛、小提琴、钢琴）与叠轨和声**，其 `C6 (1,047 Hz)` 泛音/八度与主唱 `H2` 完全混叠，中心声道掩膜无法剥离。
2. **混音 EQ 与多段压限不可分离**：在缺乏纯干声分轨的条件下，将 `H2 - H1` 数值完全归功于生理声道共振峰调谐，无视了现代 J-Pop 混音对人声常规施加的 **`1–3 kHz` 临场增益（+3–6 dB）、`500 Hz` 以下低切滤波**以及 `-4.4 LUFS` 热母带压限。
3. **单点樱桃采摘与 Phase I 掩膜公式数值崩坏**：沿同一 `2.7 s` 长音 `C5`（「星だからーーー」）每 `0.2 s` 扫描：
   - `204.8 s`: `Mid +16.66 dB` / `205.2 s`: `Mid +16.90 dB`（Phase I 正巧挑在峰值窗口 `204.45–205.45 s`！）
   - `205.8 s`: `Mid +9.64 dB` → `206.0 s`: `Mid +5.33 dB` → **`206.4 s`: `Mid +4.41 dB`**！
   - 更惊人的是，Phase I 在 [`analyze_audio.py#L617`](../research/scripts/analyze_audio.py#L617) 使用的软掩膜 `sqrt(max(Mid² - 1.5·Side², 0))` 在 `206.4 s` 因 `H1` 处 `S-M = -1.03 dB` 触发分母归零钳位，使 `H2 - H1` **数值畸变爆炸至 `+227.51 dB`**！

**裁决**：**`[降级限缩 Downgraded]`（新评级 `C`）**。诚然女性强混 `C5` 唱 `/a/` 元音时声学上常存在 `F1 ≈ 1 kHz` 抬升 `H2` 的趋势，但混音立体声中测得的 `+16.04 dB` 系声道共振峰、混音 EQ、双轨和声与中置管弦共同作用的**表观复合指标**，绝不可直接作为纯声乐生理数据引用。

### 3.2 音域对比（`G3–F5` vs `Stellar Stellar` `G♯3–E5`）与“术后拓宽”因果谬误

1. **参考值核验**：独立检索日本音域数据库（`vocal-range.com`、`nashikoe.com`、`atwiki.jp`）证实《Stellar Stellar》公认音域确为 **`G♯3 (mid1G♯) – E5 (hiE)`**（地声最高 `C♯5`，裏声/强混最高 `E5`），属可信三方参考（评级 `B`）。
2. **`162.8 s` `G3` 彻底证伪**：[`01_musicology_acoustics.md`](../research/phase1_snapshot/reports/01_musicology_acoustics.md) 第 1.1 节宣称“微距精听证实最低触点为 `G3 (196.0 Hz)`（如 `58.75 s` 与 **`162.8 s` 弱奏副歌**）”。本组窄带频谱与直接切片精听（[`clip_161_165_ochabi.wav`](../scratch/group_J_crops/clip_161_165_ochabi.wav)）确证 `162.85–163.00 s`（「ないまぜの感情が」）处实唱为高八度的 **`G4 (393.1 Hz)`**（`H1=46 / H2=55 / H3=40 dB`，比 `G3` 强 `15–24 dB`）！这是 Phase I 未察觉的 **pYIN 八度下跳误判**。
3. **`58.75 s` `G3` 与 `135.85 s` `F5` 实测重验**：
   - 经 `25 ms` 精细音高追踪与直接精听（[`clip_55_60_G3.wav`](../scratch/group_J_crops/clip_55_60_G3.wav)），`58.75–58.90 s` 确存在人声下探 `195.1–196.5 Hz (G3)`，但**仅持续约 `150 ms`**，属于 `A♭3` 音节「る」（持续至 `59.5 s`）内部的短暂经过下滑装饰音（同时揪出 [`lyrics_aligned.json`](../research/phase1_snapshot/data/lyrics_aligned.json) L08 误标 `end_s = 58.6 s` 的 **`0.9 s` 截断错误**）。
   - 经直接精听（[`clip_133_137_F5.wav`](../scratch/group_J_crops/clip_133_137_F5.wav)），`135.70–136.15 s`（「迎えるな**ら**」）确为真实人声触及 **`F5 (700 Hz)`** 瞬时高混/头声极值（约 `0.4 s`，落于 P16 武道馆结束后 `0.7–1.1 s` 的抽象流星镜头 `#51` 上）。
4. **“两端各拓宽 1 半音实证 2022 术后音域拓展”的因果谬误**：独立查证星街 **2022 年手术之前**的多首代表作音域——**《comet》(2018.11) `F♯3–E5`、《天球、彗星は夜を跨いで》(2019.03) `F♯3–D♯5`、《GHOST》(2021.04) `F♯3–D♯5`、《NEXT COLOR PLANET》(2020.03) `G♯3–E5`（假声达 `A6`）**——她在手术前 1–4 年早已唱过比 `G3` 更低的 **`F♯3`** 与远高于 `F5` 的假声！两首单曲的音域差决定于**作曲家旋律与调性（E 大调 vs A♭ 大调）**，绝非歌手生理音域极限扩张的证明。

**裁决**：`162.8 s G3` 与“术后音域两端拓宽因果论” **`[证伪推翻 Refuted]`（`D`）**；单曲音域 `G3(150ms瞬时)–F5(0.4s高混)` **`[降级限缩 Downgraded]`（`B`）**。

### 3.3 致命统计混淆：AAC-LC 编码预热延迟（`47.89 ms` = `1.15` 帧）彻底瓦解“1–2 帧视觉抢拍”神话

这是本轮 Part 1 审稿最具震撼力的底层取证发现。Phase I 在 [`05_crossmodal_sync_and_peer_review.md`](../research/phase1_snapshot/reports/05_crossmodal_sync_and_peer_review.md) 中已测出：原片 MP4（`Lavf60.16.100` 混流）音频轨 `elst media_time = 0`、`initial_padding = 0`、`roll_distance = -1`，存在 **`1,024–2,112` 样点（`23.22–47.89 ms` = `0.56–1.15` 视频帧 @ 24 fps）** 未被容器裁剪的 AAC-LC 编码预热延迟——这意味着解码出的 PCM 音频（`original_24bit.wav`）整体比原始视频**系统性偏晚 `23.22–47.89 ms`**！

然而，Phase I 在论证“叙事切点抢拍 `12.5:1`（`p = 1.0×10⁻⁵`）”时，**仅按最小下限扣除 `1` 包（`23.22 ms`）**，完全回避了 Apple CoreAudio / YouTube itag 140 常见的 **`2,048–2,112` 样点（`46.44–47.89 ms`）**标准预热延迟！本组直接基于 Phase I 的 `visual_shots.json` 与 `audio_beats.json` 完整重跑全区间敏感性检验，结果令人震动：

| AAC 未补偿预热延迟 | 样点数 | 叙事切点 `mean\|Δt\|` | 邻近拍中位偏移 | 抢拍 `[-2f,0)` | 滞后 `[0,+2f]` | **抢拍:滞后比** | **双侧二项 `p`** | 零滞后 `±1f` 命中率 | 全 70 切点 × 801 强瞬态循环置换 `p` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0.00 ms`（Phase I 原始） | 0 | `89.4 ms` | `-43.9 ms` | `25 (49.0%)` | `2 (3.9%)` | **`12.50 : 1`** | `5.65×10⁻⁶` | `23.5%` | `0.0658` (n.s.) |
| `23.22 ms`（Phase I 仅扣 1 包） | 1,024 | `79.5 ms` | `-30.2 ms` | `27 (52.9%)` | `1 (2.0%)` | `27.00 : 1` | `2.16×10⁻⁷` | `41.2%` | `0.0232 *` |
| **`46.44 ms`（FDK/FFmpeg 标准）** | **2,048** | **`69.0 ms`** | **`-12.7 ms`** | **`18 (35.3%)`** | **`13 (25.5%)`** | **`1.38 : 1`** | **`0.473` (n.s.!)** | **`49.0%`** | **`0.0064 **`** |
| **`47.89 ms`（Apple/YouTube 标准）** | **2,112** | **`68.7 ms`** | **`-11.3 ms`** | **`17 (33.3%)`** | **`14 (27.5%)`** | **`1.21 : 1`** | **`0.720` (n.s.!)** | **`51.0%`** | **`0.0070 **`** |

**四大相互印证的致命铁证**：
1. 补偿 `2,112` 样点（`47.89 ms`）后，Phase I 反复高呼的 **`12.5:1`（`p = 1.0×10⁻⁵`）彻底蒸发为 `1.21:1`（`p = 0.720`，纯随机对称！）**；全 70 切点对 `beats_s` 的 Wilcoxon 检验亦跌出显著（`p = 0.081`），邻近拍中位仅剩 `-11.3 ms`（`0.27` 帧）。
2. 与此同时，零滞后 `±1 帧` 命中率由 `23.5%` **暴涨翻倍至 `51.0%`**，而 Phase I 原本不显著的全 70 切点对 801 强瞬态循环置换检验（`p = 0.066–0.084`）瞬间跃升为**高度显著（`Z = -2.25, p = 0.0070`）**！
3. 本组直接测量三大宏观切点相对原始波形能量突跳的实测偏移：`Shot #03`（`-60.0 ms`）、`Shot #58`（`-45.0 ms`）、`Shot #70`（`-50.0 ms`）——**减去 `47.89 ms` 编码预热后分别是 `-12.1 ms`、`+2.9 ms`、`-2.1 ms`（几乎精确 0 帧同步！）**，而 `Shot #17` 与 `Shot #32` 甚至原本就是 `+20.0 ms`！
4. **连带证伪“6 毫秒叠化静音精度”**：对 `original_24bit.wav` 尾奏钢琴做淡出门限扫描，`-40 / -50 / -60 / -70 dBFS` 分别落于 `231.625 / 232.855 / 233.285 / 233.305 s`（与 `233.292 s` 叠化终点差 `+1,667 / +437 / +7 / -13 ms`），叠加 `23–48 ms` 预热与 `41.67 ms` 帧步长，“仅差 6 毫秒”纯属人为选定 `-60 dBFS` 门限制造的**虚假精度**！

**裁决**：
- 宏观 4/4 小节同步（`p = 0.0122`，47.89ms 处进一步收紧至 `269.5 ms`）与抗自相关 BH-FDR 连续耦合：**`[维持成立 Upheld]`（`A`）**；
- “1–2 帧导演心理声学视觉抢拍（12.5:1）”：**`[证据不足 Insufficient]`（`D` 级因果，必须撤回定论，改作编码预热不确定性报告）**；
- “6 ms 叠化归零精度”：**`[证伪推翻 Refuted]`（`D`）**。

### 3.4 过度象征化与确认偏误（先射箭再画靶）清单

Phase I 对大量现代日本商业动画 MV / J-Pop 的**常见工业手法**赋予了缺乏主创访谈佐证的“唯一神级哲学编码”阐释，必须按“客观实测 vs 批评诠释”分层降级：

| 被过度象征化的特征 | 客观测量是否成立 | 被忽略的工业常规基线（反方基线） | 裁决与建议口径 |
| :--- | :---: | :--- | :---: |
| **0 半音零转调（`r = +0.9620`）** | 成立 (`S`) | 现代 J-Rock 与 TAKU INOUE 本人大量作品（含 MGO 等）本就不采用终副歌升半音；不升调是正常编曲选择，未必是对“廉价套路”的哲学宣言 | **`[降级限缩 Downgraded]` (`C`)**：保留零转调事实，删除“刻意批判廉价动漫套路”的心理揣测 |
| **纯黑 (`00:00`) ↔ 纯白 (`03:59`)** | 成立 (`S`) | 黑场淡入+纯白淡出是日本动画 OP/ED 与抒情 MV 最普遍的常规包装范式之一 | **`[降级限缩 Downgraded]` (`C`)**：客观描述为经典光学首尾呼应，避免拔高为独创哲学发明 |
| **尾奏未解决 `D♭maj7` (`IVmaj7`)** | 成立 (`A`) | 以 `IVmaj7` 开放收尾是 J-Pop / 影院管弦抒情曲常见留白和声惯例 | **`[降级限缩 Downgraded]` (`B`)**：界定为高度契合的“美学共振”，而非已证实的刻意四维同构 |
| **4K 色差 `<0.22 px` / 洁净摄影** | 成立 (`A`) | 现代 4K 主流商业动画 MV 为避免破坏线条与流媒体压缩普遍克制全局色差 | **`[降级限缩 Downgraded]` (`B`)**：作为客观工艺画像保留，勿竖“重色差刻板印象”稻草人过度拔高 |
| **卧室≡银河列车 / 断轨 = 后武道馆真空** | 视觉结构成立 (`A`) | 银河列车直承宫泽贤治公共母题；将断轨唯一锚定为“2025.02.01 后心理真空”尚缺涌元トモタカ/星街访谈直证 | **`[降级限缩 Downgraded]` (`B` Strong Parallel)**：显式标明属强叙事批评阐释而非主创官宣设定 |
| **16 写真反编年史剪辑 = “ないまぜの感情”哲学编码** | 顺序打乱属实 (`S`) | MV 高速闪回天然按色彩对比、动势节奏与压轴高潮（P16 武道馆收尾）排布，未必以哲学宣言为唯一动因 | **`[降级限缩 Downgraded]` (`B`)**：与剪辑节奏动因并列呈现 |

---

## 四、支柱四：Phase I 网站（`index.html`）、`viz_data.json` 与底层 JSON 十大 Bug 全量排查

经核查，[`research/phase1_snapshot/web_site/index.html`](../phase1/index.html) 与当前工作区 [`research/web_site/index.html`](../research/web_site/index.html) 完全一致（`diff` 零差异），且 [`research/web_assets/index.html`](../research/web_assets/index.html) 亦为逐字节拷贝。共定位 **10 项实锤 Bug 与数据缺陷**：

| 编号 | 严重级 | 精确文件与行号 | 实锤缺陷根因与影响 | 修复方案 |
| :-: | :-: | :--- | :--- | :--- |
| **W-01** | **P0 阻断** | [`index.html#L1243-L1246`](../phase1/index.html#L1243-L1246) | **用户点名之 P14 `undefined` 真凶**：P14 对象写作 `{ mvIdx: 14, chronoOrder: 6, id: "P14", ts: "2019末–2020", hasClue: true, ... }`，**完全缺失 `year` 键**，并把年份错填进 `ts`（丢失真实时间戳 `02:12.6`），导致卡片右上绿标直接渲染出字面 **`undefined`**，灯箱标题亦渲染 **`P14（2019末–2020 · undefined）`**！ | 修正为 `ts: "02:12.6", year: "2019末–2020"`，并在 JS 模板增加空值防御与 CI Schema 校验。 |
| **W-02** | **P0 阻断** | [`READER_EDITION.md#L4`](../research/phase1_snapshot/reports/READER_EDITION_%E6%98%9F%E8%A1%97%E5%BD%97%E6%98%9F%E3%81%A0%E3%81%A3%E3%81%A6%E5%83%95%E3%81%AF%E6%B7%B1%E5%BA%A6%E7%B2%BE%E8%AF%BB.md#L4) & [`web_assets/index.html`](../research/web_assets/index.html) | **全站 100% 断图灾难**：`READER_EDITION` 首行指引用户打开 `research/web_assets/index.html`，但该文件直接照抄 `web_site/index.html` 的 `assets/*.jpg` 相对路径，而 `research/web_assets/assets/` 目录根本不存在，导致 **28/28 张图片全部 404 裂图**！ | 彻底删除重复坏副本，统一唯一发布目录并在浏览器端实测零 404。 |
| **W-03** | **P0 阻断** | [`index.html#L1291`](../phase1/index.html#L1291) | **`file://` 本地打开直接崩溃**：`await fetch('viz_data.json')` 无 `try/catch` 且无内联数据回退。用户按文档提示本地双击打开时触发浏览器 CORS 拦截，导致第 5 节整个交互色彩条形码、双曲线 SVG、段落跳转条与直方图 **100% 空白瘫痪**！ | 将紧凑数据直接内联或提供同步 `<script src="viz_data.js">` + `try/catch` 兜底。 |
| **W-04** | **P1 高危** | [`viz_data.json`](../phase1/viz_data.json) (`cut_bins`) & [`index.html#L958`](../phase1/index.html#L958) | **直方图算术丢点**：`counts: [3, 5, 14, 11, 1, 1, 5, 9]` 之和仅为 **`49`**，与 `"n": 51` 及标题“51 处叙事切点”直接矛盾（`±166.7 ms` 边界吞掉了 `176 BPM` 半拍尾部 `±170.45 ms` 内的 2 个切点），且图表仍在宣扬被 AAC 预热混淆的 `12.5:1` 定论。 | 扩宽首尾柱覆盖完整半拍使总数严格 `= 51`，并改画 AAC 预热敏感性对比图。 |
| **W-05** | **P1 高危** | [`index.html#L1031-L1068`](../phase1/index.html#L1031-L1068) | **生涯曲线史实失真且圆点悬浮脱轨**：内置被证伪的 `2019.38 = 15k`、`2018.89 = 8k`，且 4 个里程碑圆点 `y` 值比折线插值高出 **`+35.8k` 至 `+141.2k`**（2024 破亿 `+122.2k`、2025 武道馆 `+141.2k`），肉眼可见圆点悬空脱离曲线！ | 替换为经核验节点（含 `2019.06.05 = 10k`），里程碑圆点 `y` 坐标严格由曲线插值函数计算。 |
| **W-06** | **P1 高危** | [`index.html`](../phase1/index.html) 多处正文 | 硬编码了多项本轮已证伪/降级口径（“10人实录乐队”、“音域两端拓宽1半音”、“PAJAMA PARTY 精准对应2026.07睡衣”、“12.5:1 抢拍”、“仅差6毫秒”）。 | Phase II 网站全量同步修订后口径并新增 S/A/B/C/D 证据置信度徽章。 |
| **W-07** | **P2 中危** | [`index.html#L8-L10`](../phase1/index.html#L8-L10), [`#L232`](../phase1/index.html#L232), [`#L472`](../phase1/index.html#L472) | **移动端排版与离线缺陷**：① `.bar-val { width: 92px; }` 过窄，导致 `"0 次（化为「聞いてよ」）"` 等文本挤压换行；② `.career-svg { min-width: 620px; }` 手机端溢出无提示；③ `#cutHistSvg` `880px` 宽 viewBox 在 360px 屏字体缩至 ~4.7px 不可读；④ 外部 Google Fonts CDN 离线受阻。 | 采用弹性列宽、移动端独立字号断点与本地系统字体无损降级。 |
| **W-08** | **P2 中危** | [`index.html#L517`](../phase1/index.html#L517) & `#L1419-L1444` | **半成品灯箱**：CSS 注释明确写 `/* Lightbox with Prev/Next */`，实际 JS 完全缺失上一张/下一张按钮与左右方向键导航。 | 补全相册组内 Prev/Next 与键盘左右切换。 |
| **W-09** | **P2 中危** | [`web_site/assets/`](../phase1/assets) & [`index.html#L1190-L1260`](../phase1/index.html#L1190-L1260) | **68.2% 资产死重 + `chronoOrder` 跳号**：`assets/` 中 `18/46` 个文件（`5.10 MB / 7.48 MB`，含全部 `fig01–fig12.jpg` 与 6 张 `still_*.jpg`）从未被引用；`PHOTOS` 数组 `chronoOrder` 缺失 `7`（`1–6` 直跳 `8–18`）。 | 清理死文件或将其接入可展开科研图廊；修复连续排序号。 |
| **W-10** | **P2 中危** | [`lyrics_aligned.json`](../research/phase1_snapshot/data/lyrics_aligned.json), [`discography_credits.json`](../research/phase1_snapshot/data/discography_credits.json), [`storyboard_log.json`](../research/phase1_snapshot/data/storyboard_log.json) | **底层 JSON 三处瑕疵**：① `lyrics_aligned.json` L08 误设 `end_s = 58.6 s`（实唱至 `59.5 s`）且 `vocal_note` 写 `57.2–61.0 s` 内部自相矛盾；② `discography_credits.json` 错写 `Tenor Saxophone` 且漏录 `Rintaro Saito` 与官方 YT 全员名单；③ `storyboard_log.json` 有 9 处 `text: null` 须保证消费端空值安全。 | 在 Phase II 全量重建并执行 JSON Schema 严格校验。 |

---

## 五、给 Phase II 各研究组（Groups A–I）的强制整改清单

本 Part 1 审稿结论已同步归档至 [`group_J_phase1_audit.json`](../data/group_J_phase1_audit.json)。在即将开展的 **Part 2（对 Phase II 九组报告终极交叉审稿）** 中，本组将把以下红线作为**一票否决审查项**：

1. **红线 1（官方人员与编制）**：全项目必须以 `youtube_official_meta.json` 为 S 级真源——全面更正 **`Alto Saxophone：Kazuya Hashimoto`**、补齐第二小号手 **`Trumpet：Rintaro Saito`** 与 **11 人实录编制**、补录 `Executive Producer：Hoshimachi Suisei`、`Aobadai studio` 录音师与 NERD 7 人制作组。
2. **红线 2（4K 画面与周边证据等级）**：严禁将 `00:20` 白绒卫衣标为 2026.07 官方睡衣周边 1:1 `Confirmed`；严禁隐瞒 `03:55` 软木板 P16 高达 **`90.1%`** 的遮挡率（必须附 [`p16_vs_03m55s_comparison.png`](../scratch/group_J_crops/p16_vs_03m55s_comparison.png) 类实证图）；`00:05 COME[T]`、`00:28 There w[ere] Too [many]`、`02:01 診断結果`（无病名字样）与 `02:00` 桌纸英文占位纹理须严格精确表述。
3. **红线 3（订阅史实）**：彻底清除 `2019.05 = 15k` 与 `2018.11 = 8k` 虚构数值，统一锚定 `2019.06.05 = 1万` 及经核验的官方里程碑与 `2026.12.24 = 294万` 实时元数据。
4. **红线 4（声学与音画同步诚实度）**：彻底删除 `162.8 s G3` 误判、撤回“音域两端拓宽 1 半音证伪术后重建”的因果谬误、将 `204.9 s H2 +16.04 dB` 降级为含混音/伴奏串扰的表观指标、撤回“6 ms 叠化静音精度”虚假精度，并**彻底撤回“已证实 1–2 帧导演心理声学视觉抢拍（12.5:1）”定论**，改为诚实报告 AAC-LC `23.22–47.89 ms` 编码预热混淆区间。
5. **红线 5（新版网站零缺陷交付）**：修复 P14 `undefined`、`file://` 本地运行零报错、`cut_bins` 算术严谨、`0` 断链图片、`0` 曲线悬浮圆点、清理死资产并通过移动端真实视口检验。

> **Part 1 审稿完毕，静候协调官下发 Part 2（Phase II Groups A–I 终极反方交叉审稿）指令。**
