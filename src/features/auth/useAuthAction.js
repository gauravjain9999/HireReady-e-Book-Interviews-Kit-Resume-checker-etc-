import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'

/* Run an auth thunk, show its result, and redirect on success.
   Redirect goes back to the page that sent the user to login, else /account. */
export function useAuthAction() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [msg, setMsg] = useState(null)
  const back = location.state?.from || '/account'

  const run = async (action, okText, { redirect = true } = {}) => {
    setMsg(null)
    try {
      await dispatch(action).unwrap()
      setMsg({ kind: 'ok', text: okText })
      if (redirect) setTimeout(() => navigate(back, { replace: true }), 600)
    } catch (err) {
      setMsg({ kind: 'bad', text: typeof err === 'string' ? err : 'Something went wrong. Please try again.' })
    }
  }

  return { msg, run }
}
