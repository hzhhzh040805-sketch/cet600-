---
name: CET-600+
description: "把 550→600 拆成每日可校准训练的个人六级工作站"
colors:
  ground: "#edf2ee"
  paper: "#f9fbf9"
  paper-strong: "#ffffff"
  ink: "#19231e"
  muted: "#657269"
  faint: "#55635a"
  line: "#d6ddd8"
  line-strong: "#bac5be"
  moss: "#456354"
  moss-soft: "#dfe9e2"
  iris: "#505bb5"
  iris-soft: "#e5e7f7"
  teal: "#317b75"
  teal-soft: "#d8eeea"
  amber: "#a56928"
  amber-soft: "#f3e6ce"
  coral: "#9d463d"
  coral-soft: "#f5dfdb"
  sync-green: "#5a9a70"
  dark-ground: "#111814"
  dark-paper: "#18211c"
  dark-paper-strong: "#1e2923"
  dark-ink: "#edf5f0"
  dark-muted: "#aab9af"
  dark-faint: "#829187"
  dark-line: "#314039"
  dark-line-strong: "#46574e"
  dark-moss: "#9bc2ab"
  dark-moss-soft: "#26392f"
  dark-iris: "#aab2ff"
  dark-iris-soft: "#2c3156"
  dark-teal: "#7ec9bf"
  dark-teal-soft: "#183d38"
  dark-amber: "#efb96f"
  dark-amber-soft: "#47331d"
  dark-coral: "#ef9b90"
  dark-coral-soft: "#4a2925"
  icon-ink: "#17231d"
  icon-paper: "#f6f8f5"
  icon-iris: "#7480dc"
  icon-coral: "#d76f61"
typography:
  display:
    fontFamily: '"ZCOOL QingKe HuangYou", "Noto Sans SC Variable", sans-serif'
    fontSize: "clamp(2.8rem, 5vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  headline:
    fontFamily: '"Noto Sans SC Variable", "Bricolage Grotesque Variable", sans-serif'
    fontSize: "clamp(2.2rem, 4vw, 4.6rem)"
    fontWeight: 680
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Noto Sans SC Variable", "Bricolage Grotesque Variable", sans-serif'
    fontSize: "1.42rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Noto Sans SC Variable", "Bricolage Grotesque Variable", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: '"Noto Sans SC Variable", "Bricolage Grotesque Variable", sans-serif'
    fontSize: "0.72rem"
    fontWeight: 650
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  progress: "5px"
  tag: "8px"
  filter: "9px"
  choice: "10px"
  control: "11px"
  subsurface: "12px"
  brand: "13px"
  dock: "15px"
  panel: "16px"
  toggle: "20px"
  nav-leaf: "12px 0 0 12px"
  round: "50%"
spacing:
  hairline: "4px"
  compact: "5px"
  small: "8px"
  control: "12px"
  content: "18px"
  section: "24px"
  panel: "28px"
  wide: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
  button-start-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    width: "78px"
    height: "44px"
  button-start-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: "44px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.filter}"
    padding: "0 11px"
  nav-active:
    backgroundColor: "{colors.paper-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.nav-leaf}"
    padding: "0 13px"
  nav-mobile-active:
    backgroundColor: "transparent"
    textColor: "{colors.iris}"
    typography: "{typography.label}"
  tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "10px 8px"
  filter-active:
    backgroundColor: "{colors.paper-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.filter}"
    padding: "0 14px"
  chip-iris:
    backgroundColor: "{colors.iris-soft}"
    textColor: "{colors.iris}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "6px 9px"
  card-route:
    backgroundColor: "{colors.paper-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px 30px 18px"
  card-calibration:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "26px"
---

# Design System: CET-600+

## Overview

**Creative North Star: "备考校准手册"**

CET-600+ 把备考工作站做成一本持续被训练证据修订的校准手册：冷调纸面承载每日路线和长内容，细规则线组织节奏，页签、编号和进度轨负责定位。留白宽松但信息不松散；每块内容都服务于“今天做什么、证据说明什么、下一步怎么走”。

视觉层级由“浅纸面工作区”与“深墨色证据区”构成。鸢尾蓝只在当前状态、关键进度和校准标记上发声；苔绿、青绿、琥珀和珊瑚以低饱和浅底区分训练类型与反馈。深色模式不是另做一套风格，而是让同一组语义变量整体换页，保留结构、对比关系和克制感。

**Key Characteristics:**

- 冷调纸面、细线分隔与充足留白构成连续手册感。
- 深墨色数据卡只用于校准、预测和进行中的专注状态。
- 鸢尾蓝是稀有的定位色，模块色只做小面积分类与反馈。
- 中文信息由 Noto Sans SC 承载，展示标题由 ZCOOL QingKe HuangYou 提供手册封面感，数字与品牌细节使用 Bricolage Grotesque。
- 桌面侧栏与移动底栏保持同一信息架构，移动端重新编排而非等比缩小。

## Colors

色彩像冷白纸、墨色字与少量校准笔迹：主界面安静，状态颜色清楚但从不喧闹。

### Primary

- **校准鸢尾**（#505bb5；深色映射 #aab2ff）：用于活动导航图标、进度轨、焦点环、展示标题中的关键短语和当前选项边界。
- **鸢尾雾面**（#e5e7f7；深色映射 #2c3156）：承载鸢尾状态的浅色底，不作为大面积页面背景。

### Secondary

- **手册苔绿**（#456354；深色映射 #9bc2ab）：用于阅读类模块、完成状态、可信操作和部分进展图形。
- **苔绿纸签**（#dfe9e2；深色映射 #26392f）：用于完成状态、标签和本地优先提示的底色。

### Tertiary

- **听力青绿**（#317b75；深色映射 #7ec9bf）与其浅底（#d8eeea；深色映射 #183d38）：标识听力模块。
- **提醒琥珀**（#a56928；深色映射 #efb96f）与其浅底（#f3e6ce；深色映射 #47331d）：标识翻译等提醒型模块。
- **误差珊瑚**（#9d463d；深色映射 #ef9b90）与其浅底（#f5dfdb；深色映射 #4a2925）：标识错误、未读数量和校准当前位置。
- **本地同步绿**（#5a9a70）：仅用于设备保存状态的小型信号点。
- **安装图标色组**：应用图标单独使用墨绿（#17231d）、纸白（#f6f8f5）、亮鸢尾（#7480dc）与亮珊瑚（#d76f61），不替代界面语义变量。

### Neutral

- **冷调底纸**（#edf2ee；深色映射 #111814）：应用背景与页面连续底色。
- **柔白纸面**（#f9fbf9；深色映射 #18211c）：次级控件、输入和柔和表面。
- **强白纸面**（#ffffff；深色映射 #1e2923）：路线、训练卡和设置分区等主工作面。
- **主墨色**（#19231e；深色映射 #edf5f0）：正文、主操作和反相数据卡。
- **次墨色**（#657269；深色映射 #aab9af）与**淡墨色**（#55635a；深色映射 #829187）：说明文字、元数据和低优先级标签；高对比模式下均映射到主墨色。
- **纸缝线**（#d6ddd8；深色映射 #314039）与**强调线**（#bac5be；深色映射 #46574e）：列表分隔、输入边界、页签轮廓和轴线；高对比模式把普通纸缝线提升为强调线。

### Named Rules

**The Rare Calibration Mark Rule.** 鸢尾蓝只标记“当前、进度或需要注意的证据”，不能变成大面积装饰底色。

**The Paper-and-Ink Rule.** 默认内容在浅纸面上阅读；只有证据密集、校准性强或正在进行的状态才使用墨色反相表面。

## Typography

**Display Font:** ZCOOL QingKe HuangYou（回退到 Noto Sans SC Variable、sans-serif）  
**Body Font:** Noto Sans SC Variable（回退到 Bricolage Grotesque Variable、sans-serif）  
**Label/Numeric Font:** Bricolage Grotesque Variable（品牌标记、日期索引和部分数据细节）

**Character:** 展示字像手册封面的题签，正文则保持现代、安静和高可读性。数字采用紧凑字距与 tabular numerals，令倒计时、分数和训练时长像可核对的校准记录。

### Hierarchy

- **Display**（400，clamp(2.8rem, 5vw, 5.6rem)，0.98）：只用于“今日”首屏主张；移动端改为 clamp(2.65rem, 13vw, 4.4rem)，430px 以下固定为 2.6rem。
- **Headline**（680，clamp(2.2rem, 4vw, 4.6rem)，1.02）：用于训练、错题、进展和我的页面标题；760px 以下固定为 2.45rem。
- **Title**（约 700，1.42rem，约 1.2）：用于路线和校准卡等主要分区标题；其他局部标题按内容密度在 1.05–1.4rem 范围内。
- **Body**（400，1rem，1.7）：用于首屏说明；阅读正文使用不超过 70ch 的行长和 1.85 行高，说明性段落常缩至 0.72–0.85rem。
- **Label**（约 650，0.72rem，约 1.4）：用于按钮、状态、元数据与导航；证据眉题可缩至 0.64rem，并使用 0.08–0.12em 字距。

### Named Rules

**The One Display Voice Rule.** ZCOOL QingKe HuangYou 只出现在“今日”展示标题；其余页面标题、正文和控件都回到 Noto Sans SC。

**The Auditable Number Rule.** 分数、时长、计数、日期和进度值优先使用 tabular numerals，并通过大小和位置建立层级，不依赖炫彩强调。

## Layout

桌面应用壳采用固定侧栏加弹性工作区：侧栏宽 176px，顶部栏高 72px，页面内容最大宽度 1440px，左右内边距为 clamp(28px, 4vw, 62px)，底部保留 90px。今日页先放置展开的主张区，再以 `minmax(0, 1fr) 304px` 和 22px 间距并排今日路线与校准卡；路线是视觉主列，校准卡是窄而深的证据列。

空间节奏主要使用 8px、12px、18px、24px、28px 和 44px。工作卡常用 24–30px 内边距，列表以 1px 规则线和 66–83px 行高组织，互动目标通常不小于 42–44px。长阅读正文限制在 70ch，避免宽屏上形成无法追踪的长行。

在 1050px 以下，侧栏收为 86px 图标栏，今日校准列收为 270px，双栏编辑与选择训练改为单列。在 760px 以下，侧栏完全替换为带安全区的 64px 固定底栏；页面内边距改为 24px 18px 48px，今日双栏、进展双栏和训练双栏依次纵向堆叠，模块标签可横向滚动。430px 以下隐藏日期索引并进一步压缩专注计时器的信息列。

**The Route-First Rule.** 第一工作列必须优先容纳当前训练动作；证据、预测和辅助说明只能占据次列或后续纵向区块。

**The Reflow, Not Shrink Rule.** 移动端通过换栏、固定底部导航和隐藏非关键元信息重排任务，不把桌面网格等比缩小。

## Elevation & Depth

系统以色调分层和细规则线为主、阴影为辅。浅色主题的标准表面阴影是 `0 12px 34px rgba(34, 54, 43, 0.09)`，仅用于路线、题面、词卡和编辑器等需要从底纸上被拿起的核心工作面；深色主题映射为 `0 16px 40px rgba(0, 0, 0, 0.24)`。普通设置区、进展卡和列表保持无阴影，以背景差和边线组织深度。

### Shadow Vocabulary

- **工作纸张**（`0 12px 34px rgba(34, 54, 43, 0.09)`）：浅色主题的路线、题面、词卡和编辑器。
- **深色工作纸张**（`0 16px 40px rgba(0, 0, 0, 0.24)`）：深色主题对同一语义阴影的映射。
- **活动页签**（`-5px 6px 18px rgba(32, 52, 41, 0.05)`）：桌面侧栏当前项的轻微抬升。
- **键盘焦点**（`0 0 0 3px var(--paper), 0 0 0 5px var(--iris)`）：所有按钮、链接与字段的双层焦点环。
- **专注浮条**（`0 18px 50px rgba(16, 29, 22, 0.28)`）：进行中的计时器浮于页面与移动底栏之上。
- **导入抽屉**（`0 22px 70px rgba(14, 26, 19, 0.3)`）：固定式导入确认面板的最高层级。

### Named Rules

**The Line-Before-Shadow Rule.** 先用纸面色差和 1px 规则线建立层级；只有核心工作面、浮动状态和最高层确认面板才使用阴影。

## Shapes

整体形态由柔和圆角纸张与精确规则线组成。主卡和面板统一使用 16px 圆角；输入、主按钮和任务启动按钮使用 9–11px 圆角；标签使用 8px；圆形只用于图标按钮、状态点、开关和校准节点。桌面当前导航项使用左侧圆角、右侧敞开的 `12px 0 0 12px`，像从侧栏伸入工作区的页签。

边界保持 1px、低对比且有功能：分隔列表、限定输入、描出未选状态。进度线通常只有 2–3px，状态节点通过小圆点而不是厚重图形表达。内容面板允许裁切内部进度、页签或数据轨，但正文区域不使用装饰性异形裁切。

**The Soft Sheet, Precise Mark Rule.** 大表面可以柔和圆润，状态线、进度轨和边界必须纤细而精确。

## Components

组件像手册上的页签、纸签和校准标记：触控面明确，装饰克制，状态靠语义色和边界变化表达。

### Buttons

- **Shape:** 通用主按钮与描边按钮为柔和矩形（11px 圆角），最小高度 42px，水平内边距 16px；任务启动按钮高度 44px。
- **Primary:** 主墨色背景、柔白文字与同色边界；任务列表首项使用 78px 宽的“开始 + 播放”按钮，其余任务使用 44px 方形描边播放按钮。
- **Hover / Focus:** 通用按钮没有额外装饰性 hover；所有按钮共享双层键盘焦点环。禁用态保持原结构并降至 0.48 不透明度。
- **Secondary / Ghost:** 描边按钮使用柔白纸面与强调线；文本操作无边框、无底色，只在已实现的场景由次墨色变为主墨色。

### Chips

- **Style:** 模块纸签使用 6px 9px 内边距、8px 圆角、约 0.65rem 字号；前景与浅底成对使用鸢尾、青绿、苔绿、琥珀或珊瑚。
- **State:** 筛选芯片高 36px、9px 圆角；未选为透明次墨色，选中后切换为强白纸面与主墨色。分段控件在柔白纸槽中用反相墨色块表示活动项。

### Cards / Containers

- **Corner Style:** 主工作卡和深色证据卡统一使用 16px 圆角。
- **Background:** 路线、题面、词卡和设置分区使用强白纸面；校准卡与证据横幅使用主墨色反相；次级提示可使用柔白纸面或语义浅底。
- **Shadow Strategy:** 只有需要从底纸上抬起的工作面使用标准表面阴影；普通统计与设置分区保持平面。
- **Border:** 卡片自身多无外边框，内部使用纸缝线和强调线分隔标题、列表与统计单元。
- **Internal Padding:** 主面板通常为 24–30px；今日路线在桌面为 28px 30px 18px，校准卡为 26px，移动端分别收为 22px 18px 14px 和 26px。

### Inputs / Fields

- **Style:** 文本输入与选择框使用柔白纸面、1px 强调线、9px 圆角、最小高度 39px、水平内边距 11px；写作文本域使用 12px 圆角、18px 内边距和 1.75 行高。
- **Focus:** 继承全局双层焦点环；文本域插入光标使用校准鸢尾。
- **Error / Disabled:** 当前实现不为普通字段定义独立错误皮肤；禁用按钮统一降为 0.48 不透明度。复选开关选中后切换到苔绿边界、苔绿浅底和苔绿圆点。

### Navigation

桌面主导航位于 176px 侧栏内，项目高至少 47px，未选使用次墨色；hover 使用柔白纸面，活动项使用强白纸面、规则线、轻阴影和鸢尾图标。1050px 以下隐藏文案并收为 86px 图标栏。760px 以下改为五等分固定底栏，带半透明柔白纸面与 14px 背景模糊；活动图标和文字使用鸢尾色。

### Calibration Panel

校准卡是系统的签名组件：16px 圆角墨色反相面板，内部以 3px 纵向轨、鸢尾进度、珊瑚当前位置和白色目标数字表达 425→550→600 的证据关系。它必须同时附带证据说明，不能只展示一个看似精确的分数。

### Task Route

今日路线使用有序列表而不是同尺寸指标卡。每行由 44px 勾选目标、34–39px 模块图标、标题/来源说明和 44px 启动动作构成；完成态使用苔绿勾选、降低内容不透明度并给标题加删除线，专注态只在该行铺一层半透明鸢尾浅底。

## Do's and Don'ts

### Do:

- **Do** 保持“冷调底纸 + 强白工作面 + 墨色证据卡”的三层关系，让训练动作始终比数据摘要更先被看见。
- **Do** 把鸢尾色留给活动状态、进度、焦点与校准标记，并让模块色保持小面积、成对前景/浅底使用。
- **Do** 保留 42–44px 的主要交互目标、清晰焦点环，以及深色、高对比、大字号和减少动画模式的语义映射。
- **Do** 在 760px 以下切换为固定底栏和纵向内容流，并为底栏、专注浮条与安全区预留空间。
- **Do** 让预测、分数与图表同时携带依据、门槛或不确定性说明。

### Don't:

- **Don't** 把页面拆成一组同尺寸、同权重的通用仪表盘卡片；路线、证据与练习必须有明确主次。
- **Don't** 大面积铺设鸢尾或多色装饰渐变；现有珊瑚到鸢尾渐变只服务于分数缺口轴。
- **Don't** 给每个平面容器都加阴影；列表、设置区和统计账本优先使用纸面色差与 1px 规则线。
- **Don't** 把 ZCOOL QingKe HuangYou 扩展到正文、按钮或所有页面标题；它只承担“今日”封面式展示语句。
- **Don't** 用游戏化奖励、炫彩噪声或羞辱性提醒替代诚实、克制、可解释的数据反馈。
