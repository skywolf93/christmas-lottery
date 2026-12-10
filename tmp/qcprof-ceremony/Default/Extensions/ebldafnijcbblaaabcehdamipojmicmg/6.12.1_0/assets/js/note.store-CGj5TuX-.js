import{r as e}from"./rolldown-runtime-CMxvf4Kt.js";import{o as t}from"./types-BXjHEGEM.js";import{n}from"./vendor-vue-DWPVDMYX.js";import{n as r}from"./i18n-CqMyae0k.js";import{H as i}from"./chunk-KDXYF7ED-CvACHQI-.js";import{x as a}from"./utils-SxAO8-Zv.js";import{t as o}from"./isEqual-DFzuoP-H.js";import{c as s}from"./storage-C3C_939L.js";import{t as c}from"./widget.event-DOEqNLWd.js";import{c as l}from"./widget-modal-size-hiyFpk4r.js";var u={unknown:`--`};function d(){let e=r()===`en-US`;return{justNow:e?`Just now`:`刚刚`,minutesAgo:t=>e?`${t} min ago`:`${t}分钟前`,hoursAgo:t=>e?`${t} hr ago`:`${t}小时前`,daysAgo:t=>e?`${t} day${t>1?`s`:``} ago`:`${t}天前`}}function f(e){let t=d();if(!e||e===0)return u.unknown;let n=Date.now()-e;if(n<0)return t.justNow;let i=Math.floor(n/1e3),a=Math.floor(n/6e4),o=Math.floor(n/36e5),s=Math.floor(n/864e5);if(i<60)return t.justNow;if(a<60)return t.minutesAgo(a);if(o<24)return t.hoursAgo(o);if(s<7)return t.daysAgo(s);let c=r();return new Date(e).toLocaleString(c,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`})}var p=r()===`en-US`?[{id:`note-1`,isTop:!1,title:`Welcome to Notes`,desc:`A powerful Markdown note-taking tool with live preview, task lists, tables, formulas, and more.`,content:`## 👋 Welcome to Notes

This is a **WYSIWYG** Markdown editor that lets you focus on your content.

---

### ⚡ Quick Start

Type \`/\` on an empty line to open the **slash command menu**, quickly insert:

- Headings, quotes, code blocks
- Tables, task lists
- Formulas, diagrams

---

### ✅ Task List

*   [x] Learn to use slash commands
*   [ ] Try creating a table
*   [ ] Explore math formulas

---

### 📊 Tables

Type \`||\` + space to quickly create a table:

| Feature | Shortcut |
| :--- | :--- |
| Bold | \`Ctrl+B\` |
| Italic | \`Ctrl+I\` |
| Code | \`Ctrl+E\` |

---

### 🧮 Math Formulas

LaTeX syntax supported. Inline formula: $E = mc^2$

Formula block (type \`$$\` + space):

$$
\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}
$$

---

### 💻 Code Blocks

\`\`\`javascript
// Syntax highlighting supported
const greeting = 'Hello, World!'
console.log(greeting)
\`\`\`

> 💡 **Tip**: Press \`Mod+Enter\` in a code block to exit

---

### 🔗 More

- Type \`:emoji_name:\` to insert emojis :thumbsup:
- Copy & paste Markdown formatted content
- Upload images after logging in

Start capturing your ideas! ✨
`,updateTime:0,editTime:1658976274954},{id:`note-2`,isTop:!1,title:`My Reading Plan`,desc:`Monthly reading goals and progress tracking with book lists, notes, and mind maps.`,content:`## 📚 Monthly Reading Plan

> Read not to contradict and confute, nor to believe and take for granted... but to **weigh and consider**.
> — Francis Bacon

---

### 🎯 Monthly Goals

*   [x] Complete 2 technical books
*   [ ] Finish 1 humanities book
*   [ ] Write 1 book review per week
*   [ ] Organize Kindle highlights

---

### 📖 Reading List

| Title | Author | Status | Rating |
| :--- | :--- | :---: | :---: |
| Clean Code | Robert C. Martin | ✅ Done | ⭐⭐⭐⭐⭐ |
| Design Patterns | GoF | 📖 Reading | - |
| Sapiens | Yuval Noah Harari | 📋 To Read | - |

---

### 📝 Book Notes: Clean Code

#### Key Takeaways

1. **The Art of Naming**: Good names should be *self-explanatory*
2. **Function Design**: A function should do ~~one thing~~ **one thing**
3. **Comments**: The code itself is the best documentation

#### Code Example

\`\`\`python
# ❌ Poor naming
def calc(a, b):
    return a * b * 0.15

# ✅ Clear naming
def calculate_sales_tax(price, quantity):
    TAX_RATE = 0.15
    return price * quantity * TAX_RATE
\`\`\`

---

### 🧠 Knowledge Structure

\`\`\`mermaid
graph LR
    A[Programming] --> B[Design Principles]
    A --> C[Code Standards]
    B --> D[SOLID]
    B --> E[DRY]
    C --> F[Naming]
    C --> G[Formatting]
\`\`\`

---

### 📊 Reading Time Stats

Weekly reading hours:

| Mon | Tue | Wed | Thu | Fri | Sat | Sun |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1.5 | 0.5 | 2 | 1 | 0 | 3 | 2.5 |

Daily average: $\\frac{1.5+0.5+2+1+0+3+2.5}{7} \\approx 1.5$ hours :thumbsup:

---

### 💡 This Week's Learnings

- Understood the core of **Single Responsibility Principle**
- Learned to \`refactor\` instead of \`rewrite\`
- Discovered an amazing tech blogger :star:

> 💭 Next week: Start Chapter 3 of "Design Patterns"
`,updateTime:0,editTime:1659060190364}]:[{id:`note-1`,isTop:!1,title:`欢迎使用笔记`,desc:`这是一个强大的 Markdown 笔记工具，支持实时预览、任务清单、表格、公式等丰富功能。`,content:`## 👋 欢迎使用笔记组件

这是一个**所见即所得**的 Markdown 编辑器，让你专注于内容本身。

---

### ⚡ 快速开始

在空白行输入 \`/\` 即可唤出**斜线指令菜单**，快速插入：

- 标题、引用、代码块
- 表格、任务清单
- 公式、图表

---

### ✅ 待办清单

*   [x] 学会使用斜线指令
*   [ ] 尝试创建表格
*   [ ] 探索数学公式

---

### 📊 表格

输入 \`||\` + 空格 快速创建表格：

| 功能 | 快捷方式 |
| :--- | :--- |
| 粗体 | \`Ctrl+B\` |
| 斜体 | \`Ctrl+I\` |
| 代码 | \`Ctrl+E\` |

---

### 🧮 数学公式

支持 LaTeX 语法，行内公式：$E = mc^2$

公式块（输入 \`$$\` + 空格）：

$$
\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}
$$

---

### 💻 代码块

\`\`\`javascript
// 支持语法高亮
const greeting = 'Hello, World!'
console.log(greeting)
\`\`\`

> 💡 **提示**：在代码块中按 \`Mod+Enter\` 可退出编辑

---

### 🔗 更多

- 输入 \`:emoji_name:\` 插入 Emoji 表情 :thumbsup:
- 支持复制粘贴 Markdown 格式内容
- 登录后可上传图片

开始记录你的想法吧！ ✨
`,updateTime:0,editTime:1658976274954},{id:`note-3`,isTop:!1,title:`我的阅读计划`,desc:`本月阅读目标与进度追踪，包含书单、笔记和思维导图。`,content:`## 📚 本月阅读计划

> 读书不是为了雄辩和驳斥，也不是为了轻信和盲从，而是为了**思考和权衡**。
> —— 培根

---

### 🎯 本月目标

*   [x] 完成 2 本技术书籍
*   [ ] 完成 1 本人文社科
*   [ ] 每周输出 1 篇读书笔记
*   [ ] 整理 Kindle 标注

---

### 📖 阅读书单

| 书名 | 作者 | 状态 | 评分 |
| :--- | :--- | :---: | :---: |
| 代码整洁之道 | Robert C. Martin | ✅ 已读 | ⭐⭐⭐⭐⭐ |
| 设计模式 | GoF | 📖 在读 | - |
| 人类简史 | 尤瓦尔·赫拉利 | 📋 待读 | - |

---

### 📝 读书笔记：代码整洁之道

#### 核心观点

1. **命名的艺术**：好的命名应该是 *自解释* 的
2. **函数设计**：一个函数只做 ~~一件事~~ **一件事**
3. **注释原则**：代码本身就是最好的注释

#### 关键代码示例

\`\`\`python
# ❌ 糟糕的命名
def calc(a, b):
    return a * b * 0.15

# ✅ 清晰的命名
def calculate_sales_tax(price, quantity):
    TAX_RATE = 0.15
    return price * quantity * TAX_RATE
\`\`\`

---

### 🧠 知识结构

\`\`\`mermaid
graph LR
    A[编程思想] --> B[设计原则]
    A --> C[代码规范]
    B --> D[SOLID]
    B --> E[DRY]
    C --> F[命名]
    C --> G[格式]
\`\`\`

---

### 📊 阅读时间统计

本周阅读时长（小时）：

| 周一 | 周二 | 周三 | 周四 | 周五 | 周六 | 周日 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1.5 | 0.5 | 2 | 1 | 0 | 3 | 2.5 |

平均每日：$\\frac{1.5+0.5+2+1+0+3+2.5}{7} \\approx 1.5$ 小时 :thumbsup:

---

### 💡 本周收获

- 理解了 **单一职责原则** 的核心含义
- 学会用 \`重构\` 代替 \`重写\`
- 发现了一个宝藏博主 :star:

> 💭 下周计划：开始阅读《设计模式》第三章
`,updateTime:0,editTime:1659060190364}],m={card:{title:`widgetNote.card.title`,myNotes:`widgetNote.card.myNotes`,empty:`widgetNote.card.empty`,all:`widgetNote.card.all`,countUnit:`widgetNote.card.countUnit`},modal:{title:`widgetNote.modal.title`,searchPlaceholder:`widgetNote.modal.searchPlaceholder`,pinned:`widgetNote.modal.pinned`,all:`widgetNote.modal.all`,recent:`widgetNote.modal.recent`,import:`widgetNote.modal.import`,noSearchResult:`widgetNote.modal.noSearchResult`,empty:`widgetNote.modal.empty`,createFirstNote:`widgetNote.modal.createFirstNote`,newNote:`widgetNote.modal.newNote`,export:`widgetNote.modal.export`,exportMarkdown:`widgetNote.modal.exportMarkdown`,importMarkdown:`widgetNote.modal.importMarkdown`,moreActions:`widgetNote.modal.moreActions`,titlePlaceholder:`widgetNote.modal.titlePlaceholder`,untitled:`widgetNote.modal.untitled`,unpin:`widgetNote.modal.unpin`,pin:`widgetNote.modal.pin`,delete:`widgetNote.modal.delete`,reminder:`widgetNote.modal.reminder`,deleteConfirmPrefix:`widgetNote.modal.deleteConfirmPrefix`}};function h(e){return{title:e(m.card.title),myNotes:e(m.card.myNotes),empty:e(m.card.empty),all:e(m.card.all),countUnit:e(m.card.countUnit)}}function g(e){return{title:e(m.modal.title),searchPlaceholder:e(m.modal.searchPlaceholder),pinned:e(m.modal.pinned),all:e(m.modal.all),recent:e(m.modal.recent),import:e(m.modal.import),noSearchResult:e(m.modal.noSearchResult),empty:e(m.modal.empty),createFirstNote:e(m.modal.createFirstNote),newNote:e(m.modal.newNote),export:e(m.modal.export),exportMarkdown:e(m.modal.exportMarkdown),importMarkdown:e(m.modal.importMarkdown),moreActions:e(m.modal.moreActions),titlePlaceholder:e(m.modal.titlePlaceholder),untitled:e(m.modal.untitled),unpin:e(m.modal.unpin),pin:e(m.modal.pin),delete:e(m.modal.delete),reminder:e(m.modal.reminder),deleteConfirmPrefix:e(m.modal.deleteConfirmPrefix)}}function _(e){return e(m.modal.newNote)}function v(e,t){return`${t(m.modal.deleteConfirmPrefix)}<span class="text-color-t2">${e}</span>`}var y=e({useNoteStore:()=>C}),b=()=>globalThis.i18n||(e=>e),x=[`rgba(123, 104, 238, 1)`,`rgba(152, 216, 93, 1)`,`rgba(255, 151, 101, 1)`],S=4,C=n(t.note,{syncStorage:{watch:[`notes`,`_syncMeta.tombstones`,`containerRect`],transformRestore:e=>({...e,...i(e)})},syncCloud:{watch:[`notes`,`_syncMeta.tombstones`],transformRestore:e=>({...e,...i(e)})},state:()=>({modalShow:!1,sidebarCollapsed:!1,searchValue:``,containerRect:l(s.note),notes:p,_syncMeta:{tombstones:[]},activeId:``,draft:{title:``,content:``,desc:``},isDirty:!1,trigger:0}),getters:{activeItem(){if(this.activeId)return this.notes.find(e=>e.id===this.activeId)},sortedNotes(){return[...this.notes].sort((e,t)=>Number(t.isTop)-Number(e.isTop)||(t.editTime||t.updateTime)-(e.editTime||e.updateTime))},sidebarList(){let e=this.searchValue.toLowerCase().trim(),t=this.sortedNotes;return e&&(t=t.filter(t=>t.title.toLowerCase().includes(e)||t.content.toLowerCase().includes(e))),t.map(e=>({...e,timeStr:f(e.editTime||e.updateTime)}))},homeList(){return this.sortedNotes.slice(0,S).map((e,t)=>({...e,color:x[t%x.length],timeStr:f(e.editTime||e.updateTime)}))},noteCount(){return this.notes.length},selectedIndex(){return this.activeId?this.sidebarList.findIndex(e=>e.id===this.activeId):-1}},actions:{refreshView(){this.trigger=Date.now()},setModal(e){c.setStatus(s.note,e),this.modalShow=e,e&&!this.activeId&&this.notes.length>0&&this.setActive(this.notes[0].id)},setSidebarCollapsed(e){this.sidebarCollapsed=e},toggleSidebar(){this.sidebarCollapsed=!this.sidebarCollapsed},setSearchValue(e){this.searchValue=e,this.validateSelection()},setContainerRect(e){this.containerRect=e},setActive(e){if(this.flushDraft(),typeof e==`number`){let t=this.sidebarList,n=t.length;n===0?this.activeId=``:e<0?this.activeId=t[0].id:e>=n?this.activeId=t[n-1].id:this.activeId=t[e].id}else this.notes.some(t=>t.id===e)?this.activeId=e:this.sidebarList.length>0?this.activeId=this.sidebarList[0].id:this.activeId=``;this.syncDraftFromActive()},validateSelection(){if(!this.activeId){this.sidebarList.length>0&&this.setActive(0);return}this.sidebarList.some(e=>e.id===this.activeId)||(this.sidebarList.length>0?this.setActive(0):this.activeId=``)},syncDraftFromActive(){let e=this.activeItem;e?this.draft={title:e.title,content:e.content,desc:e.desc}:this.draft={title:``,content:``,desc:``},this.isDirty=!1},updateDraft(e,t){this.draft[e]=t,this.isDirty=!0},flushDraft(){if(!this.isDirty||!this.activeId)return;let e=this.notes.findIndex(e=>e.id===this.activeId);if(e===-1)return;let t=Date.now(),n=this.notes[e];if(n.title===this.draft.title&&n.content===this.draft.content&&n.desc===this.draft.desc){this.isDirty=!1;return}Object.assign(this.notes[e],{title:this.draft.title,content:this.draft.content,desc:this.draft.desc,updateTime:t,editTime:t}),this.notes=[...this.notes],this.isDirty=!1},saveNote(e){let t=Date.now(),n=0;if(e.id){if(n=this.notes.findIndex(({id:t})=>t===e.id),n===-1)return-1;if(o(this.notes[n],e))return n;Object.assign(this.notes[n],{...e,updateTime:t,editTime:t})}else{n=this.notes.length,this.notes.some((e,t)=>{if(!e.isTop)return n=t,!0});let r={...e,id:a(`note-`),updateTime:t,editTime:t};this.notes.splice(n,0,r)}return this.notes=[...this.notes],n},createNote(e=_(b())){let t=this.saveNote({title:e,content:``,desc:``,isTop:!1});return t>=0&&this.notes[t]&&this.setActive(this.notes[t].id),t},deleteNote(e){let t=this.notes.findIndex(({id:t})=>t===e);t!==-1&&(this._syncMeta.tombstones=[...this._syncMeta.tombstones.filter(t=>t.id!==e),{id:e,deletedAt:Date.now()}],this.notes.splice(t,1),this.notes.length===0?this.saveNote({title:_(b()),content:``,desc:``,isTop:!1}):this.notes=[...this.notes],this.validateSelection())},setTop(e){let t=this.notes.findIndex(({id:t})=>t===e);if(t===-1)return;let[n]=this.notes.splice(t,1);if(n.isTop){let e=this.notes.findIndex(e=>!e.isTop);e===-1&&(e=this.notes.length),this.notes.splice(e,0,{...n,isTop:!1,updateTime:Date.now()})}else this.notes.splice(0,0,{...n,isTop:!0,updateTime:Date.now()});this.notes=[...this.notes]}}});export{h as a,v as i,C as n,_ as o,m as r,g as s,y as t};