import React, { useEffect, useRef } from 'react';
import './Modal.css';

type Project = {
  name: string;
  summary: string;
  description?: string;
  contribution?: string;
  technologies?: string[];
  liveUrl?: string;
  sourceUrl?: string;
  screenshots?: { src: string; alt: string }[];
};

type ModalProps = {
  project: Project | null;
  onClose: () => void;
};

const Modal: React.FC<ModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;

    document.body.style.overflow = 'hidden';
    dialog?.querySelector<HTMLButtonElement>('.modal-close')?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      ).filter((element) => element.offsetParent !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  if (!project) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-summary"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project details" autoFocus>
          &times;
        </button>
        <p className="eyebrow">Project details</p>
        <h2 id="project-modal-title">{project.name}</h2>
        <p id="project-modal-summary">{project.summary}</p>
        {project.description && <p>{project.description}</p>}
        {project.screenshots && (
          <div className="modal-screenshots" aria-label="Project screenshots">
            {project.screenshots.map((screenshot) => (
              <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
            ))}
          </div>
        )}
        {project.contribution && (
          <div className="modal-contribution">
            <strong>My contribution</strong>
            <p>{project.contribution}</p>
          </div>
        )}
        {project.technologies && project.technologies.length > 0 && (
          <ul className="modal-tech-list">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        <div className="modal-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Site
            </a>
          )}
          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
