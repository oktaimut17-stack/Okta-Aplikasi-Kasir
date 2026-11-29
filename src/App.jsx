import { useMemo, useState } from 'react'
import './App.css'

const products = [ // Katalog produk awal beserta harga, stok, dan tampilan kartunya.
  { id: 1, name: 'Kopi Susu Gula Aren', category: 'Minuman', price: 22000, icon: '☕', color: 'coffee', stock: 24 },
  { id: 2, name: 'Matcha Latte', category: 'Minuman', price: 28000, icon: '🍵', color: 'matcha', stock: 18 },
  { id: 3, name: 'Croissant Butter', category: 'Makanan', price: 18000, icon: '🥐', color: 'croissant', stock: 12 },
  { id: 4, name: 'Es Cokelat', category: 'Minuman', price: 24000, icon: '🥤', color: 'chocolate', stock: 16 },
  { id: 5, name: 'Blueberry Muffin', category: 'Makanan', price: 20000, icon: '🧁', color: 'muffin', stock: 9 },
  { id: 6, name: 'Lemon Tea', category: 'Minuman', price: 16000, icon: '🍋', color: 'lemon', stock: 20 },
  { id: 7, name: 'Avocado Toast', category: 'Makanan', price: 32000, icon: '🥑', color: 'avocado', stock: 8 },
  { id: 8, name: 'Donat Cokelat', category: 'Makanan', price: 15000, icon: '🍩', color: 'donut', stock: 14 },
]

const categories = ['Semua', 'Minuman', 'Makanan'] // Kategori untuk menyaring katalog.
const formatCurrency = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount) // Format harga ke rupiah tanpa angka desimal.

function App() {
  const [activeCategory, setActiveCategory] = useState('Semua') // Kategori katalog yang sedang dipilih.
  const [search, setSearch] = useState('') // Kata kunci pencarian produk.
  const [cart, setCart] = useState({}) // Jumlah tiap produk di dalam keranjang.
  const [payment, setPayment] = useState('') // Nominal uang yang diterima dari pelanggan.
  const [receipt, setReceipt] = useState(null) // Data transaksi untuk konfirmasi pembayaran.

  const filteredProducts = useMemo(() => { // Saring produk berdasarkan kategori dan kata kunci.
    const searchTerm = search.trim().toLocaleLowerCase('id')
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory
      return matchesCategory && product.name.toLocaleLowerCase('id').includes(searchTerm)
    })
  }, [activeCategory, search])

  const cartItems = useMemo( // Bentuk isi keranjang dari data produk dan jumlah yang dipilih.
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ ...product, quantity: cart[product.id] })),
    [cart],
  )
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0) // Hitung seluruh barang di keranjang.
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0) // Jumlahkan harga semua barang.
  const paidAmount = Number(payment) || 0 // Ubah input pembayaran menjadi angka.
  const change = Math.max(0, paidAmount - subtotal) // Hitung kembalian tanpa menghasilkan nilai negatif.

  function updateQuantity(productId, amount) { // Tambah atau kurangi jumlah barang di keranjang.
    setCart((currentCart) => {
      const nextQuantity = (currentCart[productId] || 0) + amount
      if (nextQuantity <= 0) {
        const nextCart = { ...currentCart }
        delete nextCart[productId]
        return nextCart
      }
      return { ...currentCart, [productId]: nextQuantity }
    })
  }

  function completePayment() { // Simpan ringkasan pembayaran lalu kosongkan pesanan aktif.
    if (!cartItems.length || paidAmount < subtotal) return
    setReceipt({ items: cartItems, total: subtotal, paid: paidAmount, change })
    setCart({})
    setPayment('')
  }

  return ( // Tampilkan navigasi, katalog produk, dan panel pembayaran.
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="KopiKita beranda">
          <span className="brand-mark">k</span>
          <span>Kopi<span className="brand-light">Kita</span></span>
        </a>
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav" aria-label="Menu utama">
          <a className="nav-link" href="#dashboard"><span className="nav-icon">▦</span>Dashboard</a>
          <a className="nav-link active" href="#kasir"><span className="nav-icon">▣</span>Kasir<span className="nav-indicator" /></a>
          <a className="nav-link" href="#produk"><span className="nav-icon">▤</span>Produk</a>
          <a className="nav-link" href="#laporan"><span className="nav-icon">▥</span>Laporan</a>
        </nav> {/* Navigasi utama untuk berpindah bagian aplikasi. */}
        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">✦</span>
            <strong>Butuh bantuan?</strong>
            <p>Tim kami siap membantu tokomu.</p>
            <button type="button" className="help-button">Hubungi kami <span>↗</span></button>
          </div>
          <div className="user-profile">
            <div className="avatar">AN</div>
            <div className="user-copy"><strong>Ardi Nugraha</strong><span>Kasir · Toko Pusat</span></div>
            <button type="button" className="more-button" aria-label="Opsi profil">···</button>
          </div>
        </div> {/* Bantuan dan identitas kasir di bagian bawah navigasi. */}
      </aside> {/* Bilah navigasi samping. */}

      <main className="main-content" id="kasir">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Kasir</strong></div>
          <div className="topbar-actions">
            <span className="store-status"><span className="status-dot" />Toko buka</span>
            <button className="icon-button notification-button" type="button" aria-label="Notifikasi">♧<span /></button>
            <div className="top-avatar">AN</div>
          </div>
        </header> {/* Breadcrumb, status toko, dan kontrol akun. */}

        <div className="page-content">
          <section className="page-heading">
            <div>
              <p className="eyebrow">MINGGU, 29 NOVEMBER 2026 <span className="heading-dot">·</span> SHIFT PAGI</p>
              <h1>Kasir <span>👋</span></h1>
              <p className="heading-caption">Kelola pesanan dan pembayaran dengan mudah.</p>
            </div>
            <button className="order-button" type="button" onClick={() => { setCart({}); setPayment('') }}>
              <span>＋</span> Pesanan baru
            </button>
          </section> {/* Judul halaman dan tombol untuk memulai pesanan baru. */}

          <div className="register-layout">
            <section className="product-panel" id="produk">
              <div className="section-heading">
                <div>
                  <h2>Pilih produk</h2>
                  <p>Pilih produk untuk ditambahkan ke pesanan.</p>
                </div>
                <span className="product-count">{filteredProducts.length} produk</span>
              </div>
              <label className="search-box">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Cari nama produk..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Cari nama produk"
                />
                <kbd>⌘ K</kbd>
              </label>
              <div className="category-tabs" role="tablist" aria-label="Kategori produk">
                {categories.map((category) => (
                  <button
                    className={`category-tab${activeCategory === category ? ' selected' : ''}`}
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <button
                    className="product-card"
                    key={product.id}
                    type="button"
                    onClick={() => updateQuantity(product.id, 1)}
                    aria-label={`Tambah ${product.name}, ${formatCurrency(product.price)}`}
                  >
                    <span className={`product-art ${product.color}`}>
                      <span className="product-emoji" aria-hidden="true">{product.icon}</span>
                      {cart[product.id] > 0 && <span className="product-quantity">{cart[product.id]}</span>}
                      <span className="add-product" aria-hidden="true">＋</span>
                    </span>
                    <span className="product-info">
                      <span className="product-category">{product.category}</span>
                      <strong>{product.name}</strong>
                      <span className="product-bottom">
                        <strong>{formatCurrency(product.price)}</strong>
                        <span className="stock-label">Stok {product.stock}</span>
                      </span>
                    </span>
                  </button>
                ))}
                {filteredProducts.length === 0 && (
                  <div className="empty-products">
                    <span>⌕</span>
                    <strong>Produk tidak ditemukan</strong>
                    <p>Coba kata kunci atau kategori lain.</p>
                  </div>
                )}
              </div>
              <div className="catalog-note"><span>✦</span> Semua produk menampilkan stok tersedia hari ini.</div>
            </section> {/* Katalog produk, pencarian, dan filter kategori. */}

            <aside className="checkout-panel" aria-label="Keranjang dan pembayaran">
              <div className="checkout-heading">
                <div>
                  <h2>Pesanan</h2>
                  <p>Transaksi baru <span className="order-id">#TRX-0284</span></p>
                </div>
                <button className="more-button" type="button" aria-label="Opsi pesanan">···</button>
              </div>
              <div className="order-meta">
                <span><span className="meta-icon">♙</span> Pelanggan umum</span>
              </div>
              <div className="cart-title">
                <strong>Item pesanan</strong>
                <span>{itemCount} item</span>
              </div>
              <div className="cart-list">
                {cartItems.length === 0 ? (
                  <div className="empty-cart">
                    <div className="empty-cart-icon">🛍️</div>
                    <strong>Keranjang masih kosong</strong>
                    <p>Pilih produk di sebelah kiri untuk memulai pesanan.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-item-icon ${item.color}`}>{item.icon}</div>
                      <div className="cart-item-details">
                        <strong>{item.name}</strong>
                        <span>{formatCurrency(item.price)}</span>
                      </div>
                      <div className="quantity-control">
                        <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Kurangi ${item.name}`}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Tambah ${item.name}`}>＋</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="summary">
                <div className="summary-row"><span>Subtotal <span className="summary-count">({itemCount} item)</span></span><strong>{formatCurrency(subtotal)}</strong></div>
                <div className="summary-row"><span>Diskon</span><strong>{formatCurrency(0)}</strong></div>
                <div className="summary-row total-row"><strong>Total pembayaran</strong><strong>{formatCurrency(subtotal)}</strong></div>
              </div>
              <div className="payment-section">
                <label htmlFor="payment-input">Uang diterima</label>
                <div className="payment-input-wrap">
                  <span>Rp</span>
                  <input
                    id="payment-input"
                    type="number"
                    min="0"
                    step="1000"
                    inputMode="numeric"
                    placeholder="Masukkan nominal"
                    value={payment}
                    onChange={(event) => setPayment(event.target.value)}
                  />
                </div>
                <div className="quick-payments">
                  <button type="button" onClick={() => setPayment(String(subtotal))} disabled={subtotal === 0}>Uang pas</button>
                  <button type="button" onClick={() => setPayment(String(subtotal + 50000))} disabled={subtotal === 0}>+ Rp50rb</button>
                  <button type="button" onClick={() => setPayment(String(subtotal + 100000))} disabled={subtotal === 0}>+ Rp100rb</button>
                </div>
                <div className="change-row"><span>Kembalian</span><strong className={paidAmount < subtotal ? 'change-pending' : ''}>{formatCurrency(change)}</strong></div>
              </div>
              <button
                type="button"
                className="pay-button"
                onClick={completePayment}
                disabled={!cartItems.length || paidAmount < subtotal}
              >
                <span>Bayar sekarang</span><span>{formatCurrency(subtotal)} <b>→</b></span>
              </button>
              {cartItems.length > 0 && paidAmount < subtotal && payment !== '' && (
                <p className="payment-warning">Nominal pembayaran masih kurang {formatCurrency(subtotal - paidAmount)}.</p>
              )}
              <p className="secure-note"><span>♧</span> Transaksi aman dan tercatat otomatis</p>
            </aside> {/* Keranjang, ringkasan total, dan input pembayaran. */}
          </div>
          <footer className="page-footer"><span>© 2026 KopiKita POS</span><span>Butuh bantuan? <a href="mailto:bantuan@kopikita.id">Hubungi support</a></span></footer> {/* Informasi bantuan dan hak cipta. */}
        </div>
      </main> {/* Konten utama aplikasi kasir. */}

      {receipt && ( // Tampilkan ringkasan setelah pembayaran berhasil.
        <div className="modal-backdrop" role="presentation" onClick={() => setReceipt(null)}>
          <section className="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receipt-title" onClick={(event) => event.stopPropagation()}>
            <div className="receipt-success">✓</div>
            <p className="eyebrow">PEMBAYARAN BERHASIL</p>
            <h2 id="receipt-title">Transaksi selesai!</h2>
            <p className="receipt-caption">Terima kasih, pesanan berhasil dibayar.</p>
            <div className="receipt-details">
              <div><span>Total pembayaran</span><strong>{formatCurrency(receipt.total)}</strong></div>
              <div><span>Uang diterima</span><strong>{formatCurrency(receipt.paid)}</strong></div>
              <div className="receipt-change"><span>Kembalian</span><strong>{formatCurrency(receipt.change)}</strong></div>
            </div>
            <button className="pay-button receipt-close" type="button" onClick={() => setReceipt(null)}>Selesai</button>
          </section> {/* Rincian transaksi dan tombol menutup konfirmasi. */}
        </div>
      )}
    </div>
  )
}

export default App
