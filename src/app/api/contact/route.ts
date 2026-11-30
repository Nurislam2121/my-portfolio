import { NextResponse } from "next/server";
export async function POST(req: Request) {
    const { name, email, message } = await req.json().catch(() => ({}));
    if (!name || !email || !message || String(message).length > 3000)
        return NextResponse.json({ ok: false }, { status: 400 });
    const token = process.env.TELEGRAM_BOT_TOKEN,
        chat = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chat)
        return NextResponse.json({ ok: false }, { status: 500 });
    const text = `Новое сообщение с портфолио\nИмя: ${name}\nEmail: ${email}\n\n${message}`;
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text }),
    });
    return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
