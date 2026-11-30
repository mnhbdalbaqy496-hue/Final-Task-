// عرض رسالة ترحيب عند الضغط على الزر
const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');

welcomeBtn.addEventListener('click', function () {
  welcomeMessage.textContent = 'أهلاً وسهلاً بك في صفحة البحث عن لغة CSS! نتمنى لك قراءة ممتعة 🌸';
});

// تغيير لون خلفية الصفحة عند الضغط على الزر
const themeBtn = document.getElementById('themeBtn');
let alternateTheme = false;

themeBtn.addEventListener('click', function () {
  alternateTheme = !alternateTheme;
  document.body.style.backgroundColor = alternateTheme ? '#eef3fb' : '#fbfaf7';
  themeBtn.textContent = alternateTheme ? 'إعادة اللون الأصلي' : 'تغيير لون الخلفية';
});
