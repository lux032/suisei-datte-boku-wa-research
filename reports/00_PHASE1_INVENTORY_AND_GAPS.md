# Phase I 已有研究成果索引与 Phase II 空白/疑点审计清单

> **快照归档状态**：第一阶段全部成果已完整无损快照至 `research/phase1_snapshot/`（含 `reports/`、`data/`、`web_site/`），Phase II 所有新增产出严格写入 `research/phase2/`，保留完整对照基线。

## 一、第一阶段已交付资产清单
- **原始影音真源**：
  - 4K 原片：`[local-4k-source-mp4] ⧸ 星街すいせい(official) [vPuFd6XJcM4].mp4`（3840×2160 AV1, 24.000 fps CFR, 5,769 帧, 240.375 s 视频 / 240.443 s 音频 AAC-LC 44.1 kHz 128 kbps）
  - 无损解码音频：`research/audio/original_24bit.wav`、`research/audio/original_16bit.wav`
  - 代理视频：`research/video_chunks/analysis_720p.mp4`
- **关键帧库**：`research/shots/shot_0001..0072.jpg`（72 镜代表帧）、`research/shots/narrative_uhd/`（50 张原生 4K PNG）、`research/shots/uhd_key/`（21 张原生 4K PNG）、`research/shots/biography_uhd/`（接触表与 8 张局部裁切）
- **第一阶段报告（8 份）**：`00_MASTER_RESEARCH_PAPER.md`、`READER_EDITION_星街彗星だって僕は深度精读.md`、及 `01`–`06` 六个专题实验室报告
- **机器可读数据集（15 份）**：`audio_sections.json`、`audio_beats.json`、`audio_summary.json`、`audio_timeseries_10hz.csv`、`visual_shots.json/csv`、`visual_summary.json`、`visual_timeseries_6hz.csv`、`lyrics_aligned.json`、`discography_credits.json`、`storyboard_log.json`、`suisei_career_timeline.json`、`forensics_bitstream.json`、`crossmodal_stats.json`、`ffprobe_original.json`
- **第一阶段交互网站**：`research/phase1_snapshot/web_site/`（及现行在线预览）

---

## 二、五维知识状态盘点（供 Phase II 十个独立研究组定向突破）

### 1. 第一阶段已有较强支撑的事实基线（仍须 Group J 独立复验）
- 封装与码流参数：严格 24.000 fps CFR（5,769 帧）、AAC-LC 128 kbps 于 ~15.75 kHz 砖墙低通截断、AV1 均值 4.82 Mbps / 峰值 33.99 Mbps @ 03:01。
- 镜头切分：人工复核 72 镜头 / 71 转场（ASL 3.34 s / MSL 2.71 s，含 #34 0.375 s 与 #69 19.542 s）。
- 声学宏观参数：176.000 BPM 稳定时钟、A♭ 大调、终副歌零升调（r=0.962）、尾奏未解决 D♭maj7 与片尾 7.14 s 静音。
- 片尾 4K Staff 全员署名（`uhd_03m49s_credits_full.png`）与三源歌词校勘（0.00% 外来语、仅 2 次「僕」、L20–L21 跨行）。

### 2. 第一阶段尚未充分验证、须降级重审的推断
- **终场软木板中 P16（武道馆）位置**：第一阶段报告声称「中央主照直接压在武道馆照片之上」，但高分辨率直视 `uhd_03m55s_corkboard_finale.png` 显示 P16 位置高度存疑（甚至可能未出现在终场软木板或被完全遮挡！）——**必须由 Group B 与 Group J 逐像素实证仲裁**。
- **`00:20` `PAJAMA PARTY` 睡衣归属**：仅凭胸前文字就标为 `Confirmed` 对应 2026.07 FC 见面会官方周边，须查证该见面会睡衣实物设计是否真有此刺绣与星形拉链，或仅为一般性居家睡衣元素。
- **`00:05` 书桌微观细节**：`Ink` 墨水瓶是否双关 INNK、彩条玻璃罐究竟是弹珠还是糖果、`dreamy ...ily taie.` 与罗盘下 `...ght ... was ... star` 的完整原文尚未彻底破译。
- **高潮 C5 二次谐波 `+16.04 dB` 的纯人声归因**：伴奏铜管/钢琴/和声叠轨在中置声道 `1047 Hz` 处的叠加贡献尚未剥离，存在声学归因过强风险。
- **订阅增长曲线中早期近似值**（如 `2019.05 ~15k`）缺乏原始史料出处。

### 3. 第一阶段明显遗漏的重大研究方向（Phase II 重点突破）
- **日常微小物件与背景考古**（Group A）：卧室书架/书脊/玩偶/耳机/监听音箱/月相地毯/望远镜/桌灯/草稿纸全部字迹/列车编号铭牌/瞳孔反射/P04 书架多肉与画框/P05 诊断书具体日期数字。
- **终场软木板作为独立艺术品的几何与层叠学研究**（Group B）：全要素坐标/面积/旋转角/遮挡图谱、上（橙袜疲惫 P15）—中（大舞台 P17）—下（湖畔独坐 P11）垂直轴线独立检验、左右分区功能、相纸/图钉层级与交互式软木板重建。
- **日文互联网一手个人史考古**（Group C）：早年推文、出道自介、纪念直播、演唱会 MC、NHK Radio《ぶいあーる！》、纸媒专访中关于“声音、挫折、终结、引退、被遗忘、武道馆后空虚”的原话考证。
- **超越《Stellar Stellar》的 14+ 首八年全谱系互文**（Group D）：尤其把《綺麗事》提升为核心独立文本而非简单过渡，打通《comet》《天球》《NEXT COLOR PLANET》《GHOST》《駆けろ》《自分勝手Dazzling》《3時12分》《灼熱にて純情》《ソワレ》《みちづれ》《ビビデバ》《AWAKE》及 MGO 的词+MV 视觉意象网。
- **母语级日语文学精读与宫泽贤治/小王子考辨**（Group E）：深挖「だって」「んだっけ」「ないまぜ」「言い差し」等不可译语感、省略主宾语的多重阅读可能，并严格区分明引 vs 文化共性。
- **导演/总作监/原画团队作者性剥离**（Group F）：通过涌元トモタカ、syo5、Studio Harutonari、Danemaru、Milk scope、Kazuhiro Niwa 及 12 位原画的过往作品与发布后 X/Pixiv 资料，厘清“星街要求 vs 导演个人作者性 vs 团队惯用套路”。
- **人声微声学与跨时期演唱对比**（Group G）：气声/HNR、精确换气点、咬字起振、颤音频率与幅度、人声/伴奏能量比，并检验“用力之处是否正对应最脆弱文字”。
- **心理叙事与时间本体论多模型建构**（Group H）：七重互竞心理/时间阐释模型。
- **日/英/中/台多语社区冷门高价值发现考古**（Group I）：note 长文、老粉考察、音乐/动画从业者视角与跨文化接受差异。

### 4. 值得深挖的异常现象（Anomalies）
1. **`00:25` 手机播放器倒计时异常**：MV 第 25 秒，手机播放器显示倒计时 `-2:39 → -2:36`（相加仅 `3:04`，而本曲全长 `4:00`！为何差了近 1 分钟？是 Demo 短版、进度条已播过半、还是藏有特定日期/曲长密码？Group A 重点核查！）。
2. **`00:28` 划改英文手稿究竟写了什么？** 为什么在全曲 0.00% 英文歌词的 MV 里，开篇手稿却用英文书写并被双线划掉？（Group A + E 联合查证！）。
3. **P14（雪山人狼）在 `02:13` 闪回 vs `03:55` 终场软木板上的构图/镜像差异**，以及网站旧版中潜在字段缺失风险排查。
4. **为什么 `02:04–02:09` 的黄金星盘怀表手绘刻度与片头 `00:05` 星图 8 枚圆徽存在精确对应？** 8 枚圆徽是否对应 8 周年 / 8 首代表作？
