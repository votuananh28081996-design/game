const express = require("express");
const fetch = require("node-fetch");
const app = express();

const BOT_TOKEN = "8356650369:AAGopsxvS2gH7UXXwOpBhN7Xz9H5k0KuyCY";
const GROUP = "@ShopQHS";

app.use(express.json());

app.post("/check", async (req, res) => {
    const { user_id } = req.body;

    try {
        const r = await fetch(
            `https://api.telegram.org/bot${BOT_TOKEN}/getChatMember?chat_id=${GROUP}&user_id=${user_id}`
        );
        const data = await r.json();

        if (!data.ok) return res.json({ joined: false });

        const status = data.result.status;
        const joined = ["member","administrator","creator"].includes(status);

        res.json({ joined });
    } catch {
        res.json({ joined: false });
    }
});

app.listen(3000, () => {
    console.log("✅ Backend chạy tại http://localhost:3000");
});
