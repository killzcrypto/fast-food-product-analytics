# Fast Food Product Analytics

一个快餐商品数据展示和 AI 推荐网站，做的目的是练习前端和后端开发，用来放在简历上。

项目展示了 McDonald's、KFC、Burger King 三个品牌的商品信息，包括价格、热量和蛋白质含量。数据是静态演示数据，不来自品牌官方，不代表真实价格。

## 主要功能

首页有品牌概览卡片、最近更新的新品展示、商品目录和图表分析。可以按品牌、品类和价格区间筛选商品。每个品牌有独立的详情页，支持查看全部商品或只看新品。

右下角有一个悬浮的 AI 助手按钮。点击或者拖动按钮后弹出聊天窗口，输入自己的需求，比如想吃什么口味、预算多少、想要高蛋白还是低热量，AI 会根据 data.js 里现有的商品数据推荐合适的餐品。

## 用到的技术

前端用的是 HTML、CSS 和原生 JavaScript，图表用了 Chart.js。后端用 Node.js 搭了一个 Express 服务，AI 接的是 DeepSeek 的 API，模型用的是 deepseek-v4-flash。API Key 通过 dotenv 从 .env 文件读取，不会写在前端代码里。

整个项目没有用前端框架，图表库是从 CDN 加载的。

## AI 推荐功能怎么用

AI 推荐需要一个本地的 Node.js 服务。

第一步，在项目目录下安装依赖。

npm install

第二步，创建 .env 文件，写入你的 DeepSeek API Key。

DEEPSEEK_API_KEY=你的真实key

第三步，启动服务。

npm start

然后浏览器访问 http://localhost:3000，点击右下角的 AI 按钮就可以用了。

如果只是想看看页面和数据，不需要 AI 功能的话，直接用浏览器打开 index.html 就行。

## 注意事项

.env 文件已经在 .gitignore 里排除了，不会上传到 GitHub。.env.example 是模板文件，可以上传，里面只写了 DEEPSEEK_API_KEY=your_api_key_here。真实的 API Key 只能放在本地的 .env 文件里。

这是一个学习和简历展示项目，所有商品数据都是静态演示用的，不涉及商业用途。AI 推荐只会根据 data.js 里的现有商品来推荐，不会编造不存在的商品。

## 后续计划

后面可能会把数据改成从数据库读取，或者加上用户登录和收藏功能。图表部分也需要接入真实的时间序列数据，目前只是占位。