'use client';

import { FaArrowRight } from 'react-icons/fa';
import './ServiceFlipCard.css';

const ServiceFlipCard = ({
  badge = 'Service',
  title = 'Build Websites',
  description = 'Build Responsive Websites For Stores, Personalities And Companies.',
  meta = 'Web Development • UI',
  backLabel = '',
  backCaption = 'Interactive Web Solutions',
  icon,
  frontIcon,
  accentColor = '#a855f7',
  className = '',
}) => {
  return (
    <div
      className={`sfc-card ${className}`.trim()}
      style={{ '--sfc-accent': accentColor }}
    >
      <div className="sfc-content">
        {/* الواجهة الأولية: أيقونة + عنوان + وصف مختصر + زر سهم */}
        <div className="sfc-back">
          <div className="sfc-back-content">
            <div className="sfc-card-top">
              <div className="sfc-icon-badge" aria-hidden="true">
                {icon}
              </div>

              <h3 className="sfc-card-title">{title}</h3>

              <p className="sfc-card-desc">{description}</p>
            </div>

            <div className="sfc-card-bottom">
              <span className="sfc-card-meta">{meta}</span>
              <span className="sfc-arrow-btn" aria-hidden="true">
                <FaArrowRight />
              </span>
            </div>
          </div>
        </div>

        {/* الوجه الثاني عند الـ hover: التفاصيل الكاملة */}
        <div className="sfc-front">
          <div className="sfc-img-layer" aria-hidden="true">
            <div className="sfc-circle sfc-circle--main" />
            <div className="sfc-circle sfc-circle--right" />
            <div className="sfc-circle sfc-circle--bottom" />
          </div>

          <div className="sfc-front-content">
            <div className="sfc-top-row">
              <span className="sfc-badge">{badge}</span>
              {frontIcon && (
                <span className="sfc-front-mini-icon" aria-hidden="true">
                  {frontIcon}
                </span>
              )}
            </div>

            <div className="sfc-description">
              <div className="sfc-title-row">
                <span className="sfc-accent-bar" aria-hidden="true" />
                <h3 className="sfc-title">{backLabel || title}</h3>
              </div>
              <p className="sfc-text">{backCaption || description}</p>
              <p className="sfc-footer">{meta}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceFlipCard;