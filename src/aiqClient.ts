import * as https from 'https';
import * as http from 'http';

const BASE_URL = process.env.AIQ_BASE_URL || 'https://app.aiquinta.ai';
const API_KEY = process.env.AIQ_API_KEY || '';
const AGENT_ID = process.env.AIQ_AGENT_ID || '';

function parseUrl(url: string): { protocol: string; hostname: string; port: number; path: string } {
  const parsed = new URL(url);
  return {
    protocol: parsed.protocol,
    hostname: parsed.hostname,
    port: parseInt(parsed.port) || (parsed.protocol === 'https:' ? 443 : 80),
    path: parsed.pathname + parsed.search,
  };
}

async function httpRequest(options: http.RequestOptions, body?: string): Promise<{ status: number; data: string }> {
  return new Promise((resolve, reject) => {
    const lib = options.protocol === 'https:' ? https : http;
    const req = lib.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode ?? 0, data }));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

// Create a new thread and return thread_id
export async function createThread(): Promise<string> {
  const url = parseUrl(`${BASE_URL}/api/sdk/v1/threads`);
  const body = JSON.stringify({ agentId: AGENT_ID });

  const { status, data } = await httpRequest(
    {
      ...url,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'x-api-key': API_KEY,
      },
    },
    body
  );

  if (status !== 200 && status !== 201) throw new Error(`Create thread failed: ${status} ${data}`);
  const json = JSON.parse(data);
  return json.id;
}

// Send message and receive SSE stream, return final text reply
export async function sendMessage(message: string, threadId?: string): Promise<{ reply: string; threadId: string }> {
  const resolvedThreadId = threadId || (await createThread());
  const url = parseUrl(`${BASE_URL}/api/sdk/v1/chat`);
  const body = JSON.stringify({
    agentId: AGENT_ID,
    threadId: resolvedThreadId,
    content: [{ type: 'text', text: message }],
  });

  return new Promise((resolve, reject) => {
    const lib = url.protocol === 'https:' ? https : http;
    const req = lib.request(
      {
        ...url,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
          'x-api-key': API_KEY,
          Accept: 'text/event-stream',
        },
      },
      (res) => {
        let textBuffer = '';
        let rawBuffer = '';

        res.on('data', (chunk: Buffer) => {
          rawBuffer += chunk.toString();
          // Process complete SSE events (separated by \n\n)
          const parts = rawBuffer.split('\n\n');
          // Keep the last incomplete part in buffer
          rawBuffer = parts.pop() ?? '';

          for (const part of parts) {
            for (const line of part.split('\n')) {
              if (!line.startsWith('data: ')) continue;
              try {
                const payload = JSON.parse(line.slice(6));
                const content = payload?.content;
                if (content?.type === 'text' && content?.text) {
                  textBuffer += content.text;
                }
              } catch {
                // Skip malformed SSE lines
              }
            }
          }
        });

        res.on('end', () => {
          // Process any remaining buffer
          for (const line of rawBuffer.split('\n')) {
            if (!line.startsWith('data: ')) continue;
            try {
              const payload = JSON.parse(line.slice(6));
              const content = payload?.content;
              if (content?.type === 'text' && content?.text) {
                textBuffer += content.text;
              }
            } catch {
              // Skip malformed SSE lines
            }
          }

          if (textBuffer) {
            resolve({ reply: textBuffer.trim(), threadId: resolvedThreadId });
          } else {
            reject(new Error('No response from agent'));
          }
        });

        res.on('error', reject);
      }
    );

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}