// Facts and settings used across the site. Change them here, in one place.
export const site = {
  name: 'Masarat Talent',
  legalName: 'Masarat Talent Limited',
  email: 'hello@masaratalent.com',
  linkedin: 'https://www.linkedin.com/company/masarat-talent/',
  founder: 'Abdelmoneim Nooh',
  founderLinkedin: 'https://www.linkedin.com/in/engrabdelmoneim',
  city: 'Kigali, Rwanda',
  // The same place in the form search engines read (see structuredData.js).
  locality: 'Kigali',
  countryCode: 'RW',
  registration: 'REG-2026-757135',

  // Talent sign-ups go to the existing AWS intake service.
  talentApiUrl:
    import.meta.env.VITE_TALENT_API_URL ||
    'https://88fovdccta.execute-api.us-east-1.amazonaws.com/intake',

  // Optional. When set, employer requests are posted here as JSON.
  // When empty, the form prepares an email to site.email instead.
  employerApiUrl: import.meta.env.VITE_EMPLOYER_API_URL || '',
}

// True only for the private preview build. Forms do not send from a preview.
export const isPreview = import.meta.env.VITE_PREVIEW === '1'
