(function () {
  const day = new Date().getDay();
  const isOffDay = day === 0 || day === 6;

  const el = document.getElementById('availability-status');
  if (!el) return;

  if (isOffDay) {
    el.innerHTML = '<span class="dot dot--off"></span> غير متاح اليوم — إجازة نهاية الأسبوع';
    el.classList.add('status--off');
  } else {
    el.innerHTML = '<span class="dot"></span> متاح الآن للتواصل';
    el.classList.remove('status--off');
  }
})();
