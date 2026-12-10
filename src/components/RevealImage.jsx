import React, { useEffect, useRef, useState } from 'react';

export default function RevealImage({
  src,
  alt,
  className = '',
  aspectClass = '',
  delay = 0,
  priority = false,
  onClick,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (priority) {
      const t = setTimeout(() => setVisible(true), 60);
      return () => clearTimeout(t);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority]);

  return (
    <div
      ref={ref}
      className={`reveal-photo ${aspectClass} ${className} ${
        visible && loaded ? 'is-revealed' : ''
      }`}
      style={{ '--reveal-delay': `${delay}ms` }}
      onClick={onClick}
    >
      <div className="reveal-photo__veil" aria-hidden="true" />
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        className="reveal-photo__img"
      />
    </div>
  );
}
