import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';

export default function Work() {
  return (
    <section id="work" className="sec shell work" aria-labelledby="work-title">
      <div className="intro-row">
        <h2 className="title" id="work-title">
          Selected <span className="pixel">work</span>
        </h2>
        <a
          href="https://github.com/enoch77-max"
          target="_blank"
          rel="noreferrer"
          className="inline-action"
        >
          View GitHub <ArrowUpRight />
        </a>
      </div>
      <div className="project-pair">
        {PROJECTS.map((project, i) => (
          <article key={project.path} className="project">
            <Link
              to={project.path}
              className="project-link"
              aria-label={`${project.title} case study`}
            >
              <div className="project-cover">
                <motion.img
                  initial={{ scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                  src={project.cover}
                  alt={project.alt}
                  width="1400"
                  height="1050"
                  loading="lazy"
                />
              </div>
              <div className="project-name">
                <div>
                  <p className="mono">{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
            <p className="body-copy">{project.summary}</p>
            <div className="project-actions">
              <Link className="inline-action" to={project.path}>
                Case study
              </Link>
              <a href={project.live} target="_blank" rel="noreferrer">
                {project.action} <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
