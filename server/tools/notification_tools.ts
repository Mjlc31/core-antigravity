export type Urgency = 'LOW' | 'MEDIUM' | 'HIGH';

export function notify_team_member(name: string, message: string, urgency: Urgency) {
  console.log(`\n[TEAM CONNECT] Preparando notificação para ${name}...`);
  
  let formattedMessage = message;
  if (urgency === 'HIGH') {
    formattedMessage = `[URGENTE] ${message}`;
  }

  // Lógica interna (mock) de roteamento
  const lowerName = name.toLowerCase();
  if (lowerName.includes('joão') || lowerName.includes('joao')) {
    console.log(`[WEBHOOK] Disparando para João (Aprovação Técnica): ${formattedMessage}\n`);
  } else if (lowerName.includes('villar')) {
    console.log(`[EMAIL] Disparando para Villar (Logística): ${formattedMessage}\n`);
  } else if (lowerName.includes('anderson')) {
    console.log(`[WHATSAPP] Disparando para Anderson (Sócio/Vendas): ${formattedMessage}\n`);
  } else {
    console.log(`[SISTEMA] Notificando ${name} via canal padrão: ${formattedMessage}\n`);
  }

  return `Notificação enviada para ${name} com sucesso.`;
}
