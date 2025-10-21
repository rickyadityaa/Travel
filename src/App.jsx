import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('beranda')
  const [searchValue, setSearchValue] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  const renderContent = () => {
    switch(activeTab) {
      case 'pesanan':
        return (
          <div className="tab-content">
            <h2>Pesanan Saya</h2>
            <p>Lihat dan kelola pesanan perjalanan Anda</p>
            <div className="order-list">
              <div className="order-item">Tidak ada pesanan aktif</div>
            </div>
          </div>
        )
      case 'asqicare':
        return (
          <div className="tab-content">
            <h2>ASQI Care</h2>
            <p>Layanan bantuan dan dukungan 24/7</p>
            <div className="care-options">
              <button className="care-btn">Hubungi Customer Service</button>
              <button className="care-btn">FAQ</button>
              <button className="care-btn">Bantuan Darurat</button>
            </div>
          </div>
        )
      case 'inbox':
        return (
          <div className="tab-content">
            <h2>Inbox</h2>
            <p>Pesan dan notifikasi terbaru</p>
            <div className="inbox-list">
              <div className="inbox-item">Tidak ada pesan baru</div>
            </div>
          </div>
        )
      case 'akun':
        return (
          <div className="tab-content">
            <h2>Akun Saya</h2>
            <div className="profile-card">
              <div className="profile-pic">👤</div>
              <h3>Guest User</h3>
              <p>Silakan login untuk mengakses fitur lengkap</p>
              <button className="btn-primary" onClick={() => setIsLoggedIn(!isLoggedIn)}>
                {isLoggedIn ? 'Logout' : 'Login'}
              </button>
            </div>
          </div>
        )
      default:
        return (
          <>
            {/* Hero Section */}
            <section className="hero">
              <div className="container">
                <h2>ASQI</h2>
                <p>Travel Terpercaya untuk Perjalanan Anda</p>
              </div>
            </section>

            {/* HANZPAN PINIUN Section */}
            <section className="hanzpan-section">
              <div className="container">
                <div className="hanzpan-card">
                  <div className="hanzpan-header">
                    <h3>Bandung - Jakarta</h3>
                    <span className="badge">6-8JAM</span>
                  </div>
                  <p className="hanzpan-subtitle">Terminal cileungsi</p>
                  <div className="hanzpan-price">
                    <span className="price-label">Hanya</span>
                    <span className="price-amount">60.000RP</span>
                  </div>
                  <button className="btn-hanzpan">Coba Sekarang</button>
                </div>
              </div>
            </section>

            {/* Services Section */}
            <section className="services">
              <div className="container">
                <h3 className="section-title">Layanan Kami</h3>
                <div className="services-grid">
                  {/* Shuttle Group */}
                  <div className="service-group">
                    <div className="service-main-card">
                      <div className="service-icon">🚐</div>
                      <h4>Shuttle</h4>
                    </div>
                    <div className="service-sub-cards">
                      <div className="service-sub-card">
                        <span className="sub-icon">✈️</span>
                        <div>
                          <h5>Airport Shuttle</h5>
                          <p>Layanan antar jemput bandara</p>
                        </div>
                      </div>
                      <div className="service-sub-card">
                        <span className="sub-icon">📦</span>
                        <div>
                          <h5>Kirim Paket</h5>
                          <p>Pengiriman paket cepat</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sewa Armada Group */}
                  <div className="service-group">
                    <div className="service-main-card">
                      <div className="service-icon">🚌</div>
                      <h4>Sewa Armada</h4>
                    </div>
                    <div className="service-sub-cards">
                      <div className="service-sub-card">
                        <span className="sub-icon">🛣️</span>
                        <div>
                          <h5>Bus AKAP</h5>
                          <p>Bus Antar Kota Antar Provinsi</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ASQA Group */}
                  <div className="service-group">
                    <div className="service-main-card">
                      <div className="service-icon">🌙</div>
                      <h4>ASQA</h4>
                    </div>
                    <div className="service-sub-cards">
                      <div className="service-sub-card">
                        <span className="sub-icon">🌃</span>
                        <div>
                          <h5>Bus Malam</h5>
                          <p>Perjalanan malam hari</p>
                        </div>
                      </div>
                      <div className="service-sub-card">
                        <span className="sub-icon">🗺️</span>
                        <div>
                          <h5>Trans Jawa</h5>
                          <p>Rute lintas Jawa</p>
                        </div>
                      </div>
                      <div className="service-sub-card highlight">
                        <span className="sub-icon">⭐</span>
                        <div>
                          <h5>Promo Spesial</h5>
                          <p>Bisa di pesan sekorang!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
              <div className="container">
                <h3>Siap Memulai Perjalanan?</h3>
                <p>Pesan sekarang dan dapatkan pengalaman travel terbaik</p>
                <button className="btn-order">Order Now</button>
              </div>
            </section>
          </>
        )
    }
  }

  return (
    <div className="app">
      {/* Header dengan Search di sebelah tombol auth */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">ASQI</h1>
            <div className="header-right">
              {/* Search Bar di Header */}
              <div className={`header-search ${isSearchFocused ? 'focused' : ''}`}>
                <input 
                  type="text" 
                  placeholder="Type here to search..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="search-input"
                />
                <button className="search-btn">🔍</button>
              </div>
              
              <div className="auth-buttons">
                {isLoggedIn ? (
                  <span className="welcome-text">Welcome User!</span>
                ) : (
                  <>
                    <button className="btn-secondary">Daftar Membership</button>
                    <button className="btn-primary">Daftar / Login</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'beranda' ? 'active' : ''}`}
          onClick={() => setActiveTab('beranda')}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Beranda</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'pesanan' ? 'active' : ''}`}
          onClick={() => setActiveTab('pesanan')}
        >
          <span className="nav-icon">📦</span>
          <span className="nav-label">Pesanan</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'asqicare' ? 'active' : ''}`}
          onClick={() => setActiveTab('asqicare')}
        >
          <span className="nav-icon">❤️</span>
          <span className="nav-label">ASQI Care</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'inbox' ? 'active' : ''}`}
          onClick={() => setActiveTab('inbox')}
        >
          <span className="nav-icon">📨</span>
          <span className="nav-label">Inbox</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'akun' ? 'active' : ''}`}
          onClick={() => setActiveTab('akun')}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Akun Saya</span>
        </button>
      </nav>

      {/* Mobile Notice */}
      <div className="mobile-notice">
        <p>📱 Untuk pengalaman terbaik, buka web ini di perangkat seluler.</p>
      </div>
    </div>
  )
}

export default App