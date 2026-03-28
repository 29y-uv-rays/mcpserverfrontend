const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.uvrayclaudewebapp.dpdns.org";

interface AskOptions {
  question?: string;
  image?: File;
  onChunk: (chunk: string) => void;
  signal?: AbortSignal;
}

export async function askApi({ question, image, onChunk, signal }: AskOptions): Promise<void> {
  // Build the request URL and body
  let url = `${API_URL}/ask`;
  let body: FormData | undefined;

  if (image) {
    // Image present — always use FormData
    body = new FormData();
    body.append("image", image);
    if (question) {
      body.append("question", question);
    }
  } else if (question) {
    // Text only — use query param
    url = `${API_URL}/ask?question=${encodeURIComponent(question)}`;
  } else {
    throw new Error("Please provide a question or upload an image.");
  }

  const res = await fetch(url, {
    method: "POST",
    body,
    signal,
  });

  if (!res.ok) {
    throw new Error(`Server responded with ${res.status}`);
  }

  const contentType = res.headers.get("content-type") || "";

  // If the response is a stream (text/event-stream, text/plain, etc.) — read chunks
  if (!contentType.includes("application/json") && res.body) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        onChunk(text);
      }
    } finally {
      reader.releaseLock();
    }
  } else {
    // Fallback: JSON response — deliver all at once
    const data = await res.json();
    const answer = data.answer || "No answer received.";
    // Simulate streaming by delivering word-by-word
    const words = answer.split(" ");
    for (let i = 0; i < words.length; i++) {
      const chunk = i === 0 ? words[i] : " " + words[i];
      onChunk(chunk);
      // Small delay for visual effect on JSON fallback
      await new Promise((r) => setTimeout(r, 15));
    }
  }
}
