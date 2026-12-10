import React, { useEffect, useState } from 'react';
import { X, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACTS } from '../data/projects';

export default function InquiryModal({ isOpen, initialTopic = '', onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink] = useState('');

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setSubmitted(false), 300);
      return () => clearTimeout(timer);
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const lines = [
      'Здравствуйте! Заявка с сайта ИП SADYKOV.',
      `Имя: ${name.trim()}`,
      `Телефон: ${phone.trim()}`,
      topic.trim() ? `Интересует: ${topic.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setWaLink(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWaUrl = buildWhatsAppUrl(
    topic.trim()
      ? `Здравствуйте! Пишу с сайта ИП SADYKOV. Интересует: ${topic.trim()}`
      : 'Здравствуйте! Пишу с сайта ИП SADYKOV, хочу обсудить заказ мебели.'
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Заявка на расчёт мебели"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="icon-close-btn modal-card__close"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          <X size={19} strokeWidth={1.6} />
        </button>

        {!submitted ? (
          <>
            <span className="eyebrow eyebrow--compact">
              ИП SADYKOV · Замер и расчёт
            </span>
            <h3 className="modal-card__title">Расскажите о вашей задаче</h3>
            <p className="modal-card__text">
              После отправки откроется чат WhatsApp с готовым текстом вашей
              заявки — можно сразу приложить фото комнаты или план.
            </p>

            <form className="inquiry-form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Как к вам обращаться</span>
                <input
                  type="text"
                  required
                  placeholder="Например, Айгерим или Алексей"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Ваш телефон</span>
                <input
                  type="tel"
                  required
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Что планируете заказать</span>
                <textarea
                  rows={3}
                  placeholder="Кухня, шкаф в спальню, ТВ-зона или обустройство всей квартиры..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </label>

              <button type="submit" className="btn btn--primary btn--full">
                <MessageCircle size={17} strokeWidth={1.7} />
                <span>Отправить в WhatsApp</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-inline-link"
              >
                Или сразу открыть чат {CONTACTS.phoneDisplay} без заполнения
              </a>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="modal-success__icon">
              <Check size={24} strokeWidth={1.8} />
            </div>
            <h3>Заявка готова, {name}!</h3>
            <p>
              Чат WhatsApp открылся в новой вкладке. Если браузер его не открыл,
              нажмите кнопку ниже.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--full"
            >
              <MessageCircle size={17} strokeWidth={1.7} />
              <span>Открыть чат в WhatsApp</span>
            </a>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              <span>Вернуться на сайт</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
