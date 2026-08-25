import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Server-side Gemini AI Client initialization
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint for AI Route Optimization and Analysis
app.post("/api/optimize-route", async (req, res) => {
  try {
    const { startLocation, endLocation, stations, maxPerGroup, chainMode } = req.body;

    if (!stations || !Array.isArray(stations) || stations.length === 0) {
      return res.status(400).json({ error: "No stations provided" });
    }

    const ai = getGeminiClient();

    const prompt = `
你是一位專業的地理交通規劃與路徑最佳化專家（TSP 專家）。
使用者給了你 1 個起始位置、1 個結束位置與 ${stations.length} 個位於台灣台北市的 YouBike 站點名稱。

起始位置: "${startLocation || "未指定"}"
結束位置: "${endLocation || "未指定"}"
站點列表 (共 ${stations.length} 個):
${stations.map((s: string, idx: number) => `${idx + 1}. ${s}`).join("\n")}

目標：
1. 將這些站點根據「地理空間鄰近度」（如松山區、民生社區、饒河街/松山車站、南京復興/小巨蛋、敦化等分區），拆分為數個「最佳順序路徑群組」。
2. 限制：每個群組的「站點總數」絕對不能超過 ${maxPerGroup || 25} 個。
3. 每個群組內的站點必須照「最佳順序」（避免交叉重疊、繞遠路、回頭路）排序。
4. 起始位置會作為群組 1 的起點。每個群組的最後一個站點會自動作為下一個群組的起始站點，形成連貫路線。最後一個群組的終點連至結束位置 "${endLocation}"。

請回傳結構化的 JSON 資料，包含：
- summary: 對本次分組的整體講評與路徑策略說明（正體中文）。
- totalGroups: 總群組數
- groups: 陣列，每個元素包含：
  - groupIndex: 群組編號 (1-based)
  - title: 群組名稱/涵蓋區域（例如 "群組 1：南京復興與小巨蛋周邊"）
  - rationale: 該群組的地理劃分理由與騎乘建議
  - stationIndices: 原站點列表中站點的 0-based 索引號（依最佳訪問順序排列）
  - estimatedDistanceKm: 預估總騎乘公里數 (例如 3.5)
  - estimatedDurationMins: 預估騎乘時間（分鐘）

請以繁體中文回答，只輸出符合規範的 JSON 格式。
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            totalGroups: { type: Type.INTEGER },
            groups: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  groupIndex: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                  stationIndices: {
                    type: Type.ARRAY,
                    items: { type: Type.INTEGER },
                  },
                  estimatedDistanceKm: { type: Type.NUMBER },
                  estimatedDurationMins: { type: Type.INTEGER },
                },
                required: ["groupIndex", "title", "stationIndices"],
              },
            },
          },
          required: ["summary", "totalGroups", "groups"],
        },
      },
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);

    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("AI Route Optimization Error:", error);
    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to optimize route with Gemini AI",
    });
  }
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
