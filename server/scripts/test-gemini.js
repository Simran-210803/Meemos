import "dotenv/config";

const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

if (!key) {
  console.error("FAILED: GEMINI_API_KEY is missing from server/.env");
  process.exit(1);
}

try {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Reply with exactly: StageLink AI is working!",
              },
            ],
          },
        ],
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("GEMINI FAILED:", response.status);
    console.error(data.error?.message || data);
    process.exit(1);
  }

  console.log("SUCCESS! Gemini is connected.");
  console.log(data.candidates?.[0]?.content?.parts?.[0]?.text);
} catch (error) {
  console.error("CONNECTION ERROR:", error.message);
  process.exit(1);
}
