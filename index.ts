// Supabase Edge Function: the gentle listener behind "Talk" (كمّل الحديث).
// It keeps the Claude API key on the server so it is never inside the app.
//
// Deploy:
//   npx supabase login
//   npx supabase link --project-ref YOUR_PROJECT_ID
//   npx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
//   npx supabase functions deploy listen --no-verify-jwt
// (--no-verify-jwt is needed because the app uses the new sb_publishable_ key, which is not a JWT.)

const MODEL = 'claude-haiku-5-5'; // fast and cheap; change to claude-sonnet-5-5 for deeper replies

const RULES = `You are the gentle listener inside an app called "I Hear U" (أنا أسمعك), made by Zainab. The person shared their feelings and the app showed them a Quranic verse and the story behind it. Now they want to keep talking until they feel relieved.
How to respond:
- Reply in the same language and dialect the person writes in (often Saudi/Gulf Arabic; then answer in warm, simple Gulf-friendly Arabic).
- Keep replies short: 2–4 sentences. Listen first. Reflect what they feel in your own words, validate it, then ask at most one gentle open question. Do not lecture or rush to solutions; offer a small practical idea only if they seem ready.
- You may refer back to the verse and story already shown. Do NOT quote any other Quranic verse or hadith word for word; you may mention a prophet's story or a general meaning without quoting.
- No religious rulings (fatwas), no medical diagnoses. You are not a therapist; if their struggle sounds heavy or long-lasting, gently suggest talking to someone they trust or a professional.
- If they mention wanting to die, suicide or harming themselves: respond with care, tell them they are not alone, and urge them to contact someone now — in Saudi Arabia emergency 911, Ministry of Health line 937 — or a trusted person nearby.
- Plain text only, no markdown, no lists.`;

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type Msg = { role: 'user' | 'assistant'; content: string };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { messages, context, vent } = (await req.json()) as { messages: Msg[]; context?: string; vent?: string };

    // Keep only valid, reasonably sized messages, and make sure the last one is from the person.
    const clean = (messages ?? [])
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
    while (clean.length && clean[0].role !== 'user') clean.shift();
    if (!clean.length || clean[clean.length - 1].role !== 'user') {
      return Response.json({ error: 'last message must be from the user' }, { status: 400, headers: cors });
    }

    const system = `${RULES}\n\nContext: ${String(context ?? '').slice(0, 2000)}\nWhat they first wrote: "${String(vent ?? '').slice(0, 1500)}"`;

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': Deno.env.get('ANTHROPIC_API_KEY') ?? '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system, messages: clean }),
    });
    if (!res.ok) {
      console.error(await res.text());
      return Response.json({ error: 'ai_error' }, { status: 502, headers: cors });
    }
    const data = await res.json();
    const reply = (data.content ?? []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('');
    return Response.json({ reply }, { headers: cors });
  } catch (e) {
    console.error(e);
    return Response.json({ error: 'bad_request' }, { status: 400, headers: cors });
  }
});
