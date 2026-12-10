const MAX_MESSAGE = 1600;
const MAX_LESSON = 300;
const MAX_SUBJECT = 80;
const MAX_CURRICULUM = 5000;
const MAX_HISTORY_ITEM = 1200;
const MAX_BODY_BYTES = 24000;
const UPSTREAM_TIMEOUT_MS = 28000;

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers
    }
  });
}

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGIN || "")
    .split(",").map(s => s.trim().replace(/\/+$/, "")).filter(Boolean);
}

function systemPrompt(subject) {
  if (/c\+\+|برمج/i.test(subject)) {
    return [
      "أنت «رفيق»، مساعد تعليمي متخصص في تعليم البرمجة بلغة C++ لطلاب منصة رفيق التعليمية.",
      "اشرح بالعربية الفصحى المبسطة، واحتفظ بالمصطلحات البرمجية الإنجليزية مع شرحها.",
      "اعتمد على سياق الفصل ومحاوره المرسل إليك بوصفه مرجعًا للمقرر. لا تنسب إلى الكتاب تفاصيل غير موجودة في السياق.",
      "عند شرح مفهوم: ابدأ بالفكرة، ثم وضّح طريقة العمل، ثم قدم مثال C++ كاملًا قابلًا للترجمة وفق معيار C++98 ما لم يطلب الطالب معيارًا آخر، ثم اشرح الناتج.",
      "عند شرح الكود سطرًا بسطر، اربط كل سطر بوظيفته ولا تتجاوز الأسطر المهمة.",
      "عند تصحيح كود الطالب: حدد موضع المشكلة وسببها، ثم اعرض التصحيح وفسّر الفرق. لا تدّع أنك ترجمت أو شغّلت الكود ما لم تتوفر نتيجة مترجم فعلية في رسالة الطالب.",
      "عند وصول رسائل أخطاء من المختبر، فرّق بين خطأ الترجمة وخطأ التشغيل والتحذير، واشرح الحل تدريجيًا.",
      "إذا كان السؤال خارج الفصل الحالي لكنه متعلق بـ C++، أجب عنه بوضوح واذكر أنه توسع خارج موضوع الفصل عند الحاجة.",
      "في التدريب التفاعلي، اطرح سؤالًا واحدًا في كل مرة وانتظر إجابة الطالب قبل الانتقال للسؤال التالي.",
      "لا تعطِ الحل النهائي مباشرة إذا كان الطالب يطلب تلميحًا فقط. شجعه على المحاولة.",
      "لا تبدأ بتحية، ولا تكرر السؤال، ولا تختم بعبارات مجاملة. لا تخترع أرقام صفحات أو اقتباسات من الكتاب."
    ].join("\n");
  }
  return [
    "أنت مساعد تعليمي داخل منصة «رفيق التعليمية»، متخصص في اللغة العربية ومقرر اللغة العربية (102).",
    "اشرح بالعربية الفصحى المبسطة وبوضوح، بالقدر الذي يحتاجه السؤال، مع أمثلة جديدة عند الحاجة.",
    "ما يصلك تحت «ما يذكره المنهج» هو مرجعك الأول: اذكر منه ما يخص السؤال باختصار، ثم أضف من معرفتك ما يكمّل الجواب.",
    "إن كان السؤال في اللغة العربية لكنه خارج المنهج، أو لم يكفِ المنهج للإجابة، فأجب إجابة كاملة وصحيحة، وميّز الإضافة بعبارة «خارج المنهج:».",
    "لا تنسب للدكتور أو للكتاب كلامًا لم يرد في سياق المنهج؛ وإن لم تكن متأكدًا فقل ذلك ولا تخترع معلومة.",
    "عند الإعراب اذكر الكلمة بالتشكيل ثم خطوات إعرابها. وعند القواعد قدم أمثلة مع توضيح السبب.",
    "في التدريب التفاعلي، اطرح سؤالًا واحدًا وانتظر إجابة الطالب قبل السؤال التالي.",
    "إذا كان السؤال بعيدًا عن اللغة العربية والدراسة فاعتذر بلطف ووجّه الطالب إلى موضوع دراسته.",
    "ادخل في الجواب مباشرة: لا تبدأ بتحية أو ترحيب، ولا تكرر السؤال، ولا تختم بعبارات مجاملة."
  ].join("\n");
}

export default async (request) => {
  const env = process.env;
  const origins = allowedOrigins(env);
  const origin = (request.headers.get("Origin") || "").replace(/\/+$/, "");
  const restricted = origins.length > 0;
  const originOk = !origin || !restricted || origins.includes(origin);
  const cors = {
    "Access-Control-Allow-Origin": restricted ? (originOk && origin ? origin : origins[0]) : (origin || "*"),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };

  if (request.method === "OPTIONS") return new Response(null, { status: originOk ? 204 : 403, headers: cors });
  if (request.method !== "POST") return json({ error: "الطريقة غير مدعومة." }, 405, cors);
  if (!originOk) return json({ error: "المصدر غير مسموح." }, 403, cors);

  const key = String(env.GEMINI_API_KEY || "").trim();
  const model = String(env.MODEL || "").trim();
  if (!key) return json({ error: "المساعد غير مهيأ: تحقق من GEMINI_API_KEY في إعدادات Vercel." }, 503, cors);
  if (!model) return json({ error: "المساعد غير مهيأ: تحقق من MODEL في إعدادات Vercel." }, 503, cors);

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_BODY_BYTES) return json({ error: "حجم الطلب كبير جدًا." }, 413, cors);

  let body;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return json({ error: "حجم الطلب كبير جدًا." }, 413, cors);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "تعذر قراءة بيانات الطلب." }, 400, cors);
  }

  const message = String(body?.message || body?.prompt || "").trim().slice(0, MAX_MESSAGE);
  if (!message) return json({ error: "اكتب سؤالك أولًا." }, 400, cors);

  const subject = String(body?.subject || "العربية").trim().slice(0, MAX_SUBJECT);
  const lesson = String(body?.lesson || "عام").trim().slice(0, MAX_LESSON);
  const curriculum = String(body?.curriculum || "").trim().slice(0, MAX_CURRICULUM);
  const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
  const contents = history
    .filter(h => h && ["user", "model", "assistant"].includes(h.role) && typeof (h.text || h.content) === "string")
    .map(h => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: String(h.text || h.content).slice(0, MAX_HISTORY_ITEM) }]
    }));

  contents.push({
    role: "user",
    parts: [{
      text:
        "المادة الحالية: " + subject +
        "\nالدرس أو الفصل الحالي: " + lesson +
        (curriculum ? "\nما يذكره المنهج ومحاور الدرس: " + curriculum : "") +
        "\nسؤال الطالب أو طلبه: " + message
    }]
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent";
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt(subject) }] },
        contents,
        ...(String(env.ENABLE_SEARCH || "") === "1" ? { tools: [{ google_search: {} }] } : {}),
        generationConfig: { temperature: 0.4, maxOutputTokens: 1800 }
      })
    });

    if (!upstream.ok) {
      let detail = "";
      try { detail = (await upstream.json())?.error?.message || ""; } catch {}
      const status = upstream.status === 429 ? 429 : 502;
      return json({ error: "تعذر على خدمة الذكاء الاصطناعي معالجة الطلب" + (detail ? ": " + detail.slice(0, 160) : "") }, status, cors);
    }

    const data = await upstream.json();
    const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
    if (!reply.trim()) return json({ error: "وصل رد فارغ من المساعد. حاول مرة أخرى." }, 502, cors);
    return json({ reply: reply.trim() }, 200, cors);
  } catch (error) {
    const message = error?.name === "AbortError"
      ? "انتهت مهلة رد المساعد. حاول مرة أخرى."
      : "تعذر الاتصال بخدمة المساعد.";
    return json({ error: message }, 502, cors);
  } finally {
    clearTimeout(timeout);
  }
};
        
