// Посредник для сайта колонии Screeps (Cloudflare Worker).
// Отдаёт сайту на GitHub Pages данные из Screeps:
//   /map?shard=shard2              — сегменты 1 и 2: крипы, постройки, сводка
//   /terrain?shard=shard2&room=W1N1 — рельеф комнаты
//   /objects?shard=shard2&room=W1N1 — источники, минералы, контроллер и стены комнаты без обзора
//   POST /deploy                    — загрузить код в игру (нужен PASSWORD)
// Нужно в настройках воркера:
//   SCREEPS_TOKEN  — секрет, твой токен Screeps
//   ALLOWED_ORIGIN — адрес сайта, например https://filissimo.github.io
//   PASSWORD       — секрет, пароль на вход на сайт и на отправку в игру
//   LOCKS          — привязка KV (необязательно, но без неё замок слабее): счётчик неверных паролей
// Без пароля воркер ничего не отдаёт. Неверный пароль — пауза минута; 5 неверных подряд — час (с одного адреса).

const TTL_LIVE = 15 * 1000;       // сегмент 1: сайт спрашивает раз в 20 секунд
const TTL_STATIC = 5 * 60 * 1000; // сегмент 2: перечитываем и так, когда код сообщит об изменениях
const TTL_OBJECTS = 60 * 60 * 1000; // источники и контроллеры соседних комнат
const KEEP = ['source', 'mineral', 'controller', 'keeperLair', 'portal', 'constructedWall'];
const cache = {};

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Pass',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (!env.SCREEPS_TOKEN) return reply({ error: 'В воркере не задан SCREEPS_TOKEN' }, 500, cors);

    const url = new URL(request.url);
    if (!env.PASSWORD) return reply({ error: 'В воркере не задан PASSWORD' }, 500, cors);
    let body = null;
    if (request.method === 'POST') {
      try { body = await request.json(); } catch (e) { return reply({ error: 'Плохой запрос' }, 400, cors); }
    }
    // Замок: без верного пароля — ничего
    const denied = await checkPass(request, env, body ? body.password : request.headers.get('X-Pass'));
    if (denied) return reply(denied.body, denied.status, cors);

    // Отправка кода в игру
    if (url.pathname === '/deploy' && request.method === 'POST') {
      if (typeof body.code !== 'string' || !body.code) return reply({ error: 'Нет кода' }, 400, cors);
      const branch = String(body.branch || 'claude');
      const res = await fetch('https://screeps.com/api/user/code', {
        method: 'POST',
        headers: { 'X-Token': env.SCREEPS_TOKEN, 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ branch: branch, modules: { main: body.code } })
      });
      if (res.status === 429) return reply({ error: 'Screeps просит подождать: слишком много загрузок' }, 429, cors);
      const answer = await res.json().catch(() => ({}));
      if (!res.ok || !answer.ok) return reply({ error: 'Screeps не принял код: ' + (answer.error || res.status) }, 502, cors);
      return reply({ ok: true, branch: branch }, 200, cors);
    }

    const shard = url.searchParams.get('shard') || 'shard2';
    if (!/^shard\d+$/.test(shard)) return reply({ error: 'Шард пишется как shard2' }, 400, cors);
    const api = (path) => getJson('https://screeps.com/api' + path, env.SCREEPS_TOKEN);

    try {
      if (url.pathname === '/map') {
        const live = await cached(shard + ':seg1', TTL_LIVE, () => segment(api, shard, 1));
        // Постройки берём заново, только если код записал их после того, что у нас есть
        const hit = cache[shard + ':seg2'];
        const stale = !hit || (live && live.staticT && hit.value.t < live.staticT);
        const ttl = stale ? (hit && Date.now() - hit.time < 60 * 1000 ? Infinity : 0) : TTL_STATIC;
        const stat = await cached(shard + ':seg2', ttl, () => segment(api, shard, 2));
        return reply({ live: live, stat: stat }, 200, cors);
      }
      if (url.pathname === '/terrain') {
        const room = url.searchParams.get('room') || '';
        if (!/^[WE]\d+[NS]\d+$/.test(room)) return reply({ error: 'Неверное имя комнаты' }, 400, cors);
        const t = await cached(shard + ':terrain:' + room, Infinity, async () => {
          const a = await api('/game/room-terrain?encoded=1&shard=' + shard + '&room=' + room);
          return a.terrain && a.terrain[0] ? a.terrain[0].terrain : null;
        });
        return reply({ room: room, terrain: t }, 200, cors);
      }
      if (url.pathname === '/objects') {
        const room = url.searchParams.get('room') || '';
        if (!/^[WE]\d+[NS]\d+$/.test(room)) return reply({ error: 'Неверное имя комнаты' }, 400, cors);
        const list = await cached(shard + ':obj:' + room, TTL_OBJECTS, async () => {
          const a = await api('/game/room-objects?shard=' + shard + '&room=' + room);
          const users = a.users || {};
          const who = id => (id && users[id] ? users[id].username : '');
          return (a.objects || []).filter(o => KEEP.includes(o.type)).map(o => [
            o.x, o.y, o.type,
            o.type === 'mineral' ? o.mineralType : o.type === 'controller' ? (o.level || 0) : o.type === 'constructedWall' ? (o.hits ? 0 : 1) : 0, // стена: 1 — неразрушимая (граница зоны)
            o.type === 'controller' ? (who(o.user) || (o.reservation ? who(o.reservation.user) + ' (резерв)' : '')) : ''
          ]);
        });
        return reply({ room: room, objects: list }, 200, cors);
      }
      return reply({ error: 'Нет такого адреса. Есть /map, /terrain и /objects' }, 404, cors);
    } catch (e) {
      return reply({ error: String(e.message || e) }, 502, cors);
    }
  }
};

// ---------- Замок ----------
const PAUSE = 60, LOCK = 3600, TRIES = 5; // секунды и попытки
const memLocks = {}; // запасной вариант, если KV не привязан (живёт, пока жив воркер)
async function lockGet(env, key) {
  if (env.LOCKS) return (await env.LOCKS.get(key, 'json')) || { n: 0, until: 0 };
  return memLocks[key] || { n: 0, until: 0 };
}
async function lockSet(env, key, rec) {
  if (env.LOCKS) { if (rec) await env.LOCKS.put(key, JSON.stringify(rec), { expirationTtl: LOCK + 120 }); else await env.LOCKS.delete(key); }
  else if (rec) memLocks[key] = rec; else delete memLocks[key];
}
async function checkPass(request, env, pass) {
  const key = 'ip:' + (request.headers.get('CF-Connecting-IP') || 'unknown');
  const rec = await lockGet(env, key), now = Math.floor(Date.now() / 1000);
  if (now < rec.until) {
    const wait = rec.until - now;
    return { status: 429, body: { error: 'Подожди ' + (wait > 90 ? Math.ceil(wait / 60) + ' мин.' : wait + ' с'), locked: true, wait: wait } };
  }
  if (pass === env.PASSWORD) { if (rec.n) await lockSet(env, key, null); return null; }
  if (!pass) return { status: 401, body: { error: 'Нужен пароль', needPassword: true } };
  rec.n++;
  let left = TRIES - rec.n, wait = PAUSE;
  if (left <= 0) { rec.n = 0; left = 0; wait = LOCK; }
  rec.until = now + wait;
  await lockSet(env, key, rec);
  return { status: 403, body: { error: left ? 'Неверный пароль. Осталось попыток: ' + left + ', следующая через минуту' : 'Неверный пароль. Попытки кончились — пауза на час',
    badPassword: true, left: left, wait: wait } };
}

async function segment(api, shard, id) {
  const a = await api('/user/memory-segment?segment=' + id + '&shard=' + shard);
  return a.data ? JSON.parse(a.data) : null;
}

// Кэш: если Screeps просит подождать, отдаём последнее, что было
async function cached(key, ttl, load) {
  const hit = cache[key];
  if (hit && Date.now() - hit.time < ttl) return hit.value;
  try {
    const value = await load();
    if (value !== null && value !== undefined) cache[key] = { time: Date.now(), value: value }; // пустое не запоминаем
    return value;
  } catch (e) {
    if (hit) return hit.value;
    throw e;
  }
}

async function getJson(url, token) {
  const res = await fetch(url, { headers: { 'X-Token': token } });
  if (res.status === 429) throw new Error('Screeps просит подождать: слишком частые запросы');
  if (!res.ok) throw new Error('Screeps ответил ' + res.status);
  const body = await res.json();
  if (!body.ok) throw new Error('Screeps: ' + JSON.stringify(body));
  return body;
}

function reply(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors)
  });
}
