import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { showToast } from '../store/slices/uiSlice'

export function useToast() {
  const dispatch = useDispatch()
  return useCallback(text => dispatch(showToast(text)), [dispatch])
}
