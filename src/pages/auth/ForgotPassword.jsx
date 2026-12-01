import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Seo from '../../components/common/Seo'
import AuthLayout from '../../features/auth/components/AuthLayout'
import { Field, FormMessage } from '../../features/auth/components/FormField'
import { useAuthAction } from '../../features/auth/useAuthAction'
import { EMAIL_RE, useForm } from '../../hooks/useForm'
import { resetPassword, selectAuthLoading } from '../../store/slices/authSlice'

export default function ForgotPassword() {
  const loading = useSelector(selectAuthLoading)
  const { msg, run } = useAuthAction()
  const { register, errors, handleSubmit } = useForm({
    initialValues: { email: '' },
    validate: v => ({ email: !EMAIL_RE.test(v.email.trim()) && 'Enter a valid email address.' }),
  })

  const onSubmit = handleSubmit(({ email }) =>
    run(resetPassword({ email: email.trim() }), `If an account exists for ${email.trim()}, a reset link is on its way. Check your inbox and spam folder.`, { redirect: false }),
  )

  return (
    <AuthLayout tabs={false}>
      <Seo title="Reset your password" description="Reset your HireReady account password." path="/forgot-password" noindex />
      <form className="view" onSubmit={onSubmit} noValidate>
        <h1>Reset your password</h1>
        <p className="muted">Enter the email you signed up with and we'll send you a reset link.</p>
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </Field>
        <button className="btn red full" type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</button>
        <FormMessage msg={msg} />
        <p className="small center"><Link to="/login">← Back to log in</Link></p>
      </form>
    </AuthLayout>
  )
}
