
const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.once(Events.ClientReady, () => {
  console.log('TalonB is Online!');
});

client.on(Events.MessageCreate, message => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('🏓 TalonB Online!');
  }
});

client.login(process.env.DISCORD_TOKEN);
