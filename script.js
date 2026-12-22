const $ = id => document.getElementById(id);

/* ---- Beceriler: seviyeyi değiştirmek için sondaki kelimeyi değiştir ---- */
const seviye = { 'İleri': 90, 'İyi': 72, 'Orta': 55 };
const beceriler = {
    yazilim: [['Python', 'İleri'], ['FastAPI / Flask', 'İleri'], ['JavaScript / TypeScript', 'İyi'], ['React', 'İyi'], ['HTML / CSS', 'İyi'], ['C#', 'İyi']],
    altyapi: [['Yapay zekâ uygulamaları', 'İleri'], ['Dil modelleri (LLM)', 'İleri'], ['MongoDB', 'İleri'], ['MS SQL / MySQL', 'İyi'], ['Docker', 'İyi'], ['Bilgisayarlı görü', 'Orta']],
};
for (const [kutu, liste] of Object.entries(beceriler)) {
    $(kutu).innerHTML = liste.map(([ad, s]) =>
        `<div class="progress"><h3>${ad} <span>${s}</span></h3><div class="bar"><span style="width:${seviye[s]}%"></span></div></div>`).join('');
}

/* ---- Öğrencilik projeleri: [GitHub depo adı (yoksa boş), başlık, açıklama, dil] ---- */
$('repo-row').innerHTML = [
    ['', 'Gıda İçeriği Tespit Uygulaması', 'Ambalajlı gıdalardaki zararlı ve alerjen içerikleri tespit eden mobil uygulama', 'TÜBİTAK 2209-A destekli'],
    ['C-ile-Zombie-Shoot', 'Zombi Oyunu', 'Rastgele çıkan eşyalarla zombilerden kurtulmaya çalıştığın oyun', 'C#'],
    ['VTProje', 'Satış ve Servis Otomasyonu', 'Bilgisayar satış ve teknik servis firması için otomasyon', 'C#'],
    ['Github-Api', 'GitHub Profil Arama', 'Kullanıcı adına göre profil ve proje bilgilerini getirir', 'JavaScript'],
    ['Film-Proje-ES6', 'Film Arşivi', 'Filmleri yönetmeni ve afişiyle birlikte tutar', 'JavaScript'],
    ['TodoList-Proje', 'Yapılacaklar Listesi', 'Günlük aktiviteleri tutan liste', 'JavaScript'],
    ['Translate', 'Çeviri Uygulaması', 'Seçilen iki dil arasında çeviri yapar', 'HTML / JavaScript'],
].map(([depo, ad, not, dil]) => {
    const ic = `<b>${ad}</b>${not}<em>${dil}</em>`;
    return depo ? `<a href="https://github.com/BFM2065/${depo}" target="_blank" rel="noopener">${ic}</a>` : `<div class="genis">${ic}</div>`;
}).join('');

/* ---- Menü ---- */
const menuIcon = $('menu-icon'), navbar = $('navbar');
const menu = acik => {
    menuIcon.classList.toggle('bx-x', acik);
    navbar.classList.toggle('active', acik);
    menuIcon.setAttribute('aria-expanded', acik);
};
menuIcon.onclick = () => menu(!navbar.classList.contains('active'));
navbar.onclick = e => { if (e.target.closest('a')) menu(false); };

/* ---- Kaydırınca menüde bulunulan bölümü mavi yap, başlığı sabitle ---- */
const sections = [...document.querySelectorAll('section')];
const izle = () => {
    const altta = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const simdi = altta ? sections.at(-1) : sections.findLast(s => scrollY >= s.offsetTop - 150) || sections[0];
    navbar.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + simdi.id));
    document.querySelector('.header').classList.toggle('sticky', scrollY > 60);
};
addEventListener('scroll', izle, { passive: true });
izle();

/* ---- Devamını Oku ---- */
$('read-more-btn').onclick = e => {
    const acildi = $('devam').classList.toggle('acildi');
    e.currentTarget.textContent = acildi ? 'Daha Az Göster' : 'Devamını Oku';
    e.currentTarget.setAttribute('aria-expanded', acildi);
};

/* ---- İletişim formu ---- */
const form = $('form'), durum = $('durum'), gonder = $('submitBtn');
const yaz = (metin, tur) => { durum.className = 'durum ' + tur; durum.textContent = metin; };
form.addEventListener('submit', async e => {
    e.preventDefault();
    const alanlar = [...form.querySelectorAll('[data-hata]')];
    alanlar.forEach(a => a.setAttribute('aria-invalid', !a.checkValidity() || !a.value.trim()));
    const hatali = alanlar.find(a => a.getAttribute('aria-invalid') === 'true');
    if (hatali) { yaz(hatali.dataset.hata, 'kotu'); hatali.focus(); return; }

    gonder.disabled = true; gonder.textContent = 'Gönderiliyor'; yaz('', '');
    try {
        const cevap = await fetch(form.action, { method: 'POST', body: new FormData(form), signal: AbortSignal.timeout(15000) });
        const sonuc = await cevap.json();
        if (!cevap.ok || !sonuc.success) throw new Error(sonuc.message);
        form.reset();
        yaz('Mesajın gönderildi. En kısa sürede döneceğim.', 'iyi');
    } catch {
        // Servis çalışmazsa yazılan mesaj silinmez; ziyaretçi LinkedIn'den ulaşabilir
        yaz('Mesaj gönderilemedi, yazdıkların duruyor. Tekrar dene ya da ', 'kotu');
        const a = document.createElement('a');
        a.href = 'https://www.linkedin.com/in/furkan-macit-36a1b123b';
        a.target = '_blank'; a.rel = 'noopener';
        a.textContent = 'LinkedIn’den yaz';
        durum.append(a, '.');
    }
    gonder.disabled = false; gonder.textContent = 'Gönder';
});

$('yil').textContent = new Date().getFullYear();
