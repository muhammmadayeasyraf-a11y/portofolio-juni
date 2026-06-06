function makeImage(title, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="100%" height="100%" fill="${color}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, sans-serif" font-size="48" fill="#ffffff">${title}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const projects = [
  {
    title: 'Tugas IT 1 - Project card',
    category: 'IT',
    description: 'membuat project card siswa.',
    demo: '#',
    github: 'https://github.com/muhammmadayeasyraf-a11y/aplikasi-card.git',
    image: makeImage('Tugas IT 1', '#ff7a00'),
  },
  {
    title: 'Tugas IT 2 - Aplikasi To Do List',
    category: 'IT',
    description: 'membuat aplikasi menggunakan to do list.',
    demo: '#',
    github: 'https://github.com/muhammmadayeasyraf-a11y/project-2.git',
    image: makeImage('Tugas IT 2', '#ff914d'),
  },
  {
    title: 'Tugas IT 3 - Aplikasi Cuaca',
    category: 'IT',
    description: 'membuat aplikasi cuaca.',
    demo: '#',
    github: 'https://github.com/muhammmadayeeasyraf-a11y/project-3.git',
    image: makeImage('Tugas IT 3', '#ffb28a'),
  },
  {
    title: 'Tugas IT 4 - Aplikasi Penghitung hafalan',
    category: 'IT',
    description: 'Sistem informasi untuk mencatat data pengguna dan menampilkan ringkasan dalam tampilan yang rapi.',
    demo: '#',
    github: 'https://github.com/muhammmadayeeasyraf-a11y/project-4.git',
    image: makeImage('Tugas IT 4', '#ffa250'),
  },

  {
    title: 'Tugas Bahasa Inggris 1 - Micro teaching',
    category: 'Bahasa Inggris',
    description: 'Praktek mengajar about 12 month of the years.',
    demo: '#',
    drive: 'https://drive.google.com/drive/folders/1X3dQFA-BV06rlasqSqPVsl7RLrXnUyvt',
    image: makeImage('English 1', '#6aa8ff'),
  },
  {
    title: 'Tugas Bahasa Inggris 2 - sertifikat global english',
    category: 'Bahasa Inggris',
    description: 'sertifikat global english setelah 1 bulan di Pare.',
    demo: '#',
    drive: '#',
    image: makeImage('English 2', '#7ecbff'),
  },
  {
    title: 'Tugas Tahfizh 1 - ujian juz 27',
    category: 'Tahfizh',
    description: 'hafalan juz 27.',
    demo: '#',
    drive: 'https://drive.google.com/drive/folders/18UZUQpvMqrz93FCKCcO77GKPiuC95bm6',
    image: makeImage('Tahfizh 1', '#7fffda'),
  },
  {
    title: 'Tugas Tahfizh 2 - ujian juz 28',
    category: 'Tahfizh',
    description: 'hafalan juz 28.',
    demo: '#',
    drive: 'https://drive.google.com/drive/folders/18UZUQpvMqrz93FCKCcO77GKPiuC95bm6',
    image: makeImage('Tahfizh 2', '#5fe8c9'),
  },
];

function Projects() {
  return (
    <div>
      <div className="projects-copy">
        <div className="glow-line" />
        <h2>Project Terkini</h2>
        <p>
          Contoh project yang menunjukkan kemampuan membuat website dengan desain profesional, modern, dan responsif.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <div
              className="project-media"
              style={{ backgroundImage: `url(${project.image})` }}
            />
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-buttons">
        
              <a href={project.github} className="secondary-btn" target="_blank" rel="noreferrer">
                Github
              </a>
              <a href={project.drive} className="secondary-btn" target="_blank" rel="noreferrer">
                Google Drive
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
