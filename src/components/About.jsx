import { motion } from 'framer-motion';
import profilePic from '../assets/bola.jpeg';

function About() {
  return (
    <div className="about-grid">
      <div className="profile-badge">
        <div className="profile-frame">
          <img src={profilePic} alt="Muhammad Asyraf" className="profile-avatar" />
        </div>
      </div>
      <div className="about-copy">
        <div className="glow-line" />
        <h2>Tentang Saya</h2>
        <p>
          Saya adalah siswa kelas 11 yang terus belajar teknologi modern, membangun pengalaman desain web premium, dan menerapkan pola profesional pada setiap proyek.
        </p>
        <div className="info-cards">
          <motion.div className="info-card" whileHover={{ y: -3 }} transition={{ duration: 0.3 }}>
            <div className="info-row">
              <span>Nama</span>
              <span>Muhammad Asyraf</span>
            </div>
            <div className="info-row">
              <span>Kelas</span>
              <span>11</span>
            </div>
          </motion.div>
          <motion.div className="info-card" whileHover={{ y: -3 }} transition={{ duration: 0.3 }}>
            <div className="info-row">
              <span>Asal</span>
              <span>Padang, West Sumatera, Indonesia</span>
            </div>
            <div className="info-row">
              <span>Hobi</span>
              <span>Web, Coding, Desain, Futsal</span>
            </div>
          </motion.div>
        </div>
        <div className="education-card">
          <h3>Latar Belakang Pendidikan</h3>
          <p>
            Saya belajar di HSI boarding school dengan fokus pada teknologi informasi dan pemrograman. Selama Kelas 11, saya aktif mengerjakan proyek web yang menerapkan HTML, CSS, JavaScript, dan React.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
