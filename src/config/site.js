/* Site-wide settings. Change these once and every page, meta tag and schema updates. */
export const SITE = {
  name: 'HireReady',
  url: 'https://www.yourdomain.com', // no trailing slash
  email: 'codewithgaurav.in@gmail.com',
  currency: '₹',
  currencyCode: 'INR',
  locale: 'en_IN',
  language: 'en-IN',
  ogImage: '/og-image.png', // add a 1200×630 image to /public
  social: [
    'https://www.linkedin.com/company/yourpage',
    'https://www.youtube.com/@yourchannel',
    'https://www.instagram.com/yourhandle',
  ],
}

export const absoluteUrl = (path = '/') => SITE.url + (path.startsWith('/') ? path : '/' + path)
