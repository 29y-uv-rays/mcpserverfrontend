"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { Message } from "@/lib/types";
import { generateId } from "@/lib/types";
import { askQuestion, askWithImage } from "@/lib/api";
import ChatBubble from "@/components/ChatBubble";
import InputBar from "@/components/InputBar";
import LoadingIndicator from "@/components/LoadingIndicator";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change or loading state changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  const addMessage = useCallback((role: Message["role"], content: string, imageUrl?: string) => {
    const msg: Message = {
      id: generateId(),
      role,
      content,
      imageUrl,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  }, []);

  const handleSendText = useCallback(
    async (text: string) => {
      addMessage("user", text);
      setIsLoading(true);

      try {
        const answer = await askQuestion(text);
        addMessage("ai", answer);
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";
        addMessage("ai", `⚠️ ${errorMessage}`);
      } finally {
        setIsLoading(false);
      }
    },
    [addMessage]
  );

  const handleSendImage = useCallback(
    async (file: File) => {
      const imageUrl = URL.createObjectURL(file);
      addMessage("user", "", imageUrl);
      setIsLoading(true);

      try {
        const answer = await askWithImage(file);
        addMessage("ai", answer);
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";
        addMessage("ai", `⚠️ ${errorMessage}`);
      } finally {
        setIsLoading(false);
      }
    },
    [addMessage]
  );

  const handleClearChat = useCallback(() => {
    setMessages([]);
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
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <LoadingIndicator />}
            {/* Extra space so last message is never obscured by input bar */}
            <div className="h-4" />
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="max-w-3xl mx-auto w-full">
        <InputBar
          onSendText={handleSendText}
          onSendImage={handleSendImage}
          disabled={isLoading}
        />
      </div>
    </div>
  );
}
