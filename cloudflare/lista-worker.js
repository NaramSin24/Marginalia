// Lector de listas manuscritas de Marginalia (Cloudflare Workers AI).
// Necesita en Cloudflare:
//   · Enlace «Workers AI» con el nombre de variable AI
//   · Secreto CODIGO (lo eliges tú y lo escribes una vez en la app)
// La foto no se guarda: se lee y se descarta.
const MODELOS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/meta/llama-4-scout-17b-16e-instruct'];
const ORDEN = `Esta foto es una lista escrita a mano en español, normalmente la lista de la compra.
Transcribe cada elemento en una línea, en el orden en que aparece, con sus cantidades.
No añadas numeración, viñetas, títulos ni comentarios. No inventes nada.
Si una palabra no se entiende, escribe tu mejor lectura seguida de (?).
Ignora lo que esté tachado. Si no hay ninguna lista, responde solo: NADA`;

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': 'https://naramsin24.github.io',
      'Access-Control-Allow-Headers': 'Content-Type, X-Codigo',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    };
    const json = (d, st = 200) => new Response(JSON.stringify(d), { status: st, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (new URL(req.url).pathname === '/ping') return json({ ok: true, ia: !!env.AI, codigo: !!env.CODIGO });
    if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
    if (!env.CODIGO || req.headers.get('X-Codigo') !== env.CODIGO) return json({ error: 'Código incorrecto' }, 401);
    if (!env.AI) return json({ error: 'Falta el enlace de Workers AI' }, 500);
    let imagen;
    try { imagen = (await req.json()).imagen; } catch (e) { return json({ error: 'Petición no válida' }, 400); }
    if (typeof imagen !== 'string' || !imagen.startsWith('data:image/') || imagen.length > 4e6) return json({ error: 'Foto no válida' }, 400);
    for (const m of MODELOS) {
      try {
        const r = await env.AI.run(m, {
          messages: [{ role: 'user', content: [{ type: 'text', text: ORDEN }, { type: 'image_url', image_url: { url: imagen } }] }],
          max_tokens: 1500, temperature: 0.1, chat_template_kwargs: { enable_thinking: false },
        });
        const t = String(r?.choices?.[0]?.message?.content || r?.response || '').trim();
        if (!t) continue;
        if (/^NADA\.?$/i.test(t)) return json({ lineas: [] });
        const lineas = t.split('\n').map(l => l.replace(/^\s*(?:[-*•·☐☑]|\d{1,2}[.)](?=\s))\s*/, '').trim()).filter(l => l && !l.startsWith('```'));
        return json({ lineas });
      } catch (e) { /* prueba el siguiente modelo */ }
    }
    return json({ error: 'La IA no ha podido leer la foto. Puede que se haya gastado la cuota de hoy' }, 502);
  },
};
