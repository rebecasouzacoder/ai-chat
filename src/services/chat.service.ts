/**
 * Envia mensagem para a API e retorna o stream da resposta.
 */
export async function sendChatMessage(message: string) {

  const response = await fetch("http://localhost:3001/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });

  return response.body?.getReader();

}