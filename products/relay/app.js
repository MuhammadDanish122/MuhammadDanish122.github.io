/* Relay prototype. Sample data only. Nothing in this file sends anything to any network. */
(function () {
  var CH = {}; RELAY_CHANNELS.forEach(function (c) { CH[c.id] = c; });
  var T = RELAY_THREADS.slice();
  var byId = {}; T.forEach(function (t) { byId[t.id] = t; });
  var KEY = 'relay-demo-v1';
  var store = load();
  var state = { screen: 'briefing', filter: 'all', q: '', thread: null, prevScreen: 'inbox', speakReplies: false };

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { drafts: {} }; } catch (e) { return { drafts: {} }; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function initials(n) { return n.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function first(n) { return n.split(/[\s,(]/)[0]; }
  function count(t) { return t.unread || t.messages.filter(function (m) { return !m.me; }).length; }
  function bucket(b) { return T.filter(function (t) { return t.bucket === b; }).sort(function (a, z) { return a.order - z.order; }); }
  function toast(msg) { var el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200); }

  /* ---------- clock ---------- */
  /* The demo is set at 7:12 AM, the morning after. */
  (function () {
    var d = new Date();
    var day = d.toLocaleDateString('en-US', { weekday: 'long' });
    $('#today-label').textContent = day + ' · while you were away';
    
  })();

  /* ---------- navigation ---------- */
  function go(name) {
    if (name !== 'thread') state.screen = name;
    $$('.screen').forEach(function (s) { s.classList.toggle('active', s.dataset.screen === name); });
    $$('.tab').forEach(function (b) { b.classList.toggle('active', b.dataset.go === (name === 'thread' ? state.prevScreen : name)); });
    if (window.RelayOrb) RelayOrb.pause(name !== 'briefing');
    if (name === 'connections') renderApproved();
    if (name === 'inbox') { $('#inbox-dot').style.display = 'none'; }
  }
  $$('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.go); }); });

  /* ---------- thread item ---------- */
  function item(t, i) {
    var c = CH[t.channel], d = store.drafts[t.id];
    var tag = d && d.approved ? '<span class="state-tag">Approved</span>' : d ? '<span class="state-tag">Draft</span>' : '';
    return '<button class="titem" data-thread="' + t.id + '" style="animation-delay:' + (i * 35) + 'ms">' +
      '<span class="av">' + esc(initials(t.name)) + '<span class="badge" style="background:' + c.color + '">' + c.short + '</span></span>' +
      '<span class="tbody"><span class="trow"><span class="tname">' + esc(t.name) + (t.unread ? '<span class="unread">' + t.unread + '</span>' : '') + tag + '</span><span class="ttime">' + t.time + '</span></span>' +
      '<span class="tmeta">' + c.name + ' · ' + esc(t.org) + '</span>' +
      '<span class="tsum">' + esc(t.summary) + '</span></span></button>';
  }
  function bindItems(root) {
    root.querySelectorAll('[data-thread]').forEach(function (b) { b.addEventListener('click', function () { openThread(b.dataset.thread); }); });
  }

  /* ---------- briefing ---------- */
  var GROUPS = [
    { id: 'reply', label: 'Needs a reply from you', cls: 'g-reply' },
    { id: 'waiting', label: 'Waiting on someone else', cls: 'g-waiting' },
    { id: 'ignore', label: 'Can ignore for now', cls: 'g-ignore' }
  ];
  function renderBriefing() {
    var total = T.reduce(function (s, t) { return s + count(t); }, 0);
    var chans = {}; T.forEach(function (t) { chans[t.channel] = 1; });
    animateNum($('#b-total'), total);
    $('#b-chan').textContent = Object.keys(chans).length;
    var r = bucket('reply');
    $('#c-reply').textContent = r.length; $('#c-wait').textContent = bucket('waiting').length; $('#c-ignore').textContent = bucket('ignore').length;
    $('#b-line').innerHTML = '<b>' + r.length + ' need you.</b> Most urgent: ' + esc(first(r[0].name)) + ' ' + esc(lower(r[0].summary));
    var html = GROUPS.map(function (g) {
      return '<div class="group ' + g.cls + '" id="g-' + g.id + '"><div class="group-h"><span class="gdot"></span>' + g.label + '</div>' + bucket(g.id).map(item).join('') + '</div>';
    }).join('');
    var root = $('#brief-groups'); root.innerHTML = html; bindItems(root);
  }
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function animateNum(el, n) {
    var start = performance.now();
    (function step(now) { var p = Math.min((now - start) / 900, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(start);
  }
  $$('[data-jump]').forEach(function (b) { b.addEventListener('click', function () { var g = $('#g-' + b.dataset.jump); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });

  function briefingText() {
    var r = bucket('reply'), w = bucket('waiting'), ig = bucket('ignore');
    var total = T.reduce(function (s, t) { return s + count(t); }, 0);
    var parts = ['Good morning Danish. ' + total + ' messages came in while you were away. ' + r.length + ' need a reply from you.'];
    r.slice(0, 3).forEach(function (t) { parts.push(first(t.name) + ' on ' + CH[t.channel].name + ': ' + t.summary); });
    if (r.length > 3) parts.push('And ' + (r.length - 3) + ' more that can wait a little.');
    parts.push(w.length + ' threads are waiting on someone else, and ' + ig.length + ' you can ignore, including the family group and newsletters.');
    parts.push('Want me to draft a reply to ' + first(r[0].name) + '?');
    return parts.join(' ');
  }

  /* ---------- speech out ---------- */
  var synth = window.speechSynthesis;
  var voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices(); if (!vs.length) return;
    var pref = ['Samantha', 'Google UK English Female', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Karen', 'Daniel'];
    for (var i = 0; i < pref.length; i++) { var v = vs.find(function (x) { return x.name.indexOf(pref[i]) >= 0; }); if (v) { voice = v; return; } }
    voice = vs.find(function (x) { return /^en/i.test(x.lang); }) || vs[0];
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  function clean(s) { return s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/\n+/g, '. ').replace(/\s+/g, ' '); }
  function speak(text, onend) {
    if (!synth) { toast('Speaking isn’t available in this browser'); return false; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(clean(text));
    if (voice) u.voice = voice; u.rate = 1.02; u.pitch = 1;
    setMode('speaking');
    u.onend = u.onerror = function () { setMode('idle'); if (onend) onend(); };
    synth.speak(u); return true;
  }
  function stopSpeaking() { if (synth) synth.cancel(); setMode('idle'); }
  function setMode(m) {
    if (window.RelayOrb) RelayOrb.setMode(m);
    var z = $('.mic-zone'); z.classList.toggle('speaking', m === 'speaking'); z.classList.toggle('listening', m === 'listening');
    var pb = $('#play-brief span'); if (pb) pb.textContent = m === 'speaking' && playing ? 'Stop' : 'Play briefing';
    if (m === 'idle') playing = false;
  }
  var playing = false;
  $('#play-brief').addEventListener('click', function () {
    if (playing) { stopSpeaking(); return; }
    playing = true; if (!speak(briefingText())) playing = false; else setMode('speaking');
  });

  /* ---------- inbox ---------- */
  function renderChips() {
    var html = '<button class="chip on" data-f="all">All <span style="opacity:.6">' + T.length + '</span></button>' +
      RELAY_CHANNELS.map(function (c) {
        var n = T.filter(function (t) { return t.channel === c.id; }).length;
        return '<button class="chip" data-f="' + c.id + '"><i style="background:' + c.color + '"></i>' + c.name + ' <span style="opacity:.6">' + n + '</span></button>';
      }).join('');
    var root = $('#chan-chips'); root.innerHTML = html;
    root.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { setFilter(b.dataset.f); }); });
  }
  function setFilter(f) {
    state.filter = f;
    $$('#chan-chips .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.f === f); });
    renderInbox();
  }
  function renderInbox() {
    var q = state.q.toLowerCase();
    var list = T.filter(function (t) {
      return (state.filter === 'all' || t.channel === state.filter) &&
        (!q || (t.name + ' ' + t.org + ' ' + t.summary + ' ' + CH[t.channel].name).toLowerCase().indexOf(q) >= 0);
    }).sort(function (a, z) { return a.order - z.order; });
    var root = $('#thread-list');
    root.innerHTML = list.length ? list.map(item).join('') : '<p class="empty">Nothing here.</p>';
    bindItems(root);
  }
  $('#search').addEventListener('input', function (e) { state.q = e.target.value; renderInbox(); });

  /* ---------- thread ---------- */
  function openThread(id, withDraft) {
    var t = byId[id]; if (!t) return;
    state.thread = t;
    if (state.screen !== 'thread') state.prevScreen = state.screen;
    var c = CH[t.channel];
    $('#t-name').textContent = t.name;
    $('#t-meta').innerHTML = '<i style="background:' + c.color + '"></i>' + c.name + ' · ' + esc(t.org);
    $('#t-summary').innerHTML = '<b><span class="spark"></span>Relay’s read</b>' + esc(t.summary) + '<div class="why">' + esc(t.why) + '</div>';
    $('#t-msgs').innerHTML = t.messages.map(function (m) { return '<div class="m' + (m.me ? ' me' : '') + '">' + esc(m.text) + '<small>' + (m.me ? 'You · ' : '') + m.t + '</small></div>'; }).join('');
    t.unread = 0;
    if (withDraft || store.drafts[id]) showDraft(t); else { $('#draft').hidden = true; $('#thread-cta').style.display = ''; }
    go('thread');
    $('#t-scroll').scrollTop = 0;
    if (withDraft) setTimeout(function () { $('#draft').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 250);
  }
  function ensureDraft(t) {
    if (!store.drafts[t.id]) { store.drafts[t.id] = { text: t.draft.base, tone: 'base', approved: false }; save(); }
    return store.drafts[t.id];
  }
  function showDraft(t) {
    var d = ensureDraft(t);
    $('#draft').hidden = false; $('#thread-cta').style.display = 'none';
    $('#draft-text').value = d.text;
    paintDraftState(d);
    $$('.tones .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.tone === d.tone); });
  }
  function paintDraftState(d) {
    var st = $('#draft-state'), ab = $('#draft-approve');
    st.textContent = d.approved ? 'Approved · not sent' : 'Draft'; st.classList.toggle('ok', d.approved);
    ab.textContent = d.approved ? '✓ Approved' : 'Approve'; ab.classList.toggle('done', d.approved);
  }
  $('#thread-back').addEventListener('click', function () { stopSpeaking(); refreshLists(); go(state.prevScreen); });
  $('#make-draft').addEventListener('click', function () {
    var t = state.thread; var b = this; b.innerHTML = '<span class="spark"></span>Writing…';
    setTimeout(function () { b.innerHTML = '<span class="spark"></span>Draft a reply'; showDraft(t); $('#draft').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 650);
  });
  $('#draft-text').addEventListener('input', function (e) {
    var d = ensureDraft(state.thread); d.text = e.target.value; d.tone = 'custom';
    if (d.approved) { d.approved = false; paintDraftState(d); }
    $$('.tones .chip').forEach(function (b) { b.classList.remove('on'); });
    save();
  });
  $$('.tones .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = state.thread, d = ensureDraft(t);
      d.tone = b.dataset.tone; d.text = t.draft[d.tone]; d.approved = false; save();
      $('#draft-text').value = d.text; paintDraftState(d);
      $$('.tones .chip').forEach(function (x) { x.classList.toggle('on', x === b); });
    });
  });
  $('#draft-approve').addEventListener('click', function () {
    var d = ensureDraft(state.thread);
    d.text = $('#draft-text').value; d.approved = !d.approved; d.at = Date.now(); save(); paintDraftState(d);
    toast(d.approved ? 'Approved on this device. Nothing was sent.' : 'Back to draft');
  });
  $('#draft-speak').addEventListener('click', function () { speak($('#draft-text').value); });
  $('#t-speak').addEventListener('click', function () { var t = state.thread; speak(t.name + ' on ' + CH[t.channel].name + '. ' + t.summary); });

  function refreshLists() { renderBriefing(); renderInbox(); }

  /* ---------- talk ---------- */
  var convo = $('#convo');
  function say(who, html, plain) {
    var el = document.createElement('div'); el.className = 'say ' + who; el.innerHTML = html;
    convo.appendChild(el); convo.scrollTop = convo.scrollHeight;
    el.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openThread(b.dataset.open, b.dataset.draft === '1'); }); });
    return el;
  }
  function mini(list) {
    return '<div class="mini">' + list.map(function (t) {
      return '<button data-open="' + t.id + '"><i style="background:' + CH[t.channel].color + '"></i><span><b>' + esc(t.name) + '</b> · ' + esc(lower(t.summary)) + '</span></button>';
    }).join('') + '</div>';
  }
  function findSender(q) {
    q = q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
    var best = null, score = 0;
    T.forEach(function (t) {
      var words = (t.name + ' ' + t.org).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2; });
      var s = 0; words.forEach(function (w) { if (new RegExp('\\b' + w + '\\b').test(q)) s += (t.name.toLowerCase().indexOf(w) >= 0 ? 2 : 1); });
      if (t.bucket === 'reply') s += s ? 0.5 : 0;
      if (s > score) { score = s; best = t; }
    });
    return best;
  }
  var CH_ALIASES = { whatsapp: ['whatsapp', 'whats app', 'watsapp'], telegram: ['telegram'], instagram: ['instagram', 'insta', ' ig'], messenger: ['messenger', 'facebook'], teams: ['teams', 'team chat'], gmail: ['gmail', 'g mail'], outlook: ['outlook'] };
  function findChannels(q) {
    var out = [];
    Object.keys(CH_ALIASES).forEach(function (id) { if (CH_ALIASES[id].some(function (a) { return (' ' + q).indexOf(a) >= 0; })) out.push(id); });
    if (!out.length && /\b(e-?mail|mail)\b/.test(q)) out = ['gmail', 'outlook'];
    return out;
  }

  function handle(raw, viaVoice) {
    var q = raw.trim(); if (!q) return;
    say('me', esc(q));
    var l = q.toLowerCase();
    var reply = { html: '', speak: '' };
    var r = bucket('reply');

    if (/draft|reply|respond|write back|answer/.test(l)) {
      var t = findSender(l);
      if (!t) {
        reply.html = 'Sure. Who should I draft for? Here’s who is waiting on you:' + mini(r);
        reply.speak = 'Sure. Who should I draft for? ' + r.map(function (x) { return first(x.name); }).join(', ') + ' are waiting on you.';
      } else {
        var d = ensureDraft(t);
        reply.html = 'Here’s a draft for <b>' + esc(t.name) + '</b> on ' + CH[t.channel].name + ':<div class="m" style="margin-top:10px;max-width:100%;background:var(--bg2)">' + esc(d.text) + '</div>' +
          '<button class="btn ghost open" data-open="' + t.id + '" data-draft="1">Open to edit or approve</button>' +
          '<div class="nosend" style="margin-top:8px">Nothing is sent. You approve it first.</div>';
        reply.speak = 'Here’s a draft for ' + first(t.name) + '. ' + d.text + '. Nothing is sent until you approve it.';
        refreshLists();
      }
    } else if (findChannels(l).length && /(came|what|new|any|show|check|on|in)/.test(l)) {
      var ids = findChannels(l);
      var list = T.filter(function (t) { return ids.indexOf(t.channel) >= 0; }).sort(function (a, z) { return a.order - z.order; });
      var names = ids.map(function (i) { return CH[i].name; }).join(' and ');
      var n = list.reduce(function (s, t) { return s + count(t); }, 0);
      reply.html = '<b>' + n + ' messages</b> on ' + names + ' across ' + list.length + ' chats:' + mini(list);
      reply.speak = n + ' messages on ' + names + '. ' + list.map(function (t) { return first(t.name) + ': ' + t.summary; }).join(' ');
    } else if (/need|urgent|important|priority|reply to|waiting on me|attention/.test(l)) {
      reply.html = '<b>' + r.length + ' things need you</b>, most urgent first:' + mini(r);
      reply.speak = r.length + ' things need you. ' + r.slice(0, 3).map(function (t) { return first(t.name) + ' on ' + CH[t.channel].name + ': ' + t.summary; }).join(' ') + (r.length > 3 ? ' Plus ' + (r.length - 3) + ' smaller ones.' : '');
    } else if (/summar|today|brief|overnight|catch me up|what.*(happen|miss)/.test(l)) {
      var w = bucket('waiting'), ig = bucket('ignore');
      var total = T.reduce(function (s, t) { return s + count(t); }, 0);
      var top = r.slice(0, 3).map(function (t) { return '• <b>' + esc(first(t.name)) + '</b> (' + CH[t.channel].name + '): ' + esc(lower(t.summary)); }).join('<br>');
      reply.html = '<b>' + total + ' messages</b> came in across 7 apps.<br><br>' + top +
        '<br><br>' + w.length + ' threads are waiting on others (Hina confirms hours Monday, Northgate payment is approved). ' + ig.length + ' you can skip: family group, promos, newsletters, alerts.';
      reply.speak = briefingText();
    } else if (/thank|cheers|great|nice/.test(l)) {
      reply.html = 'Anytime. I’m here when you need me.'; reply.speak = 'Anytime.';
    } else {
      reply.html = 'I can help with:<br>• What needs me?<br>• Summarize today<br>• Draft a reply to Sara, Omar, Ayesha…<br>• What came in on WhatsApp, Gmail, Teams…';
      reply.speak = 'Try asking what needs you, summarize today, or draft a reply to someone.';
    }
    var typing = say('agent', '<span style="opacity:.6">…</span>');
    setTimeout(function () {
      typing.remove(); say('agent', reply.html);
      if ((viaVoice || state.speakReplies) && reply.speak && synth) speak(reply.speak);
    }, 420);
  }
  $$('#cmds .chip').forEach(function (b) { b.addEventListener('click', function () { handle(b.dataset.cmd, false); }); });
  $('#typebox').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#typed'); handle(i.value, false); i.value = ''; });

  /* ---------- speech in ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, listening = false;
  var label = $('#mic-label');
  if (SR) {
    rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 1;
    rec.onresult = function (e) {
      var txt = '', fin = false;
      for (var i = e.resultIndex; i < e.results.length; i++) { txt += e.results[i][0].transcript; if (e.results[i].isFinal) fin = true; }
      label.textContent = '“' + txt + '”';
      if (fin) { stopListen(); handle(txt, true); }
    };
    rec.onerror = function (e) {
      stopListen();
      label.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Mic blocked here. Type below instead.' : e.error === 'no-speech' ? 'Didn’t catch that. Tap and try again.' : 'Voice isn’t available right now. Type below instead.';
      if (e.error !== 'no-speech') $('#typed').focus();
    };
    rec.onend = function () { if (listening) stopListen(); };
  }
  function stopListen() { listening = false; setMode('idle'); if (label.textContent === 'Listening…') label.textContent = 'Tap to talk'; }
  $('#mic').addEventListener('click', function () {
    stopSpeaking();
    if (!rec) { label.textContent = 'Voice input isn’t supported in this browser. Type below, it works the same.'; $('#typed').focus(); return; }
    if (listening) { rec.stop(); stopListen(); return; }
    try { rec.start(); listening = true; setMode('listening'); label.textContent = 'Listening…'; } catch (e) { label.textContent = 'Tap again to talk'; }
  });

  /* ---------- connections ---------- */
  function renderConnections() {
    var sample = {}; T.forEach(function (t) { sample[t.channel] = (sample[t.channel] || 0) + 1; });
    $('#conn-list').innerHTML = RELAY_CHANNELS.map(function (c) {
      var n = sample[c.id] || 0;
      return '<div class="conn"><span class="av" style="background:' + c.color + '">' + c.short + '</span><div><b>' + c.name + '</b><small>' +
        (n ? n + ' sample chats · no account linked' : 'No account linked') + '</small></div><span class="pill' + (n ? '' : ' off') + '">' + (n ? 'Sample only' : 'Not connected') + '</span></div>';
    }).join('');
    $('#v-listen').textContent = SR ? 'Browser speech recognition' : 'Not supported here, typing works the same';
    $('#v-listen-pill').textContent = SR ? 'Browser' : 'Unavailable'; $('#v-listen-pill').className = 'pill' + (SR ? '' : ' off');
    $('#v-speak').textContent = synth ? 'Browser voice' + (voice ? ' (' + voice.name + ')' : '') : 'Not supported here';
    $('#v-speak-pill').textContent = synth ? 'Browser' : 'Unavailable'; $('#v-speak-pill').className = 'pill' + (synth ? '' : ' off');
  }
  function renderApproved() {
    renderConnections();
    var ids = Object.keys(store.drafts).filter(function (k) { return store.drafts[k].approved; });
    $('#approved-list').innerHTML = ids.length ? ids.map(function (k) {
      var t = byId[k]; return '<div class="ap-item"><b>' + esc(t.name) + '</b> · ' + CH[t.channel].name + ' <span class="state-tag">Not sent</span><p>' + esc(store.drafts[k].text) + '</p></div>';
    }).join('') : '<p class="muted">None yet.</p>';
  }
  $('#reset-demo').addEventListener('click', function () { store = { drafts: {} }; save(); renderApproved(); refreshLists(); toast('Demo reset'); });

  /* ---------- boot ---------- */
  renderBriefing(); renderChips(); renderInbox(); renderConnections();
  window.Relay = { go: go, openThread: openThread, handle: handle };
})();
