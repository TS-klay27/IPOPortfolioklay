    // App shells: side navigation scrolls the app's own content and follows the reading position.
    const axEl = $('.ax', body);
    if (axEl) {
      const main = $('.ax-main', axEl), links = $$('[data-ax-go]', axEl), secs = links.map(l => $('#' + l.dataset.axGo, main)), prog = $('.win-progress', body); let spy = 0, hold = 0;
      axEl.addEventListener('click', e => { const b = e.target.closest('[data-ax-go]'); if (!b) return; const s = $('#' + b.dataset.axGo, main); if (s) main.scrollTo({ top: Math.max(0, s.offsetTop - 8), behavior: reduced() ? 'auto' : 'smooth' }); hold = performance.now() + 1000; links.forEach(l => l.classList.toggle('on', l === b)); });   // the chosen section stays lit, even a short last one
      main.addEventListener('scroll', () => {
        if (spy) return; spy = requestAnimationFrame(() => {
          spy = 0; const m = main.scrollHeight - main.clientHeight, y = main.scrollTop; prog.style.setProperty('--sp', m > 0 ? y / m : 0);
          if (performance.now() < hold) return;
          let cur = 0; secs.forEach((s, i) => { if (s && s.offsetTop - y < main.clientHeight * .35) cur = i; }); if (m > 0 && y >= m - 4) cur = secs.length - 1;
          links.forEach((l, i) => l.classList.toggle('on', i === cur));
        });
      }, { passive: true });
    }
    if (k === 'about') {
      const B = [
        ['i-compass', '01 / Growing through experience', 'My own path', [['Learn from my mistakes', "I've made decisions I would handle differently today. I believe that mistakes are part of growing up, and I try to learn from them instead of allowing them to define who I am."], ['Walk at my own pace', "I don't have everything figured out yet. Sometimes I question my direction, but I've learned that I don't need to follow someone else's path to make progress. I want to build a future that feels like my own."], ['Keep going when things get difficult', "Not everything works on the first attempt. Whether I'm struggling with an assignment or fixing a technical problem, I try different solutions, learn from what went wrong and keep moving forward."]]],
        ['i-heart', '02 / Understanding who I am', 'My inner voice', [['Write what I feel', 'Music and writing have become important ways for me to express myself. Sometimes I find it easier to explain my thoughts through lyrics than through an ordinary conversation. Creating helps me understand myself better.'], ['Be honest with myself', "I have moments of doubt, and I don't always know exactly what I want or how I feel. I want to understand those moments rather than pretend everything is perfect. Knowing myself also means accepting the things I still need to work on."], ['Create without pretending', "I don't want to copy someone else's personality just to fit in. Whether I'm making music, designing something or developing a project, I prefer to experiment and find a style that represents me."]]],
        ['i-globe', '03 / Remembering what matters', 'My roots &amp; connections', [['Never forget where I come from', "I'm from Ecuador, and my roots are an important part of who I am. Living in Spain has also become part of my story. I want to keep my identity while learning from the different people, cultures and experiences around me."], ['Value the people who support me', "My family has an important place in my life, especially my mother and sister. Their words and support have helped me during difficult moments. They remind me that becoming independent doesn't mean forgetting the people who have been there for me."], ['Respect different stories', "Everyone has a different background, different experiences and their own way of understanding life. I don't believe I have all the answers. I want to listen, respect other perspectives and learn without judging people too quickly."]]],
        ['i-spark', '04 / Building something meaningful', 'My ideas in action', [['Learn by building', 'I study Microcomputer Systems and Networks (SMX), and I enjoy understanding how technology works beyond the theory. Working with Linux, Windows Server, virtual machines and networks has taught me that real learning often comes from experimenting and solving problems.'], ['Turn ideas into projects', "I enjoy turning ideas into something that actually works. My personal portfolio and Lilith, the AI assistant I'm developing, are examples of this. I like programming, testing new possibilities and improving projects as I learn new skills."], ['Make what I do meaningful', "I want my knowledge and creativity to have a purpose beyond myself. Whether I'm collaborating with classmates, sharing what I've learned or creating useful technology, I want my actions to contribute something positive to the people around me."]]],
      ];
      let n = 0; const tones = ['', 'tone-b', 'tone-v', ''];
      $('#paradigm-map', body).innerHTML = B.map(([ic, small, h, leaves], bi) => `<section class="card spot branch rv ${tones[bi]}"><header><span class="ico-shell"><svg class="i"><use href="#${ic}"/></svg></span><div><small>${small}</small><h4>${h}</h4></div></header>${leaves.map(([q, a]) => `<details class="leaf"><summary><span class="n">${String(++n).padStart(2, '0')}</span><span>${q}</span><span class="p" aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</section>`).join('');
    }
    if (k === 'resume') {
      const toggles = $$('[data-cv-toggle]', body);
      const set = (key, open) => { const b = toggles.find(t => t.dataset.cvToggle === key), p = $('#cv-' + key, body); p.hidden = !open; b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Hide CV −' : 'View CV +'; if (open) $$('img[data-src]', p).forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); }); };
      toggles.forEach(b => b.addEventListener('click', () => { const key = b.dataset.cvToggle, open = b.getAttribute('aria-expanded') !== 'true'; toggles.forEach(t => set(t.dataset.cvToggle, open && t === b)); if (open) $('#cv-' + key, body).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); }));
      $$('[data-cv-close]', body).forEach(b => b.addEventListener('click', () => { set(b.dataset.cvClose, false); toggles.find(t => t.dataset.cvToggle === b.dataset.cvClose).focus(); }));
      body.addEventListener('click', e => { const img = e.target.closest('.cv-pages img'); if (img) lightbox(img.src, img.alt); });
      $$('[data-thumb]', body).forEach(im => { const src = $('#' + im.dataset.thumb + ' img[data-src]', body); if (src) im.src = src.dataset.src; });
    }
    if (k === 'certificates') {
      const C = CERTS;
      const esc = s => s.replace(/&/g, '&amp;');
      const COL = { Sustainability: '#8ff0bd', Systems: '#5ff3e6', Networks: '#7fdcff', 'AI & Productivity': '#c4adff', 'Microsoft Office': '#ffd58f', Hardware: '#ff9fb0' };
      $('#cert-grid', body).innerHTML = C.map(([t, cat, f, img], i) => `<article class="card hov cert" data-cat="${esc(cat)}" data-i="${i}" data-f="${f}"><button class="cert-prev" type="button" aria-label="Preview ${esc(t)}"><img src="${img}" alt="Preview of ${esc(t)} certificate" loading="lazy" decoding="async"><span class="ce-num">${String(i + 1).padStart(2, '0')}</span><span class="ce-sw" style="--sw:${COL[cat]}"></span></button><div class="cert-body"><span class="cert-cat">${String(i + 1).padStart(2, '0')} / ${esc(cat)}</span><h3>${esc(t)}</h3><p>Institut Sa Palomera · June 2026</p><div class="cv-actions"><a class="btn primary" href="pdfs/${f}" target="_blank" rel="noopener">Open PDF <svg class="i"><use href="#i-ext"/></svg></a><a class="btn" href="pdfs/${f}" download="${f}"><svg class="i"><use href="#i-down"/></svg>Download</a></div></div></article>`).join('');
      const cats = ['All', ...new Set(C.map(c => c[1]))], count = c => C.filter(x => x[1] === c).length;
      const fl = $('#cert-filters', body), side = $('.ce-cats', body);
      fl.innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-f="${esc(c)}">${esc(c)}<span>${c === 'All' ? C.length : count(c)}</span></button>`).join('');
      side.innerHTML = cats.slice(1).map(c => `<button type="button" data-f="${esc(c)}"><i class="sw" style="--sw:${COL[c]}"></i><span class="lb">${esc(c)}</span><b>${count(c)}</b></button>`).join('');
      $('#ce-total', body).textContent = C.length;
      $('#ce-bar', body).innerHTML = cats.slice(1).map((c, k) => `<i style="--n:${count(c)};--sw:${COL[c]};--k:${k}" title="${esc(c)}: ${count(c)}"></i>`).join('');
      $('#ce-legend', body).innerHTML = cats.slice(1).map(c => `<span style="--sw:${COL[c]}">${esc(c)} · ${count(c)}</span>`).join('');
      const filter = f => {
        $$('button', fl).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.f === f)));
        $$('button', side).forEach(x => x.classList.toggle('on', x.dataset.f === f));
        let shown = 0; $$('.cert', body).forEach(c => { const on = f === 'All' || c.dataset.cat === f; c.classList.toggle('hidden', !on); shown += on; });
        $('#cert-count', body).textContent = shown + (shown === 1 ? ' DOCUMENT' : ' DOCUMENTS');
      };
      fl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) filter(b.dataset.f); });
      side.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.classList.contains('on'); filter(on ? 'All' : b.dataset.f); const main = $('.ax-main', body), g = $('#ce-gallery', body); main.scrollTo({ top: g.offsetTop - 8, behavior: reduced() ? 'auto' : 'smooth' }); });
      // Viewer: a large preview with previous / next across the documents currently shown.
      const view = start => {
        const list = $$('.cert:not(.hidden)', body); let i = Math.max(0, list.indexOf(start));
        const v = document.createElement('div'); v.className = 'cv-view'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Certificate preview');
        v.innerHTML = `<button class="nav" type="button" data-step="-1" aria-label="Previous certificate"><svg class="i"><use href="#i-back"/></svg></button><figure><img alt=""><figcaption><small></small><strong></strong><span class="acts"><a class="btn primary" target="_blank" rel="noopener">Open PDF <svg class="i"><use href="#i-ext"/></svg></a><a class="btn"><svg class="i"><use href="#i-down"/></svg>Download</a></span></figcaption></figure><button class="nav" type="button" data-step="1" aria-label="Next certificate"><svg class="i"><use href="#i-next"/></svg></button><button class="btn x" type="button">Close ×</button>`;
        const img = $('img', v), small = $('small', v), strong = $('strong', v), [open, dl] = $$('.acts a', v);
        if (list.length < 2) $$('.nav', v).forEach(n => { n.style.visibility = 'hidden'; });
        const show = n => {
          Ach.unlock('cert');
          i = (n + list.length) % list.length; const c = list[i], src = $('.cert-prev img', c), f = c.dataset.f;
          img.src = src.src; img.alt = src.alt; img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
          small.textContent = `${String(+c.dataset.i + 1).padStart(2, '0')} · ${c.dataset.cat.replace(/&amp;/g, '&')} · ${i + 1} / ${list.length}`; strong.textContent = $('h3', c).textContent;
          open.href = dl.href = 'pdfs/' + f; dl.setAttribute('download', f);
        };
        const close = () => { v.remove(); document.removeEventListener('keydown', key, true); $('.cert-prev', list[i]).focus({ preventScroll: true }); };
        const key = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); close(); } else if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); } };
        v.addEventListener('click', e => { const s = e.target.closest('[data-step]'); if (s) show(i + +s.dataset.step); else if (e.target === v || e.target.closest('.x')) close(); });
        document.addEventListener('keydown', key, true); document.body.append(v); show(i); $('.nav[data-step="1"]', v).focus({ preventScroll: true });
      };
      $('#cert-grid', body).addEventListener('click', e => { const p = e.target.closest('.cert-prev'); if (p) view(p.closest('.cert')); });
    }
    if (k === '7hhep') {
      // Every listener lives on nodes inside this window, so closing the window releases them all.
      const shell = $('.hx-shell', body), root = $('.hx', shell), main = $('.hx-main', root);   // the scene library lives in shell, outside .hx
      // --- Scene details: drawn once with a fixed seed (same picture every time, no assets to download) ---
      let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const NS = 'http://www.w3.org/2000/svg';
      const add = (parent, tag, attrs) => { const e = document.createElementNS(NS, tag); for (const a in attrs) e.setAttribute(a, attrs[a]); parent.append(e); return e; };
      const starField = (g, n, maxY) => { for (let i = 0; i < n; i++) add(g, 'circle', { cx: (rnd() * 1200).toFixed(1), cy: (rnd() * maxY).toFixed(1), r: (rnd() * 1.2 + .3).toFixed(2), class: i % 6 ? '' : 'tw', style: `animation-delay:${(rnd() * 3.6).toFixed(2)}s` }); };
      starField($('.hx-stars', shell), 80, 300);
      starField($('.hx-cstars', shell), 50, 320);
      starField($('.hx-dstars', shell), 24, 200);
      const city = $('.hx-city', shell);
      for (let x = -20; x < 1220;) { const w = 34 + rnd() * 56, h = 50 + rnd() * 150; add(city, 'rect', { x: x.toFixed(1), y: (500 - h).toFixed(1), width: w.toFixed(1), height: (h + 110).toFixed(1), fill: 'url(#hxg-farcity)', opacity: '.6' }); x += w + 2 + rnd() * 14; }
      for (let x = -30; x < 1230;) {
        const w = 46 + rnd() * 70, h = 70 + rnd() * 200, y = 600 - h;
        add(city, 'rect', { x: x.toFixed(1), y: y.toFixed(1), width: w.toFixed(1), height: h.toFixed(1), fill: '#06151a' });
        for (let wy = y + 12; wy < 590; wy += 16) for (let wx = x + 7; wx < x + w - 8; wx += 12) if (rnd() < .16) add(city, 'rect', { x: wx.toFixed(1), y: wy.toFixed(1), width: '5', height: '7', fill: rnd() < .55 ? '#f1c98a' : '#7fe9e3', opacity: (.35 + rnd() * .5).toFixed(2) });
        x += w + 4 + rnd() * 10;
      }
      const peb = $('.hx-peb', shell);
      for (let row = 0; row < 5; row++) for (let i = 0; i < 9; i++) {
        const rx = 26 + rnd() * 22, cx = i * 70 + (row % 2) * 34 + rnd() * 10 - 10, cy = 300 - row * 34 - rnd() * 8;
        add(peb, 'ellipse', { cx: cx.toFixed(1), cy: cy.toFixed(1), rx: rx.toFixed(1), ry: (rx * .62).toFixed(1), fill: 'url(#hxg-peb)' });
        add(peb, 'ellipse', { cx: (cx - rx * .25).toFixed(1), cy: (cy - rx * .25).toFixed(1), rx: (rx * .35).toFixed(1), ry: (rx * .12).toFixed(1), fill: '#effffb', opacity: '.16' });
      }
      $$('.hx-fx', root).forEach(fx => { for (let i = 0; i < 7; i++) { const s = document.createElement('span'); s.style.cssText = `--x:${(rnd() * 100).toFixed(1)}%;--s:${(1.5 + rnd() * 2.5).toFixed(1)}px;--t:${(7 + rnd() * 8).toFixed(1)}s;--dl:${(-rnd() * 12).toFixed(1)}s;--dx:${(rnd() * 80 - 40).toFixed(0)}px`; fx.append(s); } });

      // --- Chapters and session progress (kept in memory only; nothing is stored) ---
      const tabs = $$('[role="tab"]', root), views = tabs.map(t => $('#' + t.getAttribute('aria-controls'), root)), nav = tabs[0].parentElement;
      const seen = new Set();
      const paint = cur => {
        $$('[data-explored-count]', root).forEach(e => { e.textContent = seen.size + ' / ' + (tabs.length - 1); });
        if (seen.size >= tabs.length - 1) Ach.unlock('habits');
        $$('.hx-jbar i', root).forEach(i => { const n = +i.dataset.j; i.classList.toggle('seen', seen.has(n)); i.classList.toggle('cur', n === cur); });
        tabs.forEach((t, n) => t.classList.toggle('seen', seen.has(n)));
        $$('.hx-chap', root).forEach(c => c.classList.toggle('seen', seen.has(+c.dataset.go)));
        $$('[data-jchip]', root).forEach(c => c.classList.toggle('seen', seen.has(+c.dataset.jchip)));
      };
      const show = (v, focus) => {
        tabs.forEach((t, j) => { const on = j === v; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; views[j].hidden = !on; });
        root.dataset.view = v; if (v > 0) seen.add(v); paint(v);
        main.scrollTop = 0;
        if (nav.scrollWidth > nav.clientWidth + 1) { const a = nav.getBoundingClientRect(), b = tabs[v].getBoundingClientRect(); nav.scrollLeft += b.left - a.left - (a.width - b.width) / 2; }   // mobile tab bar: keep the current habit in view
        if (focus) tabs[v].focus({ preventScroll: true });
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
      nav.addEventListener('keydown', e => {
        const i = tabs.indexOf(document.activeElement); if (i < 0) return;
        const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return;
        e.preventDefault(); show((n + tabs.length) % tabs.length, true);
      });
      root.addEventListener('click', e => {
        const go = e.target.closest('[data-go]'); if (go) { show(+go.dataset.go); return; }
        if (e.target.closest('[data-goto="mission"]')) { show(2); const m = $('#hx-mission', root); main.scrollTop = m.getBoundingClientRect().top - main.getBoundingClientRect().top - 24; }
      });

      // --- Habit 01: IDEA → INITIATIVE → ACTION → LEARNING ---
      const cyc = $('.hx-cyc', root), stg = $$('.hx-stg', cyc), stages = stg.map(s => $('#' + s.getAttribute('aria-controls'), cyc));
      const count = $('[data-step-count] b', cyc), next = $('[data-step-next]', cyc); let cur = 0;
      const step = (i, reveal) => {
        cur = (i + stg.length) % stg.length; cyc.style.setProperty('--step', cur);
        stg.forEach((s, j) => { s.setAttribute('aria-pressed', String(j === cur)); s.parentElement.classList.toggle('done', j < cur); stages[j].hidden = j !== cur; });
        count.textContent = cur + 1;
        next.firstChild.textContent = cur === stg.length - 1 ? 'Start again' : 'Next stage';
        if (reveal) { const r = stages[cur].getBoundingClientRect(), b = main.getBoundingClientRect(); if (r.bottom > b.bottom - 8) main.scrollBy({ top: r.bottom - b.bottom + 24, behavior: reduced() ? 'auto' : 'smooth' }); }
      };
      stg.forEach((s, i) => s.addEventListener('click', () => step(i, true)));
      next.addEventListener('click', () => step(cur + 1, true));
      $('[data-step-prev]', cyc).addEventListener('click', () => step(cur - 1, true));

      // --- Habit 03: Rocks, Pebbles & Sand ---
      $$('.hx-lv', root).forEach(lv => {
        const b = $('.hx-lv-btn', lv), label = $('span', b), closed = label.textContent, items = $('#' + b.getAttribute('aria-controls'), lv);
        const toggle = () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open)); lv.classList.toggle('open', open); items.inert = !open; label.textContent = open ? label.dataset.openLabel : closed; };
        b.addEventListener('click', toggle);
        $('.hx-lv-art', lv).addEventListener('click', toggle);
      });

      // --- Habit 07: Sharpen the Saw — weekly care for four dimensions, saved in this browser only ---
      starField($('.hx-sstars', shell), 46, 300);
      const saw = $('.hx-saw', root), segs = $('.hx-ring-segs', saw), hits = $('.hx-ring-hits', saw), teeth = $('.hx-ring-teeth', saw);
      { // the circular saw: 44 teeth around the hub
        let d = ''; const N = 44;
        for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI * 2, a1 = (i + .55) / N * Math.PI * 2, a2 = (i + 1) / N * Math.PI * 2; d += `${i ? 'L' : 'M'}${(98 * Math.cos(a0)).toFixed(2)} ${(98 * Math.sin(a0)).toFixed(2)}L${(113 * Math.cos(a1)).toFixed(2)} ${(113 * Math.sin(a1)).toFixed(2)}L${(98 * Math.cos(a2)).toFixed(2)} ${(98 * Math.sin(a2)).toFixed(2)}`; }
        add(teeth, 'path', { d: d + 'Z', fill: '#0c2a30', stroke: 'rgba(95,243,230,.45)', 'stroke-width': '1' });
      }
      // One segment per activity: physical top-left, social bottom-left, mental top-right, spiritual bottom-right (like the cards).
      const QUAD = { m: -90, v: 0, s: 90, p: 180 }, COL = { p: '#8ff0bd', s: '#ffd58f', m: '#5ff3e6', v: '#c4adff' };
      const arc = (r, a, b) => { const x = t => (r * Math.cos(t * Math.PI / 180)).toFixed(2), y = t => (r * Math.sin(t * Math.PI / 180)).toFixed(2); return `M${x(a)} ${y(a)}A${r} ${r} 0 0 1 ${x(b)} ${y(b)}`; };
      for (const k in QUAD) {
        for (let i = 0; i < 3; i++) { const a = QUAD[k] + 5 + i * 27.5; add(segs, 'path', { d: arc(80, a, a + 23), class: 'seg', 'data-act': k + (i + 1), style: `--c:${COL[k]}` }); }
        const a = QUAD[k], w = `M0 0L${(118 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(118 * Math.sin(a * Math.PI / 180)).toFixed(1)}${arc(118, a, a + 90).replace(/^M[^A]+/, '')}Z`;
        add(hits, 'path', { d: w, 'data-dim': k, class: 'hit' });
      }
      const H7 = 'kos-7hhep-saw';
      const isoWeek = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = t.getUTCFullYear(), n = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7); return { id: `${y}-W${String(n).padStart(2, '0')}`, n }; };
      const load = () => { let s; try { s = JSON.parse(localStorage.getItem(H7)) || {}; } catch (_) { s = {}; } return { weeks: s.weeks && typeof s.weeks === 'object' ? s.weeks : {}, log: Array.isArray(s.log) ? s.log : [] }; };
      let st = load(); const wk = isoWeek(new Date());
      const week = () => (st.weeks[wk.id] = st.weeks[wk.id] || { done: [], note: '' });
      const save = () => { try { localStorage.setItem(H7, JSON.stringify(st)); } catch (_) {} };
      const boxes = $$('input[data-act]', saw), cards = $$('.hx-dim', saw);
      $('[data-h7="wk"]', saw).textContent = String(wk.n).padStart(2, '0');
      const paintSaw = () => {
        const done = new Set((st.weeks[wk.id] || {}).done || []);
        boxes.forEach(b => { b.checked = done.has(b.dataset.act); b.closest('li').classList.toggle('on', b.checked); });
        $$('.seg', segs).forEach(s => s.classList.toggle('on', done.has(s.dataset.act)));
        cards.forEach(c => { $('[data-h7="dim"]', c).textContent = $$('input:checked', c).length; });
        $('[data-h7="week"]', saw).textContent = done.size;
        $('[data-h7="total"]', saw).textContent = Object.values(st.weeks).reduce((n, w) => n + ((w && w.done) || []).length, 0);
      };
      // Cards: the reflection and this week's checklist open like Habit 03's levels.
      cards.forEach(card => {
        const b = $('.hx-dim-btn', card), label = $('span', b), closed = label.textContent, inner = $('#' + b.getAttribute('aria-controls'), card);
        card.h7open = open => { b.setAttribute('aria-expanded', String(open)); card.classList.toggle('open', open); inner.inert = !open; label.textContent = open ? label.dataset.openLabel : closed; };
        b.addEventListener('click', () => card.h7open(b.getAttribute('aria-expanded') !== 'true'));
        card.h7open(false);
      });
      hits.addEventListener('click', e => {
        const h = e.target.closest('[data-dim]'); if (!h) return; const card = $(`.hx-dim[data-dim="${h.dataset.dim}"]`, saw);
        card.h7open(true); card.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' });
      });
      saw.addEventListener('change', e => {
        const b = e.target.closest('input[data-act]'); if (!b) return;
        const w = week(), s = new Set(w.done); if (b.checked) s.add(b.dataset.act); else s.delete(b.dataset.act); w.done = [...s]; save(); paintSaw();
      });
      // Weekly reflection: one note per week, saved as it is written; earlier weeks stay readable.
      const note = $('[data-h7="note"]', root), saved = $('[data-h7="saved"]', root), past = $('[data-h7="past"]', root);
      const paintPast = () => {
        const ul = $('ul', past); ul.textContent = '';
        Object.keys(st.weeks).filter(id => id !== wk.id && st.weeks[id] && st.weeks[id].note).sort().reverse().forEach(id => {
          const li = document.createElement('li'), t = document.createElement('b'), p = document.createElement('p');
          t.textContent = id.replace('-W', ' · W'); p.textContent = st.weeks[id].note; li.append(t, p); ul.append(li);
        });
        past.hidden = !ul.children.length;
      };
      let nt = 0;
      note.addEventListener('input', () => { clearTimeout(nt); saved.textContent = '…'; nt = setTimeout(() => { week().note = note.value.slice(0, 2000); save(); saved.textContent = 'Saved'; }, 450); });
      // Improvements: newest first, plain text only.
      const form = $('[data-h7="form"]', root), entry = $('input', form), log = $('[data-h7="log"]', root), empty = $('[data-h7="empty"]', root);
      const paintLog = () => {
        if (!log.isConnected) return;
        log.textContent = '';
        st.log.forEach((it, i) => {
          const li = document.createElement('li'), d = document.createElement('time'), p = document.createElement('span'), x = document.createElement('button');
          d.dateTime = new Date(it.t).toISOString(); d.textContent = new Date(it.t).toLocaleDateString(I18n.locale, { day: 'numeric', month: 'short' });
          p.textContent = it.text; x.type = 'button'; x.className = 'hx-x'; x.dataset.i = i; x.setAttribute('aria-label', I18n.t('Remove')); x.innerHTML = '<svg class="i"><use href="#i-close"/></svg>';
          li.append(d, p, x); log.append(li);
        });
        empty.hidden = st.log.length > 0;
      };
      form.addEventListener('submit', e => { e.preventDefault(); const v = entry.value.trim().slice(0, 160); if (!v) return; st.log.unshift({ t: Date.now(), text: v }); st.log = st.log.slice(0, 60); save(); entry.value = ''; paintLog(); });
      log.addEventListener('click', e => { const x = e.target.closest('.hx-x'); if (!x) return; st.log.splice(+x.dataset.i, 1); save(); paintLog(); });
      I18n.sub(paintLog);
      $('[data-h7="clear"]', root).addEventListener('click', () => {
        if (!confirm(I18n.t('Clear the checklist, the reflections and the improvements saved in this browser?'))) return;
        try { localStorage.removeItem(H7); } catch (_) {}
        st = load(); note.value = ''; saved.textContent = ''; paintSaw(); paintPast(); paintLog();
      });
      note.value = (st.weeks[wk.id] || {}).note || '';
      paintSaw(); paintPast(); paintLog();
      paint(0);
    }
    if (k === 'contact') body.addEventListener('click', e => {
      const a = e.target.closest('a[href^="mailto:"],a[href^="tel:"]'), card = a && (a.closest('.ct-ch') || a.closest('.ct-cta')); if (!card) return;
      card.classList.remove('firing'); void card.offsetWidth; card.classList.add('firing'); setTimeout(() => card.classList.remove('firing'), 950);
    });
    if (k === 'terminal') {
      // kosh: a small, safe command line. User input is only ever written as text (h() escapes it); nothing is evaluated.
      const root = $('.tm', body), out = $('.tm-out', root), form = $('.tm-line', root), inp = $('.tm-in', root), chips = $('.tm-chips', root);
      const L = (en, es, ca) => ({ en, es, ca })[I18n.lang] || en;   // the terminal speaks the portfolio's language; commands stay in English
      const h = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
      const cmd = (c, label = c) => `<button type="button" class="tm-cmd" data-cmd="${h(c)}">${h(label)}</button>`;
      const print = (html, cls = '') => { const d = document.createElement('div'); d.className = 'tm-l ' + cls; d.innerHTML = html; out.append(d); out.scrollTop = out.scrollHeight; return d; };
      const pause = ms => wait(ms);   // simulated network timing, not an animation: same pace with reduced motion
      const PS = '<span class="tm-ps">guest@kluivert-os:~$</span> ';
      const t0 = performance.now(), hist = []; let hi = 0, busy = false, cancel = false;
      const APP = { taskmgr: 'taskmgr', 'task-manager': 'taskmgr', about: 'about', resume: 'resume', cv: 'resume', certificates: 'certificates', certs: 'certificates', projects: 'projects', '7hhep': '7hhep', '7hhep.exe': '7hhep', habits: '7hhep', contact: 'contact', game: 'arcade', 'kpc-game': 'arcade', kpc: 'arcade', 'kpc-game.exe': 'arcade', room: 'lab' };
      const go = r => { if (r === 'arcade') Arcade.launch(); Router.go(r); };
      const CV_PDF = 'pdfs/CV-Europass-Kluivert-Peralta.pdf', MISSION_PDF = 'pdfs/%%MISSION_PDF%%';
      const PROJECTS = () => [
        ['KPC GAME', L('3D puzzle game: 25 levels across 5 zones.', 'Juego de puzle 3D: 25 niveles en 5 zonas.', 'Joc de trencaclosques 3D: 25 nivells en 5 zones.'), 'game'],
        ['KLUIVERT Portfolio', L('This interactive portfolio: a 3D room with KLUIVERT OS running on the computer.', 'Este portfolio interactivo: una habitación 3D con KLUIVERT OS en el ordenador.', 'Aquest portfolio interactiu: una habitació 3D amb KLUIVERT OS a l’ordinador.'), 'open projects'],
        ['Lilith', L('The AI assistant I am developing.', 'El asistente de IA que estoy desarrollando.', 'L’assistent d’IA que estic desenvolupant.'), 'open projects'],
        ['7HHEP.EXE', L('The 7 Habits: a personal development app inside KLUIVERT OS.', 'Los 7 hábitos: una app de desarrollo personal dentro de KLUIVERT OS.', 'Els 7 hàbits: una app de desenvolupament personal dins de KLUIVERT OS.'), 'open 7hhep'],
      ];
      const SKILLS = () => [
        [L('Technical (IT)', 'Técnicas (IT)', 'Tècniques (IT)'), 'Computer Networking · Network Configuration · Network Troubleshooting · Windows System Administration · Linux System Administration · Operating System Installation · User and Group Management · Network Security Fundamentals · Task Automation · Basic Mobile Phone Repair'],
        [L('Office & digital tools', 'Ofimática y herramientas digitales', 'Ofimàtica i eines digitals'), 'Advanced Microsoft Excel · Pivot Tables and Charts · Excel Dashboard Creation · Microsoft Access · Microsoft Word · Microsoft PowerPoint · Artificial Intelligence Tools'],
        [L('Personal', 'Personales', 'Personals'), L('Customer service · Teamwork · Communication · Problem-solving · Adaptability · Responsibility · Working under pressure · Organisation and prioritisation', 'Atención al cliente · Trabajo en equipo · Comunicación · Resolución de problemas · Adaptabilidad · Responsabilidad · Trabajo bajo presión · Organización y priorización', 'Atenció al client · Treball en equip · Comunicació · Resolució de problemes · Adaptabilitat · Responsabilitat · Treball sota pressió · Organització i priorització')],
      ];
      const HELP = () => [
        ['help', L('show this list', 'mostrar esta lista', 'mostrar aquesta llista')],
        ['whoami', L('who I am, in one line', 'quién soy, en una línea', 'qui soc, en una línia')],
        ['neofetch', L('system info… about me', 'info del sistema… sobre mí', 'info del sistema… sobre mi')],
        ['ls', L('list files (try: ls certificates, ls projects)', 'listar archivos (prueba: ls certificates, ls projects)', 'llistar fitxers (prova: ls certificates, ls projects)')],
        ['open <app>', L('open an app: about, resume, certificates, projects, 7hhep, contact, game', 'abrir una app: about, resume, certificates, projects, 7hhep, contact, game', 'obrir una app: about, resume, certificates, projects, 7hhep, contact, game')],
        ['skills', L('my skills', 'mis habilidades', 'les meves habilitats')],
        ['cv', L('my CV (window + PDF)', 'mi CV (ventana + PDF)', 'el meu CV (finestra + PDF)')],
        ['contact', L('how to reach me', 'cómo contactarme', 'com contactar-me')],
        ['ping kluivert', L('check if I am online', 'comprobar si estoy en línea', 'comprovar si estic en línia')],
        ['traceroute kluivert', L('follow the route to me', 'seguir la ruta hasta mí', 'seguir la ruta fins a mi')],
        ['lang en|es|ca', L('change the language', 'cambiar el idioma', 'canviar l’idioma')],
        ['git log', L('my story, commit by commit', 'mi historia, commit a commit', 'la meva història, commit a commit')],
        ['top', L('my skills as running processes (Task Manager)', 'mis habilidades como procesos (Administrador de tareas)', 'les meves habilitats com a processos (Administrador de tasques)')],
        ['achievements', L('your progress exploring this portfolio', 'tu progreso explorando este portfolio', 'el teu progrés explorant aquest portfolio')],
        ['history · clear · exit', L('previous commands · clean screen · close', 'comandos anteriores · limpiar · cerrar', 'ordres anteriors · netejar · tancar')],
      ];
      const LIST = ['help', 'whoami', 'neofetch', 'ls', 'open', 'cd', 'cat', 'skills', 'cv', 'contact', 'ping', 'traceroute', 'lang', 'history', 'clear', 'exit', 'date', 'echo', 'sudo', 'rm', 'coffee', 'hello', 'achievements', 'taskmgr', 'top', 'kill', 'git'];
      const dist = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
      const openApp = (name, quiet) => {
        if ((name || '').toLowerCase() === 'achievements') { Ach.show(); return; }
        const r = APP[(name || '').toLowerCase().replace(/\/$/, '')];
        if (!r) { print(L(`open: no such app: ${h(name || '')}. Apps: about, resume, certificates, projects, 7hhep, contact, game`, `open: no existe la app: ${h(name || '')}. Apps: about, resume, certificates, projects, 7hhep, contact, game`, `open: no existeix l’app: ${h(name || '')}. Apps: about, resume, certificates, projects, 7hhep, contact, game`), 'err'); return; }
        if (!quiet) print(L('Opening', 'Abriendo', 'Obrint') + ` <span class="tm-acc">${h(r === 'arcade' ? 'KPC GAME' : r === 'lab' ? "Kian's Room" : I18n.t(APPS[r].title))}</span>…`, 'ok');
        go(r);
      };
      const C = {
        help() {
          print(`<div class="tm-help">${HELP().map(([c, d]) => `<span>${/[<|·]/.test(c) ? `<span class="tm-k">${h(c)}</span>` : cmd(c)}</span><span class="tm-dim">${h(d)}</span>`).join('')}</div>`);
          print(L('…and a few hidden commands. Curious? 👀', '…y algunos comandos ocultos. ¿Curiosidad? 👀', '…i algunes ordres amagades. Curiositat? 👀'), 'dim');
        },
        whoami() { print(`<span class="tm-k">Kluivert Manuel Peralta Carrera</span> — ${h(L('IT Systems & Networks student (SMX) · Lloret de Mar, Girona', 'Estudiante de Sistemas Microinformáticos y Redes (SMX) · Lloret de Mar, Girona', 'Estudiant de Sistemes Microinformàtics i Xarxes (SMX) · Lloret de Mar, Girona'))}`); },
        neofetch() {
          const up = Math.max(1, Math.round((performance.now() - t0) / 60000));
          const rows = [
            ['', '<span class="tm-k">guest</span>@<span class="tm-k">kluivert-os</span>'], ['', '<span class="tm-dim">───────────────────────</span>'],
            ['OS', 'KLUIVERT OS v2.0'], ['Host', "Kian's Room"], ['Shell', 'kosh'], ['Uptime', `${up} min`],
            [L('Studying', 'Estudios', 'Estudis'), 'SMX · Institut Sa Palomera'], [L('Location', 'Ubicación', 'Ubicació'), 'Lloret de Mar, Girona'],
            [L('Roots', 'Raíces', 'Arrels'), 'Ecuador · Spain'],
            [L('Languages', 'Idiomas', 'Idiomes'), L('Spanish (native) · Catalan C1–C2 · English A2–B1', 'Español (nativo) · Catalán C1–C2 · Inglés A2–B1', 'Castellà (natiu) · Català C1–C2 · Anglès A2–B1')],
            [L('Certificates', 'Certificados', 'Certificats'), String(CERTS.length)], [L('Projects', 'Proyectos', 'Projectes'), 'KPC GAME · Portfolio · Lilith · 7HHEP.EXE'],
            ['', ['#071A1F', '#103238', '#18B7A0', '#5FDCCB', '#2AC7C9', '#8C7BD8', '#E2F3F1'].map(c => `<i class="tm-sw" style="background:${c}"></i>`).join('')],
          ];
          const art = ['██   ██', '██  ██ ', '█████  ', '██  ██ ', '██   ██', '', '  K . M . P'].join('\n');
          print(`<div class="tm-grid"><div class="tm-art" aria-hidden="true">${art}</div><div>${rows.map(([k, v]) => k ? `<div><span class="tm-k">${h(k)}</span>: ${v.startsWith('<') ? v : h(v)}</div>` : `<div>${v}</div>`).join('')}</div></div>`);
        },
        ls(a) {
          const w = (a[0] || '').toLowerCase().replace(/\/$/, '');
          if (w === 'certificates' || w === 'certs') { CERTS.forEach(([t, c], i) => print(`<span class="tm-dim">${String(i + 1).padStart(2, '0')}</span>  ${h(I18n.t(t))} <span class="tm-dim">[${h(I18n.t(c))}]</span>`)); print(cmd('open certificates'), 'dim'); return; }
          if (w === 'projects') { PROJECTS().forEach(([n, d, c]) => print(`<span class="tm-k">${h(n)}</span> — ${h(d)} ${cmd(c, '↗')}`)); return; }
          if (w && !['~', '.', '/home/kluivert', 'home'].includes(w)) { print(`ls: ${h(w)}: ${L('no such file or directory', 'no existe el archivo o directorio', 'no existeix el fitxer o directori')}`, 'err'); return; }
          print([cmd('open about', 'about/'), cmd('ls certificates', 'certificates/'), cmd('ls projects', 'projects/'), cmd('open 7hhep', '7hhep/'), cmd('open contact', 'contact/'), cmd('cv', 'cv.pdf'), `<a href="${MISSION_PDF}" target="_blank" rel="noopener">mission.pdf</a>`, cmd('open game', 'kpc-game.exe')].join('  '));
        },
        open(a) { openApp(a[0]); },
        cd(a) { const w = (a[0] || '').toLowerCase(); if (!w || w === '~' || w === '..' || w === '/') { print(L('You are already home 🏠', 'Ya estás en casa 🏠', 'Ja ets a casa 🏠'), 'dim'); return; } openApp(w); },
        cat(a) {
          const w = (a[0] || '').toLowerCase();
          if (w === 'cv.pdf' || w === 'mission.pdf') { print(L(`cat: ${h(w)}: binary file — try `, `cat: ${h(w)}: archivo binario — prueba `, `cat: ${h(w)}: fitxer binari — prova `) + (w === 'cv.pdf' ? cmd('cv') : `<a href="${MISSION_PDF}" target="_blank" rel="noopener">mission.pdf</a>`), 'warn'); return; }
          print(`cat: ${h(w || '')}: ${L('no such file — try ', 'no existe el archivo — prueba ', 'no existeix el fitxer — prova ')}${cmd('ls')}`, 'err');
        },
        skills() { SKILLS().forEach(([g, s]) => { print(`<span class="tm-k">▸ ${h(g)}</span>`); print('  ' + h(s)); }); },
        cv() { print(`${L('Opening my CV…', 'Abriendo mi CV…', 'Obrint el meu CV…')} · <a href="${CV_PDF}" target="_blank" rel="noopener">${L('Download PDF', 'Descargar PDF', 'Descarregar PDF')} ↓</a>`, 'ok'); go('resume'); },
        contact() { print(`✉  <a href="mailto:kluivertp27@gmail.com">kluivertp27@gmail.com</a>  ·  ${cmd('open contact', L('open Contact', 'abrir Contacto', 'obrir Contacte'))}`); },
        async ping(a) {
          const host = (a[0] || 'kluivert').toLowerCase();
          if (!['kluivert', 'kluivert.local', 'localhost', '127.0.0.1', 'kmp'].includes(host)) { print(`ping: ${h(host)}: ${L('this sandbox only reaches kluivert.local 😉', 'este entorno solo llega a kluivert.local 😉', 'aquest entorn només arriba a kluivert.local 😉')}`, 'warn'); return; }
          print('PING kluivert.local (10.27.3.6) 56(84) bytes of data.', 'dim'); Ach.step('net', 'ping');
          let n = 0;
          for (let i = 1; i <= 4; i++) { await pause(420); if (cancel) break; print(`64 bytes from kluivert.local (10.27.3.6): icmp_seq=${i} ttl=64 time=${(0.3 + Math.random() * 1.6).toFixed(2)} ms`); n++; }
          print(`--- kluivert.local ping statistics ---\n${n} packets transmitted, ${n} received, 0% packet loss`, 'dim');
          if (!cancel) print(L('✔ Online and reachable — say hi with ', '✔ En línea y localizable — salúdame con ', '✔ En línia i localitzable — saluda’m amb ') + cmd('contact'), 'ok');
        },
        async traceroute(a) {
          const hops = [['your-browser', '127.0.0.1'], ['github-pages.edge', '185.199.108.153'], ['lloret-de-mar.gw', '10.17.31.1'], ['institut-sa-palomera.smx', '10.20.25.1'], ['kians-room.lan', '192.168.27.1'], ['kluivert.local', '10.27.3.6']];
          print(`traceroute to kluivert.local (10.27.3.6), ${hops.length} hops max`, 'dim'); Ach.step('net', 'trace');
          for (let i = 0; i < hops.length; i++) { await pause(380); if (cancel) break; const ms = (2 + i * 3.1 + Math.random() * 2).toFixed(1); print(`${String(i + 1).padStart(2)}  ${h(hops[i][0])} (${hops[i][1]})  ${ms} ms${i === hops.length - 1 ? '  ✔' : ''}`, i === hops.length - 1 ? 'ok' : ''); }
          if (!cancel) print(L('Destination reached. The last hop is a student who loves networks. 🌐', 'Destino alcanzado. El último salto es un estudiante al que le encantan las redes. 🌐', 'Destinació assolida. L’últim salt és un estudiant a qui li encanten les xarxes. 🌐'), 'dim');
        },
        lang(a) {
          const l = (a[0] || '').toLowerCase();
          if (!['en', 'es', 'ca'].includes(l)) { print(`lang: ${L('use', 'usa', 'fes servir')} ${cmd('lang en')} ${cmd('lang es')} ${cmd('lang ca')}`, 'warn'); return; }
          I18n.set(l); print(L('Language: English ✔', 'Idioma: Español ✔', 'Idioma: Català ✔'), 'ok');
        },
        history() { hist.forEach((c, i) => print(`<span class="tm-dim">${String(i + 1).padStart(3)}</span>  ${cmd(c)}`)); },
        clear() { out.textContent = ''; },
        exit() { print('logout', 'dim'); setTimeout(() => destroy('terminal'), 250); },
        date() { print(h(new Date().toLocaleString(I18n.locale, { dateStyle: 'full', timeStyle: 'short' }))); },
        echo(a, raw) { print(h(raw)); },
        async sudo(a, raw) {
          if (/^hire\s+(kluivert|kmp|me)\b/i.test(raw)) {
            const p = print(`[sudo] ${L('password for guest', 'contraseña para guest', 'contrasenya per a guest')}: `, 'dim');
            for (let i = 0; i < 8 && !cancel; i++) { await pause(90); p.textContent += '•'; }
            await pause(300); if (cancel) return;
            Ach.unlock('sudo'); print(L('✔ Access granted. Excellent decision. 🎉', '✔ Acceso concedido. Excelente decisión. 🎉', '✔ Accés concedit. Excel·lent decisió. 🎉'), 'ok');
            await pause(700); if (!cancel) openApp('contact');
            return;
          }
          print(L('guest is not in the sudoers file. This incident will be reported. 😉', 'guest no está en el archivo sudoers. Este incidente será reportado. 😉', 'guest no és al fitxer sudoers. Aquest incident serà notificat. 😉'), 'err');
          print(L('Hint: ', 'Pista: ', 'Pista: ') + cmd('sudo hire kluivert'), 'dim');
        },
        rm() {
          print(L('rm: permission denied — KLUIVERT OS protects its files 🛡️', 'rm: permiso denegado — KLUIVERT OS protege sus archivos 🛡️', 'rm: permís denegat — KLUIVERT OS protegeix els seus fitxers 🛡️'), 'err');
          if (Motion.on()) { root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake'); }
        },
        achievements() {
          Ach.LIST.forEach(([id, t, d, , secret]) => { const on = Ach.has(id), hide = secret && !on; print(`<span class="${on ? 'tm-ok' : 'tm-dim'}">${on ? '✔' : '·'}</span> ${hide ? '???' : `<span class="${on ? 'tm-k' : ''}">${h(I18n.t(t))}</span>`} <span class="tm-dim">— ${h(I18n.t(hide ? 'Hidden achievement' : d))}</span>`); });
          print(`<span class="tm-k">${Ach.count()} / ${Ach.total}</span> · ` + cmd('open achievements', L('view all', 'ver todos', 'veure’ls tots')));
        },
        taskmgr() { openApp('taskmgr'); },
        kill(a) {
          const w = (a[a.length - 1] || '').toLowerCase().replace(/\.exe$/, '');
          if (!w) { print(`kill: ${L('usage', 'uso', 'ús')}: kill &lt;process&gt;`, 'warn'); return; }
          if (w === 'procrastination') { print(L('procrastination.exe ended. Productivity +100% ✔', 'procrastination.exe finalizado. Productividad +100% ✔', 'procrastination.exe finalitzat. Productivitat +100% ✔'), 'ok'); Ach.unlock('kill'); return; }
          if (w === 'curiosity') { print(L('kill: curiosity.exe is a critical process — access denied', 'kill: curiosity.exe es un proceso crítico — acceso denegado', 'kill: curiosity.exe és un procés crític — accés denegat'), 'err'); return; }
          print(L(`kill: ${h(w)}: skills cannot be uninstalled 😉 — try `, `kill: ${h(w)}: las habilidades no se desinstalan 😉 — prueba `, `kill: ${h(w)}: les habilitats no es desinstal·len 😉 — prova `) + cmd('top'), 'warn');
        },
        git(a) {
          if ((a[0] || '').toLowerCase() !== 'log') { print(L('git: only `git log` is available in this repository 🙂', 'git: en este repositorio solo está disponible `git log` 🙂', 'git: en aquest repositori només hi ha `git log` 🙂'), 'warn'); return; }
          // The story, newest first. Only facts shown elsewhere in this portfolio; years only where the CV gives them.
          const LOG = [
            ['a7f3c21', 'HEAD -> main', L('feat: building KLUIVERT OS — terminal, task manager and achievements', 'feat: construyendo KLUIVERT OS — terminal, administrador de tareas y logros', 'feat: construint KLUIVERT OS — terminal, administrador de tasques i assoliments')],
            ['5c9e0b4', '', L('feat(lilith): keep developing my AI assistant (in progress)', 'feat(lilith): sigo desarrollando mi asistente de IA (en curso)', 'feat(lilith): continuo desenvolupant el meu assistent d’IA (en curs)')],
            ['e81d6fa', '', L('feat(game): ship KPC GAME — 25 levels, 5 zones', 'feat(game): publico KPC GAME — 25 niveles, 5 zonas', 'feat(game): publico KPC GAME — 25 nivells, 5 zones')],
            ['3b27d90', '', L('feat(7hhep): write my personal mission and the 7 habits', 'feat(7hhep): escribo mi misión personal y los 7 hábitos', 'feat(7hhep): escric la meva missió personal i els 7 hàbits')],
            ['9d04e17', '', L(`cert: ${CERTS.length} certificates — networks (CCNA intro), Linux, Windows, Office, AI, hardware`, `cert: ${CERTS.length} certificados — redes (CCNA intro), Linux, Windows, Office, IA, hardware`, `cert: ${CERTS.length} certificats — xarxes (CCNA intro), Linux, Windows, Office, IA, maquinari`)],
            ['b6a1c58', 'tag: 2025', L('edu: start SMX at Institut Sa Palomera — now in the second year', 'edu: empiezo SMX en el Institut Sa Palomera — ahora en segundo curso', 'edu: començo SMX a l’Institut Sa Palomera — ara a segon curs')],
            ['42ef7a3', 'tag: 2022', L('work: seasonal waiter at 54 Classic Dinner, Lloret de Mar (summers 2022–2026)', 'work: camarero de temporada en 54 Classic Dinner, Lloret de Mar (veranos 2022–2026)', 'work: cambrer de temporada a 54 Classic Dinner, Lloret de Mar (estius 2022–2026)')],
            ['0c3d8e5', '', L('edu: ESO at Institut Rocagrossa', 'edu: ESO en el Institut Rocagrossa', 'edu: ESO a l’Institut Rocagrossa')],
            ['1a2b3c4', '', L('init: roots in Ecuador, a new home in Spain', 'init: raíces en Ecuador, un nuevo hogar en España', 'init: arrels a l’Equador, una nova llar a Espanya')],
          ];
          LOG.forEach(([sha, ref, msg]) => print(`<span class="tm-warn">${sha}</span>${ref ? ` <span class="tm-acc">(${h(ref)})</span>` : ''} ${h(msg)}`));
          print(L('Years appear only where my CV states them.', 'Los años solo aparecen donde mi CV los indica.', 'Els anys només apareixen on el meu CV els indica.'), 'dim');
        },
        coffee() { print(L('☕ Brewing… ERROR 418: I’m a teapot.', '☕ Preparando… ERROR 418: soy una tetera.', '☕ Preparant… ERROR 418: soc una tetera.'), 'warn'); },
        hello() { print(L('Hi! 👋 Thanks for visiting. Try ', '¡Hola! 👋 Gracias por pasarte. Prueba ', 'Hola! 👋 Gràcies per passar-hi. Prova ') + cmd('neofetch') + ' · ' + cmd('sudo hire kluivert')); },
      };
      const ALIAS = { top: 'taskmgr', htop: 'taskmgr', ps: 'taskmgr', ach: 'achievements', trophies: 'achievements', hi: 'hello', hola: 'hello', man: 'help', '?': 'help', dir: 'ls', cls: 'clear', quit: 'exit', logout: 'exit' };
      async function run(raw) {
        const line = raw.trim(); print(PS + h(line), 'in');
        if (!line) return;
        if (hist[hist.length - 1] !== line) hist.push(line); hi = hist.length;
        const [w, ...a] = line.split(/\s+/), name = ALIAS[w.toLowerCase()] || w.toLowerCase(), rest = line.slice(w.length).trim();
        const f = Object.prototype.hasOwnProperty.call(C, name) ? C[name] : null;
        if (!f && APP[name]) { openApp(name); return; }   // typing an app name opens it
        if (!f) {
          const near = LIST.map(c => [c, dist(name, c)]).sort((x, y) => x[1] - y[1])[0];
          print(`kosh: ${L('command not found', 'comando no encontrado', 'ordre no trobada')}: ${h(w)}`, 'err');
          print(near && near[1] <= 2 ? L('Did you mean ', '¿Quisiste decir ', 'Volies dir ') + cmd(near[0]) + '?' : L('Type ', 'Escribe ', 'Escriu ') + cmd('help'), 'dim');
          return;
        }
        Ach.unlock('term'); busy = true; cancel = false; inp.disabled = true;
        try { await f(a, rest); } finally { busy = false; cancel = false; inp.disabled = false; if (root.isConnected) inp.focus({ preventScroll: true }); }
      }
      form.addEventListener('submit', e => { e.preventDefault(); if (busy) return; const v = inp.value; inp.value = ''; run(v); });
      root.addEventListener('click', e => {
        const b = e.target.closest('.tm-cmd'); if (b) { if (!busy) run(b.dataset.cmd); return; }
        if (!e.target.closest('a') && !getSelection().toString()) inp.focus({ preventScroll: true });
      });
      const complete = v => {
        const parts = v.split(/\s+/);
        if (parts.length === 1) return LIST.filter(c => c.startsWith(parts[0].toLowerCase()));
        const pool = ['open', 'cd'].includes(parts[0]) ? Object.keys(APP) : parts[0] === 'ls' ? ['certificates', 'projects'] : parts[0] === 'lang' ? ['en', 'es', 'ca'] : ['ping', 'traceroute'].includes(parts[0]) ? ['kluivert'] : [];
        return pool.filter(c => c.startsWith(parts[parts.length - 1].toLowerCase())).map(c => [...parts.slice(0, -1), c].join(' '));
      };
      document.addEventListener('keydown', e => {   // Ctrl+C works even while a command runs (the input is disabled then)
        if (!root.isConnected || !(e.ctrlKey && e.key.toLowerCase() === 'c') || !busy || topApp() !== 'terminal') return;
        cancel = true; print('^C', 'dim');
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) { inp.value = hist[--hi]; } }
        else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < hist.length) { hi++; inp.value = hist[hi] || ''; } }
        else if (e.key === 'Tab') {
          if (!inp.value) return; e.preventDefault();
          const m = complete(inp.value);
          if (m.length === 1) inp.value = m[0] + (m[0].includes(' ') ? '' : ' ');
          else if (m.length > 1) { print(PS + h(inp.value), 'in'); print(m.map(x => h(x.split(' ').pop())).join('   '), 'dim'); }
        }
        else if (e.ctrlKey && e.key.toLowerCase() === 'l') { e.preventDefault(); C.clear(); }
        else if (e.ctrlKey && e.key.toLowerCase() === 'c' && !getSelection().toString()) { e.preventDefault(); print(PS + h(inp.value) + '^C', 'in'); inp.value = ''; }
      });
      const welcome = () => {
        print('<span class="tm-k">KLUIVERT OS v2.0</span> <span class="tm-dim">· kosh terminal · tty1</span>');
        print(L('Welcome! Type a command or tap one below. Start with ', '¡Bienvenido! Escribe un comando o toca uno de abajo. Empieza con ', 'Benvingut! Escriu una ordre o toca’n una de sota. Comença amb ') + cmd('help') + '.', 'dim');
        print('');
        chips.innerHTML = ['help', 'whoami', 'neofetch', 'ls', 'skills', 'ping kluivert', 'sudo hire kluivert'].map(c => cmd(c)).join('');
      };
      welcome();
      // Opening the window focuses its body: hand the focus to the prompt (not on touch screens, where it would pop the keyboard).
      body.addEventListener('focus', () => { if (matchMedia('(pointer: fine)').matches) inp.focus({ preventScroll: true }); });
    }
    if (k === 'taskmgr') {
      // Every process is a real skill or project from the CV, with the source that backs it; CPU is decorative.
      const root = $('.tk', body), rowsEl = $('[data-tk="rows"]', root), endBtn = $('[data-tk="end"]', root), q = $('[data-tk="q"]', root), cats = $('.tk-cats', root);
      const P = [
        ['networking.exe', 'Computer Networking', 'Networks', 'SMX · CCNA certificate', 18],
        ['net-config.sys', 'Network Configuration', 'Networks', 'SMX', 12],
        ['net-troubleshoot.exe', 'Network Troubleshooting', 'Networks', 'SMX', 10],
        ['net-security.dll', 'Network Security Fundamentals', 'Networks', 'SMX', 6],
        ['winadmin.exe', 'Windows System Administration', 'Systems', 'SMX · certificate', 14],
        ['linux-admin', 'Linux System Administration', 'Systems', 'SMX · certificate', 14],
        ['os-install.exe', 'Operating System Installation', 'Systems', 'SMX', 8],
        ['users-groups.msc', 'User and Group Management', 'Systems', 'SMX', 6],
        ['virtualbox.exe', 'Virtual machines', 'Systems', 'SMX', 9],
        ['automation.sh', 'Task Automation', 'Systems', 'SMX', 5],
        ['phone-repair.exe', 'Basic Mobile Phone Repair', 'Hardware', 'Certificate', 4],
        ['excel.exe', 'Advanced Microsoft Excel', 'Office', '2 certificates', 11],
        ['access.exe', 'Microsoft Access', 'Office', 'Certificate', 4],
        ['word.exe', 'Microsoft Word', 'Office', 'Certificate', 3],
        ['powerpnt.exe', 'Microsoft PowerPoint', 'Office', 'Certificate', 3],
        ['outlook.exe', 'Email and calendar (Outlook)', 'Office', 'Certificate', 2],
        ['ai-tools.exe', 'Artificial Intelligence Tools', 'AI', 'Certificate', 9],
        ['kpc-game.exe', 'Game development · KPC GAME', 'Projects', 'Project', 10],
        ['lilith.ai', 'Lilith · AI assistant', 'Projects', 'Project in development', 7],
        ['customer-service.exe', 'Customer Service', 'Personal', 'Work experience 2022–2026', 6],
        ['teamwork.dll', 'Teamwork', 'Personal', 'Work experience', 6],
        ['pressure.sys', 'Working under Pressure', 'Personal', 'Work experience', 5],
        ['curiosity.exe', 'Curiosity', 'System', 'Always on', 16, 'critical'],
        ['coffee.service', 'Coffee', 'System', 'Background service', 1, 'idle'],
        ['procrastination.exe', 'Procrastination', 'System', 'Unknown publisher', 0, 'notresp'],
      ].map(([exe, label, cat, src, base, st = 'run'], i) => ({ i, exe, label, cat, src, base, st, cpu: base }));
      const ST = { run: 'Running', critical: 'Critical', idle: 'Idle', notresp: 'Not responding', ended: 'Ended' };
      const CATS = ['All', 'Networks', 'Systems', 'Office', 'AI', 'Hardware', 'Projects', 'Personal', 'System'];
      let cat = 'All', sort = 'cpu', dir = 'desc', sel = null; const hist = [], t0 = performance.now();
      cats.innerHTML = CATS.map(c => `<button type="button" aria-pressed="${c === 'All'}" data-cat="${c}">${c}</button>`).join('');
      $('[data-tk="certs"]', root).textContent = String(CERTS.length);
      const alive = () => P.filter(p => p.st !== 'ended');
      const shown = () => {
        const term = q.value.trim().toLowerCase();
        return alive().filter(p => (cat === 'All' || p.cat === cat) && (!term || (p.exe + ' ' + p.label + ' ' + I18n.t(p.label) + ' ' + p.src).toLowerCase().includes(term)))
          .sort((a, b) => sort === 'name' ? a.exe.localeCompare(b.exe) * (dir === 'asc' ? 1 : -1) : (b.cpu - a.cpu) * (dir === 'asc' ? -1 : 1));
      };
      function render() {
        const list = shown();
        rowsEl.innerHTML = list.length ? list.map(p => `<button type="button" class="tk-row" role="row" data-i="${p.i}" aria-selected="${sel === p.i}"><span class="tk-n" role="cell"><code>${p.exe}</code><span>${p.label}</span></span><span class="tk-c" role="cell">${p.cat}</span><span class="tk-src" role="cell">${p.src}</span><span class="tk-st ${p.st}" role="cell">${ST[p.st]}</span><span class="tk-cpu" role="cell" style="--v:${(p.cpu * 4).toFixed(0)}"><span data-cpu>${p.cpu.toFixed(1)}%</span><i></i></span></button>`).join('')
          : '<div class="tk-empty">No processes match.</div>';
        $('[data-tk="count"]', root).textContent = String(alive().length);
        endBtn.disabled = sel === null || !alive().some(p => p.i === sel);
        $$('[data-sort]', root).forEach(b => { if (b.dataset.sort === sort) b.dataset.dir = dir; else delete b.dataset.dir; });
      }
      // Live numbers: a gentle random walk around each base value, painted in place (no re-sort while the visitor reads).
      function tick() {
        if (!body.isConnected) { clearInterval(iv); return; }
        if (document.hidden || body.closest('.win').classList.contains('min')) return;
        let total = 0;
        alive().forEach(p => { const b = p.st === 'notresp' ? 0 : p.base; p.cpu = Math.max(0, b + (Math.random() - .5) * Math.max(1, b * .5)); total += p.cpu; });
        total = Math.min(100, total / 4);
        $('[data-tk="cpu"]', root).textContent = Math.round(total) + '%';
        hist.push(total); if (hist.length > 40) hist.shift();
        const lo = Math.min(...hist) - 2, hiV = Math.max(...hist) + 2, n = hist.length;   // right-aligned, scaled to its own range so the movement reads
        $('[data-tk="spark"]', root).setAttribute('points', hist.map((v, i) => `${(120 - (n - 1 - i) * 120 / 39).toFixed(1)},${(30 - (v - lo) / (hiV - lo) * 28).toFixed(1)}`).join(' '));
        const s = Math.floor((performance.now() - t0) / 1000); $('[data-tk="up"]', root).textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        $$('.tk-body .tk-row', root).forEach(r => { const p = P[+r.dataset.i], c = r.querySelector('.tk-cpu'); c.style.setProperty('--v', (p.cpu * 4).toFixed(0)); c.querySelector('[data-cpu]').textContent = p.cpu.toFixed(1) + '%'; });
      }
      const iv = setInterval(tick, 1500);
      function end() {
        const p = P[sel]; if (!p || p.st === 'ended') return;
        if (p.exe === 'procrastination.exe') {
          p.st = 'ended'; const r = rowsEl.querySelector(`[data-i="${p.i}"]`); if (r) r.classList.add('gone');
          toast(I18n.t('procrastination.exe ended. Productivity +100%')); Ach.unlock('kill'); sel = null; setTimeout(render, reduced() ? 0 : 360); return;
        }
        if (p.exe === 'coffee.service') { toast(I18n.t('coffee.service restarted automatically ☕')); return; }
        if (p.st === 'critical') { toast(I18n.t('Access denied: curiosity.exe is a critical process')); return; }
        toast(I18n.t('Access denied: skills cannot be uninstalled 😉'));
      }
      rowsEl.addEventListener('click', e => { const r = e.target.closest('.tk-row'); if (!r) return; sel = +r.dataset.i; $$('.tk-body .tk-row', root).forEach(x => x.setAttribute('aria-selected', String(x === r))); endBtn.disabled = false; });
      rowsEl.addEventListener('dblclick', e => { if (e.target.closest('.tk-row')) end(); });
      rowsEl.addEventListener('keydown', e => {
        const rows = $$('.tk-body .tk-row', root), i = rows.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = rows[Math.max(0, Math.min(rows.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]; if (n) { n.focus(); n.click(); } }
        else if (e.key === 'Delete') { e.preventDefault(); end(); }
      });
      endBtn.addEventListener('click', end);
      q.addEventListener('input', render);
      cats.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; $$('button', cats).forEach(x => x.setAttribute('aria-pressed', String(x === b))); render(); });
      $$('[data-sort]', root).forEach(b => b.addEventListener('click', () => { if (sort === b.dataset.sort) dir = dir === 'asc' ? 'desc' : 'asc'; else { sort = b.dataset.sort; dir = sort === 'name' ? 'asc' : 'desc'; } render(); }));
      tick(); render();
    }
    if (k === 'projects') Arcade.prefetch();
    if (k === 'arcade') {
      const st = $('[data-arc-stage]', body);
      $('[data-arc="play"]', body).addEventListener('click', () => {
        if (!st.querySelector('iframe')) { const f = document.createElement('iframe'); f.title = 'KPC GAME playable module'; f.allow = 'fullscreen; autoplay'; f.src = 'kpc-game.html'; st.append(f); f.addEventListener('load', () => { try { f.contentWindow.focus(); } catch (_) {} }); }
        st.classList.add('playing');
      });
      $('[data-arc="full"]', body).addEventListener('click', async () => { try { if (!document.fullscreenElement) await st.requestFullscreen(); else await document.exitFullscreen(); } catch (_) { toast('FULLSCREEN NOT AVAILABLE'); } });
    }