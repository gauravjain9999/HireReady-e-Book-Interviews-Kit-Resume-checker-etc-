import { useCallback, useState } from 'react'

/**
 * Small controlled-form hook.
 *   const { register, handleSubmit, errors } = useForm({ initialValues, validate })
 *   <input {...register('email')} />
 * validate(values) returns { field: 'message' } for each invalid field.
 * On an invalid submit, focus moves to the first invalid field.
 */
export function useForm({ initialValues, validate = () => ({}) }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const setValue = useCallback((name, value) => {
    setValues(v => ({ ...v, [name]: value }))
    setErrors(e => (e[name] ? { ...e, [name]: undefined } : e))
  }, [])

  const register = name => ({
    id: name,
    name,
    ...(typeof initialValues[name] === 'boolean'
      ? { checked: values[name], onChange: e => setValue(name, e.target.checked) }
      : { value: values[name], onChange: e => setValue(name, e.target.value) }),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-err` : undefined,
  })

  const handleSubmit = onValid => async e => {
    e.preventDefault()
    const found = Object.fromEntries(Object.entries(validate(values)).filter(([, m]) => m))
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    setSubmitting(true)
    try {
      await onValid(values)
    } finally {
      setSubmitting(false)
    }
  }

  return { values, errors, submitting, register, setValue, handleSubmit }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
