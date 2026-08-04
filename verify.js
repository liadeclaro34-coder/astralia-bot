const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = "YOUR_BOT_TOKEN";

// Role IDs
const UNVERIFIED_ROLE = "1534083335381319740";
const MEMBER_VERIFIED_ROLE = "1534072864150523904";
const TRUSTED_VERIFIED_ROLE = "1534073508353540126";

// Verification channel ID
const VERIFY_CHANNEL = "1534181777055416380";


client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(VERIFY_CHANNEL);

    const embed = new EmbedBuilder()
      .setTitle("Verification")
      .setDescription(
        "Please verify your account to access the server channels.\n\nClick the button below to complete verification."
      )
      .setColor("#000000");

    const button = new ButtonBuilder()
      .setCustomId("verify_member")
      .setLabel("Verify")
      .setStyle(ButtonStyle.Secondary);

    const row = new ActionRowBuilder()
      .addComponents(button);

    await channel.send({
      embeds: [embed],
      components: [row]
    });

    console.log("Verification panel sent.");
  } catch (error) {
    console.error("Failed to send verification panel:", error);
  }
});


client.on("interactionCreate", async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "verify_member") {

    const member = interaction.member;

    try {

      // Remove unverified role
      if (member.roles.cache.has(UNVERIFIED_ROLE)) {
        await member.roles.remove(UNVERIFIED_ROLE);
      }

      // Add verified roles
      await member.roles.add([
        MEMBER_VERIFIED_ROLE,
        TRUSTED_VERIFIED_ROLE
      ]);

      await interaction.reply({
        content: "Verification completed. You now have access to the server.",
        ephemeral: true
      });

    } catch (error) {
      console.error(error);

      await interaction.reply({
        content: "Verification failed. Please contact a staff member.",
        ephemeral: true
      });
    }
  }
});


client.login("MTM2MTE2Njk5ODcyNTMyODkyNg.GhQql6.-VBNk-pBGJk3nyOC7iEYACzfSfAgQuk7KZoAFI");