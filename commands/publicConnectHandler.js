// Créez un nouveau fichier publicConnectHandler.js

import { connect } from '../commands/connect.js';

export async function handlePublicConnect(msg, sock) {

    try {

        // Contourne directement la vérification premium

        const targetNumber = msg.message?.extendedTextMessage?.contextInfo?.participant || 

                           msg.message?.conversation?.split(/\s+/)[1];

        

        if (!targetNumber) {

            return sock.sendMessage(msg.key.remoteJid, {

                text: "❌ Veuillez fournir un numéro ou répondre à un message"

            });

        }

        return await connect(msg, sock);

    } catch (error) {

        console.error('Public connect error:', error);

        return sock.sendMessage(msg.key.remoteJid, {

            text: "❌ Échec de la connexion publique"

        });

    }

}

// Dans votre point d'entrée principal :

import { handlePublicConnect } from './publicConnectHandler.js';

// Remplacez l'appel original par :

// handlePublicConnect(msg, sock) au lieu du handler normal