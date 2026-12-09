import { defineConsentConfig, offline } from 'c15t/next'
import { gtag } from '@c15t/integrations/google-tag'

// Temporary (WG-325): offline() keeps the visitor's choice in the browser
// (localStorage + first-party cookie) and makes no calls to Inth.
export default defineConsentConfig({
  mode: offline(),
  options: {
    consentCategories: ['necessary', 'measurement', 'marketing'],
  },
  scripts: [
    gtag({
      id: 'G-JZ6XXWL0JZ',
      category: 'measurement',
      // Send nothing to Google until the visitor allows measurement.
      loadMode: 'after-consent',
    }),
  ],
})
