import { useEffect, useState } from 'react';

const DRAFT_KEY = 'portfolio_contact_draft';
const GUESTBOOK_KEY = 'portfolio_guestbook';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [guestbook, setGuestbook] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const draft = localStorage.getItem(DRAFT_KEY);
    const savedGuestbook = localStorage.getItem(GUESTBOOK_KEY);

    if (draft) {
      setFormData(JSON.parse(draft));
    }
    if (savedGuestbook) {
      setGuestbook(JSON.parse(savedGuestbook));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextGuestbook = [...guestbook, { ...formData, date: new Date().toLocaleString() }];
    setGuestbook(nextGuestbook);
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(nextGuestbook));
    setFormData({ name: '', email: '', message: '' });
    localStorage.removeItem(DRAFT_KEY);
    setStatus('Pesan berhasil disimpan ke buku tamu.');
    setTimeout(() => setStatus(''), 4000);
  };

  const handleRemoveLast = () => {
    if (guestbook.length === 0) return;
    const nextGuestbook = guestbook.slice(0, -1);
    setGuestbook(nextGuestbook);
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(nextGuestbook));
    setStatus('Pesan terakhir berhasil dihapus.');
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <div className="contact-grid">
      <div className="contact-copy">
        <div className="glow-line" />
        <h2>Hubungi Saya</h2>
        <p>
          Jangan ragu untuk mengirim pesan jika Anda ingin berdiskusi tentang project, kerja sama, atau sekadar ingin berkenalan.
        </p>
      </div>
      <div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nama
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="nama@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Pesan
            <textarea
              name="message"
              placeholder="Tulis pesanmu di sini"
              value={formData.message}
              onChange={handleChange}
            />
          </label>
          <button type="submit" className="primary-btn">
            Kirim
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
        <div className="guestbook-card">
          <div className="guestbook-header">
            <h3>Buku Tamu</h3>
            {guestbook.length > 0 && (
              <button type="button" className="secondary-btn" onClick={handleRemoveLast}>
                Hapus Pesan Terakhir
              </button>
            )}
          </div>
          {guestbook.length === 0 ? (
            <p className="guestbook-empty">Belum ada pesan. Kirim pesan untuk menyimpan ke buku tamu lokal.</p>
          ) : (
            <div className="guestbook-list">
              {guestbook.map((entry, index) => (
                <div key={`${entry.email}-${index}`} className="guestbook-entry">
                  <div className="guestbook-entry-header">
                    <strong>{entry.name}</strong>
                    <span>{entry.date}</span>
                  </div>
                  <p>{entry.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
