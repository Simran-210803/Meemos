// Google Gemini REST wrapper. The API key stays on the server.
export const aiEnabled = () => Boolean(process.env.GEMINI_API_KEY);

export class AiError extends Error {}

const model = () => process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
const endpoint = () => `https://generativelanguage.googleapis.com/v1beta/models/${model()}:generateContent`;

async function requestGemini(payload) {
  let response;
  try {
    response = await fetch(endpoint(), {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000),
    });
  } catch (e) {
    console.error('Gemini request failed:', e?.message);
    throw new AiError('unreachable');
  }
  if (!response.ok) {
    console.error('Gemini error', response.status, (await response.text()).slice(0, 400));
    throw new AiError('bad status');
  }
  return response.json();
}

/**
 * Uses Gemini function calling to force a structured response.
 * The caller validates the returned arguments before using them.
 */
export async function callTool({ system, prompt, name, description, schema, maxTokens = 900 }) {
  const data = await requestGemini({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    tools: [{
      functionDeclarations: [{
        name,
        description,
        parameters: schema,
      }],
    }],
    toolConfig: {
      functionCallingConfig: {
        mode: 'ANY',
        allowedFunctionNames: [name],
      },
    },
    generationConfig: { maxOutputTokens: maxTokens, temperature: 0.2 },
  });
  const parts = data?.candidates?.[0]?.content?.parts ?? [];
  const call = parts.find((part) => part.functionCall?.name === name);
  if (!call?.functionCall?.args) throw new AiError('no tool output');
  return call.functionCall.args;
}

export async function generateText({ system, prompt, maxTokens = 300 }) {
  const data = await requestGemini({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { maxOutputTokens: maxTokens, temperature: 0.3 },
  });
  const text = data?.candidates?.[0]?.content?.parts
    ?.filter((part) => typeof part.text === 'string')
    .map((part) => part.text)
    .join('')
    .trim();
  if (!text) throw new AiError('no text output');
  return text;
}
