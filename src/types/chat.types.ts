/**
 * Papel da mensagem no chat
 */
export type ChatRole = "user" | "assistant";

/**
 * Mensagem individual
 */
export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

/**
 * Conversa completa
 */
export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
}