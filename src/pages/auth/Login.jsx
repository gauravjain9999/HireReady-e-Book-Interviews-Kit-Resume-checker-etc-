import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Seo from '../../components/common/Seo'
import AuthLayout from '../../features/auth/components/AuthLayout'
import { Field, FormMessage, GoogleButton, PasswordInput } from '../../features/auth/components/FormField'
import { useAuthAction } from '../../features/auth/useAuthAction'
import { EMAIL_RE, useForm } from '../../hooks/useForm'
import { login, loginWithGoogle, selectAuthLoading } from '../../store/slices/authSlice'

export default function Login() {
  const loading = useSelector(selectAuthLoading)
  const { msg, run } = useAuthAction()
  const { register, errors, handleSubmit } = useForm({
    initialValues: { email: '', password: '', remember: true },
    validate: v => ({
      email: !EMAIL_RE.test(v.email.trim()) && 'Enter a valid email address.',
      password: v.password.length < 8 && 'Password must be at least 8 characters.',
    }),
  })

  const onSubmit = handleSubmit(v => run(login({ email: v.email.trim(), password: v.password, remember: v.remember }), 'Logged in. Redirecting…'))

  return (
    <AuthLayout>
      <Seo title="Log in" description="Log in to HireReady to access your purchased eBooks, saved resumes and interview prep progress." path="/login" noindex />
      <form className="view" onSubmit={onSubmit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Log in to download your eBooks and pick up your saved resumes.</p>
        <GoogleButton disabled={loading} onClick={() => run(loginWithGoogle(), 'Signed in with Google. Redirecting…')}>Continue with Google</GoogleButton>
        <div className="or"><span>or log in with email</span></div>
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </Field>
        <Field label="Password" error={errors.password} labelExtra={<Link to="/forgot-password" className="small">Forgot password?</Link>}>
          <PasswordInput autoComplete="current-password" {...register('password')} />
        </Field>
        <label className="check">
          <input type="checkbox" {...register('remember')} /> Keep me logged in
        </label>
        <button className="btn red full" type="submit" disabled={loading}>{loading ? 'Logging in…' : 'Log in'}</button>
        <FormMessage msg={msg} />
        <p className="small muted center">New here? <Link to="/signup">Create a free account</Link></p>
      </form>
    </AuthLayout>
  )
}
