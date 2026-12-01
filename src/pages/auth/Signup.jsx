import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Seo from '../../components/common/Seo'
import AuthLayout from '../../features/auth/components/AuthLayout'
import { Field, FormMessage, GoogleButton, PasswordInput } from '../../features/auth/components/FormField'
import { useAuthAction } from '../../features/auth/useAuthAction'
import { EMAIL_RE, useForm } from '../../hooks/useForm'
import { loginWithGoogle, selectAuthLoading, signup } from '../../store/slices/authSlice'

const TRACKS = ['FAANG', 'Product-based companies', 'Service-based companies', 'Startups', 'Campus placements']
const strength = p => [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p), p.length >= 12].filter(Boolean).length
const LABELS = ['Too weak', 'Too weak', 'Weak', 'Okay', 'Strong', 'Very strong']

export default function Signup() {
  const loading = useSelector(selectAuthLoading)
  const { msg, run } = useAuthAction()
  const { values, register, errors, handleSubmit } = useForm({
    initialValues: { name: '', email: '', password: '', track: '', terms: false },
    validate: v => ({
      name: v.name.trim().length < 2 && 'Enter your name.',
      email: !EMAIL_RE.test(v.email.trim()) && 'Enter a valid email address.',
      password: !(v.password.length >= 8 && /\d/.test(v.password) && /[A-Z]/.test(v.password)) && 'Use 8+ characters with a number and a capital letter.',
      terms: !v.terms && 'Please accept the Terms and Privacy policy.',
    }),
  })

  const s = strength(values.password)
  const barColor = s <= 2 ? 'var(--red)' : s <= 3 ? 'var(--warn)' : 'var(--ok)'

  const onSubmit = handleSubmit(v =>
    run(signup({ name: v.name.trim(), email: v.email.trim(), password: v.password, track: v.track }), 'Account created. Redirecting…'),
  )

  return (
    <AuthLayout>
      <Seo title="Create your account" description="Create a free HireReady account to save resumes, track practised questions and get eBook updates." path="/signup" noindex />
      <form className="view" onSubmit={onSubmit} noValidate>
        <h1>Create your account</h1>
        <p className="muted">Free forever. Save resumes, track the questions you've practised and get eBook updates.</p>
        <GoogleButton disabled={loading} onClick={() => run(loginWithGoogle(), 'Signed in with Google. Redirecting…')}>Sign up with Google</GoogleButton>
        <div className="or"><span>or sign up with email</span></div>
        <Field label="Full name" error={errors.name}>
          <input autoComplete="name" {...register('name')} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </Field>
        <Field
          label="Password"
          error={errors.password}
          hint={
            <>
              <div className="meter" aria-hidden="true"><i style={{ width: s * 20 + '%', background: barColor }} /></div>
              <p className="hint" id="pw-hint">{values.password ? `${LABELS[s]} password` : 'At least 8 characters, with a number and a capital letter.'}</p>
            </>
          }
        >
          <PasswordInput autoComplete="new-password" {...register('password')} aria-describedby={errors.password ? 'password-err' : 'pw-hint'} />
        </Field>
        <div className="f">
          <label htmlFor="track">I'm preparing for <span className="hint">(optional)</span></label>
          <select {...register('track')}>
            <option value="">Choose one</option>
            {TRACKS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="check">
            <input type="checkbox" {...register('terms')} />
            <span>I agree to the <Link to="/terms">Terms</Link> and <Link to="/privacy-policy">Privacy policy</Link></span>
          </label>
          {errors.terms && <p className="err" id="terms-err">{errors.terms}</p>}
        </div>
        <button className="btn red full" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        <FormMessage msg={msg} />
        <p className="small muted center">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </AuthLayout>
  )
}
