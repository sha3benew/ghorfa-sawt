(function (global, doc) {
  'use strict';
  if (!/(?:\?|&)qa=1(?:&|$)/.test(global.location.search)) return;

  var sequence = ['rose', 'lion', 'bunny'];
  var index = 0;

  function attach() {
    var room = doc.getElementById('room');
    var box = doc.querySelector('#giftSheet .sheetbox');
    if (!room || room.classList.contains('hidden') || !box || doc.getElementById('qaGiftFeed')) return;
    var button = doc.createElement('button');
    button.id = 'qaGiftFeed';
    button.type = 'button';
    button.className = 'ghost gift-qa';
    button.textContent = 'QA: صوت مجاني';
    button.addEventListener('click', function () {
      var state = typeof global.ghorfaDebug === 'function' ? global.ghorfaDebug() : null;
      if (!state || !state.room || !state.me || !global.firebase) return;
      var key = sequence[index++ % sequence.length];
      try {
        global.firebase.database().ref('rooms/' + state.room + '/giftFeed').push({
          from: state.me,
          fromName: 'QA',
          to: state.me,
          toName: 'QA',
          g: key,
          c: 0,
          ts: global.firebase.database.ServerValue.TIMESTAMP
        }).catch(function () {});
      } catch (e) {}
    });
    box.appendChild(button);
  }

  var room = doc.getElementById('room');
  if (room && global.MutationObserver) {
    new MutationObserver(attach).observe(room, { attributes: true, attributeFilter: ['class'] });
  }
  attach();
})(window, document);
