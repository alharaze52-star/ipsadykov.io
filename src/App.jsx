import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Images,
  Phone,
  MapPin,
  Clock,
  Check,
  Menu,
  X,
  Compass,
  ShieldCheck,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import BackgroundDetails from './components/BackgroundDetails';
import RevealImage from './components/RevealImage';
import LiveProjectsModal from './components/LiveProjectsModal';
import InquiryModal from './components/InquiryModal';
import {
  CONTACTS,
  buildWhatsAppUrl,
  HERO_PROJECT,
  DIRECTIONS,
  WORKSHOP_IMAGE,
  WORK_STEPS,
  LIVE_PROJECTS,
} from './data/projects';

export default function App() {
  const [liveOpen, setLiveOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Состояние встроенной формы внизу страницы
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);
  const [contactWaUrl, setContactWaUrl] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openInquiry = (topic = '') => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
    setMobileMenuOpen(false);
  };

  const handleInlineSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return;
    const lines = [
      'Здравствуйте! Заявка на замер с сайта ИП SADYKOV.',
      `Имя: ${contactForm.name.trim()}`,
      `Телефон: ${contactForm.phone.trim()}`,
      contactForm.message.trim()
        ? `О проекте: ${contactForm.message.trim()}`
        : null,
    ].filter(Boolean);
    const url = buildWhatsAppUrl(lines.join('\n'));
    setContactWaUrl(url);
    setContactSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="site-shell">
      <BackgroundDetails />

      {/* Навигация */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#top" className="brand-mark">
            <span className="brand-mark__name">ИП SADYKOV</span>
            <span className="brand-mark__sub">мебельная мастерская</span>
          </a>

          <nav className="site-nav" aria-label="Основная навигация">
            <a href="#directions" className="nav-link">
              Направления
            </a>
            <a href="#workshop" className="nav-link">
              О мастерской
            </a>
            <a href="#process" className="nav-link">
              Этапы работы
            </a>
            <a href="#contacts" className="nav-link">
              Контакты
            </a>
            <button
              type="button"
              className="nav-link nav-link--projects"
              onClick={() => setLiveOpen(true)}
            >
              Живые проекты
              <span className="nav-count">{LIVE_PROJECTS.length}</span>
            </button>
          </nav>

          <div className="site-header__actions">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa-subtle btn--sm"
              aria-label="Написать в WhatsApp"
            >
              <MessageCircle size={15} strokeWidth={1.8} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => openInquiry('Консультация и расчёт')}
            >
              <span>Обсудить проект</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Открыть меню"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a
              href="#directions"
              className="mobile-drawer__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Направления
            </a>
            <a
              href="#workshop"
              className="mobile-drawer__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              О мастерской
            </a>
            <a
              href="#process"
              className="mobile-drawer__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Этапы работы
            </a>
            <a
              href="#contacts"
              className="mobile-drawer__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Контакты
            </a>
            <button
              type="button"
              className="mobile-drawer__link mobile-drawer__link--accent"
              onClick={() => {
                setMobileMenuOpen(false);
                setLiveOpen(true);
              }}
            >
              Готовые живые проекты ({LIVE_PROJECTS.length})
            </button>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => openInquiry('Консультация')}
            >
              <span>Рассчитать проект</span>
              <ArrowRight size={16} />
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--full"
            >
              <MessageCircle size={16} strokeWidth={1.8} />
              <span>Написать в WhatsApp</span>
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Первый экран (Hero) */}
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__content">
              <div className="eyebrow">
                <span className="eyebrow__line" />
                <span>Собственное производство · Мебель на заказ</span>
              </div>

              <h1 className="hero__title">
                Мебель, в которой чувствуется{' '}
                <em>тепло настоящего дома</em>
              </h1>

              <p className="hero__lead">
                В мастерской <strong>ИП SADYKOV</strong> мы создаём кухни,
                спальни, гостиные и гардеробные в спокойных природных тонах.
                Без шаблонной спешки — под размеры вашей комнаты и привычки
                вашей семьи.
              </p>

              <div className="hero__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => openInquiry('Индивидуальный расчёт мебели')}
                >
                  <span>Рассчитать проект</span>
                  <ArrowRight size={17} strokeWidth={1.7} />
                </button>

                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setLiveOpen(true)}
                >
                  <span>Смотреть живые проекты</span>
                  <ArrowRight size={16} strokeWidth={1.6} />
                </button>
              </div>

              <dl className="hero__metrics">
                <div>
                  <dt>12 лет</dt>
                  <dd>работаем с деревом и шпоном</dd>
                </div>
                <div>
                  <dt>Свой цех</dt>
                  <dd>контроль от распила до монтажа</dd>
                </div>
                <div>
                  <dt>5 лет</dt>
                  <dd>честной гарантии на фурнитуру</dd>
                </div>
              </dl>
            </div>

            <div className="hero__visual">
              <div className="hero__frame-decor" aria-hidden="true" />
              <div className="hero__photo-wrap">
                <RevealImage
                  src={HERO_PROJECT.image}
                  alt={HERO_PROJECT.alt}
                  aspectClass="ratio-hero"
                  priority
                />
                <div className="hero__caption-card">
                  <span className="hero__caption-kicker">Реализованный объект</span>
                  <strong>{HERO_PROJECT.caption}</strong>
                  <p>{HERO_PROJECT.details}</p>
                </div>
              </div>
              <span className="draft-note" aria-hidden="true">
                Лист 01 · Точность подгонки ± 0.5 мм
              </span>
            </div>
          </div>
        </section>

        {/* Направления производства */}
        <section id="directions" className="section directions">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow__line" />
                  <span>Что мы делаем</span>
                </div>
                <h2 className="section-title">
                  Продуманная мебель для каждой комнаты
                </h2>
              </div>
              <p className="section-desc">
                Подбираем оттенки эмали, древесные фактуры и тёплый свет так, чтобы
                все зоны квартиры звучали гармонично и спокойно.
              </p>
            </div>

            <div className="directions-list">
              {DIRECTIONS.map((item, idx) => (
                <article
                  key={item.id}
                  className={`direction-row ${
                    idx % 2 === 1 ? 'direction-row--reverse' : ''
                  }`}
                >
                  <div className="direction-row__media">
                    <span className="direction-row__index" aria-hidden="true">
                      {item.number}
                    </span>
                    <RevealImage
                      src={item.image}
                      alt={item.alt}
                      aspectClass="ratio-editorial"
                      delay={idx * 90}
                    />
                  </div>

                  <div className="direction-row__body">
                    <span className="direction-row__leadtime">
                      Срок изготовления · {item.leadTime}
                    </span>
                    <h3 className="direction-row__title">{item.title}</h3>
                    <p className="direction-row__subtitle">{item.subtitle}</p>
                    <p className="direction-row__text">{item.description}</p>

                    <ul className="material-tags">
                      {item.materials.map((mat) => (
                        <li key={mat}>{mat}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => openInquiry(item.title)}
                    >
                      <span>Узнать стоимость и сроки</span>
                      <ArrowRight size={16} strokeWidth={1.7} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* О мастерской (Хуманизм и подход) */}
        <section id="workshop" className="section workshop">
          <div className="container workshop__grid">
            <div className="workshop__media">
              <div className="workshop__offset-frame" aria-hidden="true" />
              <RevealImage
                src={WORKSHOP_IMAGE.image}
                alt={WORKSHOP_IMAGE.alt}
                aspectClass="ratio-portrait"
              />
              <span className="workshop__photo-note">
                {WORKSHOP_IMAGE.caption}
              </span>
            </div>

            <div className="workshop__content">
              <div className="eyebrow">
                <span className="eyebrow__line" />
                <span>Подход ИП SADYKOV</span>
              </div>

              <h2 className="section-title">
                Делаем мебель так, чтобы к ней было приятно прикасаться
              </h2>

              <p className="workshop__lead">
                Хорошую мебель отличает не громкая реклама, а мелочи, которые
                замечаешь через год жизни: как мягко закрывается ящик, как ровно
                ложится рисунок дерева на соседних фасадах и как тепло отражается
                вечерний свет от матовой эмали.
              </p>

              <div className="principles">
                <div className="principle-item">
                  <div className="principle-item__icon">
                    <Compass size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h4>Точность под ваши стены</h4>
                    <p>
                      Учитываем неровности, розетки и вентиляцию ещё на замере —
                      шкафы встают без щелей и лишних вставок.
                    </p>
                  </div>
                </div>

                <div className="principle-item">
                  <div className="principle-item__icon">
                    <Sparkles size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h4>Тёплые, живые материалы</h4>
                    <p>
                      Работаем с натуральным шпоном, проверенными эмалями и
                      европейской фурнитурой Blum и Hettich.
                    </p>
                  </div>
                </div>

                <div className="principle-item">
                  <div className="principle-item__icon">
                    <ShieldCheck size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h4>Прямой диалог с мастером</h4>
                    <p>
                      Вы общаетесь с теми, кто действительно проектирует и
                      собирает вашу мебель, а не с колл-центром.
                    </p>
                  </div>
                </div>
              </div>

              <div className="workshop__signature">
                <span className="workshop__signature-line" />
                <div>
                  <strong>ИП SADYKOV</strong>
                  <span>Семейный подход к мебельному делу</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Этапы работы */}
        <section id="process" className="section process">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow__line" />
                  <span>Спокойный и понятный путь</span>
                </div>
                <h2 className="section-title">Как рождается ваша мебель</h2>
              </div>
              <p className="section-desc">
                Держим в курсе на каждом этапе и присылаем фото из цеха, пока
                проект в работе.
              </p>
            </div>

            <div className="steps-grid">
              {WORK_STEPS.map((item) => (
                <div key={item.step} className="step-card">
                  <span className="step-card__num">{item.step}</span>
                  <h3 className="step-card__title">{item.title}</h3>
                  <p className="step-card__text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Контакты и форма заявки */}
        <section id="contacts" className="section contacts">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-panel__info">
                <div className="eyebrow eyebrow--light">
                  <span className="eyebrow__line" />
                  <span>Свяжитесь с нами</span>
                </div>
                <h2 className="contact-panel__title">
                  Давайте обсудим ваш будущий интерьер
                </h2>
                <p className="contact-panel__lead">
                  Можно прислать план комнаты или просто написать своими словами
                  — подскажем решение и ориентировочный бюджет.
                </p>

                <ul className="contact-list">
                  <li>
                    <Phone size={18} strokeWidth={1.6} />
                    <div>
                      <span>Телефон и WhatsApp</span>
                      <a href={CONTACTS.phoneHref}>{CONTACTS.phoneDisplay}</a>
                    </div>
                  </li>
                  <li>
                    <MapPin size={18} strokeWidth={1.6} />
                    <div>
                      <span>Мастерская и шоурум образцов</span>
                      <p>ул. Мастеров, 14 · по предварительной записи</p>
                    </div>
                  </li>
                  <li>
                    <Clock size={18} strokeWidth={1.6} />
                    <div>
                      <span>График работы</span>
                      <p>Пн–Сб с 09:30 до 19:00</p>
                    </div>
                  </li>
                </ul>

                <div className="contact-messengers">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--wa-dark"
                  >
                    <MessageCircle size={17} strokeWidth={1.8} />
                    <span>Написать в WhatsApp</span>
                    <ArrowRight size={15} strokeWidth={1.8} />
                  </a>
                </div>
              </div>

              <div className="contact-panel__form-wrap">
                {!contactSent ? (
                  <form className="inquiry-form" onSubmit={handleInlineSubmit}>
                    <h3 className="contact-form-title">
                      Оставить заявку на замер
                    </h3>
                    <label className="field">
                      <span>Ваше имя</span>
                      <input
                        type="text"
                        required
                        placeholder="Как к вам обращаться"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                      />
                    </label>
                    <label className="field">
                      <span>Телефон</span>
                      <input
                        type="tel"
                        required
                        placeholder="+7 (___) ___-__-__"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            phone: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="field">
                      <span>Коротко о проекте</span>
                      <textarea
                        rows={3}
                        placeholder="Например: кухня 3.6 м в молочно-коричневых тонах"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            message: e.target.value,
                          })
                        }
                      />
                    </label>
                    <button type="submit" className="btn btn--primary btn--full">
                      <MessageCircle size={17} strokeWidth={1.7} />
                      <span>Отправить заявку в WhatsApp</span>
                      <ArrowRight size={17} strokeWidth={1.7} />
                    </button>
                  </form>
                ) : (
                  <div className="contact-sent">
                    <div className="modal-success__icon">
                      <Check size={24} strokeWidth={1.8} />
                    </div>
                    <h3>Заявка сформирована</h3>
                    <p>
                      Благодарим, {contactForm.name}. Мы открыли чат WhatsApp с
                      готовым текстом заявки — нажмите «Отправить» в мессенджере.
                    </p>
                    <a
                      href={contactWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <MessageCircle size={17} strokeWidth={1.7} />
                      <span>Открыть чат WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => {
                        setContactSent(false);
                        setContactForm({ name: '', phone: '', message: '' });
                      }}
                    >
                      <span>Заполнить заново</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Подвал */}
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <span className="brand-mark__name">ИП SADYKOV</span>
            <p className="site-footer__copy">
              © {new Date().getFullYear()} ИП SADYKOV · Производство мебели на
              заказ с душой и точностью.
            </p>
          </div>
          <div className="site-footer__links">
            <a href="#directions">Направления</a>
            <a href="#workshop">О мастерской</a>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setLiveOpen(true)}
            >
              Живые проекты
            </button>
            <a href="#contacts">Контакты</a>
          </div>
        </div>
      </footer>

      {/* Деликатная отдельная кнопка «Готовые живые проекты», не мешающая просмотру */}
      <button
        type="button"
        className={`floating-projects-btn ${liveOpen ? 'is-hidden' : ''}`}
        onClick={() => setLiveOpen(true)}
        aria-label="Открыть готовые живые проекты"
      >
        <span className="floating-projects-btn__dot" aria-hidden="true" />
        <Images size={16} strokeWidth={1.7} />
        <span className="floating-projects-btn__label">Живые проекты</span>
        <span className="floating-projects-btn__count">
          {LIVE_PROJECTS.length}
        </span>
      </button>

      {/* Модальная галерея «Готовые живые проекты» */}
      <LiveProjectsModal
        isOpen={liveOpen}
        onClose={() => setLiveOpen(false)}
        onRequestSimilar={(topic) => openInquiry(topic)}
      />

      {/* Модальное окно быстрой заявки */}
      <InquiryModal
        isOpen={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
