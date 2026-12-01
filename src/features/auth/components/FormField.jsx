import { useState } from 'react'

/* Label + input + inline error, wired to useForm's register(). */
export function Field({ label, error, hint, labelExtra, children }) {
  return (
    <div className="f">
      {labelExtra ? (
        <div className="lab-row">
          <label htmlFor={children.props.id}>{label}</label>
          {labelExtra}
        </div>
      ) : (
        <label htmlFor={children.props.id}>{label}</label>
      )}
      {children}
      {hint}
      {error && <p className="err" id={`${children.props.id}-err`}>{error}</p>}
    </div>
  )
}

export function PasswordInput(props) {
  const [show, setShow] = useState(false)
  return (
    <div className="pw">
      <input {...props} type={show ? 'text' : 'password'} />
      <button type="button" className="eye" aria-pressed={show} aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(s => !s)}>
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}

export function FormMessage({ msg }) {
  return (
    <div className={`msg${msg ? ' ' + msg.kind : ''}`} role="status" aria-live="polite">
      {msg?.text}
    </div>
  )
}

export function GoogleButton({ children, onClick, disabled }) {
  return (
    <button type="button" className="btn social" onClick={onClick} disabled={disabled}>
      <span className="g" aria-hidden="true">G</span>
      {children}
    </button>
  )
}
