(function (global, doc) {
  'use strict';

  var assets = global.GIFT_ASSETS || {};
  var imageMap = assets.images || {};
  var soundMap = assets.audio || {};
  var players = Object.create(null);
  var unlocked = false;
  var stats = { plays: 0, failures: 0, lastKey: '', lastState: 'idle', lastAt: 0 };

  function safeClass(value) {
    return String(value || '').replace(/[^a-zA-Z0-9 _-]/g, '');
  }

  function art(key, extraClass) {
    var name = typeof key === 'string' ? key : (key && key.k) || 'gift';
    if (global.GiftIllustrations && typeof global.GiftIllustrations.art === 'function') return global.GiftIllustrations.art(name, extraClass);
    var src = imageMap[name] || imageMap.gift;
    if (!src) return '<span class="gift-image-fallback" aria-hidden="true">🎁</span>';
    return '<img class="gift-image ' + safeClass(extraClass) + '" src="' + src + '" alt="" aria-hidden="true" loading="lazy" decoding="async">';
  }

  function playerFor(key) {
    if (players[key]) return players[key];
    var src = soundMap[key];
    if (!src || !global.Audio) return null;
    try {
      var audio = new global.Audio(src);
      audio.preload = 'auto';
      audio.volume = 0.82;
      audio.setAttribute('playsinline', '');
      audio.addEventListener('error', function () {
        stats.failures++;
        stats.lastKey = key;
        stats.lastState = 'load-failed';
        stats.lastAt = Date.now();
      });
      players[key] = audio;
      return audio;
    } catch (e) {
      return null;
    }
  }

  function prime() {
    Object.keys(soundMap).forEach(function (key) {
      var audio = playerFor(key);
      if (audio && audio.readyState === 0) {
        try { audio.load(); } catch (e) {}
      }
    });
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    if (global.requestIdleCallback) global.requestIdleCallback(prime, { timeout: 1800 });
    else global.setTimeout(prime, 350);
  }

  function playSound(key) {
    var audio = playerFor(key);
    stats.lastKey = key;
    stats.lastAt = Date.now();
    if (!audio) {
      stats.failures++;
      stats.lastState = 'unavailable';
      return Promise.resolve(false);
    }
    if (!unlocked) {
      stats.lastState = 'needs-gesture';
      return Promise.resolve(false);
    }
    try { audio.currentTime = 0; } catch (e) {}
    var result;
    try { result = audio.play(); } catch (e) { result = Promise.reject(e); }
    if (!result || typeof result.then !== 'function') {
      stats.plays++;
      stats.lastState = 'playing';
      return Promise.resolve(true);
    }
    return result.then(function () {
      stats.plays++;
      stats.lastState = 'playing';
      return true;
    }).catch(function (e) {
      stats.failures++;
      stats.lastState = e && e.name === 'NotAllowedError' ? 'needs-gesture' : 'play-failed';
      return false;
    });
  }

  function updateQuickBalance() {
    var original = doc.getElementById('coinBal');
    var quick = doc.getElementById('giftQuickBal');
    var opener = doc.getElementById('giftOpenBtn');
    if (!original || !quick) return;
    quick.textContent = original.textContent;
    if (opener) opener.setAttribute('aria-label', 'افتح الهدايا، رصيدك ' + original.textContent + ' كوينز');
  }

  function closeSheet(sheet, opener) {
    sheet.classList.add('hidden');
    if (opener && !opener.classList.contains('hidden')) opener.focus();
  }

  function mountSheet() {
    var room = doc.getElementById('room');
    var bar = room && room.querySelector('.giftbar');
    var controls = room && room.querySelector('.controls');
    if (!room || !bar || !controls || doc.getElementById('giftSheet')) return;

    var opener = doc.createElement('button');
    opener.id = 'giftOpenBtn';
    opener.type = 'button';
    opener.className = 'ctl gift-open';
    opener.setAttribute('aria-label', 'افتح الهدايا، رصيدك 0 كوينز');
    opener.innerHTML = (global.GhorfaRoomIcon ? global.GhorfaRoomIcon('gift') : '🎁') + '<small>الهدايا</small><span class="gift-open-balance"><b id="giftQuickBal">0</b> 🪙</span>';
    var game = doc.getElementById('gameBtn');
    controls.insertBefore(opener, game || null);

    var sheet = doc.createElement('div');
    sheet.id = 'giftSheet';
    sheet.className = 'sheet hidden gift-sheet-overlay';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'giftSheetTitle');

    var box = doc.createElement('div');
    box.className = 'sheetbox giftSheetBox';
    var header = doc.createElement('div');
    header.className = 'sheethd giftSheetHead';
    header.innerHTML = '<b id="giftSheetTitle">🎁 هدايا الغرفة</b><button class="ghost" id="giftClose" type="button">قفل ✕</button>';
    box.appendChild(header);
    bar.classList.add('giftSheetBar');
    box.appendChild(bar);
    sheet.appendChild(box);
    doc.body.appendChild(sheet);

    var close = doc.getElementById('giftClose');
    function open() {
      if (room.classList.contains('hidden')) return;
      updateQuickBalance();
      sheet.classList.remove('hidden');
      close.focus();
    }
    opener.addEventListener('click', open);
    close.addEventListener('click', function () { closeSheet(sheet, opener); });
    sheet.addEventListener('click', function (ev) {
      if (ev.target === sheet) closeSheet(sheet, opener);
    });
    sheet.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeSheet(sheet, opener);
    });
    bar.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('.gift-send')) {
        global.setTimeout(function () { closeSheet(sheet, opener); }, 0);
      }
    });

    var balance = doc.getElementById('coinBal');
    if (balance && global.MutationObserver) {
      new MutationObserver(updateQuickBalance).observe(balance, { childList: true, characterData: true, subtree: true });
    }
    updateQuickBalance();
  }

  global.GiftUI = {
    art: art,
    playSound: playSound,
    debug: function () {
      return { plays: stats.plays, failures: stats.failures, lastKey: stats.lastKey, lastState: stats.lastState, lastAt: stats.lastAt, unlocked: unlocked };
    }
  };

  ['pointerdown', 'touchstart', 'keydown'].forEach(function (name) {
    doc.addEventListener(name, unlock, { capture: true, passive: true, once: true });
  });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mountSheet, { once: true });
  else mountSheet();
})(window, document);
