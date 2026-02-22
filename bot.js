// bot.js
const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.content === '!prank') {
        // Prank safe : envoie un message "Écran noir" temporaire
        message.channel.send('⚫ **Écran noir activé 5 secondes !**').then(msg => {
            setTimeout(() => msg.edit('💡 Prank terminé !'), 5000);
        });
    }
});

client.login(process.env.DISCORD_TOKEN);
