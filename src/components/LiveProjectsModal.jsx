import React, { useEffect, useMemo, useState } from 'react';
import { X, ArrowLeft, ArrowRight, Expand, MapPin, Calendar } from 'lucide-react';
import { LIVE_CATEGORIES, LIVE_PROJECTS } from '../data/projects';

export default function LiveProjectsModal({ isOpen, onClose, onRequestSimilar }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return LIVE_PROJECTS;
    return LIVE_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Блокируем скролл фона при открытой галерее
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Клавиатурная навигация (Esc, стрелки)
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx + 1) % filteredProjects.length);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex(
          (idx) => (idx - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, lightboxIndex, filteredProjects.length, onClose]);

  if (!isOpen) return null;

  const activeLightboxProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  return (
    <div
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Готовые живые проекты ИП SADYKOV"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gallery-sheet">
        <header className="gallery-sheet__header">
          <div>
            <span className="eyebrow eyebrow--compact">
              Архив мастерской · Реальные объекты
            </span>
            <h2 className="gallery-sheet__title">Готовые живые проекты</h2>
            <p className="gallery-sheet__lead">
              Фотографии мебели, уже установленной в домах наших заказчиков. Без
              повторов с главной страницей — только свежие завершённые работы.
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Закрыть галерею"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </header>

        <div className="gallery-filters" role="tablist" aria-label="Категории проектов">
          {LIVE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-pill ${
                activeCategory === cat.id ? 'is-active' : ''
              }`}
              onClick={() => {
                setActiveCategory(cat.id);
                setLightboxIndex(null);
              }}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="live-card"
              style={{ '--card-delay': `${index * 75}ms` }}
            >
              <button
                type="button"
                className="live-card__media"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Открыть фото: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="live-card__img"
                />
                <span className="live-card__zoom" aria-hidden="true">
                  <Expand size={16} strokeWidth={1.7} />
                  <span>Увеличить</span>
                </span>
                <span className="live-card__tag">{project.categoryLabel}</span>
              </button>

              <div className="live-card__body">
                <div className="live-card__meta">
                  <span>
                    <MapPin size={13} strokeWidth={1.6} />
                    {project.location}
                  </span>
                  <span>
                    <Calendar size={13} strokeWidth={1.6} />
                    {project.year}
                  </span>
                </div>
                <h3 className="live-card__title">{project.title}</h3>
                <p className="live-card__note">{project.note}</p>
                <p className="live-card__materials">{project.materials}</p>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => {
                    onClose();
                    onRequestSimilar(`Похожий проект: ${project.title}`);
                  }}
                >
                  <span>Хочу похожее решение</span>
                  <ArrowRight size={15} strokeWidth={1.7} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Лайтбокс для детального просмотра */}
      {activeLightboxProject && (
        <div
          className="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Закрыть просмотр"
          >
            <X size={22} strokeWidth={1.6} />
          </button>

          {filteredProjects.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredProjects.length) %
                      filteredProjects.length
                  )
                }
                aria-label="Предыдущий проект"
              >
                <ArrowLeft size={20} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredProjects.length)
                }
                aria-label="Следующий проект"
              >
                <ArrowRight size={20} strokeWidth={1.6} />
              </button>
            </>
          )}

          <figure className="lightbox__figure">
            <img
              src={activeLightboxProject.image}
              alt={activeLightboxProject.alt}
              className="lightbox__img"
            />
            <figcaption className="lightbox__caption">
              <div>
                <strong>{activeLightboxProject.title}</strong>
                <span>{activeLightboxProject.materials}</span>
              </div>
              <span className="lightbox__counter">
                {lightboxIndex + 1} / {filteredProjects.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
