'use client';

import { analyticsConfig } from '@/config/analytics';

// Get configuration values
const { 
  gaMeasurementId: GA_MEASUREMENT_ID, 
  adsenseClientId: ADSENSE_CLIENT_ID,
  enableInDevelopment,
  defaultEventParams 
} = analyticsConfig;

// Skip initialization in development if disabled
const isDevelopment = process.env.NODE_ENV === 'development';
const shouldEnableAnalytics = !isDevelopment || (isDevelopment && enableInDevelopment);

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: Record<string, any>[];
    adsbygoogle: any[];
  }
}

// Initialize Google Analytics
export const initGA = () => {
  if (!shouldEnableAnalytics) {
    console.log('Google Analytics is disabled in development mode');
    return;
  }

  if (typeof window !== 'undefined' && !window.gtag) {
    // Load Google Analytics script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // Initialize data layer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };

    // Configure gtag
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: window.location.pathname,
      send_page_view: true,
    });
  }
};

// Track page view
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track events
export const trackEvent = (action: string, params: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, params);
  }
};

// Initialize Google AdSense
export const initAdSense = () => {
  if (!shouldEnableAnalytics) {
    console.log('Google AdSense is disabled in development mode');
    return;
  }

  if (typeof window !== 'undefined' && ADSENSE_CLIENT_ID) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);

    // Initialize adsbygoogle
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
};
