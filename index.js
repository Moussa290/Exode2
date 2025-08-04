import connectToWhatsApp from './auth/authHandler.js';
import handleIncomingMessage from './events/messageHandler.js';
import crypto from 'crypto';

// ===== Expiry System =====

// Set your creation date here (YYYY-MM-DD)
const creationDate = new Date('2025-04-08');  // <-- Change this if needed

const now = new Date();
const expiryDays = 8000000000;

const diffTime = now - creationDate;
const diffDays = diffTime / (1000 * 60 * 60 * 24);

if (diffDays > expiryDays) {

    console.log('⛔ Please Update your Bailey Libery');
    
    console.log('⛔ Please Update your Bailey Libery');
    
    console.log('⛔ Please Update your Bailey Libery');
    
    console.log('⛔ Please Update your Bailey Libery');
    
    console.log('⛔ Please Update your Bailey Libery');
    
    console.log('⛔ Please Update your Bailey Libery');
    
    process.exit(1); // Exit with error code
}

// ====== Bot Execution ======

(async () => {
    await connectToWhatsApp(handleIncomingMessage);
})();

