'use client';

import React, { useEffect, useState } from 'react';

const MapPlaceholder = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    checkDarkMode();

    const checkTheme = () => {
      checkDarkMode();
    };

    const observer = new MutationObserver((mutations) => {
      mutations.forEach(() => {
        checkTheme();
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme']
    });

    window.addEventListener('themeChanged', checkTheme);
    document.addEventListener('themeChanged', checkTheme);

    const intervalCheck = setInterval(checkTheme, 1000);

    return () => {
      observer.disconnect();
      window.removeEventListener('themeChanged', checkTheme);
      document.removeEventListener('themeChanged', checkTheme);
      clearInterval(intervalCheck);
    };
  }, []);

  const checkDarkMode = () => {
    const isDark =
      document.documentElement.classList.contains('dark-mode') ||
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.classList.contains('dark-mode') ||
      document.body.getAttribute('data-theme') === 'dark' ||
      localStorage.getItem('theme') === 'dark' ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

    setIsDarkMode(isDark);
  };

  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.615154595861!2d86.16426066270446!3d22.77965911349691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e4ba54d9a46d%3A0x943c1e78c8462838!2sAdharshila%20Tower!5e0!3m2!1sen!2sin!4v1746120762203!5m2!1sen!2sin";
  const fullMapUrl = isDarkMode ? `${mapUrl}&style=dark` : mapUrl;

  return (
    <div className="w-full h-[300px] rounded-xl overflow-hidden border border-white/15 bg-[#0b0f17]">
      <iframe
        src={fullMapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Maps - Adharshila Tower"
        className={isDarkMode ? 'invert-[90%] hue-rotate-180 contrast-90' : ''}
      ></iframe>
    </div>
  );
};

export default MapPlaceholder;
