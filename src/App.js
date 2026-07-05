import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// HALAMAN HOME
function Home() {
  return (
    <div>
     {/* Hero Section */}
      <div className="container" style={{marginTop: '120px', padding: '80px 0'}}>
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="fw-bold display-5">Senyum manismu <br/>belum tentu tenang <br/>pikiran</h1>
            <p className="mt-3 text-muted">Sebuah ruang yang didedikasikan untuk <br/>perawatan emosional anak di mana setiap <br/>permasalahan</p>
          </div>
          <div className="col-md-6 text-center">
            <img src="/apps desain.png" className="img-fluid" alt="apps" style={{maxHeight: '500px'}}/>
          </div>
        </div>
      </div>

      {/* Sekilas Tentang Kami */}
      <div className="tentang-kami">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-3 text-center">
              <img src="https://via.placeholder.com/120x120/6C8DFF/FFFFFF?text=Icon" className="img-fluid" alt="icon"/>
            </div>
            <div className="col-md-9">
              <h3 className="fw-bold">Sekilas Tentang Kami</h3>
              <p>MindCare adalah sebuah aplikasi yang didasari untuk mendukung kesehatan pengguna yang psikologinya terganggu. Aplikasi ini menyediakan fitur-fitur seperti Journaling Harian, Mood Tracking, Meditasi Audio, Akses Konseling dengan ahli psikologi, komunitas pendukung, edukasi untuk kesehatan mental, fitur pengasuhan orang tua, serta chatbot untuk hanya sekedar meluapkan perasaan.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Prinsip Kami */}
      <div className="container py-5 text-center">
        <h3 className="fw-bold mb-5">Prinsip Kami</h3>
        <div className="row">
          <div className="col-md-3 mb-4"><div className="prinsip-icon">💚</div><h6 className="fw-bold mt-3">Penerimaan</h6><p className="small text-muted">Lingkungan yang aman untuk memahami dan menerima perasaanmu</p></div>
          <div className="col-md-3 mb-4"><div className="prinsip-icon">🏆</div><h6 className="fw-bold mt-3">Keunggulan</h6><p className="small text-muted">Para profesional terbaik untuk memastikan kualitas layanan</p></div>
          <div className="col-md-3 mb-4"><div className="prinsip-icon">🤝</div><h6 className="fw-bold mt-3">Empati</h6><p className="small text-muted">Mendengarkan dan memahami setiap cerita dengan sepenuh hati</p></div>
          <div className="col-md-3 mb-4"><div className="prinsip-icon">⭐</div><h6 className="fw-bold mt-3">Dedikasi</h6><p className="small text-muted">Komitmen kami untuk kesehatan mental yang lebih baik</p></div>
        </div>
        <button className="btn btn-download-green mt-3">Download App</button>
      </div>
    </div>
  )
}

// HALAMAN LAYAN
function Layanan() {
  return (
    <div style={{marginTop: '120px'}}>
      
      {/* Judul Layanan */}
      <div className="container text-center py-5">
        <h1 className="fw-bold">Layanan Kami</h1>
        <p className="text-muted">Bisa digunakan oleh siapa saja?</p>
      </div>

      {/* Section Diri Sendiri, Orang Tua, Psikolog dengan background ungu */}
      <div style={{backgroundColor: '#E8EEFF', borderRadius: '50px 50px 0 0', padding: '60px 0'}}>
        <div className="container">
          
          <div className="row align-items-center mb-5">
            <div className="col-md-8">
              <h4 className="fw-bold">Diri Sendiri</h4>
              <p>Temukan ruang aman untuk memahami emosimu, meredakan kecemasan, dan belajar mencintai dirimu sendiri</p>
            </div>
            <div className="col-md-4">
              <img src="https://via.placeholder.com/250x180/E8EEFF/333?text=Foto+Diri" className="img-fluid rounded-4 shadow" alt="diri"/>
            </div>
          </div>

          <div className="row align-items-center mb-5">
            <div className="col-md-4">
              <img src="https://via.placeholder.com/250x180/E8EEFF/333?text=Foto+Ortu" className="img-fluid rounded-4 shadow" alt="ortu"/>
            </div>
            <div className="col-md-8">
              <h4 className="fw-bold">Orang Tua</h4>
              <p>Ruang bagi ayah dan ibu untuk berbagi beban, belajar tips pengasuhan, dan memahami tumbuh kembang anak</p>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-md-8">
              <h4 className="fw-bold">Psikolog</h4>
              <p>Konsultasi privat dimana saja bersama para ahli profesional yang siap mendengarkan dan membimbingmu keluar dari masalah</p>
            </div>
            <div className="col-md-4">
              <img src="https://via.placeholder.com/250x180/E8EEFF/333?text=Foto+Psikolog" className="img-fluid rounded-4 shadow" alt="psikolog"/>
            </div>
          </div>

        </div>
      </div>

      {/* Section Jenis Layanan */}
      <div className="container py-5 text-center">
        <h3 className="fw-bold mb-5">Jenis Layanan</h3>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="jenis-box">
              <div className="jenis-icon">🌐</div>
              <h6 className="fw-bold mt-3">Layanan Daring</h6>
              <p className="small text-muted">Konsultasi via Video, Telepon, Chat dengan nyaman di rumah Anda</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="jenis-box">
              <div className="jenis-icon">👥</div>
              <h6 className="fw-bold mt-3">Layanan Tatap Muka</h6>
              <p className="small text-muted">Sebuah ruang yang ramah, siap menerima Anda</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="jenis-box">
              <div className="jenis-icon">⏰</div>
              <h6 className="fw-bold mt-3">Jam Fleksibel</h6>
              <p className="small text-muted">Penjadwalan yang disesuaikan</p>
            </div>
          </div>
        </div>
        <button className="btn btn-download-green mt-4">Download App</button>
      </div>

    </div>
  )
}

// HALAMAN TESTIMONI
function Testimoni() {
  return (
    <div style={{marginTop: '120px'}}>
      <div className="container py-5">
        <h1 className="fw-bold text-center mb-5">Apa Kata Mereka?</h1>

        {/* Testimoni Psikolog */}
        <div className="row align-items-center mb-5 p-4 testimoni-box">
          <div className="col-md-3 text-center">
            <img src="https://via.placeholder.com/180x180/005F73/FFFFFF?text=Dr.Lestari" className="img-fluid rounded-circle" alt="psikolog"/>
          </div>
          <div className="col-md-9">
            <h4 className="fw-bold" style={{color: '#A05252'}}>Dr. Lestari Mahanani, M.Psi., Psikolog</h4>
            <p className="small text-muted">(Psikolog Klinis Dewasa & Remaja, praktik di Jakarta)</p>
            <p>"Sebagai psikolog yang sehari-hari menangani klien dengan gangguan kecemasan dan depresi, saya sangat terbantu dengan adanya MindCare. Aplikasi ini menjadi jembatan yang efektif antara sesi tatap muka. Fitur Mood Tracking dan Journaling Harian sangat membantu klien saya untuk lebih sadar akan pola pikir dan emosinya..."</p>
          </div>
        </div>

        {/* Testimoni User 1 */}
        <div className="row align-items-center mb-4">
          <div className="col-md-9">
            <div className="p-4 testimoni-user">
              <p>"Awalnya saya ragu mencoba terapi online. Tapi setelah 3 bulan menggunakan MindCare, saya merasa jauh lebih tenang. Fitur journaling tiap malam bener-bener nolong saya buat meluapkan isi kepala tanpa takut dihakimi. Terima kasih MindCare!"</p>
            </div>
          </div>
          <div className="col-md-3 text-center">
            <img src="https://via.placeholder.com/120x120/94D2BD/333?text=Andini" className="img-fluid rounded-circle" alt="andini"/>
            <p className="fw-bold mt-2 mb-0">Andini, 24 tahun</p>
            <p className="small text-muted">Mahasiswa, pengguna 3 bulan</p>
          </div>
        </div>

        {/* Testimoni User 2 */}
        <div className="row align-items-center mb-5">
          <div className="col-md-3 text-center">
            <img src="https://via.placeholder.com/120x120/EE9B00/333?text=Hendra" className="img-fluid rounded-circle" alt="hendra"/>
            <p className="fw-bold mt-2 mb-0">Pak Hendra, 45 tahun</p>
            <p className="small text-muted">Orang tua dari 2 remaja, pengguna MindCare</p>
          </div>
          <div className="col-md-9">
            <div className="p-4 testimoni-user">
              <p>"Anak saya yang remaja sering tertutup dan mudah marah. Saya bingung. Lewat fitur konsultasi orang tua di MindCare, saya jadi bisa melihat laporan suasana hati anak dan belajar cara komunikasi yang tepat. Sekarang hubungan kami jauh lebih dekat. Aplikasi ini benar-benar penyelamat."</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="btn btn-download-green">Download App</button>
        </div>
      </div>
    </div>
  )
}

// HALAMAN ABOUT US
function About() {
  return (
    <div style={{marginTop: '120px'}}>
      <div className="container py-5">
        
        {/* 1. Mengenal Lebih Dalam */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">Mengenal Lebih Dalam</h1>
        </div>
        <div className="row align-items-center mb-5">
          <div className="col-md-5">
            <img src="https://via.placeholder.com/400x300/333/FFF?text=Foto+Gelap" className="img-fluid rounded-4 shadow" alt="mengenal"/>
          </div>
          <div className="col-md-7">
            <h3 className="fw-bold">Mengapa Kami Hadir?</h3>
            <p>
              Stres, bingung mau cerita ke mana, hingga merasa sendirian itu manusiawi. 
              Namun sayangnya, stigma seputar kesehatan mental seringkali membuat kita ragu 
              untuk mencari bantuan profesional. Padahal, setiap orang berhak mendapatkan 
              dukungan dan ruang aman untuk pulih.
              <br/><br/>
              Mindcare hadir sebagai jembatan bagi diri sendiri dan orang lain. 
              Mindcare bukan hanya aplikasi, tapi teman setia yang mendampingi 
              setiap langkah kecil menuju kesehatan mental yang lebih baik.
            </p>
          </div>
        </div>

        {/* 2. Visi dan Misi Kami */}
        <div className="text-center mb-4">
          <h3 className="fw-bold">Visi dan Misi Kami</h3>
          <p className="text-muted">Membangun Kesadaran, Menjembatani Komunikasi</p>
        </div>
        <img src="https://via.placeholder.com/1200x300/E8EEFF/333?text=Foto+Teman+Rangkulan" className="img-fluid rounded-4 shadow mb-5" alt="visi"/>
        <p className="text-center mb-5">
          Visi kami adalah menciptakan masyarakat yang peduli terhadap kesehatan mental. 
          Misi kami adalah menyediakan platform yang mudah diakses, aman, dan 
          terpercaya untuk konsultasi dan edukasi kesehatan mental.
        </p>

        {/* 3. Solusi dalam Satu Genggaman */}
        <div className="row align-items-center mb-5">
          <div className="col-md-7">
            <h3 className="fw-bold">Solusi dalam Satu Genggaman</h3>
            <p>
              Lacak perasaanmu dengan Mood Tracking. Catat unek-unekmu di Journaling Harian. 
              Konsultasi privat dengan Psikolog Profesional. Semua ada di satu aplikasi. 
              Dirancang khusus untuk menemani perjalanan kesehatan mentalmu, kapan saja dan di mana saja.
            </p>
          </div>
          <div className="col-md-5 text-center">
            <img src="https://via.placeholder.com/250x250/C4D67A/333?text=Tangan+Genggam" className="img-fluid rounded-4 shadow" alt="solusi"/>
          </div>
        </div>

        {/* 4. Ruang Aman Anda */}
        <div className="text-center">
          <h3 className="fw-bold">Ruang Aman Anda, Tanpa Penghakiman</h3>
          <img src="https://via.placeholder.com/1200x400/FFD580/333?text=Foto+Bunga+Oren" className="img-fluid rounded-4 shadow my-4" alt="ruang aman"/>
          <p className="mb-4">
            Belum siap bercerita ke orang terdekat? MindCare siap menjadi 
            support system andalanmu. Lewat fitur komunitas anonim, dan ruang 
            yang aman dan nyaman, kami mengajakmu mengelola stres, memahami 
            kecemasan, dan belajar mencintai diri sendiri.
          </p>
          <button className="btn btn-download-green">Download App</button>
        </div>

      </div>
    </div>
  )
}

// KERANGKA UTAMA + NAVBAR + FOOTER
function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
          <div className="container">
            <Link className="navbar-brand" to="/">
  <img src="/mindcare.png" alt="Mindcare Logo" height="45" />
</Link>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav mx-auto">
                <li className="nav-item"><Link className="nav-link fw-semibold" to="/">Home</Link></li>
                <li className="nav-item"><Link className="nav-link fw-semibold" to="/layanan">Services</Link></li>
                <li className="nav-item"><Link className="nav-link fw-semibold" to="/testimoni">Testimonial</Link></li>
                <li className="nav-item"><Link className="nav-link fw-semibold" to="/about">About us</Link></li>
              </ul>
              <button className="btn btn-download">Download App</button>
            </div>
          </div>
        </nav>

        {/* Isi Halaman Ganti-ganti di sini */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/testimoni" element={<Testimoni />} />
          <Route path="/about" element={<About />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <div className="container py-4">
            <div className="row">
              <div className="col-md-6"><h5 className="fw-bold">Mindcare</h5></div>
              <div className="col-md-3"><h6>Contact Us</h6><p className="small">0811 2233 8000<br/>contact@mindcare.com</p></div>
              <div className="col-md-3"><h6>Stay up to date</h6><input type="email" className="form-control form-control-sm" placeholder="your email address"/></div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;