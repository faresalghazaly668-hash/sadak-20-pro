/* ربط ميزات استوديو الكاميرا والصوت والتصدير التلقائي عند انتهاء الجلسة */
(function () {
  document.addEventListener('sd:camStart', function () {
    const sum = document.getElementById('sumOut');
    if (sum) {
      sum.dataset.hasExportBtn = '0';
      const oldBar = sum.querySelector('.cam-export-bar');
      if (oldBar) oldBar.remove();
    }
  });
  document.addEventListener('sd:camDone', function () {
    const sum = document.getElementById('sumOut');
    if (!sum || sum.dataset.hasExportBtn === '1') return;
    sum.dataset.hasExportBtn = '1';
    const bar = document.createElement('div');
    bar.className = 'cam-export-bar';
    bar.innerHTML = '<button type="button" class="btn sm ghost" onclick="window.SadakExtras && window.SadakExtras.exportSessionSummary()">تصدير ملخص الجلسة (.txt) 📄</button>';
    sum.appendChild(bar);
  });
})();
