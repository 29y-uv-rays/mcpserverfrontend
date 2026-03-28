"use client";

import { memo, useState, useCallback, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import type { Message } from "@/lib/types";

function ChatBubble({
  message,
  isStreaming = false,
}: {
  message: Message;
  isStreaming?: boolean;
}) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may fail in some contexts
    }
  }, [message.content]);

  const remarkPlugins = useMemo(() => [remarkMath], []);
  const rehypePlugins = useMemo(() => [rehypeKatex], []);

  return (
    <div
      className={`flex w-full mb-4 ${isUser ? "justify-end animate-slide-in-right" : "justify-start animate-slide-in-left"}`}
    >
      <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mt-1 ${
            isUser
              ? "bg-user-bubble text-white"
              : "bg-gradient-to-br from-accent/30 to-accent/10 text-accent border border-accent/20"
          }`}
        >
          {isUser ? "U" : "AI"}
        </div>

        {/* Bubble */}
        <div className="flex flex-col gap-1">
          {/* Image preview if attached */}
          {message.imageUrl && (
            <div
              className={`rounded-2xl overflow-hidden border border-border max-w-[280px] ${
                isUser ? "self-end" : "self-start"
              }`}
            >
              <img
                src={message.imageUrl}
                alt="Uploaded math problem"
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Text content */}
          {(message.content || isStreaming) && (
            <div
              className={`relative group rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                isUser
                  ? "bg-user-bubble text-user-bubble-text rounded-br-md"
                  : "bg-ai-bubble text-ai-bubble-text border border-border rounded-bl-md"
              }`}
            >
              {isUser ? (
                <div className="whitespace-pre-wrap break-words">{message.content}</div>
              ) : (
                <div className="ai-markdown break-words">
                  <ReactMarkdown
                    remarkPlugins={remarkPlugins}
                    rehypePlugins={rehypePlugins}
                  >
                    {message.content}
                  </ReactMarkdown>
                  {isStreaming && <span className="streaming-cursor" />}
                </div>
              )}

              {/* Copy button for AI responses */}
              {!isUser && !isStreaming && message.content && (
                <button
                  onClick={handleCopy}
                  className="absolute -bottom-8 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 text-xs text-text-muted hover:text-text-secondary px-2 py-1 rounded-md hover:bg-surface-hover"
                  title="Copy response"
                >
                  {copied ? (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(ChatBubble);
