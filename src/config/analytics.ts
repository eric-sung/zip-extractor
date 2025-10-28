// Google Analytics and AdSense Configuration
export const analyticsConfig = {
  // Google Analytics 4 (GA4) Measurement ID
  gaMeasurementId: 'G-XXXXXXXXXX', // Replace with your GA4 Measurement ID
  
  // Google AdSense Publisher ID
  adsenseClientId: 'ca-pub-XXXXXXXXXXXXXXXX', // Replace with your AdSense Client ID
  
  // Enable/disable analytics in development
  enableInDevelopment: false,
  
  // Default event parameters
  defaultEventParams: {
    app_name: 'zip-extractor',
    app_version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  },
} as const;

// Type for the analytics configuration
export type AnalyticsConfig = typeof analyticsConfig;
