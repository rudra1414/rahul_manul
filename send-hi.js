import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

const sendHi = async () => {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.error("❌ Error: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in .env");
        return;
    }

    const message = "hi from vp";
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
        const response = await axios.post(url, {
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        });
        if (response.data.ok) {
            console.log("✅ Message 'hi from vp' sent successfully!");
        } else {
            console.error("❌ Telegram API returned an error:", response.data);
        }
    } catch (error) {
        console.error("❌ Failed to send Telegram message:", error.response ? error.response.data : error.message);
    }
};

sendHi();
