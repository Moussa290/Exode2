import { makeWASocket, useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';

import configManager from '../utils/manageConfigs.js';

import readline from 'readline';

async function promptUserNumber() {

    return new Promise((resolve) => {

        const rl = readline.createInterface({

            input: process.stdin,

            output: process.stdout,

        });

        rl.question('📲 Enter your WhatsApp number (with country code, e.g., 237xxxx): ', (number) => {

            rl.close();

            resolve(number.trim());

        });

    });

}

async function connectToWhatsApp(handleMessage) {

    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');

    const sock = makeWASocket({ 

        auth: state, 

        printQRInTerminal: true,  // Active à la fois QR et Pairing

        syncFullHistory: false,

        mobile: false

    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {

        const { connection, lastDisconnect } = update;

        if (connection === 'close') {

            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;

            if (shouldReconnect) {

                console.log('Reconnecting...');

                setTimeout(() => connectToWhatsApp(handleMessage), 5000);

            }

        } else if (connection === 'open') {

            console.log("✅ WhatsApp Connection Established!");

        }

    });

    // Tentative de pairing après 3 secondes

    setTimeout(async () => {

        if (!state.creds.registered) {

            try {

                const number = await promptUserNumber();

                console.log(`🔄 Requesting pairing code for ${number}`);

                const code = await sock.requestPairingCode(number);

                console.log(`📲 Pairing Code: ${code}\n👉 Enter this code on your WhatsApp phone app to pair.`);

                // Configuration utilisateur

                configManager.config.users[`${number}`] = {

                    sudoList: [],

                    tagAudioPath: "tag.mp3",

                    antilink: false,

                    response: true,

                    autoreact: false,

                    prefix: ".",

                    reaction: "🌹",

                    mode: "Private"

                };

                configManager.save();

            } catch (error) {

                console.error('❌ Error requesting pairing code:', error);

            }

        }

    }, 3000);

    sock.ev.on('messages.upsert', async (msg) => handleMessage(msg, sock));

    return sock;

}

export default connectToWhatsApp;