import { DisconnectReason } from '@whiskeysockets/baileys';

function handleConnectionUpdate(update, reconnect) {

    const { connection, lastDisconnect } = update;

    if (connection === 'close') {

        const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;

        if (shouldReconnect) {

            console.log('Connection lost, reconnecting...');

            setTimeout(reconnect, 5000);

        }

    } else if (connection === 'open') {

        console.log('✅ Connection opened successfully');

    }

}

export default handleConnectionUpdate;