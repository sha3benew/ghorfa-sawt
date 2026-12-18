/* Free, local-only roulette wagering. No network writes and no purchase/redemption route. */
(function (global, doc) {
  'use strict';

  var COIN_KEY = 'ghorfa_coins';
  var TICKET_KEY = 'ghorfa_roulette_ticket';
  var LAST_KEY = 'ghorfa_roulette_last_result';
  var COIN_VERSION = 6;
  var DAILY_BALANCE = 2000000;
  var MAX_STAKE = 10000;
  var red = {1:1,3:1,5:1,7:1,9:1,12:1,14:1,16:1,18:1,19:1,21:1,23:1,25:1,27:1,30:1,32:1,34:1,36:1};
  var settleTimer = null;
  var missingTimer = null;
  var observer = null;

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function wallet() {
    var v = null;
    try { v = JSON.parse(global.localStorage.getItem(COIN_KEY) || 'null'); } catch (e) { v = null; }
    if (!v || v.v !== COIN_VERSION || v.date !== todayKey() || typeof v.balance !== 'number' || !isFinite(v.balance)) {
      v = { v: COIN_VERSION, date: todayKey(), balance: DAILY_BALANCE };
      try { global.localStorage.setItem(COIN_KEY, JSON.stringify(v)); } catch (e) {}
    }
    return v;
  }
  function saveWallet(v) {
    try { global.localStorage.setItem(COIN_KEY, JSON.stringify(v)); } catch (e) {}
    refreshBalance();
  }
  function refreshBalance() {
    var text = Math.max(0, Math.floor(wallet().balance)).toLocaleString('en-US');
    var ids = ['coinBal', 'giftQuickBal'];
    ids.forEach(function (id) { var el = doc.getElementById(id); if (el && el.textContent !== text) el.textContent = text; });
    var opener = doc.getElementById('giftOpenBtn');
    if (opener) opener.setAttribute('aria-label', 'افتح الهدايا، رصيدك ' + text + ' كوينز');
  }
  function getTicket() {
    try { return JSON.parse(global.localStorage.getItem(TICKET_KEY) || 'null'); } catch (e) { return null; }
  }
  function putTicket(t) {
    try {
      if (t) global.localStorage.setItem(TICKET_KEY, JSON.stringify(t));
      else global.localStorage.removeItem(TICKET_KEY);
    } catch (e) {}
  }
  function getLast() {
    try { return JSON.parse(global.localStorage.getItem(LAST_KEY) || 'null'); } catch (e) { return null; }
  }
  function putLast(v) {
    try { global.localStorage.setItem(LAST_KEY, JSON.stringify(v)); } catch (e) {}
  }
  function refund(t, reason) {
    if (!t || !t.deducted || t.settled) { putTicket(null); return; }
    var w = wallet();
    w.balance += t.stake;
    saveWallet(w);
    putTicket(null);
    putLast({ roundId: t.roundId, tone: 'refund', text: reason || 'اتلغت الجولة، رجعنا رهانك المجاني.' });
  }
  function colorOf(n) {
    if (n === 0) return 'green';
    return red[n] ? 'red' : 'black';
  }
  function colorArabic(c) { return c === 'red' ? 'أحمر' : (c === 'black' ? 'أسود' : 'أخضر'); }
  function parseResult(el) {
    if (!el || el.classList.contains('hidden')) return null;
    var m = el.textContent.match(/النتيجة\s*:\s*(\d{1,2})/);
    if (!m) return null;
    var n = Number(m[1]);
    return Number.isInteger(n) && n >= 0 && n <= 36 ? n : null;
  }
  function numberWord(n) { return String(n); }
  function settle(t, n) {
    if (!t || t.settled || !Number.isInteger(n) || n < 0 || n > 36) return;
    var color = colorOf(n), won = false, gross = 0;
    if (t.choice === 'number') {
      won = n === Number(t.number);
      gross = won ? t.stake * 36 : 0;
    } else {
      won = color === t.choice;
      gross = won ? t.stake * 2 : 0;
    }
    if (gross) {
      var w = wallet();
      w.balance += gross;
      saveWallet(w);
    }
    t.settled = true;
    t.result = n;
    t.gross = gross;
    t.won = won;
    putTicket(null);
    putLast({
      roundId: t.roundId,
      tone: won ? 'win' : 'loss',
      text: won ? ('كسبت ' + gross.toLocaleString('en-US') + ' كوينز! النتيجة ' + n + ' ' + colorArabic(color) + '.') : ('الرهان خسر. النتيجة ' + n + ' ' + colorArabic(color) + '.')
    });
  }
  function currentRoot() { return doc.querySelector('#gStage .gpanel[data-roulette-round]'); }
  function panelFor(root) { return root && root.querySelector('.rouletteBetPanel'); }
  function setText(el, value) { if (el && el.textContent !== value) el.textContent = value; }

  function createPanel(root, roundId) {
    var p = doc.createElement('section');
    p.className = 'rouletteBetPanel';
    p.id = 'rouletteBetPanel';
    p.setAttribute('aria-label', 'رهان روليت بكوينز مجانية');
    p.dataset.roundId = roundId;
    p.innerHTML = '<div class="rouletteBetHead"><b>رهان للتسلية بكوينز مجانية</b><span class="rouletteBetBalance">الرصيد: <b data-balance></b></span></div>' +
      '<div class="rouletteBetRow"><select aria-label="اختيار نوع الرهان" data-choice><option value="red">أحمر</option><option value="black">أسود</option><option value="number">رقم واحد</option></select>' +
      '<select aria-label="اختيار الرقم" data-number hidden></select>' +
      '<input type="number" aria-label="مبلغ الرهان بالكويـنز" data-stake min="1" max="' + MAX_STAKE + '" step="1" value="100" inputmode="numeric">' +
      '<button type="button" data-place>ثبّت الرهان</button><button type="button" class="rouletteBetCancel" data-cancel hidden>إلغاء الرهان</button></div>' +
      '<div class="rouletteBetNote" data-note aria-live="polite"></div>';
    var nums = p.querySelector('[data-number]');
    for (var n = 0; n <= 36; n++) {
      var op = doc.createElement('option'); op.value = String(n); op.textContent = 'رقم ' + n; nums.appendChild(op);
    }
    var choice = p.querySelector('[data-choice]');
    choice.addEventListener('change', function () { nums.hidden = choice.value !== 'number'; });
    p.querySelector('[data-place]').addEventListener('click', function () { placeBet(root, p); });
    p.querySelector('[data-cancel]').addEventListener('click', function () { cancelBet(root, p); });
    var spin = root.querySelector('#rouletteSpin');
    if (spin && spin.parentNode) spin.parentNode.insertBefore(p, spin.nextSibling);
    else root.appendChild(p);
    return p;
  }

  function placeBet(root, p) {
    var roundId = root.getAttribute('data-roulette-round');
    if (!roundId || root.getAttribute('data-roulette-phase') !== 'ready') return;
    var prior = getTicket();
    if (prior && prior.roundId === roundId) { updatePanel(root, p); return; }
    if (prior && prior.deducted && !prior.settled) refund(prior, 'الجولة القديمة اتقفلت، رجعنا رهانك.');
    var amount = Number(p.querySelector('[data-stake]').value);
    var choice = p.querySelector('[data-choice]').value;
    var number = Number(p.querySelector('[data-number]').value);
    if (!Number.isInteger(amount) || amount < 1 || amount > MAX_STAKE) {
      setNote(p, 'اختار مبلغ من ١ إلى ' + MAX_STAKE.toLocaleString('en-US') + ' كوينز.', 'loss'); return;
    }
    if (choice === 'number' && (!Number.isInteger(number) || number < 0 || number > 36)) {
      setNote(p, 'اختار رقم من صفر إلى ٣٦.', 'loss'); return;
    }
    var w = wallet();
    if (amount > w.balance) {
      setNote(p, 'رصيدك مش مكفي الرهان ده. اختار مبلغ أقل.', 'loss'); return;
    }
    w.balance -= amount;
    saveWallet(w);
    var ticket = { roundId: roundId, choice: choice, number: choice === 'number' ? number : null, stake: amount, deducted: true, settled: false, placedAt: Date.now() };
    putTicket(ticket);
    var last = getLast(); if (last && last.roundId !== roundId) { try { global.localStorage.removeItem(LAST_KEY); } catch (e) {} }
    updatePanel(root, p);
  }

  function cancelBet(root, p) {
    var t = getTicket();
    if (!t || t.roundId !== root.getAttribute('data-roulette-round') || root.getAttribute('data-roulette-phase') !== 'ready') return;
    refund(t, 'اتلغى الرهان ورجع الرصيد زي ما كان.');
    updatePanel(root, p);
  }

  function setNote(panel, text, tone) {
    var el = panel && panel.querySelector('[data-note]');
    if (!el) return;
    setText(el, text);
    el.classList.remove('win', 'loss');
    if (tone) el.classList.add(tone);
  }

  function updatePanel(root, panel) {
    if (!root || !panel) return;
    var id = root.getAttribute('data-roulette-round');
    var phase = root.getAttribute('data-roulette-phase') || 'ready';
    var t = getTicket();
    var active = t && t.roundId === id;
    var locked = phase !== 'ready';
    var last = getLast();
    setText(panel.querySelector('[data-balance]'), Math.max(0, Math.floor(wallet().balance)).toLocaleString('en-US'));
    panel.querySelector('[data-place]').disabled = locked || !!active;
    panel.querySelector('[data-choice]').disabled = locked || !!active;
    panel.querySelector('[data-number]').disabled = locked || !!active;
    panel.querySelector('[data-stake]').disabled = locked || !!active;
    panel.querySelector('[data-cancel]').hidden = !active || locked;
    panel.querySelector('[data-number]').hidden = panel.querySelector('[data-choice]').value !== 'number';
    if (active) {
      var pick = t.choice === 'number' ? ('الرقم ' + numberWord(t.number)) : colorArabic(t.choice);
      setNote(panel, locked ? ('رهانك ' + t.stake.toLocaleString('en-US') + ' على ' + pick + '، استنى النتيجة.') : ('رهانك مثبت: ' + t.stake.toLocaleString('en-US') + ' على ' + pick + '.'), null);
    } else if (last && last.roundId === id) {
      setNote(panel, last.text, last.tone === 'refund' ? null : last.tone);
    } else if (locked) {
      setNote(panel, 'العجلة بتلف… رهانات الجولة اتقفلت.', null);
    } else {
      setNote(panel, 'من ١ إلى ' + MAX_STAKE.toLocaleString('en-US') + ' كوينز. أحمر/أسود يكسب ٢×، والرقم الصح ٣٦× إجمالي.', null);
    }
  }

  function queueSettle(root) {
    if (settleTimer) global.clearTimeout(settleTimer);
    var id = root.getAttribute('data-roulette-round');
    var result = parseResult(root.querySelector('#rouletteResult'));
    if (result === null) return;
    var t = getTicket();
    if (t && t.roundId === id) settle(t, result);
    settleTimer = null;
  }

  function sync() {
    refreshBalance();
    var root = currentRoot();
    var t = getTicket();
    if (!root) {
      if (t && t.deducted && !t.settled && !missingTimer) {
        missingTimer = global.setTimeout(function () {
          missingTimer = null;
          if (!currentRoot()) refund(getTicket(), 'اتلغت الجولة، رجعنا رهانك المجاني.');
          refreshBalance();
        }, 2500);
      }
      return;
    }
    if (missingTimer) { global.clearTimeout(missingTimer); missingTimer = null; }
    var id = root.getAttribute('data-roulette-round');
    if (t && t.deducted && !t.settled && t.roundId !== id) {
      refund(t, 'اتقفلت الجولة السابقة، رجعنا الرهان.');
      t = null;
    }
    var p = panelFor(root);
    if (!p || p.dataset.roundId !== id) {
      if (p) p.remove();
      p = createPanel(root, id);
    }
    if (root.getAttribute('data-roulette-phase') === 'spinning') {
      t = getTicket();
      if (t && t.roundId === id) {
        if (t.locked !== true) { t.locked = true; putTicket(t); }
        var remaining = Math.max(0, Number(root.querySelector('#rouletteSpin') && root.querySelector('#rouletteSpin').getAttribute('data-remaining')) || 0);
      }
      var result = parseResult(root.querySelector('#rouletteResult'));
      if (result !== null) queueSettle(root);
    }
    updatePanel(root, p);
  }

  function init() {
    var stage = doc.getElementById('gStage');
    if (!stage || !global.MutationObserver) { global.setTimeout(init, 250); return; }
    observer = new MutationObserver(sync);
    observer.observe(stage, { childList: true, subtree: true, attributes: true, characterData: true, attributeFilter: ['class', 'data-roulette-round', 'data-roulette-phase'] });
    sync();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})(window, document);
