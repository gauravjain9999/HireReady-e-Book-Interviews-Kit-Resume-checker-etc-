import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { hideToast, selectToast } from '../../store/slices/uiSlice'

export default function Toast() {
  const toast = useSelector(selectToast)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => dispatch(hideToast()), 2400)
    return () => clearTimeout(t)
  }, [toast, dispatch])

  return (
    <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
      {toast?.text}
    </div>
  )
}
