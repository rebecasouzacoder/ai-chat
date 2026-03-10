import type { ChatConversation } from "../types/chat.types";


const STORAGE_KEY = "chat-conversations";

/**
 * Recupera conversas salvas
 */
export function loadConversations(): ChatConversation[] {

  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }

}

/**
 * Salva conversas
 */
export function saveConversations(conversations: ChatConversation[]) {

  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));

}