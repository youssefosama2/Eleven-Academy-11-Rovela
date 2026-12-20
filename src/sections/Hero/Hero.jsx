import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import "./Hero.css";

const PARENT_REGISTER_URL =
  "https://www.rovela-manager.com/parent-register?academy_code=RV-D57C16";

export default function HeroSection() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language?.startsWith("ar");

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-main">
          {/* Hero Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span>{t("hero.badge")}</span>
            </div>

            <h1 className="hero-title">
              {t("hero.title")}
            </h1>

            <p className="hero-description">
              {t("hero.desc")}
            </p>

            {/* Actions */}
            <div className="hero-actions">
              <a
                href={PARENT_REGISTER_URL}
                className="hero-register-btn"
              >
                <span>
                  {isArabic ? "انضم للأكاديمية" : "Join the Academy"}
                </span>

                <span className="hero-btn-arrow">
                  {isArabic ? "←" : "→"}
                </span>
              </a>

              <a
                href="https://www.rovela-manager.com/login"
                className="hero-parent-login-btn"
              >
                <span>
                  {isArabic ? "تسجيل الدخول" : "Login"}
                </span>
              </a>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="hero-visual">
            <div className="hero-image">
              <div className="hero-image-overlay"></div>

              <div className="hero-image-content">
                <span className="hero-image-line"></span>

                <p>{t("hero.imageCaption")}</p>
              </div>
            </div>

            <div className="hero-image-number">
              <span>01</span>
              <span className="number-line"></span>
              <span>03</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}