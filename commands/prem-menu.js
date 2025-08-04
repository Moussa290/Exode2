export async function prem(message, client) {
    const remoteJid = message.key.remoteJid;
    const today = new Date();
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentDay = daysOfWeek[today.getDay()];
    const currentDate = today.getDate();
    const currentMonth = today.getMonth() + 1; 
    const currentYear = today.getFullYear();
    const owner = "🔥 Joker Exodus 🔥";
    const username = message.pushName || "Unknown";

    const t = `
╭─────────────────╮
│     ⚡️ JOKER EXODUS ⚡️     │
├─────────────────┤
│ Prefix : .      │
│ User : ${username}      │
│ Day : ${currentDay}    │
│ Date : ${currentDate}/${currentMonth}/${currentYear} │
│ Version : 3.0   │
│ Plugins : X     │
│ Type : X-MD     │
├─────────────────┤
│  🎭 PREMIUM COMMANDS 🎭  │
│                     │
│  • connect 241xxxxx │
│  • reconnect 241xxxxx │
│  • disconnect 241xxxxx │
╰─────────────────╯

🚀 Powered by Joker Exodus
    `;

    await client.sendMessage(remoteJid, {
        image: { url: "menu.jpg" },
        caption: t,
        contextInfo: {
            participant: '0@s.whatsapp.net',
            remoteJid: 'status@broadcast',
            quotedMessage: { conversation: "⚡️ Joker Exodus Premium Menu ⚡️" }, 
            isForwarded: true,
        },
    });
}

export default prem;