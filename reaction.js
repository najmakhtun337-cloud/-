const listCmd = require('../plugins/list.js');

module.exports = {
  name: 'reaction',
  type: 'reaction',
  execute: async (sock, msg, plugins) => {
    try {
      const { key, reaction } = msg.message.reaction;
      const emoji = reaction;
      const msgId = key.id;
      const sender = key.remoteJid;
      const reactingUser = key.participant;

      const map = listCmd.recentList();
      const data = map[msgId];
      if (!data) return;

      // Only allow the original requester to react
      if (reactingUser !== data.user) return;

      const commandName = data.emojiMap[emoji];
      if (!commandName) return;

      const command = plugins.find(p => p.command === commandName);
      if (!command) return;

      // Updated pushName to your new bot name
      const fakeMsg = {
        key: {
          remoteJid: sender,
          fromMe: false,
          id: `fake-${Date.now()}`
        },
        message: {
          conversation: `.${commandName}`
        },
        pushName: 'ᑕᏦ ᎬᏒᏒᎾᏒ ✘ᎷᎠ', 
        participant: reactingUser
      };

      // Log update with your bot name
      console.log(`[ ᑕᏦ ᎬᏒᏒᎾᏒ ✘ᎷᎠ ] Executing: ${commandName}`);

      // Run the command
      await command.execute(sock, fakeMsg, plugins);

    } catch (err) {
      console.error('Reaction Handler Error (ᑕᏦ ᎬᏒᏒᎾᏒ ✘ᎷᎠ):', err);
    }
  }
};
