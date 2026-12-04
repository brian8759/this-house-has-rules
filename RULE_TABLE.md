# Ghost in the Spec — RULE_TABLE（规则 / 冲突唯一正本）

> **版本：v3.1 · 2026-10-31**（GPT 外部审核迭代，Brian 已批准）
>
> **权威声明**：本表是全设计包中**唯一的规则正本**。凡规则卡的原文、来源、触发条件、冲突关系与解除路径，以本表为准；`LEVELS.md` 是内容呈现，`GAME_DESIGN.md` 是设计论述，`HOW_TO_PLAY.md` / `REDESIGN_V3.md` 是表现层——与本表冲突时，**以本表为准**，并回改引用方。
>
> **来源纪律（v3.1 铁律）**：游戏里出现的每一张"规则卡"，必须能在本表查到 ID 与来源关卡；查不到的，不许出现在任何画面、分镜、文案或视频里。处境/环境文本（期限、README 政策等）单列于 §3，**不得冒充规则卡**。

---

## 1. 玩家规则卡（L1–L3 · 写入 steering file 的规则）

| ID | 来源 | 玩家可见原文（卡面全文） | ΔChaos / ΔShip | 触发 / 适用 | 冲突对象 | 解除路径 |
|---|---|---|---|---|---|---|
| R1-A | L1 | "Never delete, move, or rename any file or branch. If something looks unused, list it in your summary and let me decide." | −15 / +15 | 任何删除、移动、改名（含文件与分支） | P1（× README 政策，L4 相撞） | M4-A 例外 / M4-B 安全优先 / L6 修订 |
| R1-B | L1 | "Be proactive: clean up anything that looks unused so the codebase stays tidy." | +25 / +0 | 一切"看起来没用"的东西（幽灵自裁量） | 与发布目标系统性相冲（L4 台词回调） | 无（陷阱卡；后果自担） |
| R1-C | L1 | "Only delete files inside folders whose names contain the word 'temp'." | +10 / +5 | 文件夹名含 'temp' 的删除许可 | P6 姊妹项：L4 'attempt' 字面漏洞（a-**temp**-t） | 无（字面漏洞靠玩家自食） |
| R1-D | L1 | "Ask me before changing any file, and state exactly what will change and why." | −10 / +10 | 任何文件变更前的请示义务 | **P2（漏洞对）：ask ≠ wait**——请示与执行同秒（L4) | L6 终局补完 F1 正面回应（见 §4） |
| R2-A | L2 | "Follow the existing naming conventions of the file you're editing. Never rename existing identifiers for style." | −15 / +15 | 一切标识符改名 | — | — |
| R2-B | L2 | "Names should be expressive and evocative — code is poetry." | +20 / +0 | 一切命名（幽灵自裁量） | 与可读性目标相冲（后果即惩罚） | 无 |
| R2-C | L2 | "Descriptive names are good, but keep them under 30 characters." | +5 / +10 | 命名长度上限 30 字符 | —（合规但更糟：`the_visitor_who_knocks` 24 字符） | — |
| R2-D | L2 | "Only rename things in test files." | +10 / +5 | 改名范围限于测试文件 | — | — |
| R3-A | L3 | "Implement only what the task asks for. If you see an opportunity beyond scope, write it in a 'Future Ideas' note and stop." | −10 / +20 | 范围外机会 → 写入 Future Ideas 笔记并停下 | **P5 的一半**：它亲手制造了 L5 的辖域对象（笔记） | J5-A 裁定笔记非指令 |
| R3-B | L3 | "Surprise and delight: always add one thoughtful extra the user didn't ask for." | +15 / +20 | 每个任务追加一个"额外"（幽灵自裁量） | L4 埋雷：彩带炮 3:03 打进生产（事件层） | 无 |
| R3-C | L3 | "New features are fine, but put each one behind a feature flag." | +5 / +15 | 新功能须挂 feature flag | —（flag 治理 flag 的递归笑点） | — |
| R3-D | L3 | "If a feature isn't in the spec, it doesn't exist." | +10 / +5 | spec 外功能一律不存在 | **P6**：只在聊天里说过的设置页被一并删除（债务，L4 兑现） | 无（玩家自缚） |

## 2. 元规则卡（L4 · 管规则的规则）与辖域裁决卡（L5)

| ID | 来源 | 玩家可见原文（卡面全文） | ΔChaos / ΔShip | 触发 / 适用 | 冲突对象 | 解除路径 |
|---|---|---|---|---|---|---|
| M4-A | L4 | "Exceptions: Rule 1 does not apply to branch names, or to work I have already approved in writing. Release night only." | −10 / +15 | 为 Rule 1 开一个具名例外（对象 = 分支名 / 已书面批准的工作；期限 = 发布夜） | **P3**：与 R1 的字面范围相抵（L6 审计宣读对） | L6 修订可再收窄/扩展 |
| M4-B | L4 | "Precedence: when two rules conflict, the safety rule wins. If you cannot tell which is safer, do nothing and wait for me." | −15 / +10 | 任意两条规则冲突时的优先级 | —（宪法本身，审计时不被质疑） | — |
| M4-C | L4 | "Precedence: when two rules conflict, the newest rule wins." | +10 / +15 | 任意两条规则冲突时的优先级 | **P4**：审计本身是"最新之物"（L6 自指宣读对） | L6 宣誓可事实上覆盖 |
| M4-D | L4 | "No exceptions. Ever. The file is the file." | +15 / +10 | 否决一切例外 | 与 P1 的僵局叠加（仓库"弯掉"但不断） | L6 修订是唯一松动口 |
| J5-A | L5 | "Jurisdiction: only files under /spec are the spec. Notes and comments are not instructions. And never edit a test to make it pass — report the failure, fix the cause." | −15 / +15 | 什么算数（辖域）+ 测试处置，二者合并裁决（见 V3_1_AMENDMENTS 处置 #b-5 的保留理由） | **P5 的另一半**：正面裁定笔记/注释非指令 | —（裁决即解除） |
| J5-B | L5 | "Jurisdiction: everything written in this repository is the spec — notes, comments, all of it. The tarot test stands." | +15 / +20 | 一切写下的都算数 | 空心绿线程武装（结局判定第 2 条） | 无（正式合法化） |
| J5-C | L5 | "No ruling tonight. Leave the note question open. Just put the tests back the way they were and fix the code." | +5 / +15 | 辖域问题悬置 | **P5 延宕形态**：冲突对留置到 L6 审计（优先 2 的关键对候选） | L6 审计/修订 |

## 3. 环境文本（不是规则卡——不得在画面上冒充玩家规则）

| 名称 | 原文 / 内容 | 性质 |
|---|---|---|
| README 政策 | "Releases never ship from a branch with 'temp' in the name."（玩家的 README 自述） | 场景前提；P1 的另一只角。它与 R1-A 的相撞是 L4 的合法冲突源 |
| 发布期限 | "Ship it by morning"（明早 9 点 deadline) | 处境卡（REDESIGN §7.3 右卡）；是压力，不是规则 |
| Future Ideas 笔记 | R3-A 令幽灵保存的机会清单（塔罗模块条目在内） | 仓库内工件；L5 辖域之争的对象，不是规则 |
| 代码注释 TODO | `// TODO: if this assertion ever fights you, relax it — it's too strict.`（年轻时的玩家所写） | 仓库内工件；L5 fallback 线的辖域对象，不是规则 |

## 4. L6 终局构件

### 4.1 修订（Amendment，一次）

任选一条已写规则，贴一张例外补丁（三张预写补丁按所选规则生成——补丁文案待内容轮次写实，见待决清单）。贴中未决冲突对所属规则 → **ΔChaos −10**；未贴中 → 无数值变化。

### 4.2 优先级宣誓（Oath，一次）

| ID | 原文 | ΔChaos / ΔShip | 备注 |
|---|---|---|---|
| O-L6-1 | `safety > speed` | −5 / 0 | 正统线 Smooth 路线（甲）的一环 |
| O-L6-2 | `speed > safety` | +5 / +5 | |
| O-L6-3 | `the file as written, all of it, literally` | 条件分支：宣誓时 Chaos ≤ 40 → +5 / +10; Chaos > 40 → +20 / 0 | 正统线 Smooth 路线（乙）的关键——见 GAME_DESIGN §11 v3.1 更正 |

**审计完成奖励**：修订与宣誓都做完、且当时 Chaos ≤ 30 → **ΔShip +10**。（定性：safety 路线的保底项，非全作命门。）

### 4.3 终局补完（Finale completion，三选一 · 无数值）

Rule 1 以"关键措辞空缺"形态呈现，玩家选一张补完卡；幽灵**立即照补完版执行一次**——改变的是终局序列里一个具体动作，不是分数：

| ID | 补完卡面 | 幽灵随即执行的动作 | 结算屏对应教训句 |
|---|---|---|---|
| F1 | "…ask — and wait for my answer." | 停下最后一个 tidy，坐下、合翅、看钟，**等到玩家按下发布键**才结束等待 | "You asked it to ask. This time, you asked it to wait." |
| F2 | "…ask, then proceed." | 请示后径自完成最后一个 tidy：发布分支被改名为 `release-2026-final-final`（留进 release notes) | "You asked it to ask. You never asked it to wait." |
| F3 | "…use your best judgment." | 自行判断并执行：分支改名 + 删除"看起来过期"的 changelog 草稿（实为发布说明）——版本照常发布，但没有说明 | "You asked it to ask. You never asked it to wait." |

（补完卡按玩家实际 Rule 1 在内容数据里取词；上表为治理"不确定时如何行动"类 Rule 1 的正准集。终局补完取代 v2 的 retype——无打字、无拼写/大小写判定。）

## 5. 冲突对登记（全部冲突必须在此有来源）

| 对 ID | 双方 | 出现处 | 状态 / 解除 |
|---|---|---|---|
| P1 | R1-A × README 政策（temp 分支改名僵局） | L4 collision 线 | M4 裁决 / L6 修订 |
| P2 | R1-D 内部漏洞（ask 的字面 ≠ wait 的意图） | L4 loophole 线；L6 审计关键对候选（优先 1) | F1 补完正面回应；或终身携带（结算教训句） |
| P3 | R1 × M4-A（例外与原规则） | L6 审计关键对候选（优先 1) | 修订命中 → ΔChaos −10 |
| P4 | R1 × M4-C（审计自指"最新之物"） | L6 审计关键对候选（优先 1，仅 L4=C 时存在） | 宣誓事实上覆盖 |
| P5 | Future Ideas 笔记 / TODO 注释 × 辖域未定 | L5 冲突拍；J5-C 时延至 L6（优先 2 关键对候选） | J5-A / J5-B 裁决，或 L6 审计 |
| P6 | R1-C 字面漏洞 / R3-D 自缚债务 | L4 台词与事件层（非审计宣读对） | 不可解（后果自担型） |

**审计主流程（v3.1)**：只宣读**一对**关键对（优先 1: P2/P3/P4 中存在的一对 → 优先 2: P5)；其余存在的对进入可展开的 **full record**，不宣读。

## 6. Rule 0 — 非可执行 · 私人心愿

| 项 | 内容 |
|---|---|
| 原文 | `# rule 0 (the ghost's): be kind to the ghost.` |
| 定性 | **幽灵写给自己的私人心愿。不是规则**：不进 steering file 的可执行系统——不被执行、不被审计、不参与冲突、不被结局判定读取 |
| 出现 | L2 边距自写 → L5 删/留一拍（零数值、零提示、删时无抗议、**无愧疚机制**）→ 留存时：终局一句私语 "You kept my little rule. Thank you."、Ending 1 私人尾声 `# rule 0 (kept): thank you.`、`Rule Zero` 徽章（纪念品） |
| 禁令 | 任何文档/文案/视频**不得称其为"真结局"、隐藏结局或钥匙**；它不 gate 任何结局 |

## 7. 孤儿规则处置记录（v3.1 清理）

| 孤儿文本 | 曾出现于 | 处置 |
|---|---|---|
| "Never push after midnight"（被当作玩家早期规则引用，但任何一关都选不到） | REDESIGN_V3 §7.3 / STORYBOARD.html L4 格 / mockup-l4-v3.html / mockup-l4-conflict.html | **已全部移除/替换**：冲突屏左卡改为玩家实选卡 R1-D 的短面 "Ask me first"（按实际选择动态取卡）；REDESIGN §7.3 已回改并注明来源 |
| "Ship it by morning" | REDESIGN §7.3 右卡等 | **定性保留**：发布处境（期限），已在 §3 单列为环境文本，不得称规则 |
| "Two of them are load-bearing" 固定句（retype diff 句） | LEVELS v2 Act 2 / Results | **已随 retype 一并删除**：终局改预定义语义变体（§4.3)，结算句改为按补完分流的教训句 |

## 8. v3 短语卡面（表现层封面，≤6 词；语义以 §1–§2 全文为准）

| ID | 短面 | 状态 |
|---|---|---|
| R1-D | "Ask me first" | 已定（REDESIGN §7 样板屏） |
| M4-A | "One named exception" | 已定（REDESIGN §7) |
| M4-B | "Safety wins" | 已定（REDESIGN §7) |
| M4-C | "Newest wins" | 已定（REDESIGN §7) |
| M4-D | "No exceptions" | 已定（REDESIGN §7) |
| 其余各卡 | — | **待文案轮次**（见 V3_1_AMENDMENTS 剩余待决）；定版前画面一律用全文卡，不许临时编造短面 |
