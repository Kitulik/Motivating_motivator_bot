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

    app.command('/mm-quote', async ({ command, ack, respond }) => {
        await ack();

        try {
            const response = await axios.get("https://api.api-ninjas.com/v2/randomquotes", {
                headers: {
                    "X-Api-Key": process.env.API_TOKEN!
                }
            });
            await respond({
                text: `Quote:\n
                ${response.data.quote}\n
                ~${response.data.author}`
            });
        } catch (err) {
            await respond({ text: "Failed to fetch a quote" });
        }


    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!')
})();