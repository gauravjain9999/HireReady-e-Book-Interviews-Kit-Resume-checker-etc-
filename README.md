# HireReady — React + Redux

Interview questions by company, an eBook store and an ATS resume builder.
Stack: React 19, Vite, React Router 7, Redux Toolkit, pdf.js + mammoth (resume parsing in the browser).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ + sitemap.xml + robots.txt
npm run preview  # serve the production build
npm run lint
```

## Folder structure

```
src/
  main.jsx, App.jsx          Entry: Redux <Provider> + <BrowserRouter>
  config/site.js             Site name, domain, currency, social links (edit first)
  data/                      All content: books, companies, questions, FAQs, policy pages
  store/                     Redux Toolkit store
    slices/authSlice.js        user + async thunks (login, signup, reset, google, logout)
    slices/questionsSlice.js   filters, practice tracker, memoised selectors
    slices/resumeSlice.js      resume form fields (auto-saved to localStorage)
    slices/uiSlice.js          toast
  services/authService.js    The one place that talks to an auth provider (demo mode by default)
  hooks/                     useForm (validation), useToast
  routes/                    AppRoutes (lazy-loaded pages), ProtectedRoute, nav links
  components/
    layout/                  Header, Footer, MainLayout, CtaBand
    common/                  Seo, Breadcrumbs, Faq, Toast, ScrollToTop
    books/                   BookCover, BookCard, BookGrid
  features/
    questions/components/    CategoryChips, CompanyGrid, QuestionFilters, QuestionList
    resume/lib/              extractText, parseResume, model, scoreResume, sample
    resume/components/       UploadDrop, ResumeForm, ScoreCard, ResumePreview, ExportBar
    auth/                    AuthLayout, form fields, useAuthAction
  pages/                     Home, InterviewQuestions, Ebooks, ResumeBuilder, Account,
                             InfoPage, NotFound, auth/{Login,Signup,ForgotPassword}
  utils/                     storage, schema.org builders
  styles/global.css
scripts/generate-sitemap.mjs Builds sitemap.xml from the data after each build
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/interview-questions`, `/interview-questions/:slug` | All, a category (`faang`, `product`, `service`, `startup`) or a company (`google`, `tcs`…). Each has its own title, description and schema. |
| `/ebooks` | Store (Product schema generated from `data/books.js`) |
| `/resume-builder` | ATS resume builder |
| `/login`, `/signup`, `/forgot-password` | Auth (noindex) |
| `/account` | Protected: practice progress, library |
| `/about`, `/contact`, `/privacy-policy`, `/refund-policy`, `/terms` | Footer pages |

## Before going live

1. **Domain**: set `url` in `src/config/site.js` and the og:image URL in `index.html`.
2. **Payments**: replace each `buyUrl` in `src/data/books.js` with your Razorpay / Instamojo / Gumroad link.
3. **Auth**: set `DEMO_MODE = false` in `src/services/authService.js` and plug in Firebase, Supabase or your API (example in the file). Demo mode does not check passwords.
4. **Content**: replace sample questions, books and the policy text in `src/data/`.
5. **Images**: add `public/og-image.png` (1200×630), `public/logo.png` and `public/covers/<book-id>.png`.
6. **Hosting**: SPA fallback is included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).
   Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## SEO notes

Each page renders its own `<title>`, description, canonical, Open Graph, Twitter and JSON-LD tags through `<Seo>`
(React 19 hoists them into `<head>`). Google renders JavaScript, so this is indexed. Link-preview bots (WhatsApp,
LinkedIn) don't run JS and see the defaults in `index.html`. For per-page previews and the fastest indexing, add
build-time prerendering later (for example `vite-react-ssg`, or move to Next.js).
