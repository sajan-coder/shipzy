import axios from 'axios';

const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

export const sendTelegramAlert = async (chatId: string, message: string) => {
  try {
    const response = await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML'
    });
    return response.data;
  } catch (error) {
    console.error('Telegram alert error:', error);
    return null;
  }
};

export const broadcastRiskAlert = async (risk: any, corridor: string) => {
  const message = 
    `📦 <b>SHIPZY INTELLIGENCE: CRITICAL RISK ALERT</b> 📦\n\n` +
    `<b>INCIDENT SUMMARY:</b>\n` +
    `An automated risk trend has been detected for the <b>${corridor.toUpperCase()}</b> shipping corridor.\n\n` +
    `<b>AFFECTED COMMODITY:</b>\n` +
    `• ${risk.type} Hold Trends (Sector: ${risk.category || 'General'})\n\n` +
    `<b>DETECTION DETAILS:</b>\n` +
    `System analytics indicate a <b>${risk.increase || 'Medium'}</b> severity hike in hold rates. Source: Firecrawl monitored news & Azure AI classification.\n\n` +
    `<b>PRIMARY CAUSE:</b>\n` +
    `<i>${risk.cause}</i>\n\n` +
    `<b>ACTION REQUIRED:</b>\n` +
    `1. Review all regulatory documentation immediately.\n` +
    `2. Anticipate inspection delays at destination port.\n` +
    `3. Consult local customs brokers for specific exemptions.\n\n` +
    `<i>This notification was sent to partners with active shipments on this profile.</i>\n` +
    `---\n` +
    `Powered by <b>Shipzy Intelligence Engine</b>`;

  return sendTelegramAlert("6264289845", message); 
};
