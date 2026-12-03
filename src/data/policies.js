/* Footer pages. Each body item is a paragraph (string), a section heading ({ h }) or a bullet list ({ list }).
   Payment gateways such as Razorpay require Privacy, Terms and Contact pages.
   Review these with your own details (business name, address, governing city) before going live. */
import { SITE } from '../config/site'

const UPDATED = '3 December 2026'

export const POLICIES = {
  about: {
    title: 'About HireReady',
    description: 'HireReady helps software engineers prepare for FAANG, product, service-based and startup interviews.',
    body: [
      `${SITE.name} is an interview preparation platform for software engineers in India. We help students, freshers and working professionals get ready for product companies, FAANG, service-based companies and startups, with practical material instead of endless theory.`,
      { h: 'What we offer' },
      {
        list: [
          'Company-wise interview questions: a free question bank organised by company, role and topic, based on commonly reported interview patterns.',
          'Interview preparation eBooks: focused guides on DSA, system design, service-based placements, behavioural rounds and ATS-friendly resumes. Free samples are available for every title, and full editions are delivered by email after payment.',
          'Free ATS Resume Builder: upload your resume, get an ATS score, match it against a job description and download a clean, parser-friendly version. Your resume is processed entirely in your browser.',
        ],
      },
      { h: 'Our approach' },
      {
        list: [
          'Practical: every guide focuses on the patterns, questions and answers that come up in real interviews.',
          'Honest: free samples let you judge the content before you pay for anything.',
          'Private by design: tools like the resume builder run on your own device, so your data stays with you.',
        ],
      },
      { h: 'Get in touch' },
      `Questions, feedback or college partnerships? Write to us at ${SITE.email}. We read every message.`,
    ],
  },

  contact: {
    title: 'Contact us',
    description: 'Get in touch with HireReady for eBook support, bulk college pricing or partnerships.',
    body: [
      "We're happy to help with eBook orders, website issues, college and bulk pricing, or partnerships.",
      { h: 'Email' },
      `${SITE.email}`,
      'We reply within two working days (Monday to Friday, excluding public holidays).',
      { h: 'Order and delivery support' },
      'If you have paid for an eBook and have not received it by email within 30 minutes, please check your spam or promotions folder first. If it is not there, email us with:',
      {
        list: [
          'The email address you used on the payment page',
          'Your Razorpay Payment ID (it starts with "pay_" and is in your payment receipt)',
          'The name of the eBook you purchased',
        ],
      },
      'We will verify your payment and send the eBook again.',
      { h: 'Colleges and bulk orders' },
      'For student or training-batch pricing, email us with your institution name and the number of students.',
    ],
  },

  privacy: {
    title: 'Privacy policy',
    description: 'How HireReady collects, uses and protects your data.',
    body: [
      `Last updated: ${UPDATED}`,
      `This privacy policy explains what information ${SITE.name} ("we", "us") collects when you use ${SITE.url} (the "Website"), how we use it and the choices you have. By using the Website you agree to this policy.`,
      { h: '1. Information you give us' },
      {
        list: [
          'Account details: your name and email address when you create an account or log in.',
          'Purchase details: when you buy an eBook, the payment page collects your name, email address and phone number. We receive your email address, the amount paid and the payment ID so we can deliver your eBook.',
          'Messages: anything you send us by email, such as support requests.',
        ],
      },
      { h: '2. Information that stays on your device' },
      {
        list: [
          'Resumes: files you upload to the ATS Resume Builder are read and scored entirely in your browser. They are never uploaded to our servers.',
          'Resume drafts, practised questions and login sessions are saved in your browser\'s local storage so your work is still there next time. You can remove them at any time by logging out or clearing your browser data.',
        ],
      },
      { h: '3. Payments' },
      'Payments are processed by Razorpay Software Private Limited. Your card, UPI, net banking and wallet details are entered on Razorpay\'s secure payment page and are never seen or stored by us. Razorpay\'s use of your information is governed by its own privacy policy.',
      { h: '4. How we use your information' },
      {
        list: [
          'To deliver the eBooks you purchase and send you the related emails',
          'To provide your account and the features of the Website',
          'To answer your questions and provide support',
          'To prevent fraud and meet our legal, tax and accounting obligations',
        ],
      },
      'We do not sell, rent or trade your personal information, and we do not send you marketing emails unless you choose to receive them.',
      { h: '5. Service providers' },
      'We share only the information needed with trusted providers who help us run the Website:',
      {
        list: [
          'Razorpay: payment processing',
          'Resend: sending purchase and delivery emails',
          'Vercel: website hosting',
        ],
      },
      { h: '6. Cookies' },
      'The Website does not use advertising or tracking cookies. We use your browser\'s local storage only for the features described in section 2.',
      { h: '7. Data retention' },
      'We keep purchase records for as long as required by Indian tax and accounting laws. Other personal information is kept only as long as it is needed for the purposes above, or until you ask us to delete it.',
      { h: '8. Your rights' },
      `You can ask us to access, correct or delete your personal information, or withdraw your consent, by emailing ${SITE.email}. We will respond within 30 days. Some purchase records may need to be kept to meet legal requirements.`,
      { h: '9. Security' },
      'We use reasonable technical and organisational safeguards to protect your information. No method of transmission or storage over the internet is completely secure, but we work to protect your data and limit what we collect.',
      { h: '10. Children' },
      'The Website is intended for students and professionals aged 18 or over. If you are under 18, please use the Website with the consent and supervision of a parent or guardian.',
      { h: '11. Changes to this policy' },
      'We may update this policy from time to time. The "Last updated" date at the top shows when it was last changed. Continuing to use the Website after a change means you accept the updated policy.',
      { h: '12. Contact' },
      `For any privacy questions or requests, email ${SITE.email}.`,
    ],
  },

  terms: {
    title: 'Terms of use',
    description: 'Terms and conditions for using HireReady.',
    body: [
      `Last updated: ${UPDATED}`,
      `These terms of use ("Terms") govern your use of ${SITE.url} (the "Website") and the eBooks, tools and content offered by ${SITE.name} ("we", "us"). By using the Website or buying an eBook, you agree to these Terms. If you do not agree, please do not use the Website.`,
      { h: '1. Eligibility' },
      'You must be at least 18 years old, or use the Website with the consent of a parent or guardian, and be able to enter into a binding agreement under Indian law.',
      { h: '2. Your account' },
      'You are responsible for keeping your login details confidential and for all activity under your account. Please provide accurate information and let us know straight away if you suspect unauthorised use.',
      { h: '3. eBooks, payments and delivery' },
      {
        list: [
          'Free samples are available to read and download without payment.',
          'Prices are shown in Indian Rupees (INR) and include applicable taxes unless stated otherwise.',
          'Payments are processed securely by Razorpay. We do not store your card, UPI or bank details.',
          'After a successful payment, the full edition PDF is sent to the email address you entered on the payment page. If it has not arrived within 30 minutes, check your spam folder and then contact us with your Payment ID.',
          'Because eBooks are digital products delivered immediately, purchases are generally non-refundable. If your eBook was not delivered, the file is damaged, or you were charged more than once for the same order, contact us within 7 days of payment and we will resend the eBook or refund the extra or failed payment.',
        ],
      },
      { h: '4. Licence to use eBooks' },
      'When you buy an eBook, you receive a personal, non-exclusive, non-transferable licence to read it on your own devices. You may not:',
      {
        list: [
          'Share, resell, upload, publish or distribute the eBook or any part of it',
          'Remove copyright notices or claim the content as your own',
          'Use the content to create competing products or courses',
        ],
      },
      'We may suspend access or take legal action if eBooks are shared or redistributed without permission.',
      { h: '5. Intellectual property' },
      `All content on the Website, including eBooks, text, questions, designs and logos, is owned by ${SITE.name} or used with permission, and is protected by copyright and other laws. Company names and trademarks mentioned on the Website belong to their respective owners; ${SITE.name} is not affiliated with or endorsed by them.`,
      { h: '6. Acceptable use' },
      'You agree not to misuse the Website. This includes attempting to break its security, copying content in bulk, using automated tools to scrape it, uploading harmful code, or using it for anything unlawful.',
      { h: '7. No guarantee of results' },
      'Our eBooks, interview questions and the ATS Resume Builder are for preparation and educational purposes. Interview questions are based on commonly reported patterns and may not match any actual interview. ATS scores are estimates. We do not guarantee interviews, job offers or any particular outcome.',
      { h: '8. Limitation of liability' },
      'The Website and its content are provided "as is". To the maximum extent permitted by law, we are not liable for any indirect or consequential loss arising from your use of the Website. Our total liability for any claim relating to a purchase is limited to the amount you paid for that purchase.',
      { h: '9. Changes' },
      'We may update these Terms, our prices or the Website at any time. The "Last updated" date at the top shows when the Terms last changed. Continuing to use the Website after a change means you accept the updated Terms.',
      { h: '10. Governing law' },
      'These Terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts in India.',
      { h: '11. Contact' },
      `Questions about these Terms? Email ${SITE.email}.`,
    ],
  },

  refund: {
    title: 'Refund policy',
    description: 'Refund and cancellation terms for HireReady eBooks.',
    body: [
      'Because eBooks are digital products delivered immediately, purchases are generally non-refundable.',
      `If your eBook was not delivered, the file is damaged, or you were charged more than once for the same order, email ${SITE.email} within 7 days of payment with your Razorpay Payment ID. We will resend the eBook or refund the extra or failed payment to your original payment method within 5–7 working days.`,
    ],
  },
}
