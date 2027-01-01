/* ===== V10.17 SAFE PATCH: SOUND, FRIDAY OT BADGE, MODAL & RESERVED EDIT ===== */
(function () {
  let _clickCtx = null;
  function playTabClick() {
    try {
      if (window.state && window.state.alertSoundEnabled === false) return;
      if (!_clickCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        _clickCtx = new AC();
      }
      if (_clickCtx.state === 'suspended') _clickCtx.resume().catch(function () {});
      const osc = _clickCtx.createOscillator();
      const gain = _clickCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, _clickCtx.currentTime);
      gain.gain.setValueAtTime(0.06, _clickCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, _clickCtx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(_clickCtx.destination);
      osc.start();
      osc.stop(_clickCtx.currentTime + 0.05);
    } catch (e) {}
  }

  document.addEventListener('click', function (e) {
    try {
      if (e.target && e.target.closest && e.target.closest('.bnav-btn, .qtab, .tab-btn, [data-tab], [data-sub]')) {
        playTabClick();
      }
    } catch (err) {}
  }, true);

  function applyFridayOTBadges() {
    try {
      const tables = document.querySelectorAll('.matrix-table');
      tables.forEach(function (tbl) {
        const headers = Array.from(tbl.querySelectorAll('thead th'));
        const friIdx = headers
          .map(function (th, i) { return /fri/i.test(th.textContent) ? i : -1; })
          .filter(function (i) { return i >= 0; });

        tbl.querySelectorAll('tbody tr').forEach(function (tr) {
          const cells = tr.querySelectorAll('td');
          friIdx.forEach(function (idx) {
            const td = cells[idx];
            if (!td) return;
            const val = td.textContent.trim().toUpperCase();
            if (val === 'D' || val === 'N' || val === 'P') {
              td.classList.add('fri-ot-cell');
              td.title = 'Friday OT: +11.5h';
            } else {
              td.classList.remove('fri-ot-cell');
            }
          });
        });
      });
    } catch (e) {}
  }

  function cleanWorkerModalLocations() {
    try {
      const list = document.getElementById('wpModalList');
      if (!list) return;
      list.querySelectorAll('button span small').forEach(function (sm) {
        if (sm.textContent && sm.textContent.indexOf('· [') !== -1) {
          sm.style.display = 'none';
        }
      });
    } catch (e) {}
  }

  function enhanceReservedSlots() {
    try {
      const rows = document.querySelectorAll('table tbody tr');
      rows.forEach(function (row) {
        if (!row || row.dataset.v1017Enhanced) return;
        const card = row.closest('.card');
        if (!card || !/Reserved Future Employee Slots/i.test(card.textContent || '')) return;
        row.dataset.v1017Enhanced = '1';
        const actionCell = row.querySelector('td:last-child');
        if (actionCell && !actionCell.querySelector('.slot-edit-btn')) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'slot-edit-btn';
          btn.textContent = 'Edit';
          btn.style.cssText = 'margin-left:6px;padding:3px 7px;font-size:11px;border-radius:6px;background:#2563eb;color:#fff;border:none;cursor:pointer;';
          btn.onclick = function () {
            playTabClick();
            const loc = prompt('Manual Location assign karo (e.g., Water Plant Slab, Boiler, Fabshop):');
            if (loc && loc.trim()) {
              actionCell.dataset.assignedLoc = loc.trim();
              btn.textContent = loc.trim();
              btn.style.background = '#059669';
            }
          };
          actionCell.appendChild(btn);
        }
      });
    } catch (e) {}
  }

  function runPatch() {
    applyFridayOTBadges();
    cleanWorkerModalLocations();
    enhanceReservedSlots();
  }

  if (document.body) {
    const obs = new MutationObserver(runPatch);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener('DOMContentLoaded', runPatch);
  setTimeout(runPatch, 300);
})();
