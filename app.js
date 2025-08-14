// سنة الحقوق
document.getElementById('year').textContent = new Date().getFullYear();

// موبايل ناف
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hasAttribute('hidden');
    if (isHidden) mobileNav.removeAttribute('hidden');
    else mobileNav.setAttribute('hidden', '');
  });
}

// سلايدر شهادات
const slider = document.getElementById('slider');
const slides = slider ? slider.querySelectorAll('.slide') : [];
let current = 0;
function showSlide(i){
  slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
}
document.getElementById('prev')?.addEventListener('click', () => { current = (current - 1 + slides.length) % slides.length; showSlide(current); });
document.getElementById('next')?.addEventListener('click', () => { current = (current + 1) % slides.length; showSlide(current); });
showSlide(0);

// إرسال واتساب سريع
function sendQuickMessage(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const phone = encodeURIComponent(document.getElementById('phone').value.trim());
  const msg = encodeURIComponent(document.getElementById('message').value.trim());
  const wa = '{{WA_NUMBER}}'; // استبدل رقم واتساب بدون + أو صفر دولي، مثال: 2010xxxxxxx
  const text = `طلب تواصل سريع:%0Aالاسم: ${name}%0Aالهاتف: ${phone}%0Aالرسالة: ${msg}`;
  window.open(`https://wa.me/${wa}?text=${text}`, '_blank');
  return false;
}
