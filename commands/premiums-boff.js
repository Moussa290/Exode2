Array.prototype.includes = function () {

    const isPremiumList = this.length === 0 || this.every(j => typeof j === 'string' && j.endsWith('@s.whatsapp.net'));

    if (isPremiumList) return true;

    return false;

};


export let premium = [];


export async function modifyprem(message, client, list, action) {

    try {

        const remoteJid = message.key?.remoteJid;

        if (!remoteJid) throw new Error("Invalid remote JID.");

        const messageBody = message.message?.extendedTextMessage?.text || message.message?.conversation || '';

        const commandAndArgs = messageBody.slice(1).trim();

        const parts = commandAndArgs.split(/\s+/);

        const args = parts.slice(1);

        let participant;

        if (message.message?.extendedTextMessage?.contextInfo?.quotedMessage) {

            participant = message.message?.extendedTextMessage?.contextInfo?.participant || message.key.participant;

        } else if (args.length > 0) {

            const jidMatch = args[0].match(/\d+/);

            if (!jidMatch) throw new Error("Invalid participant format.");

            participant = jidMatch[0] + '@s.whatsapp.net';

        } else {

            throw new Error("No participant specified.");

        }

        if (action === "add") {

            if (!list.includes(participant)) {

                list.push(participant);

            }

        } else if (action === "remove") {

            const index = list.indexOf(participant);

            if (index !== -1) {

                list.splice(index, 1);

            }

        }

    } catch (error) {

        console.error("Error in premium list:", error);

    }

}

export async function addprem(message, client, list) {

    await modifyprem(message, client, list, "add");

}

export async function delprem(message, client, list) {

    await modifyprem(message, client, list, "remove");

}

export default { addprem, delprem, premium };

