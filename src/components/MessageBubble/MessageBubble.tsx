import type { ChatMessage } from "../../types/chat.types";

interface Props {
  message: ChatMessage;
}

/**
 * Componente responsável por renderizar
 * uma mensagem do chat.
 */
export function MessageBubble({ message }: Props) {

  const isUser = message.role === "user";

  return (

    <div
      style={{
        alignSelf: isUser ? "flex-end" : "flex-start",
        background: isUser ? "#2563eb" : "#1e293b",
        padding: "12px 16px",
        borderRadius: "10px",
        maxWidth: "650px"
      }}
    >
      {message.content}
    </div>

  );

}