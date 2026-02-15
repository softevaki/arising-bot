const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Bot is alive!');
});

app.listen(3000, () => {
    console.log('Web server running');
});

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;

    const content = message.content.toLowerCase();

    if (content.includes("arising")) {
    message.channel.send("Ew pathetic bitch");
}

if (content.includes("aaron")) {
    message.channel.send("#1 most hated person");
}

});

client.login(process.env.TOKEN);

