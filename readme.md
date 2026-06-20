# Fast Food Product Analytics (FFPA)

> 快餐商品数据分析平台 — 纯前端数据看板

一个简洁高级的快餐商品数据分析网站，聚焦 **McDonald's、KFC、Burger King** 三大品牌的商品结构、价格、热量、蛋白质及促销策略分析。采用国外杂志风 + 数据看板的设计美学。

---

## 功能

- **品牌概览卡片** — 一键查看每个品牌的商品数、均价和覆盖品类
- **商品目录** — 24 件示例商品，展示名称、品牌、品类、价格、热量、蛋白质、促销状态
- **多维筛选** — 按品牌、品类、价格区间实时过滤商品卡片
- **新品追踪模块** — 首页展示最近更新的 6 件新品，商品卡片显示 **New** 标签、上架日期及最后更新时间
- **品牌详情页** — 每个品牌独立页面（mcdonalds.html / kfc.html / burgerking.html），支持 **All Products / New Products Only** 切换筛选
- **图表分析**
  - 商品品类分布（甜甜圈图）
  - 各品牌平均价格（柱状图）
  - 各品类平均热量（横向条形图）
- **响应式布局** — 适配桌面、平板、手机三端

> ⚠️ **当前所有新品数据均为演示数据**，`isNew`、`releaseDate`、`sourceUrl`、`lastUpdated` 等字段均为静态占位值，不代表真实的上架时间或官方数据。

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 结构 | HTML5 |
| 样式 | CSS3（CSS Custom Properties / Grid / Flexbox） |
| 逻辑 | Vanilla JavaScript（ES6+） |
| 图表 | [Chart.js](https://www.chartjs.org/) 4.x（CDN 引入） |
| 数据 | 静态 Mock 数据集（`data.js`） |

**零依赖 · 零后端 · 零框架 · 零 API Key**

---

## 快速开始

1. 克隆或下载本项目
2. 用 VS Code 打开项目文件夹
3. 右键 `index.html` → **Open with Live Server**（需要安装 Live Server 插件）
4. 浏览器自动打开，即可查看完整数据看板

> 也可以直接双击 `index.html` 用浏览器打开（无需 Live Server，图表同样可用）。

---

## 项目结构

```
website/
├── index.html          # 首页（Hero、品牌概览、最新更新、商品目录、图表）
├── mcdonalds.html      # McDonald's 品牌详情页
├── kfc.html            # KFC 品牌详情页
├── burgerking.html     # Burger King 品牌详情页
├── style.css           # 全站样式（杂志风 + 数据看板）
├── script.js           # 首页渲染逻辑、筛选功能、Chart.js 图表
├── brand-page.js       # 品牌详情页共享脚本（新品筛选、商品列表）
├── data.js             # 24 条示例快餐商品数据（含新品字段）
└── README.md           # 项目说明文档
```

---

## 新品追踪模块说明

**当前为前端展示与字段预留阶段，未接入任何爬虫或 API。**

### 数据字段

每个商品新增以下字段（见 `data.js`）：

| 字段 | 类型 | 说明 |
|------|------|------|
| `isNew` | Boolean | 是否新品 |
| `releaseDate` | String | 上架日期（如 `"2025-06-15"`） |
| `sourceUrl` | String | 数据来源链接（当前为 `"#"` 占位） |
| `lastUpdated` | String | 最后更新时间（如 `"2025-06-20"`） |

### 功能表现

- **首页 "Latest Product Updates"** 模块：自动展示 `releaseDate` 最新的 6 件商品，每张卡片含 New 徽标、品牌、品类、上架日期及"查看品牌页"按钮
- **商品卡片**：若 `isNew === true`，卡片标题旁显示 **New** 标签，底部显示上架日期和更新时间
- **品牌详情页**：筛选区新增 **All Products / New Products Only** 下拉切换，选择 New Products Only 时仅展示该品牌新品

---

## 后续可升级方向

### 数据源升级

- **手动维护** — 直接在 `data.js` 中更新新品数据
- **第三方数据源** — 对接公开数据集或第三方 API
- **官方接口** — 接入品牌官方商品 API（如有开放）
- **合规爬虫** — 使用 Python 爬虫定期抓取公开的商品页面信息（需遵守 robots.txt 及相关法规）

### 自动化方案

- **Python 爬虫 + 定时任务** — 使用 Scrapy / BeautifulSoup 抓取商品信息，通过 GitHub Actions 或 Cron 定时更新
- **Supabase / Airtable 数据库** — 将数据存储在在线数据库中，前端通过 API 动态获取，实现自动追踪新品
- **数据对比** — 增加版本 diff 功能，自动高亮价格变动、新品上架、商品下架

### 功能扩展

- **接入真实 API** — 替换 `data.js` 为后端 REST / GraphQL 接口
- **价格趋势图** — 增加时间维度，展示各商品历史价格走势
- **搜索功能** — 增加商品名称模糊搜索框
- **收藏 / 对比** — 允许用户收藏商品进行横向对比
- **深色模式** — 增加 Dark Mode 切换
- **多语言** — i18n 国际化（中 / 英）
- **数据导出** — 导出筛选结果为 CSV / PDF
- **部署 Cloudflare Pages** — 直接关联 GitHub 仓库一键部署
- **营养成分详情** — 增加脂肪、碳水、钠含量等完整营养信息
- **用户评论分析** — 接入社交媒体评论数据做舆情分析

---

## License

MIT — 仅供学习与演示使用。