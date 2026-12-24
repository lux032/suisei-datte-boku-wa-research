# だって僕は — 星街すいせい多模态深度研究与数字纪念馆（Phase II）

> **在线交互式数字纪念馆（GitHub Pages）**：https://lux032.github.io/suisei-datte-boku-wa-research/  
> **Phase I 原始完整快照（对照归档）**：https://lux032.github.io/suisei-datte-boku-wa-research/phase1/

本项目是对星街すいせい（Hoshimachi Suisei）主流出道单曲 **《だって僕は》**（*Because I Am...*，Sony Music Labels / Echoes，2026 年 12 月 9 日公开，YouTube Official MV ID: `vPuFd6XJcM4`）开展的跨学科多模态深度研究与长期数字纪念档案。

研究由 **11 个认识论隔离的独立研究组（A–I 九大专项 + X 组推特考古 + K 组官方隐藏副音声破译）** 与 **研究组 J 两轮零妥协反方对抗性终审** 共同完成，严格执行 **S / A / B / C / D 五级证据分级**，全部画面取证基于 4K 原片无损裁切（零生成式超分辨率），并诚实记录了 21 项 Phase I → Phase II 的重大纠错与 18 项降级或仍具张力的争议主张。

---

## 核心展厅与在线功能

访问 [数字纪念馆主页](https://lux032.github.io/suisei-datte-boku-wa-research/) 可体验随 MV 情绪与色温演进的八大沉浸式展厅（深夜卧室 → 银河列车 → 记忆闪回 → 终场软木板 → 断轨微距 → 黎明微光 → 白昼晴空 → 静默渐白）：

1. **被忽略的瞬间**：汇总第二阶段九大突破发现（官方隐藏副音声 `251-0`、P16 武道馆亚像素压底、`02:20` 14 帧幽灵残影、`135.85s F5` 乐器纠偏、`03:22.000` 淡入实测、AAC `47.89 ms` 编码延迟证伪等）。
2. **八年记忆博物馆（2018–2026）**：经日文一手史料核验的职业时间轴与零漂浮订阅轨迹（修正 `2019-06-05` 达成 1 万订阅与 `2024-08-02` 改称「バーチャルアイドル」）。
3. **可交互终场软木板（`03:55`）**：全板 33 对象亚像素多边形重建，支持切换「原画检视 / 5 环向心时序 (`ρ = -0.947`) / P16 武道馆 X 光透视 / P15–P17–P11 光度配重斜轴 / 01:57 空白底板对照」。
4. **4K 视觉显微镜**：12 组原生 4K 无损裁切标本，一键切换「显示取证标注 / 纯净原生像素」。
5. **跨作品意象星图（32 曲 × 23 意象）**：涵盖 2018《comet》至 2026《だって僕は》（含 Midnight Grand Orchestra），点击任意意象或单曲追踪八年演变。
6. **五年前与五年后 × 日语与声乐微声学**：《Stellar Stellar》(2021) × 《綺麗事》(2025) × 《だって僕は》(2026) 三角辩证对照，及 42 句交互式 AEI / VAR / HNR / 颤音降速图谱。
7. **研究档案馆与反方终审总账**：可按 S / A / B / C / D 筛选的 24 项基石事实、21 项勘误、18 项争议降级、16 节点作者归因及 36 段官方副音声逐字口述史。
8. **终章阅读馆**：独立文学评论 [《当那颗星终于等到了天亮》](reports/FINALE_当那颗星终于等到了天亮.md)。

---

## 仓库目录结构

- [`index.html`](index.html) · [`styles.css`](styles.css) · [`app.js`](app.js) · [`data.js`](data.js) · `assets/`：数字纪念馆 v2.0 静态站源码与无损转换 WebP 展陈图库（同时兼容 HTTP 与本地 `file://` 打开）
- [`phase1/`](phase1/index.html)：完整保留的第一阶段静态站快照
- [`reports/`](reports/)：完整 Markdown 专题研究档案
  - [Phase II 总报告（00_PHASE2_MASTER_MONOGRAPH.md）](reports/00_PHASE2_MASTER_MONOGRAPH.md)
  - [终章文学长评（FINALE_当那颗星终于等到了天亮.md）](reports/FINALE_当那颗星终于等到了天亮.md)
  - [反方终审裁决报告（group_J_final_adversarial_review.md）](reports/group_J_final_adversarial_review.md)
  - [官方隐藏副音声口述史（group_K_official_audio_commentary.md）](reports/group_K_official_audio_commentary.md)
  - 独立分册：`group_A` 至 `group_I`、`group_X`（首轮 78 帖）＋ [`group_X2_grok_cli_supplement.md`](reports/group_X2_grok_cli_supplement.md)（原生 Grok CLI 补全 +110 帖，合并 188 条核验推文）及 `00_PHASE1_INVENTORY_AND_GAPS.md`
- [`data/`](data/)：经核验的结构化 JSON 研究数据集（含 `group_J_audit_verdicts.json`、`group_B_corkboard_layout.json`、`group_D_motif_matrix.json`、`group_E_linguistic_annotations.json`、`group_G_micro_acoustics.json`、`group_K_commentary_transcript.json`、`group_X2_grok_cli_supplement.json` 等）

---

## 研究署名、模型分工与算力耗时

本项目采用**人类主导选题与把关 × 多模型并行独立科研 × 反方对抗终审**的协作范式（详见完整逐智能体计量账本 [**CREDITS.md**](CREDITS.md)）：

- **人类发起与策划**：**@lux032**（项目发起、4K 真源与 YouTube Cookie 授权、方向审阅与发布）· **Astra**（Phase II 十组研究蓝图与证据分级框架设计）
- **AI 多智能体规模**：共调度 **24 个 AI 实例**（Phase I/II 19 实例 + Group X-2 原生 Grok CLI 5 实例），累计工具调用 **`2,526+` 次**，全项目有效活跃挂钟耗时 **约 3 小时 15 分钟**，等效并行累计单核研究工时 **`608.2` agent-min（约 10 小时 08 分钟）**。
  - **Gemini Neon (`gemini-4-neon-xhigh`，Antigravity，18 个实例)**：承担主控编排、Phase I 6 组 `/swarm` 协同、Phase II 11 个独立研究组（A–I / 突发 K 组官方副音声破译 / J 组两轮反方终审）、总报告、终章长文《当那颗星终于等到了天亮》与数字纪念馆 v2.0 工程交付。本地会话日志精确计量：**规划推理 `828` 轮**，**工具调用 `2,393` 次**，**非缓存新输入 `9,239,392` tokens** + **上下文缓存读取 `150,574,236` tokens** + **生成输出 `2,659,858` tokens** = **全量吞吐 `162,473,486` tokens**（不含缓存复用净计 `11,899,250` tokens）。
  - **Grok 4.7 (`grok-4.7` @ High effort，Cursor CLI，1 个实例)**：承担 Group X v1 专项 X / Twitter 考古，耗时 **`16.6` 分钟**（`07:37–07:53 UTC`），工具调用 **`79` 次**，逐条核验 78 条带 Status ID 的主创/官方一手推文与睡衣周边实物（Token 计量未由 Cursor CLI 日志公开导出，不予估算）。
  - **Grok 4.7 (`grok-4.7-build` @ High effort，本机原生 `grok` CLI 1.0.116，5 个实例)**：承担 Group X-2 四路并行原生 X 搜索补全（`x_keyword_search` / `x_thread_fetch`），4 路并行挂钟 **`9 分 29 秒`**（累计 `30.3` agent-min），模型调用 `45` 轮 / 本地工具 `54` 次，实测总吞吐 **`8,346,317` tokens**（非缓存新输入 `1,090,506` + 缓存读取 `7,070,976` + 生成输出 `184,835` [含推理 `96,848`]；不含缓存净计 `1,275,341`），去重净新增 **110 条** 带 Status ID 推文（合并达 **188 条**）。

---

## 学术边界与版权声明

- 本项目为非营利性质的音乐、影像与文化研究归档，不分发任何原始完整音视频文件。
- 研究对象严格限定于星街すいせい公开塑造与表达的虚拟偶像与艺术家身份，绝不涉及任何现实私人身份或未经公开确认的个人信息。
- 歌曲与 MV 画面版权归属原权利方（星街すいせい / Studio STELLAR / COVER Corp. / Sony Music Labels Echoes 及相关主创团队），站内静帧裁切仅作学术评析与引证使用。
