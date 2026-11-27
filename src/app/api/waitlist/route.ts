const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (body?.website) return Response.json({ ok: true }); // bot
  if (email.length > 254 || !EMAIL.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const url = process.env.WAITLIST_WEBHOOK_URL;
  if (!url) {
    // Local development only. In production, never claim success without saving.
    if (process.env.NODE_ENV !== "production") {
      console.log("Waitlist signup (not saved):", email);
      return Response.json({ ok: true });
    }
    return Response.json({ error: "Signups are not open yet." }, { status: 503 });
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, createdAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) {
    return Response.json({ error: "Could not save your email. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
