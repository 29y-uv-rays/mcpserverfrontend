"use client";

export default function LoadingIndicator() {
  return (
    <div className="flex justify-start mb-4 animate-fade-in-up">
      <div className="flex gap-3">
        {/* AI Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-gradient-to-br from-accent/30 to-accent/10 text-accent border border-accent/20 mt-1">
          AI
        </div>

        {/* Thinking Bubble */}
        <div className="bg-ai-bubble border border-border rounded-2xl rounded-bl-md px-5 py-4">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full bg-accent"
              style={{ animation: "pulse-dot 1.4s infinite ease-in-out", animationDelay: "0s" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-accent"
              style={{ animation: "pulse-dot 1.4s infinite ease-in-out", animationDelay: "0.2s" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-accent"
              style={{ animation: "pulse-dot 1.4s infinite ease-in-out", animationDelay: "0.4s" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
