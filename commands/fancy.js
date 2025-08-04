// ==============================================

// FANCY TEXT BOT v2.0 - Code Complet

// ==============================================

// Font maps étendues

const fontMaps = {

  cursive: {

    a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: '𝑒', f: '𝒻', g: '𝑔', h: '𝒽', i: '𝒾', j: '𝒿',

    k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: '𝑜', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉',

    u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏',

    A: '𝒜', B: '𝐵', C: '𝒞', D: '𝒟', E: '𝐸', F: '𝐹', G: '𝒢', H: '𝐻', I: '𝐼', J: '𝒥',

    K: '𝒦', L: '𝐿', M: '𝑀', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: '𝑅', S: '𝒮', T: '𝒯',

    U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵'

  },

  bold: {

    a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷',

    k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁',

    u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',

    A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝',

    K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧',

    U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭'

  },

  italic: {

    a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫',

    k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵',

    u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻',

    A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑',

    K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛',

    U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡'

  },

  boldItalic: {

    a: '𝙖', b: '𝙗', c: '𝙘', d: '𝙙', e: '𝙚', f: '𝙛', g: '𝙜', h: '𝙝', i: '𝙞', j: '𝙟',

    k: '𝙠', l: '𝙡', m: '𝙢', n: '𝙣', o: '𝙤', p: '𝙥', q: '𝙦', r: '𝙧', s: '𝙨', t: '𝙩',

    u: '𝙪', v: '𝙫', w: '𝙬', x: '𝙭', y: '𝙮', z: '𝙯',

    A: '𝘼', B: '𝘽', C: '𝘾', D: '𝘿', E: '𝙀', F: '𝙁', G: '𝙂', H: '𝙃', I: '𝙄', J: '𝙅',

    K: '𝙆', L: '𝙇', M: '𝙈', N: '𝙉', O: '𝙊', P: '𝙋', Q: '𝙌', R: '𝙍', S: '𝙎', T: '𝙏',

    U: '𝙐', V: '𝙑', W: '𝙒', X: '𝙓', Y: '𝙔', Z: '𝙕'

  },

  monospace: {

    a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓',

    k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝',

    u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣',

    A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',

    K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',

    U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉'

  },

  doubleStruck: {

    a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛',

    k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥',

    u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫',

    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',

    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',

    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ'

  }

};

// Styles spéciaux avec encadrements

const specialStyles = [

  {

    id: 21,

    name: "Encadré Simple",

    transform: t => `┌─${'─'.repeat(t.length)}─┐\n│ ${t} │\n└─${'─'.repeat(t.length)}─┘`,

    description: "Texte dans un cadre simple"

  },

  {

    id: 22,

    name: "Encadré Double",

    transform: t => `╔═${'═'.repeat(t.length)}═╗\n║ ${t} ║\n╚═${'═'.repeat(t.length)}═╝`,

    description: "Texte dans un cadre double"

  },

  {

    id: 23,

    name: "Encadré Rond",

    transform: t => `╭─${'─'.repeat(t.length)}─╮\n│ ${t} │\n╰─${'─'.repeat(t.length)}─╯`,

    description: "Texte dans un cadre arrondi"

  },

  {

    id: 24,

    name: "Encadré Étoilé",

    transform: t => `✧⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄✧\n   ${t}\n✧⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄⋄✧`,

    description: "Texte avec bordure d'étoiles"

  }

];

// Styles décoratifs

const decorativeStyles = [

  {

    id: 25,

    name: "Flèches",

    transform: t => `↳ ${t} ↲`,

    description: "Texte avec flèches décoratives"

  },

  {

    id: 26,

    name: "Étoiles",

    transform: t => `✦ ${t} ✦`,

    description: "Texte entouré d'étoiles"

  },

  {

    id: 27,

    name: "Cœurs",

    transform: t => `❤️ ${t} ❤️`,

    description: "Texte entouré de cœurs"

  },

  {

    id: 28,

    name: "Éclairs",

    transform: t => `⚡ ${t} ⚡`,

    description: "Texte avec éclairs"

  }

];

// Styles de base

const baseStyles = [

  {

    id: 1,

    name: "Normal",

    transform: t => t,

    description: "Texte normal sans modification"

  },

  {

    id: 2,

    name: "Majuscules",

    transform: t => t.toUpperCase(),

    description: "TOUT EN MAJUSCULES"

  },

  {

    id: 3,

    name: "Minuscules",

    transform: t => t.toLowerCase(),

    description: "tout en minuscules"

  },

  {

    id: 4,

    name: "Cursive",

    transform: t => [...t].map(c => fontMaps.cursive[c] || c).join(''),

    description: "𝒯ℯ𝓍𝓉ℯ ℯ𝓃 𝒸𝓊𝓇𝓈𝒾𝓋ℯ"

  },

  {

    id: 5,

    name: "Gras",

    transform: t => [...t].map(c => fontMaps.bold[c] || c).join(''),

    description: "𝗧𝗲𝘅𝘁𝗲 𝗲𝗻 𝗴𝗿𝗮𝘀"

  },

  {

    id: 6,

    name: "Italique",

    transform: t => [...t].map(c => fontMaps.italic[c] || c).join(''),

    description: "𝘛𝘦𝘹𝘵𝘦 𝘦𝘯 𝘪𝘵𝘢𝘭𝘪𝘲𝘶𝘦"

  },

  {

    id: 7,

    name: "Gras Italique",

    transform: t => [...t].map(c => fontMaps.boldItalic[c] || c).join(''),

    description: "𝙏𝙚𝙭𝙩𝙚 𝙚𝙣 𝙜𝙧𝙖𝙨 𝙞𝙩𝙖𝙡𝙞𝙦𝙪𝙚"

  },

  {

    id: 8,

    name: "Monospace",

    transform: t => [...t].map(c => fontMaps.monospace[c] || c).join(''),

    description: "𝚃𝚎𝚡𝚝𝚎 𝚖𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎"

  },

  {

    id: 9,

    name: "Double Carré",

    transform: t => [...t].map(c => fontMaps.doubleStruck[c] || c).join(''),

    description: "𝕋𝕖𝕩𝕥𝕖 𝕕𝕠𝕦𝕓𝕝𝕖 𝕔𝕒𝕣𝕣é"

  },

  {

    id: 10,

    name: "Inversé",

    transform: t => [...t].map(c => {

      const lower = 'abcdefghijklmnopqrstuvwxyz';

      const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

      const lowerRev = 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz';

      const upperRev = '∀𐐒ƆᗡƎℲ⅁HIſꞰ⅂ꟽNOԀꝹᴚS⊥∩ɅϺX⅄Z';

      

      if (lower.includes(c)) return lowerRev[lower.indexOf(c)];

      if (upper.includes(c)) return upperRev[upper.indexOf(c)];

      return c;

    }).join(''),

    description: "ǝʇxǝʇ ǝsuǝɹʌuᴉ"

  }

];

// Combinaison de tous les styles

const allStyles = [...baseStyles, ...specialStyles, ...decorativeStyles];

// Fonction principale

export async function enhancedFancyCommand(message, client) {

    const { remoteJid } = message.key;

    const text = message.message?.extendedTextMessage?.text || message.message?.conversation || '';

    const args = text.trim().split(/\s+/).filter(arg => arg !== '');

    // Aide générale

    if (args.length <= 1 || args[1]?.toLowerCase() === 'help') {

        const helpMessage = `🎨 *FANCY TEXT BOT v2.0* 🎨\n\n` +

            `*.fancy help* - Affiche ce message\n` +

            `*.fancy list* - Liste tous les styles\n` +

            `*.fancy preview [num]* - Aperçu d'un style\n` +

            `*.fancy [num] [texte]* - Applique un style\n\n` +

            `*Exemples:*\n` +

            `.fancy 4 Bonjour\n` +

            `.fancy 22 Message important\n` +

            `.fancy preview 5`;

        

        return await client.sendMessage(remoteJid, { 

            text: helpMessage,

            footer: "Envoyé par Fancy Bot",

            buttons: [

                { buttonId: '.fancy list', buttonText: { displayText: '📋 Liste Styles' } },

                { buttonId: '.fancy preview 5', buttonText: { displayText: '👀 Exemple' } }

            ]

        });

    }

    // Liste complète des styles

    if (args[1]?.toLowerCase() === 'list') {

        let stylesMessage = '📜 *Liste des Styles Disponibles:*\n\n';

        

        // Styles de base

        stylesMessage += '*══ Styles de Texte ══*\n';

        baseStyles.forEach(style => {

            stylesMessage += `*${style.id}.* ${style.name} - ${style.description}\n`;

        });

        

        // Styles spéciaux

        stylesMessage += '\n*══ Encadrements ══*\n';

        specialStyles.forEach(style => {

            stylesMessage += `*${style.id}.* ${style.name} - ${style.description}\n`;

        });

        

        // Styles décoratifs

        stylesMessage += '\n*══ Décorations ══*\n';

        decorativeStyles.forEach(style => {

            stylesMessage += `*${style.id}.* ${style.name} - ${style.description}\n`;

        });

        

        stylesMessage += '\nUtilisez *.fancy preview [num]* pour voir un exemple';

        

        return await client.sendMessage(remoteJid, {

            text: stylesMessage,

            footer: "Page 1/1"

        });

    }

    // Aperçu d'un style

    if (args[1]?.toLowerCase() === 'preview' && args[2]) {

        const styleId = parseInt(args[2]);

        const style = allStyles.find(s => s.id === styleId);

        

        if (!style) {

            return await client.sendMessage(remoteJid, {

                text: "❌ Style introuvable. Utilisez *.fancy list* pour voir la liste complète."

            });

        }

        

        const exampleText = args.slice(3).join(' ') || "Exemple";

        const preview = style.transform(exampleText);

        

        return await client.sendMessage(remoteJid, {

            text: `👀 *Aperçu du Style ${style.id}: ${style.name}*\n\n` +

                  `${preview}\n\n` +

                  `*Description:* ${style.description}\n` +

                  `*Utilisation:* .fancy ${style.id} VotreTexte`

        });

    }

    // Application d'un style

    const styleId = parseInt(args[1]);

    if (!isNaN(styleId)) {

        const style = allStyles.find(s => s.id === styleId);

        const content = args.slice(2).join(' ');

        if (!style) {

            return await client.sendMessage(remoteJid, {

                text: "❌ Style introuvable. Utilisez *.fancy list* pour voir les styles disponibles."

            });

        }

        if (!content.trim()) {

            return await client.sendMessage(remoteJid, {

                text: `❌ Veuillez fournir du texte à styliser.\nExemple: .fancy ${styleId} VotreTexte`

            });

        }

        const styledText = style.transform(content);

        return await client.sendMessage(remoteJid, { 

            text: styledText,

            contextInfo: {

                mentionedJid: [message.key.participant || remoteJid]

            }

        });

    }

    // Réponse par défaut

    return await client.sendMessage(remoteJid, {

        text: "❌ Commande invalide. Utilisez *.fancy help* pour l'aide."

    });

}

export default enhancedFancyCommand;