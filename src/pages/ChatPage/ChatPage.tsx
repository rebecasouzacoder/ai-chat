import { useChat } from "../../hooks/useChat";
import { MessageBubble } from "../../components/MessageBubble/MessageBubble";

/**
 * Página principal do chat da aplicação.
 * Responsável por renderizar:
 * - Sidebar de conversas
 * - Área de mensagens
 * - Input de envio
 */
export function ChatPage() {

  const {
    conversations,
    activeConversation,
    input,
    setInput,
    sendMessage,
    createConversation,
    selectConversation
  } = useChat();

  return (

    <div style={styles.page}>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>

        <h2 style={styles.logo}>Minha IA</h2>

        <button
          style={styles.newChat}
          onClick={createConversation}
        >
          + Nova conversa
        </button>

        <div style={styles.history}>

          {conversations.map((conv) => (

            <div
              key={conv.id}
              style={{
                ...styles.historyItem,
                background:
                  activeConversation?.id === conv.id
                    ? "#334155"
                    : "#1e293b"
              }}
              onClick={() => selectConversation(conv.id)}
            >
              {conv.title}
            </div>

          ))}

        </div>

      </aside>


      {/* CHAT AREA */}
      <main style={styles.chatContainer}>

        <div style={styles.messages}>

          {activeConversation?.messages.map((msg) => (

            <MessageBubble
              key={msg.id}
              message={msg}
            />

          ))}

        </div>


        {/* INPUT */}
        <div style={styles.inputArea}>

          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte algo..."
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button
            style={styles.button}
            onClick={sendMessage}
          >
            Enviar
          </button>

        </div>

      </main>

    </div>

  );

}

const styles = {

  page: {
    display: "flex",
    height: "100vh",
    background: "#0f172a",
    color: "#e5e7eb"
  } as React.CSSProperties,

  sidebar: {
    width: "260px",
    background: "#020617",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  } as React.CSSProperties,

  logo: {
    fontSize: "18px"
  } as React.CSSProperties,

  newChat: {
    padding: "10px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  } as React.CSSProperties,

  history: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto"
  } as React.CSSProperties,

  historyItem: {
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  } as React.CSSProperties,

  chatContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column"
  } as React.CSSProperties,

  messages: {
    flex: 1,
    overflowY: "auto",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  } as React.CSSProperties,

  inputArea: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    borderTop: "1px solid #1e293b"
  } as React.CSSProperties,

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#1e293b",
    color: "white"
  } as React.CSSProperties,

  button: {
    padding: "12px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    cursor: "pointer"
  } as React.CSSProperties

};