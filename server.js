// ============================================================
// Fast Food Product Analytics — Local AI Recommendation Server
// ============================================================
require("dotenv").config();
const express = require("express");
const fetch = require("node-fetch");
const path = require("path");

const { products } = require("./data.js");

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(express.json());
app.use(express.static(__dirname));

// --- Helper: build a compact product catalogue string ---
function buildProductCatalogue() {
  return products
    .map((p) => {
      const tags = [];
      if (p.promotion) tags.push("促销中");
      if (p.isNew) tags.push("新品");
      return `[ID:${p.id}] ${p.brand} - ${p.name} | 类别:${p.category} | 价格:¥${p.price} | 热量:${p.calories}kcal | 蛋白质:${p.protein}g${tags.length ? " | " + tags.join(" ") : ""}`;
    })
    .join("\n");
}

const PRODUCT_CATALOGUE = buildProductCatalogue();

// --- POST /api/recommend ---
app.post("/api/recommend", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== "string" || question.trim().length === 0) {
      return res.status(400).json({ error: "请提供您的问题。" });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || apiKey === "your_api_key_here") {
      return res.status(500).json({
        error: "服务器未配置 DEEPSEEK_API_KEY。请在 .env 文件中设置有效的 API Key。",
      });
    }

    const systemPrompt = `你是一个亲切的快餐推荐朋友。你必须严格根据下面提供的商品目录来推荐，绝对不能编造、虚构或提及目录中不存在的商品。

商品目录如下（共 ${products.length} 款商品，涵盖 McDonald's / KFC / Burger King 三大品牌）：

${PRODUCT_CATALOGUE}

回答格式要求（非常重要，必须严格遵守）：
1. 只能推荐上述目录中存在的商品，绝不编造。
2. 用自然口语化的中文回答，像聊天助手一样轻松对话，不要写成正式报告。
3. 禁止使用任何 Markdown 格式符号，例如 **、#、-、* 以及编号列表等，输出纯文本即可。
4. 如果用户需求很明确（比如指定了具体品类、口味、品牌），推荐 1 到 2 款商品。
5. 如果用户需求比较宽泛（比如只说想吃汉堡但没具体要求），推荐 3 到 4 款商品。
6. 每款推荐商品必须包含：商品名、品牌、价格、热量、蛋白质，后面跟一句简短推荐理由。
7. 结尾必须加上这句话：如果你还有预算、品牌或热量要求，我可以继续帮你筛选。
8. 如果用户的需求确实无法匹配任何商品，诚实说明，不要编造。`;

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-v4-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question.trim() },
        ],
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "Unknown error");
      console.error("DeepSeek API error:", response.status, errText);
      return res.status(response.status).json({
        error: `DeepSeek API 请求失败 (${response.status})：${errText}`,
      });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "抱歉，AI 未返回有效回复。";

    return res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "服务器内部错误，请稍后重试。" });
  }
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`AI 推荐服务已启动 → http://localhost:${PORT}`);
  console.log(`商品目录已加载，共 ${products.length} 款商品。`);
});