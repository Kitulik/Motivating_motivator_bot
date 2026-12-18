import { App } from "@slack/bolt";
import { config } from "dotenv";
import axios from "axios";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> Hope you are ready for some quotes 🎉🎉`)
        }
    });

    app.command('/mm-quote', async ({ command, ack, say }) => {
        await ack();

        try {
            const response = await axios.get("https://api.api-ninjas.com/v2/randomquotes", {
                headers: {
                    "X-Api-Key": process.env.API_TOKEN!
                }
            });
            await say({
                text: `Quote:\n${response.data[0].quote}\n~${response.data[0].author}`
            });
        } catch (err) {
            await say({ text: "Failed to fetch a quote" });
        }
    });

    app.message('H4CKIT', async ({ message, say }) => {
        await say(`You figured out the secret password\nHere is a small reward, Kitulik's favourite Quote:\nBelieve in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.\n~Christian D. Larson`)
    });

    app.message('Hello', async ({ message, say, client }) => {
        const response = await client.reactions.add({
            name: 'helloo',
            timestamp: message.ts,
            channel: message.channel,
        });

        await say({ text: "Hi, Glad to see you here.", thread_ts: message.ts})
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!')
})();