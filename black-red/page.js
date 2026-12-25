{
const $ = s => document.querySelector(s), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the only animation: the dust gathers into "Ronna", then the page opens. Once per visit; a tap, a key or a scroll skips it */
const el = $('#boot');
if (el && window.RonnaBoot) { const end = () => { el.classList.add('done'); setTimeout(() => { RonnaBoot.done(); el.style.display = 'none'; }, 520); try { sessionStorage.ronnaSeen = 1; } catch (e) { } ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(n => removeEventListener(n, end)); clearTimeout(t); }; const t = setTimeout(end, RM ? 500 : 1900); ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(n => addEventListener(n, end, { passive: true })); }
const hd = $('header'), solid = () => hd.classList.toggle('on', scrollY > 30); addEventListener('scroll', solid, { passive: true }); solid();
let tt = 0; const toast = s => { const e = $('#ts'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3600); };
document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { $('select').value = b.dataset.s; $('#contact').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); });
$('form').onsubmit = e => { e.preventDefault(); const f = e.target.elements; if (!f.name.value.trim()) { f.name.focus(); return toast('Ismingizni yozing'); } if (f.tel.value.replace(/\D/g, '').length < 9) { f.tel.focus(); return toast("Telefon raqamni to'liq yozing"); } toast('Bu namuna sahifa, xabar yuborilmadi'); };
}
