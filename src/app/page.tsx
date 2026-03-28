"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { Message } from "@/lib/types";
import { generateId } from "@/lib/types";
import { askApi } from "@/lib/api";
import ChatBubble from "@/components/ChatBubble";
import InputBar from "@/components/InputBar";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSend = useCallback(
    async (text?: string, image?: File) => {
      if (!text && !image) return;

      // Add user message
      const userImageUrl = image ? URL.createObjectURL(image) : undefined;
      const userMsg: Message = {
        id: generateId(),
        role: "user",
        content: text || "",
        imageUrl: userImageUrl,
        timestamp: new Date(),
      };

      // Create AI placeholder message
      const aiId = generateId();
      const aiMsg: Message = {
        id: aiId,
        role: "ai",
        content: "",
        isStreaming: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg, aiMsg]);
      setIsLoading(true);
      setStreamingId(aiId);

      // Abort controller for timeout
      const controller = new AbortController();
      abortRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), image ? 120000 : 60000);

      try {
        await askApi({
          question: text,
          image,
          signal: controller.signal,
          onChunk: (chunk) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === aiId ? { ...m, content: m.content + chunk } : m
              )
            );
          },
        });

        // Mark streaming complete
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId ? { ...m, isStreaming: false } : m
          )
        );
      } catch (error: unknown) {
        const errorMessage =
          error instanceof DOMException && error.name === "AbortError"
            ? "Request timed out. Please try again."
            : error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.";

        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId
              ? { ...m, content: `⚠️ ${errorMessage}`, isStreaming: false }
              : m
          )
        );
      } finally {
        clearTimeout(timeoutId);
        setIsLoading(false);
        setStreamingId(null);
        abortRef.current = null;
      }
    },
    []
  );

  const handleClearChat = useCallback(() => {
    if (abortRef.current) abortRef.current.abort();
    setMessages([]);
    setIsLoading(false);
    setStreamingId(null);
  }, []);

  return (
    <div className="flex flex-col h-screen">
      <Header messageCount={messages.length} onClearChat={handleClearChat} />

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="max-w-3xl mx-auto w-full px-4 md:px-6 py-6">
            {messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                message={msg}
                isStreaming={msg.id === streamingId}
              />
            ))}
            {/* Extra space so last message is never obscured by input bar */}
            <div className="h-4" />
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="max-w-3xl mx-auto w-full">
        <InputBar onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
