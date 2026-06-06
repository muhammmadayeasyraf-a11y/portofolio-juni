import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import profilePic from '../assets/ganteng.jpeg';

function Hero() {
  const [skill, setSkill] = useState('JavaScript');

  useEffect(() => {
    const skills = ['HTML', 'CSS', 'JavaScript', 'JSX', 'Tahfizh', 'English'];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % skills.length;
      setSkill(skills[index]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-grid">
      <div className="hero-copy">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Portfolio Siswa
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          Muhammad Asyraf
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14 }}
        >
          Siswa Kelas 11
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Saya adalah siswa kelas 11 yang memiliki minat dalam teknologi, pemrograman, dan pengembangan web modern.
        </motion.p>
        <motion.p
          className="hero-skill"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          Keahlian saat ini: <span>{skill}</span>
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26 }}
        >
          <Link to="/project" className="primary-btn">
            Lihat Portfolio
          </Link>
          <Link to="/contact" className="secondary-btn">
            Hubungi Saya
          </Link>
        </motion.div>
      </div>
      <motion.div
        className="hero-visual glass-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <img src={profilePic} alt="Foto Muhammad Asyraf" className="hero-photo" />
        <div className="hero-card">
          <h2></h2>
          <p>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Hero;
