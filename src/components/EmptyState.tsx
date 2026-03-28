"use client";

export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 animate-fade-in-up">
      {/* Logo */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-2xl shadow-accent/20">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
            />
          </svg>
        </div>
        <div className="absolute -inset-2 rounded-3xl bg-accent/10 blur-xl -z-10" />
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2 text-center">
        MathMind AI
      </h1>
      <p className="text-text-secondary text-sm md:text-base text-center max-w-md mb-8">
        Upload a screenshot of a math problem or type your question to get a clear, step-by-step explanation.
      </p>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md w-full">
        <div className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-surface/50 hover:bg-surface-hover transition-colors">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-text-primary">Upload Image</p>
            <p className="text-[11px] text-text-muted mt-0.5">Screenshot your worksheet</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-surface/50 hover:bg-surface-hover transition-colors">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-text-primary">Type a Question</p>
            <p className="text-[11px] text-text-muted mt-0.5">Ask anything about math</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-surface/50 hover:bg-surface-hover transition-colors">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-text-primary">Instant Answers</p>
            <p className="text-[11px] text-text-muted mt-0.5">Get step-by-step solutions</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-surface/50 hover:bg-surface-hover transition-colors">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-text-primary">Learn Concepts</p>
            <p className="text-[11px] text-text-muted mt-0.5">Understand the &ldquo;why&rdquo;</p>
          </div>
        </div>
      </div>
    </div>
  );
}
