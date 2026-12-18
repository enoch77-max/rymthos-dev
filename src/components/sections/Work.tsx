import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { Reveal } from '../ui/Studio';

const spring = { stiffness: 145, damping: 23 };

function ProjectCover({ project }: { project: (typeof PROJECTS)[number] }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const reduced = useReducedMotion();

  return (
    <div
      className="project-cover"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((rect.left + rect.width / 2 - event.clientX) * 0.075);
        y.set((rect.top + rect.height / 2 - event.clientY) * 0.075);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.img
        style={{ x, y }}
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1.015 }}
        whileHover={{ scale: 1.11 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        src={project.cover}
        alt={project.alt}
        width="1400"
        height="1050"
        loading="lazy"
      />
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="sec shell work" aria-labelledby="work-title">
      <Reveal className="intro-row">
        <h2 className="title" id="work-title">
          Selected <em className="accent-type">work</em>
        </h2>
        <a
          href="https://github.com/enoch77-max"
          target="_blank"
          rel="noreferrer"
          className="inline-action"
        >
          View GitHub <ArrowUpRight />
        </a>
      </Reveal>
      <div className="project-pair">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.path} className="project" delay={i * 0.11}>
            <Link to={project.path} className="project-link">
              <ProjectCover project={project} />
              <div className="project-name">
                <div>
                  <p className="mono">{project.category}</p>
                  <h3>{project.title}</h3>
                  <span className="sr-only">Case study</span>
                </div>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
            <p className="body-copy">{project.summary}</p>
            <div className="project-actions">
              <Link className="inline-action" to={project.path}>
                Case study <ArrowUpRight />
              </Link>
              <a className="inline-action" href={project.live} target="_blank" rel="noreferrer">
                {project.action} <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
