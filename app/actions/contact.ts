"use server";

export type ContactState = { status: "idle" | "success" | "error" };

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const contact = formData.get("contact")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";
  const honeypot = formData.get("company")?.toString() ?? "";

  // Hidden field only bots fill — pretend success, send nothing
  if (honeypot) return { status: "success" };

  if (!name || !message) return { status: "error" };
  if (name.length > 100 || contact.length > 200 || message.length > 2000) {
    return { status: "error" };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("Telegram env vars missing");
    return { status: "error" };
  }

  const text = [
    "📩 Portfolio — yangi xabar",
    `👤 ${name}`,
    contact ? `📮 ${contact}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    return { status: res.ok ? "success" : "error" };
  } catch {
    return { status: "error" };
  }
}
