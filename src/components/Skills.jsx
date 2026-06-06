import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt } from 'react-icons/fa';
import { SiFigma } from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: FaHtml5 },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'JavaScript', icon: FaJsSquare },
  { name: 'React.js', icon: FaReact },
  { name: 'Git', icon: FaGitAlt },
  { name: 'Figma', icon: SiFigma },
];

function Skills() {
  return (
    <div>
      <div className="skills-copy">
        <div className="glow-line" />
        <h2>Skill Utama</h2>
        <p>
          Skill teknis yang saya gunakan untuk membangun antarmuka profesional, interaktif, dan tampilan visual yang tepat.
        </p>
      </div>
      <div className="skill-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div key={skill.name} className="skill-card glass-card">
              <div className="icon">
                <Icon size={24} />
              </div>
              <h3>{skill.name}</h3>
              <p>Penguasaan dasar untuk membangun front-end elegan dengan pengalaman pengguna modern.</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Skills;
