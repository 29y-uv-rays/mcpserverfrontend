export interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  imageUrl?: string;
  timestamp: Date;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
