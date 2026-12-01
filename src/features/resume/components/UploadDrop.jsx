import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearResume, loadSample, selectResumeStatus } from '../../../store/slices/resumeSlice'
import { useResumeUpload } from '../useResumeUpload'

export default function UploadDrop() {
  const [over, setOver] = useState(false)
  const inputRef = useRef(null)
  const upload = useResumeUpload()
  const status = useSelector(selectResumeStatus)
  const dispatch = useDispatch()

  const onDrag = on => e => {
    e.preventDefault()
    setOver(on)
  }

  return (
    <>
      <label
        className={`drop${over ? ' over' : ''}`}
        htmlFor="file"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragEnter={onDrag(true)}
        onDragOver={onDrag(true)}
        onDragLeave={onDrag(false)}
        onDrop={e => {
          onDrag(false)(e)
          upload(e.dataTransfer.files[0])
        }}
      >
        <input
          ref={inputRef}
          type="file"
          id="file"
          accept=".pdf,.docx,.txt"
          onChange={e => {
            upload(e.target.files[0])
            e.target.value = ''
          }}
        />
        <strong style={{ fontSize: 17 }}>Upload your resume</strong>
        <br />
        <span className="hint">PDF, DOCX or TXT · drag and drop or click to choose</span>
      </label>
      <div className="status" aria-live="polite" style={{ color: status.bad ? 'var(--warn)' : 'var(--muted)' }}>
        {status.text}
      </div>
      <div className="row" style={{ marginTop: 4 }}>
        <button className="btn line sm" type="button" onClick={() => dispatch(loadSample())}>Load sample</button>
        <button className="btn line sm" type="button" onClick={() => dispatch(clearResume())}>Start blank</button>
      </div>
    </>
  )
}
