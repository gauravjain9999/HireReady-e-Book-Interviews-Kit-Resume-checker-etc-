/* Footer pages. Placeholder text — write your own terms before going live.
   Payment gateways such as Razorpay require Privacy, Refund, Terms and Contact pages. */
import { SITE } from '../config/site'

export const POLICIES = {
  about: {
    title: 'About HireReady',
    description: 'HireReady helps software engineers prepare for FAANG, product, service-based and startup interviews.',
    body: [
      'HireReady publishes company-wise interview questions, focused interview preparation eBooks and a free ATS resume builder for software engineers.',
      'Replace this paragraph with your story: who writes the content, your experience, and why candidates should trust it.',
    ],
  },
  contact: {
    title: 'Contact us',
    description: 'Get in touch with HireReady for eBook support, bulk college pricing or partnerships.',
    body: [`Email: ${SITE.email}`, 'We reply within two working days. For order issues, include your payment ID.'],
  },
  privacy: {
    title: 'Privacy policy',
    description: 'How HireReady collects, uses and protects your data.',
    body: [
      'Resume files you upload to the ATS Resume Builder are parsed in your browser and are not sent to our servers.',
      'Write the rest of your privacy policy here: what account data you store, analytics, cookies, payment processors and how users can request deletion.',
    ],
  },
  refund: {
    title: 'Refund policy',
    description: 'Refund and cancellation terms for HireReady eBooks.',
    body: ['Write your refund terms here, for example the refund window, eligibility and how to request a refund.'],
  },
  terms: {
    title: 'Terms of use',
    description: 'Terms and conditions for using HireReady.',
    body: ['Write your terms here: licence for purchased eBooks, acceptable use, disclaimers and governing law.'],
  },
}
