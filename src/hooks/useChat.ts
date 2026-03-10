import { useEffect, useState } from "react";

import {
  loadConversations,
  saveConversations
} from "../utils/storage";
import { sendChatMessage } from "../services/chat.service";
import type { ChatConversation, ChatMessage } from "../types/chat.types";

export function useChat() {

  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loaded, setLoaded] = useState(false);

  /**
   * Carrega histórico do localStorage
   */
  useEffect(() => {

    const saved = loadConversations();

    if (saved.length) {

      setConversations(saved);
      setActiveId(saved[0].id);

    }

    setLoaded(true);

  }, []);

  /**
   * Salva sempre que as conversas mudam
   */
  useEffect(() => {

    if (!loaded) return;

    saveConversations(conversations);

  }, [conversations, loaded]);

  const activeConversation = conversations.find(
    (c) => c.id === activeId
  );

  /**
   * Cria nova conversa
   */
  function createConversation() {

    const newConversation: ChatConversation = {
      id: crypto.randomUUID(),
      title: "Nova conversa",
      messages: []
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveId(newConversation.id);

  }

  /**
   * Troca conversa ativa
   */
  function selectConversation(id: string) {
    setActiveId(id);
  }

  /**
   * Envia mensagem
   */
  async function sendMessage() {

    if (!input || !activeConversation) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input
    };

    const aiMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: ""
    };

    setInput("");

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
              ...c,
              messages: [...c.messages, userMessage, aiMessage]
            }
          : c
      )
    );

    const reader = await sendChatMessage(userMessage.content);

    if (!reader) return;

    const decoder = new TextDecoder();
    let result = "";

    while (true) {

      const { done, value } = await reader.read();

      if (done) break;

      result += decoder.decode(value);

      setConversations((prev) =>
        prev.map((c) => {

          if (c.id !== activeConversation.id) return c;

          const updatedMessages = [...c.messages];

          updatedMessages[updatedMessages.length - 1] = {
            ...updatedMessages[updatedMessages.length - 1],
            content: result
          };

          return {
            ...c,
            messages: updatedMessages
          };

        })
      );

    }

  }

  return {
    conversations,
    activeConversation,
    input,
    setInput,
    sendMessage,
    createConversation,
    selectConversation
  };

}