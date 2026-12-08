// 옮긴이 중간 서버 (Cloudflare Pages · advanced mode)
// API 키는 여기 코드에 쓰지 않아. Cloudflare 설정 > 환경 변수(Secret)에만 넣어:
//   DEEPL_KEY    : DeepL API 키 (무료 키는 끝이 :fx)
//   OPENAI_KEY   : OpenAI API 키
//   OPENAI_MODEL : 쓸 모델 이름 (예: 테스트에서 고른 모델)
//   GEMINI_KEY   : (테스트용) Google AI Studio의 Gemini API 키. 있으면 OpenAI 대신 이걸 씀
//   GEMINI_MODEL : (선택) Gemini 모델 이름. 비우면 최신 flash
//   URIMAL_KEY   : 국립국어원 우리말샘 오픈 API 인증키
//   BOOKS_KEY    : (선택) Google Books API 키. 없어도 검색은 돼 (안 되면 Open Library로)
const RULES = `너는 영어 소설을 읽는 한국어 사용자를 돕는 번역 도우미야.
- 사전 뜻을 장면에 맞춰 바꾸거나 부드럽게 풀어 쓰지 마. 사전 뜻은 앱이 따로 보여 준다.
- 해석은 하나로 확정하지 말고, 가능한 해석을 열어 둬.
- 한국어는 번역투 없이 소설 문장처럼 자연스럽게. 인물의 말투(냉소, 장난, 망설임 등)를 살려.
- 주어진 문장과 표현만 근거로 답하고, 책에 대한 기억으로 지어내지 마.
- 반드시 요청한 형식대로만 답하고, 인사나 덧붙임은 하지 마.`;

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

async function openai(env, messages, asJson) {
  // Gemini 키가 있으면 Gemini(OpenAI 호환 주소), 없으면 OpenAI
  const g = !!env.GEMINI_KEY;
  const endpoint = g ? 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions' : 'https://api.openai.com/v1/chat/completions';
  const key = g ? env.GEMINI_KEY : env.OPENAI_KEY;
  // 모델 이름이 바뀌어도 버티게: 앞에서부터 되는 걸 씀
  const models = g ? [env.GEMINI_MODEL, 'gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'].filter(Boolean)
                   : [env.OPENAI_MODEL || 'gpt-4o-mini'];
  let last = '';
  for (const model of models) {
    const body = { model, messages };
    if (asJson && !g) body.response_format = { type: 'json_object' };
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) { const j = await r.json(); return j.choices?.[0]?.message?.content || ''; }
    const why = (g ? 'gemini ' : 'openai ') + model + ' ' + r.status + ' ' + (await r.text()).replace(/\s+/g, ' ').slice(0, 120);
    last = last ? last + ' | ' + why : why;
    // 모델 없음(404/400) · 붐빔(503) · 잠깐 한도(429) · 서버 오류면 다음 모델로
    if (![400, 404, 429, 500, 503].includes(r.status)) break;
    await new Promise(res => setTimeout(res, 300));
  }
  throw new Error(last);
}

// AI가 ```json ... ``` 로 감싸서 줘도 읽기
function parseJSON(t) {
  const m = String(t).match(/\{[\s\S]*\}/);
  return JSON.parse(m ? m[0] : t);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      // 다른 사이트에서 이 서버를 쓰지 못하게
      const origin = req.headers.get('origin');
      if (origin && origin !== url.origin) return json({ error: 'forbidden' }, 403);
      // AI는 주인만: OWNER_TOKEN 이 설정돼 있으면 같은 값을 가진 기기만 허용
      const isOwner = !env.OWNER_TOKEN || req.headers.get('x-omgini-owner') === env.OWNER_TOKEN;

      if (url.pathname === '/api/status' && url.searchParams.has('test') && isOwner) {
        // 주소창에서 열어 보는 AI 점검: /api/status?test
        const out = {};
        try { const r = await openai(env, [{ role: 'user', content: 'Reply with just: ok' }]); out.ai = 'ok'; out.reply = r.slice(0, 40); out.via = env.GEMINI_KEY ? 'gemini' : 'openai'; }
        catch (e) { out.ai = 'error'; out.error = String(e.message || e); }
        if (env.URIMAL_KEY) { try { const r = await fetch(`https://opendict.korean.go.kr/api/search?key=${env.URIMAL_KEY}&req_type=json&q=${encodeURIComponent('사랑')}`); const t = await r.text(); out.urimal = r.status + ' ' + t.slice(0, 160); } catch (e) { out.urimal = 'error ' + e.message; } }
        return json(out);
      }
      if (url.pathname === '/api/status') return json({ deepl: !!env.DEEPL_KEY, ai: !!(env.GEMINI_KEY || env.OPENAI_KEY) && isOwner, owner: isOwner, kr: !!env.URIMAL_KEY, aiVia: env.GEMINI_KEY ? 'gemini' : (env.OPENAI_KEY ? 'openai' : null) });

      if (url.pathname === '/api/translate' && req.method === 'POST') {
        if (!env.DEEPL_KEY) return json({ error: 'no key' }, 503);
        const { texts } = await req.json();
        if (!Array.isArray(texts) || !texts.length || texts.length > 50) return json({ error: 'bad request' }, 400);
        const host = env.DEEPL_KEY.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
        const r = await fetch(`https://${host}/v2/translate`, {
          method: 'POST',
          headers: { 'Authorization': 'DeepL-Auth-Key ' + env.DEEPL_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: texts.map(t => String(t).slice(0, 2000)), source_lang: 'EN', target_lang: 'KO' }),
        });
        if (!r.ok) return json({ error: 'deepl ' + r.status }, 502);
        const j = await r.json();
        return json({ translations: (j.translations || []).map(t => t.text) });
      }

      if (url.pathname === '/api/usage') {
        // DeepL 이번 달 사용량 (글자 수)
        if (!env.DEEPL_KEY) return json({ error: 'no key' }, 503);
        const host = env.DEEPL_KEY.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
        const r = await fetch(`https://${host}/v2/usage`, { headers: { 'Authorization': 'DeepL-Auth-Key ' + env.DEEPL_KEY } });
        if (!r.ok) return json({ error: 'deepl ' + r.status }, 502);
        const j = await r.json(), used = j.character_count || 0, limit = j.character_limit || 0;
        return json({ deepl: { used, limit, percent: limit ? Math.round(used / limit * 1000) / 10 : null } });
      }

      if (url.pathname === '/api/gsearch') {
        // 고전 원서(프로젝트 구텐베르크) 검색 — Gutendex가 자주 멈춰서(503) 구텐베르크 본 사이트로 넘어가기
        const q = (url.searchParams.get('q') || '').trim().slice(0, 120);
        if (!q) return json({ items: [] });
        const why = [];
        const name = n => String(n || '').split(', ').reverse().join(' ');
        // 1) Gutendex (6초 안에 답 없으면 포기)
        try {
          const r = await fetch('https://gutendex.com/books?languages=en&search=' + encodeURIComponent(q), { headers: { 'User-Agent': 'omgini (student project)' }, signal: AbortSignal.timeout(6000) });
          if (r.ok) {
            const j = await r.json();
            const items = (j.results || []).filter(b => Object.keys(b.formats || {}).some(k => k.startsWith('text/plain'))).slice(0, 15)
              .map(b => ({ id: b.id, title: b.title, author: (b.authors || []).map(a => name(a.name)).join(', '), img: (b.formats || {})['image/jpeg'] || '', dl: b.download_count || 0 }));
            if (items.length) return json({ items, via: 'gutendex' });
            why.push('gutendex 0');
          } else why.push('gutendex ' + r.status);
        } catch (e) { why.push('gutendex ' + (e.name === 'TimeoutError' ? '시간 초과' : e.message)); }
        // 2) 구텐베르크 본 사이트 검색 (OPDS 목록 → 안 되면 HTML 검색 결과)
        const GH = { 'User-Agent': 'Mozilla/5.0 (omgini student project)' };
        const cover = id => `https://www.gutenberg.org/cache/epub/${id}/pg${id}.cover.medium.jpg`;
        const unx = t => String(t || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/\s+/g, ' ').trim();
        try {
          const r = await fetch('https://www.gutenberg.org/ebooks/search.opds/?sort_order=downloads&query=' + encodeURIComponent(q), { headers: GH, signal: AbortSignal.timeout(8000) });
          if (r.ok) {
            const x = await r.text(), items = [], seen = new Set();
            for (const m of x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
              const e = m[1], id = +((e.match(/<id>[^<]*\/ebooks\/(\d+)/) || [])[1] || 0);
              if (!id || seen.has(id)) continue; seen.add(id);
              items.push({ id, title: unx((e.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]), author: unx((e.match(/<content[^>]*>([\s\S]*?)<\/content>/) || [])[1]).replace(/^by\s+/i, ''), img: cover(id), dl: 0 });
              if (items.length >= 15) break;
            }
            if (items.length) return json({ items, via: 'gutenberg' });
            why.push('gutenberg 0');
          } else why.push('gutenberg ' + r.status);
        } catch (e) { why.push('gutenberg ' + e.message); }
        try {
          const r = await fetch('https://www.gutenberg.org/ebooks/search/?sort_order=downloads&query=' + encodeURIComponent(q), { headers: GH, signal: AbortSignal.timeout(8000) });
          if (r.ok) {
            const x = await r.text(), items = [], seen = new Set();
            for (const m of x.matchAll(/<li class="booklink">([\s\S]*?)<\/li>/g)) {
              const e = m[1], id = +((e.match(/href="\/ebooks\/(\d+)"/) || [])[1] || 0);
              if (!id || seen.has(id)) continue; seen.add(id);
              items.push({ id, title: unx((e.match(/<span class="title">([\s\S]*?)<\/span>/) || [])[1]), author: unx((e.match(/<span class="subtitle">([\s\S]*?)<\/span>/) || [])[1]), img: cover(id), dl: 0 });
              if (items.length >= 15) break;
            }
            if (items.length) return json({ items, via: 'gutenberg-html' });
            why.push('gutenberg-html 0');
          } else why.push('gutenberg-html ' + r.status);
        } catch (e) { why.push('gutenberg-html ' + e.message); }
        return json({ items: [], err: why.some(w => / 0$/.test(w)) ? '결과 없음' : why.join(' / ') });
      }

      if (url.pathname === '/api/gtext') {
        // 고전 원서 본문 가져오기 (구텐베르크 머리말·라이선스 잘라냄)
        const id = parseInt(url.searchParams.get('id') || '', 10);
        if (!id) return json({ error: 'bad id' }, 400);
        // 책 정보 (실패해도 본문은 따로 시도)
        let b = {}, f = {};
        try { const m = await fetch('https://gutendex.com/books/' + id, { headers: { 'User-Agent': 'omgini (student project)' }, signal: AbortSignal.timeout(4000) }); if (m.ok) { b = await m.json(); f = b.formats || {}; } } catch (e) {}
        const key = ['text/plain; charset=utf-8', 'text/plain; charset=us-ascii', 'text/plain'].find(k => f[k]) || Object.keys(f).find(k => k.startsWith('text/plain'));
        // 본문: 구텐베르크 본 서버 → 미러 서버 순서로
        const urls = [key && f[key].replace('http://', 'https://'), `https://www.gutenberg.org/cache/epub/${id}/pg${id}.txt`, `https://www.gutenberg.org/ebooks/${id}.txt.utf-8`,
          `https://gutenberg.pglaf.org/cache/epub/${id}/pg${id}.txt`, `https://aleph.gutenberg.org/cache/epub/${id}/pg${id}.txt`].filter(Boolean);
        let t = null, why = [];
        for (const u of urls) {
          try { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (omgini student project)', 'Accept': 'text/plain' }, redirect: 'follow' });
            if (r.ok) { const ct = r.headers.get('content-type') || ''; if (!/html/i.test(ct)) { t = r; break; } why.push(new URL(u).host + ' html'); } else why.push(new URL(u).host + ' ' + r.status); }
          catch (e) { why.push(new URL(u).host + ' ' + e.message); }
        }
        if (!t) return json({ error: '본문 못 받음 · ' + why.join(' / ') }, 502);
        let text = (await t.text()).replace(/\r\n?/g, '\n');
        const a = text.search(/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG[^\n]*\n/i);
        if (a >= 0) text = text.slice(text.indexOf('\n', a) + 1);
        const z = text.search(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG/i);
        if (z >= 0) text = text.slice(0, z);
        return json({ title: b.title, author: (b.authors || []).map(x => x.name.split(', ').reverse().join(' ')).join(', '), img: f['image/jpeg'] || '', text });
      }

      if (url.pathname === '/api/kr/search' || url.pathname === '/api/kr/view') {
        // 우리말샘 (국립국어원, CC BY-SA 2.0 KR)
        if (!env.URIMAL_KEY) return json({ error: 'no key' }, 503);
        const arr = x => Array.isArray(x) ? x : (x == null ? [] : [x]);
        const clean = t => String(t || '').replace(/<[^>]+>/g, '').replace(/\^/g, ' ').replace(/\s+/g, ' ').trim();
        const base = 'https://opendict.korean.go.kr/api/';
        if (url.pathname === '/api/kr/search') {
          const q = (url.searchParams.get('q') || '').trim().slice(0, 40);
          const method = ['exact', 'start', 'end', 'include'].includes(url.searchParams.get('m')) ? url.searchParams.get('m') : 'exact';
          const target = url.searchParams.get('t') === 'def' ? 9 : 1;
          if (!q) return json({ items: [] });
          const r = await fetch(`${base}search?key=${env.URIMAL_KEY}&req_type=json&part=word&advanced=y&target=${target}&method=${method}&num=100&q=${encodeURIComponent(q)}`);
          const txt = await r.text();
          let j; try { j = JSON.parse(txt); } catch (e) { return json({ error: 'urimal ' + r.status + ' ' + txt.slice(0, 120) }, 502); }
          if (j.error) return json({ error: 'urimal ' + (j.error.error_code || '') + ' ' + (j.error.message || '') }, 502);
          const items = [];
          arr(j.channel && j.channel.item).forEach(it => arr(it.sense).forEach(se => items.push({ word: clean(it.word), origin: clean(se.origin), code: se.target_code, pos: se.pos || '', def: clean(se.definition), type: se.type || '' })));
          return json({ items });
        }
        const code = (url.searchParams.get('code') || '').replace(/\D/g, '');
        if (!code) return json({ error: 'bad code' }, 400);
        const r = await fetch(`${base}view?key=${env.URIMAL_KEY}&req_type=json&method=target_code&q=${code}`);
        const txt = await r.text();
        let j; try { j = JSON.parse(txt); } catch (e) { return json({ error: 'urimal ' + r.status + ' ' + txt.slice(0, 120) }, 502); }
        if (j.error) return json({ error: 'urimal ' + (j.error.error_code || '') + ' ' + (j.error.message || '') }, 502);
        const it = arr(j.channel && j.channel.item)[0] || {};
        // 우리말샘은 wordInfo / senseInfo (예전 이름 word_info / sense_info도 받아 줌)
        const wi = arr(it.wordInfo || it.word_info)[0] || {};
        const pr = arr(wi.pronunciation_info).map(x => typeof x === 'string' ? x : x && x.pronunciation).filter(Boolean)[0] || '';
        const origin = arr(wi.original_language_info).map(x => typeof x === 'string' ? x : x && x.original_language).filter(Boolean).join('');
        const senses = arr(it.senseInfo || it.sense_info).map(se => ({
          no: se.sense_no, pos: se.pos || '', type: se.type || '', def: clean(se.definition || se.definition_original),
          // 출전이 있는 용례는 원저작자 권리라 빼고, 출전 없는 용례만
          ex: arr(se.example_info).filter(e => !e.source).map(e => clean(String(e.example || '').replace(/[{}]/g, ''))).filter(Boolean).slice(0, 2),
        }));
        return json({ code, group: String(it.group_code || ''), word: clean(wi.word), pron: pr, origin, senses });
      }

      if (url.pathname === '/api/books') {
        const q = (url.searchParams.get('q') || '').trim().slice(0, 120);
        if (!q) return json({ items: [] });
        // 같은 검색은 하루 동안 Cloudflare 캐시에서 바로
        const cache = caches.default, ck = new Request('https://cache.omgini/books?q=' + encodeURIComponent(q.toLowerCase()));
        const hit = await cache.match(ck); if (hit) return hit;
        const tfetch = (u, ms, opt = {}) => { const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms); return fetch(u, { ...opt, signal: ac.signal }).finally(() => clearTimeout(t)); };
        const google = (async () => {
          const r = await tfetch('https://www.googleapis.com/books/v1/volumes?maxResults=15&printType=books&q=' + encodeURIComponent(q) + (env.BOOKS_KEY ? '&key=' + env.BOOKS_KEY : ''), 4000);
          if (!r.ok) throw new Error('google ' + r.status);
          const j = await r.json();
          return (j.items || []).map(it => { const v = it.volumeInfo || {}; return { title: (v.title || '') + (v.subtitle ? ': ' + v.subtitle : ''), author: (v.authors || []).join(', '), pub: v.publisher || (v.publishedDate || '').slice(0, 4), img: ((v.imageLinks || {}).thumbnail || '').replace('http://', 'https://') }; });
        })();
        const ol = (async () => {
          const r = await tfetch('https://openlibrary.org/search.json?limit=12&fields=title,subtitle,author_name,publisher,first_publish_year,cover_i&q=' + encodeURIComponent(q), 6000, { headers: { 'User-Agent': 'omgini (student project)' } });
          if (!r.ok) throw new Error('openlibrary ' + r.status);
          const j = await r.json();
          return (j.docs || []).map(d => ({ title: (d.title || '') + (d.subtitle ? ': ' + d.subtitle : ''), author: (d.author_name || []).slice(0, 2).join(', '), pub: (d.publisher || [])[0] || (d.first_publish_year ? String(d.first_publish_year) : ''), img: d.cover_i ? 'https://covers.openlibrary.org/b/id/' + d.cover_i + '-M.jpg' : '' }));
        })();
        // 둘 다 동시에: 구글이 되면 구글, 아니면 먼저 오는 Open Library
        let items = [], via = '', errs = [];
        try { items = await google; via = 'google'; } catch (e) { errs.push(String(e.message || e)); }
        if (!items.length) { try { items = await ol; via = 'openlibrary'; } catch (e) { errs.push(String(e.message || e)); } }
        const res = json({ items, via, err: items.length ? '' : (errs.join(' / ') || '결과 없음') });
        if (items.length) { const c = new Response(res.clone().body, res); c.headers.set('Cache-Control', 'public, max-age=86400'); await cache.put(ck, c); }
        return res;
      }

      if (url.pathname === '/api/ai' && req.method === 'POST') {
        if (!isOwner) return json({ error: 'owner only' }, 403);
        if (!(env.GEMINI_KEY || env.OPENAI_KEY)) return json({ error: 'no key' }, 503);
        const b = await req.json();
        const sentence = String(b.sentence || '').slice(0, 1200), phrase = String(b.phrase || '').slice(0, 200);
        try {
          if (b.task === 'interpret') {
            const out = await openai(env, [
              { role: 'system', content: RULES },
              { role: 'user', content: `[문장]\n${sentence}\n[고른 표현]\n${phrase}\n\n이 문장을 한국어로 어떻게 읽을 수 있는지 3~4문장으로 설명해. 해석 가능성이 여럿이면 갈래를 나눠 보여 줘. 설명체(~야, ~해)로.` },
            ]);
            return json({ result: out.trim() });
          }
          if (b.task === 'ocr') {
            // 사진 속 책 본문 읽기 (Gemini 비전)
            const img = String(b.image || '');
            if (!img.startsWith('data:image/') || img.length > 6e6) return json({ error: 'bad image' }, 400);
            const out = await openai(env, [
              { role: 'user', content: [
                { type: 'text', text: '사진은 영어 책의 한 페이지야. 본문 글자만 사진에 보이는 그대로 옮겨 적어. 문단 하나를 한 줄로 쓰고, 문단 사이는 줄바꿈 하나로 나눠. 줄 끝 하이픈으로 끊긴 단어는 이어 붙여. 쪽 번호, 머리글, 책 제목 줄은 빼. 번역하거나 고치거나 설명을 덧붙이지 마. 글자가 없으면 빈 문자열만 답해.' },
                { type: 'image_url', image_url: { url: img } },
              ] },
            ]);
            return json({ result: String(out || '').replace(/^```[a-z]*\n?|```$/g, '').trim() });
          }
          if (b.task === 'alts') {
            const out = await openai(env, [
              { role: 'system', content: RULES },
              { role: 'user', content: `[문장]\n${sentence}\n[원문 표현]\n${phrase}\n\n이 장면에서 원문 표현과 뉘앙스(감정의 결, 태도, 강도, 말투)가 가장 가까운 영어 표현을 최대 3개 골라. 문장 구조상 쉽게 끼워지는 단어가 아니라 느낌이 가장 비슷한 표현을 우선하고, 가까운 순서대로 줘. 문장에 넣을 때는 시제와 형태를 맞춰. 비슷하더라도 원문과 어떻게 다른지(무엇이 더해지거나 빠지는지)를 꼭 짚어. JSON으로만 답해: {"alts":[{"e":"바꿔 넣을 영어 표현","k":"짧은 한국어 뜻","n":"원문과 비교한 뉘앙스 차이 한 문장(~해 체)","ex":"그 표현을 쓴 짧은 영어 예문"}]}` },
            ], true);
            const parsed = parseJSON(out);
            return json({ result: Array.isArray(parsed.alts) ? parsed.alts.slice(0, 3) : [] });
          }
          return json({ error: 'unknown task' }, 400);
        } catch (e) {
          return json({ error: String(e.message || e) }, 502);
        }
      }
      return json({ error: 'not found' }, 404);
    }
    const res=await env.ASSETS.fetch(req);
    if(/\.(html|js|css)$|\/$/.test(url.pathname)){const r2=new Response(res.body,res);r2.headers.set('Cache-Control','no-cache');return r2;}
    return res;
  },
};
