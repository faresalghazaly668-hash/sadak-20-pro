/* إضافات تكميلية: حساسية الميكروفون، تصدير ملخص الجلسة، وفحص توافق المتصفح */
(function () {
  window.SadakExtras = window.SadakExtras || {
    micGain: 1.0,
    setMicGain(val) {
      const g = Math.max(0.2, Math.min(2.5, Number(val) || 1.0));
      this.micGain = g;
      const lbl = document.getElementById('camMicGainLbl');
      if (lbl) lbl.textContent = Math.round(g * 100) + '%';
    },
    exportSessionSummary() {
      const box = document.getElementById('sumOut');
      if (!box || box.style.display === 'none' || !box.innerText.trim()) {
        if (typeof toast === 'function') toast('أنهِ جلسة أولًا لتصدير ملخصها', 'bad');
        return;
      }
      const now = new Date();
      const stamp = now.toISOString().slice(0, 19).replace(/[:T]/g, '-');
      const textContent = 'ملخص جلسة صَدَاك (' + now.toLocaleString('ar-EG') + ')\n' +
        '========================================\n' +
        box.innerText.trim() + '\n';
      const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sadak-session-' + stamp + '.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (typeof toast === 'function') toast('تم تصدير ملخص الجلسة بنجاح ✓');
    },
    checkCompatibility() {
      const issues = [];
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        issues.push('الكاميرا/الميكروفون غير مدعوم في هذا المتصفح');
      }
      if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
        issues.push('التعرف الصوتي المباشر محدود في هذا المتصفح (يُفضل Chrome أو Edge)');
      }
      if (!window.MediaRecorder) {
        issues.push('تسجيل الفيديو محليًا غير مدعوم في هذا المتصفح');
      }
      const el = document.getElementById('camCompatInfo');
      if (el) {
        el.textContent = issues.length
          ? 'ملاحظات التوافق: ' + issues.join(' · ')
          : 'التوافق ممتاز: الكاميرا والميكروفون والتعرف الصوتي والتسجيل مدعومة.';
      }
    }
  };

  function initExtras() {
    if (window.SadakExtras && typeof window.SadakExtras.checkCompatibility === 'function') {
      window.SadakExtras.checkCompatibility();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExtras);
  } else {
    initExtras();
  }
})();
