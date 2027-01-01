/* ===== V10.17 PATCH: SOUND, FRIDAY OT BADGE, MODAL & RESERVED EDIT ===== */

// 1. Soft Tab Click Sound (with AudioContext resume for mobile/PWA)
let _clickCtx = null;
function playTabClick() {
  try {
    if (window.state && window.state.alertSoundEnabled === false) return;
    if (!_clickCtx) {
      _clickCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (_clickCtx.state === 'suspended') _clickCtx.resume();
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

document.addEventListener('click', (e) => {
  if (e.target.closest('.bnav-btn, .qtab, .tab-btn, [data-tab], [data-sub]')) {
    playTabClick();
  }
}, true);

// 2. Highlight Friday Duty Cells with Distinct Orange OT Style (+11.5h)
function applyFridayOTBadges() {
  const tables = document.querySelectorAll('.matrix-table');
  tables.forEach((tbl) => {
    const headers = Array.from(tbl.querySelectorAll('thead th'));
    const friIdx = headers
      .map((th, i) => (/fri/i.test(th.textContent) ? i : -1))
      .filter((i) => i >= 0);

    tbl.querySelectorAll('tbody tr').forEach((tr) => {
      const cells = tr.querySelectorAll('td');
      friIdx.forEach((idx) => {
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
}

// 3. Worker Picker Modal: Hide fixed location lines so only Name + BN show cleanly
function cleanWorkerModalLocations() {
  const list = document.getElementById('wpModalList');
  if (!list) return;
  list.querySelectorAll('button span small').forEach((sm) => {
    if (sm.textContent.includes('· [')) {
      sm.style.display = 'none';
    }
  });
}

// 4. Add Inline Edit/Assign Action Trigger for Reserved Future Slots (150)
function enhanceReservedSlots() {
  const rows = document.querySelectorAll('table tbody tr');
  rows.forEach((row) => {
    if (row.dataset.v1017Enhanced) return;
    const isReservedRow = row.closest('.card') && /Reserved Future Employee Slots/i.test(row.closest('.card').textContent);
    if (!isReservedRow) return;
    row.dataset.v1017Enhanced = '1';
    const actionCell = row.querySelector('td:last-child');
    if (actionCell && !actionCell.querySelector('.slot-edit-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-edit-btn';
      btn.textContent = 'Edit';
      btn.style.cssText = 'margin-left:6px;padding:3px 7px;font-size:11px;border-radius:6px;background:#2563eb;color:#fff;border:none;cursor:pointer;';
      btn.onclick = () => {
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
}

const _v1017Observer = new MutationObserver(() => {
  applyFridayOTBadges();
  cleanWorkerModalLocations();
  enhanceReservedSlots();
});
_v1017Observer.observe(document.body, { childList: true, subtree: true });
window.addEventListener('DOMContentLoaded', () => {
  applyFridayOTBadges();
  cleanWorkerModalLocations();
  enhanceReservedSlots();
});
