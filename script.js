// ========== DATA ==========
const beritaData = [
  {
    id: 0, judul: "UIN Ar-Raniry Canangkan Program Riset Islam Nusantara Bertaraf Internasional",
    kategori: "Akademik", tanggal: "21 Jun 2026", penulis: "Tim Redaksi",
    views: 2340, isi: "UIN Ar-Raniry Banda Aceh secara resmi mencanangkan program riset Islam Nusantara yang bertaraf internasional. Program ini melibatkan kerja sama dengan lebih dari 15 universitas dari Malaysia, Turki, Mesir, dan beberapa negara Eropa.\n\nRektor UIN Ar-Raniry, Prof. Dr. H. Mujiburrahman, menyampaikan bahwa inisiatif ini merupakan bagian dari visi besar kampus untuk menjadikan UIN Ar-Raniry sebagai pusat kajian Islam di kawasan ASEAN.\n\n\"Kami ingin menjadikan kampus ini sebagai referensi kajian Islam Nusantara yang diakui dunia. Program riset ini adalah langkah konkret ke arah tersebut,\" ujar Rektor dalam sambutan peresmian.\n\nProgram ini akan dimulai dengan pembukaan center of excellence bidang Islamic studies dan akan segera menerima mahasiswa pascasarjana dari berbagai negara.",
    emoji: "🕌", komentar: [
      { nama: "Ahmad Fauzi", waktu: "2 jam lalu", isi: "MasyaAllah, kebanggaan kita semua! Semoga program ini berjalan lancar dan membawa manfaat besar." },
      { nama: "Siti Rahma", waktu: "5 jam lalu", isi: "Alhamdulillah, UIN Ar-Raniry semakin maju. Bangga menjadi bagian dari kampus ini!" }
    ]
  },
  {
    id: 1, judul: "Mahasiswa UIN Raih Medali Emas Olimpiade Sains Nasional",
    kategori: "Berita", tanggal: "20 Jun 2026", penulis: "Zulfikri, S.Pd",
    views: 1820, isi: "Tiga mahasiswa UIN Ar-Raniry berhasil meraih medali emas pada Olimpiade Sains Nasional (OSN) yang diselenggarakan di Jakarta. Prestasi gemilang ini mengharumkan nama kampus di tingkat nasional.\n\nKetiga mahasiswa tersebut adalah Rahmat Hidayat (Fisika), Nur Azizah (Kimia), dan Fathurrahman (Matematika). Mereka bersaing dengan lebih dari 500 peserta dari seluruh Indonesia.\n\nPencapaian ini tidak terlepas dari program pembinaan intensif yang telah berjalan selama satu tahun di bawah bimbingan para dosen berpengalaman.",
    emoji: "🏅", komentar: [
      { nama: "Budi Santoso", waktu: "1 hari lalu", isi: "Luar biasa! Membuktikan bahwa mahasiswa UIN tidak hanya unggul di ilmu agama tapi juga sains." }
    ]
  },
  {
    id: 2, judul: "Pembukaan Perpustakaan Digital Terpadu UIN Ar-Raniry",
    kategori: "Informasi", tanggal: "19 Jun 2026", penulis: "Humas UIN",
    views: 987, isi: "UIN Ar-Raniry resmi membuka Perpustakaan Digital Terpadu yang dapat diakses oleh seluruh civitas akademika. Perpustakaan ini menyediakan akses ke lebih dari 500.000 koleksi digital termasuk jurnal internasional, e-book, dan repositori penelitian.\n\nSistem baru ini dirancang dengan antarmuka yang ramah pengguna dan dapat diakses melalui perangkat apa pun. Pengguna dapat mengunduh materi penelitian secara gratis menggunakan akun kampus.",
    emoji: "📚", komentar: []
  },
  {
    id: 3, judul: "UIN Ar-Raniry Tanda Tangani MoU dengan 10 Universitas Luar Negeri",
    kategori: "Akademik", tanggal: "18 Jun 2026", penulis: "Dr. Mahlil Ruby",
    views: 1456, isi: "Sebagai bagian dari upaya memperluas jaringan internasional, UIN Ar-Raniry menandatangani Memorandum of Understanding (MoU) dengan sepuluh universitas dari berbagai negara. Kerjasama ini mencakup pertukaran mahasiswa, penelitian bersama, dan pengembangan kurikulum.\n\nUniversitas yang terlibat antara lain dari Turki, Malaysia, Pakistan, Sudan, Iran, Yordania, dan beberapa universitas dari Eropa.",
    emoji: "🌏", komentar: [
      { nama: "Maya Putri", waktu: "3 hari lalu", isi: "Keren! Semoga ada program student exchange yang bisa diikuti mahasiswa S1 juga." }
    ]
  },
  {
    id: 4, judul: "Festival Budaya Aceh Digelar di Pelataran Kampus",
    kategori: "Event", tanggal: "17 Jun 2026", penulis: "BEM UIN Ar-Raniry",
    views: 2100, isi: "BEM UIN Ar-Raniry menyelenggarakan Festival Budaya Aceh yang meriah di pelataran kampus. Acara ini menampilkan pertunjukan tari saman, pameran kuliner tradisional, dan berbagai produk kerajinan tangan khas Aceh.\n\nFestival ini dihadiri ribuan pengunjung dari berbagai kalangan. Ketua panitia, Muhammad Riski, menyebut bahwa event ini bertujuan untuk melestarikan budaya lokal sekaligus memperkenalkannya kepada generasi muda.",
    emoji: "🎭", komentar: [
      { nama: "Fahri Maulana", waktu: "4 hari lalu", isi: "Eventnya seru banget! Semoga tahun depan bisa lebih meriah lagi." },
      { nama: "Nurul Fadillah", waktu: "4 hari lalu", isi: "Alhamdulillah, budaya Aceh semakin dikenal!" }
    ]
  },
  {
    id: 5, judul: "Pengumuman Pendaftaran KKN Semester Ganjil 2026/2027",
    kategori: "Informasi", tanggal: "16 Jun 2026", penulis: "LP2M UIN",
    views: 3210, isi: "LP2M UIN Ar-Raniry membuka pendaftaran Kuliah Kerja Nyata (KKN) untuk semester ganjil tahun akademik 2026/2027. Mahasiswa yang telah menyelesaikan minimal 110 SKS dapat mendaftar melalui sistem informasi akademik.\n\nPendaftaran dibuka dari tanggal 1 Juli hingga 31 Juli 2026. Terdapat beberapa program KKN yang ditawarkan, termasuk KKN Reguler, KKN Tematik, dan KKN Internasional.",
    emoji: "📋", komentar: []
  }
];

const eventData = [
  { id: 0, judul: "Seminar Nasional AI dan Masa Depan Pendidikan Islam", tgl: "25", bln: "Jun", tempat: "Auditorium Utama UIN", jam: "08.00–17.00 WIB", badge: "Akademik", emoji: "🤖" },
  { id: 1, judul: "Musabaqah Tilawatil Quran (MTQ) Tingkat Universitas", tgl: "28", bln: "Jun", tempat: "Masjid Jamik UIN Ar-Raniry", jam: "09.00–12.00 WIB", badge: "Keagamaan", emoji: "📖" },
  { id: 2, judul: "Workshop Penulisan Artikel Ilmiah Internasional", tgl: "02", bln: "Jul", tempat: "Gedung Pasca Sarjana Lt. 3", jam: "09.00–16.00 WIB", badge: "Akademik", emoji: "✍️" },
  { id: 3, judul: "Wisuda Sarjana Periode II Tahun 2026", tgl: "15", bln: "Jul", tempat: "Convention Hall Hermes Hotel", jam: "08.00–13.00 WIB", badge: "Seremonial", emoji: "🎓" },
  { id: 4, judul: "Open House Penerimaan Mahasiswa Baru 2026", tgl: "20", bln: "Jul", tempat: "Pusat Kegiatan Mahasiswa (PKM)", jam: "08.00–15.00 WIB", badge: "PMB", emoji: "🏛️" },
  { id: 5, judul: "Lomba Karya Tulis Ilmiah Mahasiswa Se-Aceh", tgl: "30", bln: "Jul", tempat: "Aula Gedung Rektorat", jam: "08.00–17.00 WIB", badge: "Kompetisi", emoji: "🏆" }
];

const galeriData = [
  { emoji: "🕌", caption: "Masjid Kampus UIN Ar-Raniry", bg: "#1B4332" },
  { emoji: "🎓", caption: "Wisuda Sarjana 2026", bg: "#2D6A4F" },
  { emoji: "📚", caption: "Perpustakaan Digital", bg: "#40916C" },
  { emoji: "🤝", caption: "Penandatanganan MoU Internasional", bg: "#D4A017" },
  { emoji: "🌿", caption: "Taman Kampus", bg: "#185FA5" },
  { emoji: "🎭", caption: "Festival Budaya Aceh", bg: "#993556" },
  { emoji: "🧪", caption: "Laboratorium Sains", bg: "#3B6D11" },
  { emoji: "🏅", caption: "Penghargaan Prestasi", bg: "#854F0B" },
];

const warnaBadge = {
  "Berita": "badge-berita", "Akademik": "badge-akademik",
  "Informasi": "badge-info", "Event": "badge-event",
  "Keagamaan": "badge-event", "Seremonial": "badge-akademik",
  "PMB": "badge-berita", "Kompetisi": "badge-info"
};

let halamanSebelumnya = 'beranda';

// ========== RENDER ==========
function renderBeranda() {
  // Hero sidebar
  const sidebarEl = document.getElementById('heroSidebar');
  sidebarEl.innerHTML = beritaData.slice(1, 5).map(b => `
    <div class="news-small" onclick="bukaArtikel(${b.id})">
      <div class="news-small-placeholder" style="background:var(--abu-sangat-terang)">${b.emoji}</div>
      <div class="news-small-info">
        <span class="badge ${warnaBadge[b.kategori] || 'badge-berita'}" style="margin-bottom:5px;display:inline-block">${b.kategori}</span>
        <h4>${b.judul}</h4>
        <p>📅 ${b.tanggal}</p>
      </div>
    </div>`).join('');

  // Berita terbaru
  renderNewsGrid('gridBeritaTerbaru', beritaData.slice(0, 3));

  // Event
  const evEl = document.getElementById('gridEvent');
  evEl.innerHTML = eventData.slice(0, 4).map(e => renderEventCard(e)).join('');

  // Galeri singkat
  const galEl = document.getElementById('galeriSingkat');
  galEl.innerHTML = galeriData.slice(0, 8).map((g, i) => `
    <div class="galeri-item" style="background:${g.bg}" onclick="bukaLightbox('${g.emoji}','${g.caption}')">
      <span>${g.emoji}</span>
      <div class="galeri-overlay">🔍</div>
    </div>`).join('');
}

function renderNewsGrid(elId, data) {
  document.getElementById(elId).innerHTML = data.map(b => `
    <div class="card news-card" onclick="bukaArtikel(${b.id})">
      <div class="news-card-img" style="background:var(--abu-sangat-terang)">${b.emoji}</div>
      <div class="news-card-body">
        <span class="badge ${warnaBadge[b.kategori] || 'badge-berita'}">${b.kategori}</span>
        <h3>${b.judul}</h3>
        <p>${b.isi.split('\n')[0].substring(0, 90)}...</p>
        <div class="news-meta"><span>📅 ${b.tanggal}</span><span>👁 ${b.views}</span></div>
      </div>
    </div>`).join('');
}

function renderEventCard(e) {
  return `<div class="card event-card">
    <div class="event-date"><div class="day">${e.tgl}</div><div class="month">${e.bln}</div></div>
    <div class="event-body">
      <span class="badge ${warnaBadge[e.badge] || 'badge-event'}">${e.badge}</span>
      <h4>${e.judul}</h4>
      <p>📍 ${e.tempat}</p>
      <p>⏰ ${e.jam}</p>
    </div>
  </div>`;
}

function renderBeritaPage() {
  const filter = document.getElementById('filterKategori').value;
  const data = filter ? beritaData.filter(b => b.kategori === filter) : beritaData;
  renderNewsGrid('gridSemuaBerita', data);
}

function renderEventPage() {
  document.getElementById('gridSemuaEvent').innerHTML = eventData.map(e => renderEventCard(e)).join('');
}

function renderGaleriPage() {
  document.getElementById('gridGaleri').innerHTML = galeriData.map((g, i) => `
    <div class="galeri-item" style="background:${g.bg}; aspect-ratio:1;" onclick="bukaLightbox('${g.emoji}','${g.caption}')">
      <span style="font-size:50px">${g.emoji}</span>
      <div class="galeri-overlay">🔍</div>
    </div>`).join('');
}

// ========== NAVIGASI ==========
function tampilHalaman(hal) {
  const semua = ['beranda','berita','artikel','event','galeri','tentang','cari'];
  semua.forEach(h => document.getElementById('hal-'+h).classList.add('hidden'));
  document.getElementById('hal-'+hal).classList.remove('hidden');

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const aktif = document.querySelector(`.nav-link[onclick*="'${hal}'"]`);
  if (aktif) aktif.classList.add('active');

  if (hal !== 'artikel') halamanSebelumnya = hal;

  if (hal === 'beranda') renderBeranda();
  if (hal === 'berita') renderBeritaPage();
  if (hal === 'event') renderEventPage();
  if (hal === 'galeri') renderGaleriPage();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bukaArtikel(id) {
  const b = beritaData[id];
  if (!b) return;
  const el = document.getElementById('artikelKonten');
  el.innerHTML = `
    <div class="artikel-header">
      <span class="badge ${warnaBadge[b.kategori] || 'badge-berita'}">${b.kategori}</span>
      <h1 class="artikel-judul">${b.judul}</h1>
      <div class="artikel-meta-bar">
        <span>✍ ${b.penulis}</span>
        <span>📅 ${b.tanggal}</span>
        <span>👁 ${b.views} Dibaca</span>
      </div>
    </div>
    <div class="artikel-gambar" style="background:var(--abu-sangat-terang); font-size:100px">${b.emoji}</div>
    <div class="artikel-body">
      ${b.isi.split('\n\n').map(p => p.trim() ? `<p>${p.trim()}</p>` : '').join('')}
    </div>
    <div class="komentar-section">
      <h3>💬 Komentar (${b.komentar.length})</h3>
      <div class="komentar-form">
        <div class="row">
          <input type="text" id="komentarNama" placeholder="Nama Anda">
          <input type="email" id="komentarEmail" placeholder="Email (opsional)">
        </div>
        <textarea id="komentarIsi" placeholder="Tulis komentar Anda..."></textarea>
        <button class="btn btn-hijau" onclick="kirimKomentar(${id})">📨 Kirim Komentar</button>
      </div>
      <div class="komentar-list" id="komentarList-${id}">
        ${b.komentar.map(k => renderKomentar(k)).join('')}
      </div>
    </div>`;
  tampilHalaman('artikel');
}

function renderKomentar(k) {
  return `<div class="komentar-item">
    <div class="komentar-top">
      <div class="komentar-avatar">${k.nama.charAt(0)}</div>
      <div><div class="komentar-nama">${k.nama}</div><div class="komentar-waktu">${k.waktu}</div></div>
    </div>
    <div class="komentar-isi">${k.isi}</div>
  </div>`;
}

function kirimKomentar(artId) {
  const nama = document.getElementById('komentarNama').value.trim();
  const isi = document.getElementById('komentarIsi').value.trim();
  if (!nama || !isi) { showToast('⚠️ Nama dan isi komentar wajib diisi!'); return; }
  const kBaru = { nama, waktu: 'Baru saja', isi };
  beritaData[artId].komentar.unshift(kBaru);
  const listEl = document.getElementById('komentarList-' + artId);
  listEl.insertAdjacentHTML('afterbegin', renderKomentar(kBaru));
  document.getElementById('komentarNama').value = '';
  document.getElementById('komentarIsi').value = '';
  showToast('✅ Komentar berhasil dikirim!');
}

function kembaliDariArtikel() { tampilHalaman(halamanSebelumnya || 'beranda'); }

// ========== CARI ==========
function cariBerita(q) {
  const label = document.getElementById('labelCari');
  const hasil = document.getElementById('hasilCari');
  if (label) label.textContent = q;
  if (!q.trim()) { hasil.innerHTML = ''; return; }
  const res = beritaData.filter(b =>
    b.judul.toLowerCase().includes(q.toLowerCase()) ||
    b.isi.toLowerCase().includes(q.toLowerCase()) ||
    b.kategori.toLowerCase().includes(q.toLowerCase())
  );
  if (!res.length) {
    hasil.innerHTML = '<p style="color:var(--abu-medium); margin-top:24px">Tidak ada hasil untuk kata kunci tersebut.</p>';
    return;
  }
  hasil.innerHTML = res.map(b => `
    <div class="search-result-item" onclick="bukaArtikel(${b.id})">
      <span style="font-size:24px">${b.emoji}</span>
      <div style="margin-top:8px">
        <span class="badge ${warnaBadge[b.kategori] || 'badge-berita'}">${b.kategori}</span>
        <h4 style="margin-top:6px">${b.judul}</h4>
        <p>${b.isi.substring(0, 100)}...</p>
      </div>
    </div>`).join('');
}

// ========== GALERI ==========
function bukaLightbox(emoji, caption) {
  document.getElementById('lightboxEmoji').textContent = emoji;
  document.getElementById('lightboxCaption').textContent = caption;
  document.getElementById('lightbox').classList.remove('hidden');
}
function tutupLightbox() { document.getElementById('lightbox').classList.add('hidden'); }

// ========== ADMIN LOGIN ==========
function bukaAdmin() { document.getElementById('adminLogin').classList.remove('hidden'); }
function tutupLogin() { document.getElementById('adminLogin').classList.add('hidden'); }
function doLogin() {
  const u = document.getElementById('loginUser').value;
  const p = document.getElementById('loginPass').value;
  if (u === 'admin' && p === 'admin123') {
    tutupLogin();
    document.getElementById('adminPanel').classList.remove('hidden');
    adminMenu('dashboard');
  } else {
    document.getElementById('loginErr').classList.remove('hidden');
  }
}
function keluarAdmin() {
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('loginUser').value = '';
  document.getElementById('loginPass').value = '';
}

// ========== ADMIN MENU ==========
let adminMenuAktif = 'dashboard';
function adminMenu(menu) {
  adminMenuAktif = menu;
  document.querySelectorAll('.admin-nav-item').forEach(el => el.classList.remove('active'));
  const aktif = document.querySelector(`.admin-nav-item[onclick*="'${menu}'"]`);
  if (aktif) aktif.classList.add('active');

  const judul = {
    dashboard: 'Dashboard', 'kelola-berita': 'Kelola Berita',
    'tambah-berita': 'Tambah Berita Baru', 'kelola-event': 'Kelola Event',
    'tambah-event': 'Tambah Event Baru', 'kelola-galeri': 'Kelola Galeri',
    komentar: 'Manajemen Komentar', pengaturan: 'Pengaturan Website'
  };
  document.getElementById('adminJudulHal').textContent = judul[menu] || menu;

  const konten = document.getElementById('adminKonten');

  if (menu === 'dashboard') {
    konten.innerHTML = `
      <div class="admin-stats">
        <div class="admin-stat"><div class="num">${beritaData.length}</div><div class="lbl">📰 Total Berita</div></div>
        <div class="admin-stat" style="border-color:var(--emas)"><div class="num" style="color:var(--emas)">${eventData.length}</div><div class="lbl">📅 Total Event</div></div>
        <div class="admin-stat" style="border-color:#185FA5"><div class="num" style="color:#185FA5">${beritaData.reduce((s,b)=>s+b.komentar.length,0)}</div><div class="lbl">💬 Total Komentar</div></div>
        <div class="admin-stat" style="border-color:#3B6D11"><div class="num" style="color:#3B6D11">${galeriData.length}</div><div class="lbl">🖼️ Foto Galeri</div></div>
      </div>
      <div class="admin-table-wrap">
        <div class="admin-table-head"><h3>📰 Berita Terbaru</h3></div>
        <table>
          <thead><tr><th>Judul</th><th>Kategori</th><th>Tanggal</th><th>Views</th></tr></thead>
          <tbody>${beritaData.slice(0,5).map(b=>`<tr>
            <td style="max-width:300px">${b.emoji} ${b.judul.substring(0,55)}${b.judul.length>55?'...':''}</td>
            <td><span class="badge ${warnaBadge[b.kategori]||'badge-berita'}">${b.kategori}</span></td>
            <td>${b.tanggal}</td><td>${b.views}</td>
          </tr>`).join('')}</tbody>
        </table>
      </div>`;
  }

  else if (menu === 'kelola-berita') {
    konten.innerHTML = `
      <div class="admin-table-wrap">
        <div class="admin-table-head">
          <h3>📰 Daftar Berita</h3>
          <button class="btn btn-hijau" onclick="adminMenu('tambah-berita')">+ Tambah Berita</button>
        </div>
        <table>
          <thead><tr><th>No</th><th>Judul</th><th>Kategori</th><th>Penulis</th><th>Tanggal</th><th>Views</th><th>Komentar</th><th>Aksi</th></tr></thead>
          <tbody id="tableBerita">
            ${beritaData.map((b,i)=>`<tr id="row-b-${b.id}">
              <td>${i+1}</td>
              <td style="max-width:220px">${b.emoji} <strong>${b.judul.substring(0,40)}${b.judul.length>40?'...':''}</strong></td>
              <td><span class="badge ${warnaBadge[b.kategori]||'badge-berita'}">${b.kategori}</span></td>
              <td>${b.penulis}</td><td>${b.tanggal}</td><td>${b.views}</td>
              <td>${b.komentar.length}</td>
              <td><div class="act-btns">
                <button class="act-btn act-edit" onclick="editBerita(${b.id})">✏ Edit</button>
                <button class="act-btn act-del" onclick="hapusBerita(${b.id})">🗑 Hapus</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  else if (menu === 'tambah-berita') {
    konten.innerHTML = `
      <div class="admin-form">
        <h3>➕ Tambah Berita Baru</h3>
        <div class="form-row">
          <div class="form-field"><label>Judul Berita *</label><input id="nb-judul" placeholder="Masukkan judul berita..."></div>
          <div class="form-field"><label>Kategori *</label>
            <select id="nb-kat">
              <option>Berita</option><option>Akademik</option><option>Informasi</option><option>Event</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-field"><label>Penulis *</label><input id="nb-penulis" placeholder="Nama penulis..."></div>
          <div class="form-field"><label>Emoji Foto</label><input id="nb-emoji" placeholder="Misal: 🎓" value="📰"></div>
        </div>
        <div class="form-field"><label>Isi Berita *</label><textarea id="nb-isi" style="min-height:160px" placeholder="Tulis isi berita di sini..."></textarea></div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-hijau" onclick="simpanBerita()">💾 Simpan Berita</button>
          <button class="btn btn-abu" onclick="adminMenu('kelola-berita')">Batal</button>
        </div>
      </div>`;
  }

  else if (menu === 'kelola-event') {
    konten.innerHTML = `
      <div class="admin-table-wrap">
        <div class="admin-table-head">
          <h3>📅 Daftar Event</h3>
          <button class="btn btn-hijau" onclick="adminMenu('tambah-event')">+ Tambah Event</button>
        </div>
        <table>
          <thead><tr><th>No</th><th>Judul Event</th><th>Tanggal</th><th>Tempat</th><th>Kategori</th><th>Aksi</th></tr></thead>
          <tbody>
            ${eventData.map((e,i)=>`<tr>
              <td>${i+1}</td>
              <td>${e.emoji} <strong>${e.judul.substring(0,45)}...</strong></td>
              <td>${e.tgl} ${e.bln}</td><td>${e.tempat.substring(0,30)}...</td>
              <td><span class="badge ${warnaBadge[e.badge]||'badge-event'}">${e.badge}</span></td>
              <td><div class="act-btns">
                <button class="act-btn act-edit" onclick="editEvent(${e.id})">✏ Edit</button>
                <button class="act-btn act-del" onclick="hapusEvent(${e.id})">🗑 Hapus</button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  else if (menu === 'tambah-event') {
    konten.innerHTML = `
      <div class="admin-form">
        <h3>➕ Tambah Event Baru</h3>
        <div class="form-field"><label>Judul Event *</label><input id="ne-judul" placeholder="Nama event..."></div>
        <div class="form-row">
          <div class="form-field"><label>Tanggal (angka)</label><input id="ne-tgl" placeholder="25"></div>
          <div class="form-field"><label>Bulan (singkatan)</label><input id="ne-bln" placeholder="Jun"></div>
        </div>
        <div class="form-field"><label>Tempat *</label><input id="ne-tempat" placeholder="Lokasi event..."></div>
        <div class="form-row">
          <div class="form-field"><label>Jam Pelaksanaan</label><input id="ne-jam" placeholder="08.00–17.00 WIB"></div>
          <div class="form-field"><label>Kategori</label>
            <select id="ne-badge"><option>Akademik</option><option>Keagamaan</option><option>Seremonial</option><option>Kompetisi</option><option>PMB</option></select>
          </div>
        </div>
        <div class="form-field"><label>Emoji</label><input id="ne-emoji" placeholder="🎓" value="📅"></div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-hijau" onclick="simpanEvent()">💾 Simpan Event</button>
          <button class="btn btn-abu" onclick="adminMenu('kelola-event')">Batal</button>
        </div>
      </div>`;
  }

  else if (menu === 'kelola-galeri') {
    konten.innerHTML = `
      <div class="admin-table-wrap">
        <div class="admin-table-head">
          <h3>🖼️ Kelola Galeri Foto</h3>
          <button class="btn btn-hijau" onclick="tambahGaleri()">+ Tambah Foto</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:16px" id="adminGaleriGrid">
          ${galeriData.map((g,i)=>`
            <div style="position:relative;aspect-ratio:1;background:${g.bg};border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:44px;cursor:pointer;">
              ${g.emoji}
              <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.5);color:white;font-size:11px;padding:6px 8px;border-radius:0 0 10px 10px;">
                ${g.caption.substring(0,22)}
              </div>
              <button style="position:absolute;top:5px;right:5px;background:rgba(163,45,45,0.9);color:white;border:none;border-radius:50%;width:24px;height:24px;cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center;" onclick="hapusGaleri(${i})">✕</button>
            </div>`).join('')}
        </div>
      </div>`;
  }

  else if (menu === 'komentar') {
    const semuaKomentar = beritaData.flatMap(b =>
      b.komentar.map(k => ({ ...k, berita: b.judul.substring(0, 45) + '...', beritaId: b.id }))
    );
    konten.innerHTML = `
      <div class="admin-table-wrap">
        <div class="admin-table-head"><h3>💬 Semua Komentar (${semuaKomentar.length})</h3></div>
        <table>
          <thead><tr><th>Nama</th><th>Komentar</th><th>Pada Berita</th><th>Waktu</th><th>Aksi</th></tr></thead>
          <tbody>
            ${semuaKomentar.length ? semuaKomentar.map((k,i)=>`<tr>
              <td><strong>${k.nama}</strong></td>
              <td style="max-width:240px">${k.isi.substring(0,70)}${k.isi.length>70?'...':''}</td>
              <td style="max-width:200px;font-size:12px;color:var(--abu-medium)">${k.berita}</td>
              <td>${k.waktu}</td>
              <td><button class="act-btn act-del" onclick="hapusKomentar(${k.beritaId},${i})">🗑 Hapus</button></td>
            </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--abu-medium);padding:30px">Belum ada komentar</td></tr>'}
          </tbody>
        </table>
      </div>`;
  }

  else if (menu === 'pengaturan') {
    konten.innerHTML = `
      <div class="admin-form">
        <h3>⚙️ Pengaturan Website</h3>
        <div class="form-field"><label>Nama Website</label><input value="Seputaruinar"></div>
        <div class="form-field"><label>Tagline</label><input value="Portal Informasi UIN Ar-Raniry Banda Aceh"></div>
        <div class="form-field"><label>Email Redaksi</label><input value="redaksi@seputaruinar.ac.id"></div>
        <div class="form-field"><label>Running Text / Ticker</label><textarea id="tickerInput" style="min-height:60px">${document.getElementById('tickerText').textContent}</textarea></div>
        <div class="form-field"><label>Ganti Password Admin</label><input type="password" placeholder="Password baru (kosongkan jika tidak ingin ganti)"></div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-hijau" onclick="simpanPengaturan()">💾 Simpan Pengaturan</button>
        </div>
      </div>`;
  }
}

// ========== ADMIN AKSI ==========
function simpanBerita() {
  const j = document.getElementById('nb-judul').value.trim();
  const k = document.getElementById('nb-kat').value;
  const p = document.getElementById('nb-penulis').value.trim();
  const e = document.getElementById('nb-emoji').value.trim();
  const isi = document.getElementById('nb-isi').value.trim();
  if (!j || !p || !isi) { showToast('⚠️ Lengkapi semua field yang wajib!'); return; }
  const now = new Date();
  beritaData.unshift({
    id: beritaData.length, judul: j, kategori: k, tanggal: now.toLocaleDateString('id-ID', {day:'numeric',month:'short',year:'numeric'}),
    penulis: p, views: 0, isi, emoji: e || '📰', komentar: []
  });
  showToast('✅ Berita berhasil ditambahkan!');
  adminMenu('kelola-berita');
}

function hapusBerita(id) {
  if (!confirm('Yakin ingin menghapus berita ini?')) return;
  const idx = beritaData.findIndex(b => b.id === id);
  if (idx > -1) beritaData.splice(idx, 1);
  showToast('🗑️ Berita berhasil dihapus!');
  adminMenu('kelola-berita');
}

function editBerita(id) {
  const b = beritaData.find(x => x.id === id);
  if (!b) return;
  document.getElementById('modalKonten').innerHTML = `
    <h3>✏️ Edit Berita</h3>
    <div class="form-field"><label>Judul</label><input id="eb-judul" value="${b.judul}"></div>
    <div class="form-field"><label>Kategori</label>
      <select id="eb-kat">
        ${['Berita','Akademik','Informasi','Event'].map(k=>`<option ${k===b.kategori?'selected':''}>${k}</option>`).join('')}
      </select>
    </div>
    <div class="form-field"><label>Penulis</label><input id="eb-penulis" value="${b.penulis}"></div>
    <div class="form-field"><label>Emoji</label><input id="eb-emoji" value="${b.emoji}"></div>
    <div class="form-field"><label>Isi Berita</label><textarea id="eb-isi" style="min-height:120px">${b.isi}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-abu" onclick="tutupModal()">Batal</button>
      <button class="btn btn-hijau" onclick="updateBerita(${id})">💾 Simpan Perubahan</button>
    </div>`;
  document.getElementById('modalEdit').classList.remove('hidden');
}

function updateBerita(id) {
  const b = beritaData.find(x => x.id === id);
  if (!b) return;
  b.judul = document.getElementById('eb-judul').value;
  b.kategori = document.getElementById('eb-kat').value;
  b.penulis = document.getElementById('eb-penulis').value;
  b.emoji = document.getElementById('eb-emoji').value;
  b.isi = document.getElementById('eb-isi').value;
  tutupModal();
  showToast('✅ Berita berhasil diperbarui!');
  adminMenu('kelola-berita');
}

function simpanEvent() {
  const j = document.getElementById('ne-judul').value.trim();
  const tgl = document.getElementById('ne-tgl').value.trim();
  const bln = document.getElementById('ne-bln').value.trim();
  const tempat = document.getElementById('ne-tempat').value.trim();
  const jam = document.getElementById('ne-jam').value.trim();
  const badge = document.getElementById('ne-badge').value;
  const emoji = document.getElementById('ne-emoji').value.trim();
  if (!j || !tempat) { showToast('⚠️ Lengkapi field wajib!'); return; }
  eventData.push({ id: eventData.length, judul: j, tgl: tgl || '01', bln: bln || 'Jan', tempat, jam, badge, emoji: emoji || '📅' });
  showToast('✅ Event berhasil ditambahkan!');
  adminMenu('kelola-event');
}

function hapusEvent(id) {
  if (!confirm('Yakin hapus event ini?')) return;
  const idx = eventData.findIndex(e => e.id === id);
  if (idx > -1) eventData.splice(idx, 1);
  showToast('🗑️ Event dihapus!');
  adminMenu('kelola-event');
}

function editEvent(id) {
  const e = eventData.find(x => x.id === id);
  if (!e) return;
  document.getElementById('modalKonten').innerHTML = `
    <h3>✏️ Edit Event</h3>
    <div class="form-field"><label>Judul</label><input id="ee-judul" value="${e.judul}"></div>
    <div class="form-row">
      <div class="form-field"><label>Tgl</label><input id="ee-tgl" value="${e.tgl}"></div>
      <div class="form-field"><label>Bulan</label><input id="ee-bln" value="${e.bln}"></div>
    </div>
    <div class="form-field"><label>Tempat</label><input id="ee-tempat" value="${e.tempat}"></div>
    <div class="form-field"><label>Jam</label><input id="ee-jam" value="${e.jam}"></div>
    <div class="form-field"><label>Emoji</label><input id="ee-emoji" value="${e.emoji}"></div>
    <div class="modal-footer">
      <button class="btn btn-abu" onclick="tutupModal()">Batal</button>
      <button class="btn btn-hijau" onclick="updateEvent(${id})">💾 Simpan</button>
    </div>`;
  document.getElementById('modalEdit').classList.remove('hidden');
}

function updateEvent(id) {
  const e = eventData.find(x => x.id === id);
  if (!e) return;
  e.judul = document.getElementById('ee-judul').value;
  e.tgl = document.getElementById('ee-tgl').value;
  e.bln = document.getElementById('ee-bln').value;
  e.tempat = document.getElementById('ee-tempat').value;
  e.jam = document.getElementById('ee-jam').value;
  e.emoji = document.getElementById('ee-emoji').value;
  tutupModal();
  showToast('✅ Event berhasil diperbarui!');
  adminMenu('kelola-event');
}

function tambahGaleri() {
  document.getElementById('modalKonten').innerHTML = `
    <h3>🖼️ Tambah Foto Galeri</h3>
    <div class="form-field"><label>Emoji Foto</label><input id="ng-emoji" placeholder="🎓" value="📸"></div>
    <div class="form-field"><label>Keterangan Foto</label><input id="ng-caption" placeholder="Keterangan foto..."></div>
    <div class="form-field"><label>Warna Latar (hex)</label><input id="ng-bg" value="#1B4332" type="color"></div>
    <div class="modal-footer">
      <button class="btn btn-abu" onclick="tutupModal()">Batal</button>
      <button class="btn btn-hijau" onclick="simpanGaleri()">💾 Tambah Foto</button>
    </div>`;
  document.getElementById('modalEdit').classList.remove('hidden');
}

function simpanGaleri() {
  const emoji = document.getElementById('ng-emoji').value.trim();
  const caption = document.getElementById('ng-caption').value.trim();
  const bg = document.getElementById('ng-bg').value;
  if (!caption) { showToast('⚠️ Keterangan wajib diisi!'); return; }
  galeriData.push({ emoji: emoji || '📸', caption, bg });
  tutupModal();
  showToast('✅ Foto galeri ditambahkan!');
  adminMenu('kelola-galeri');
}

function hapusGaleri(idx) {
  if (!confirm('Hapus foto ini?')) return;
  galeriData.splice(idx, 1);
  showToast('🗑️ Foto dihapus!');
  adminMenu('kelola-galeri');
}

function hapusKomentar(beritaId, idx) {
  if (!confirm('Hapus komentar ini?')) return;
  const b = beritaData.find(x => x.id === beritaId);
  if (b) b.komentar.splice(idx, 1);
  showToast('🗑️ Komentar dihapus!');
  adminMenu('komentar');
}

function simpanPengaturan() {
  const ticker = document.getElementById('tickerInput');
  if (ticker) document.getElementById('tickerText').textContent = ticker.value;
  showToast('✅ Pengaturan disimpan!');
}

function tutupModal() { document.getElementById('modalEdit').classList.add('hidden'); }

// ========== TOAST ==========
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 2800);
}

// ========== WAKTU ==========
function updateWaktu() {
  const now = new Date();
  const opsi = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  document.getElementById('waktuSekarang').textContent = now.toLocaleDateString('id-ID', opsi);
}
updateWaktu();
setInterval(updateWaktu, 60000);

// ========== INISIALISASI ==========
tampilHalaman('beranda');