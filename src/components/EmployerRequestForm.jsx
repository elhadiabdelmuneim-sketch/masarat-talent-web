import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { site, isPreview } from '../site'
import './Forms.css'

const EMPTY = {
  company: '',
  name: '',
  email: '',
  country: '',
  role: '',
  mustHaves: '',
  startDate: '',
  hours: '',
  pay: '',
  notes: '',
  consent: false,
}

function buildText(form) {
  const line = (label, value) => `${label}: ${value.trim() || 'Not given'}`
  return [
    'Talent request from the Masarat Talent website',
    '',
    line('Company', form.company),
    line('Contact name', form.name),
    line('Work email', form.email),
    line('Country', form.country),
    line('Role', form.role),
    line('Three must-haves', form.mustHaves),
    line('Start date', form.startDate),
    line('Working hours and time zone', form.hours),
    line('Monthly pay range', form.pay),
    line('Notes', form.notes),
  ].join('\n')
}

export default function EmployerRequestForm() {
  const [form, setForm] = useState(EMPTY)
  // idle | sending | sent | ready | failed
  const [status, setStatus] = useState('idle')
  // idle | done | blocked
  const [copyState, setCopyState] = useState('idle')

  // After sending, bring the result into view. On a phone the form is long,
  // so the message would otherwise appear off screen.
  const noticeRef = useRef(null)
  useEffect(() => {
    if (status === 'idle' || status === 'sending') return
    const node = noticeRef.current
    if (!node) return
    node.focus({ preventScroll: true })
    node.scrollIntoView({ block: 'start' })
  }, [status])

  const onChange = (event) => {
    const { name, type, checked, value } = event.target
    setForm((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
  }

  const text = buildText(form)
  const subject = `Talent request: ${form.role} (${form.company})`
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`

  const onSubmit = async (event) => {
    event.preventDefault()
    setCopyState('idle')

    if (site.employerApiUrl && !isPreview) {
      setStatus('sending')
      try {
        const response = await fetch(site.employerApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, source: 'website' }),
        })
        if (!response.ok) throw new Error(`Request service answered ${response.status}`)
        setStatus('sent')
      } catch (error) {
        console.error(error)
        setStatus('failed')
      }
      return
    }

    // No request service is set up, so the request goes by email.
    setStatus('ready')
  }

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyState('done')
    } catch (error) {
      // Some browsers do not allow copying. Say so and point to the text itself.
      console.error(error)
      setCopyState('blocked')
    }
  }

  if (status === 'sent') {
    return (
      <div className="notice notice--ok" role="status" ref={noticeRef} tabIndex={-1}>
        <h3>Request received</h3>
        <p>
          We will reply to {form.email} to arrange a 20-minute intake call.
        </p>
        <button
          type="button"
          className="btn btn--line"
          onClick={() => {
            setForm(EMPTY)
            setStatus('idle')
          }}
        >
          Send another request
        </button>
      </div>
    )
  }

  if (status === 'ready' || status === 'failed') {
    return (
      <div
        className={status === 'failed' ? 'notice notice--error' : 'notice'}
        role="status"
        ref={noticeRef}
        tabIndex={-1}
      >
        <h3>
          {status === 'failed'
            ? 'We could not send your request'
            : 'Your request is ready to send'}
        </h3>
        <p>
          {status === 'failed'
            ? 'Our request service did not confirm your request. Send it by email instead.'
            : 'Nothing has been sent yet. Send it by email in one of two ways.'}
        </p>
        <div className="notice__actions">
          <a className="plate plate--blue" href={mailto}>
            <span className="plate__mark"><Arrow size={16} /></span>
            <span className="plate__text">Open it in my email app</span>
          </a>
          <button type="button" className="btn btn--line" onClick={copyText}>
            {copyState === 'done' ? 'Copied' : 'Copy the request'}
          </button>
        </div>
        {copyState === 'blocked' && (
          <p role="alert">
            Copying is not allowed in this browser. Select the text under “Your request” and copy it.
          </p>
        )}
        <p>
          If your email app does not open, copy the request and send it to{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <label className="field" htmlFor="employer-request-text">
          <span className="field__label">Your request</span>
          <textarea id="employer-request-text" readOnly rows={12} value={text} />
        </label>
        <button type="button" className="text-button" onClick={() => setStatus('idle')}>
          Change my answers
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <p className="form__intro">All fields are needed unless marked optional.</p>

      <div className="form__grid">
        <label className="field" htmlFor="employer-company">
          <span className="field__label">Company</span>
          <input id="employer-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="employer-name">
          <span className="field__label">Your name</span>
          <input id="employer-name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="employer-email">
          <span className="field__label">Work email</span>
          <input id="employer-email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="employer-country">
          <span className="field__label">Country</span>
          <input id="employer-country" name="country" type="text" autoComplete="country-name" value={form.country} onChange={onChange} required />
        </label>

        <label className="field field--full" htmlFor="employer-role">
          <span className="field__label">Role you need to fill</span>
          <input id="employer-role" name="role" type="text" value={form.role} onChange={onChange} required />
          <span className="field__hint">For example: customer support specialist.</span>
        </label>

        <label className="field field--full" htmlFor="employer-must-haves">
          <span className="field__label">Three must-haves</span>
          <textarea id="employer-must-haves" name="mustHaves" rows={3} value={form.mustHaves} onChange={onChange} required />
          <span className="field__hint">The three things a candidate must have to be worth interviewing.</span>
        </label>

        <label className="field" htmlFor="employer-start">
          <span className="field__label">Start date</span>
          <input id="employer-start" name="startDate" type="text" value={form.startDate} onChange={onChange} required />
          <span className="field__hint">For example: 1 March 2027.</span>
        </label>

        <label className="field" htmlFor="employer-hours">
          <span className="field__label">Working hours and time zone</span>
          <input id="employer-hours" name="hours" type="text" value={form.hours} onChange={onChange} required />
          <span className="field__hint">For example: 9 to 5, Nairobi time.</span>
        </label>

        <label className="field" htmlFor="employer-pay">
          <span className="field__label">Monthly pay range (optional)</span>
          <input id="employer-pay" name="pay" type="text" value={form.pay} onChange={onChange} />
          <span className="field__hint">For example: US$600 to 900.</span>
        </label>

        <label className="field field--full" htmlFor="employer-notes">
          <span className="field__label">Anything else we should know (optional)</span>
          <textarea id="employer-notes" name="notes" rows={3} value={form.notes} onChange={onChange} />
        </label>
      </div>

      <label className="check" htmlFor="employer-consent">
        <input id="employer-consent" name="consent" type="checkbox" checked={form.consent} onChange={onChange} required />
        <span>
          I agree that Masarat Talent may use these details to reply to my request.
          I have read the <Link to="/privacy">privacy notice</Link>.
        </span>
      </label>

      <button type="submit" className="plate plate--blue plate--wide" disabled={status === 'sending'}>
        <span className="plate__mark"><Arrow size={16} /></span>
        <span className="plate__text">
          {status === 'sending' ? 'Sending your request' : 'Prepare my request'}
        </span>
      </button>
    </form>
  )
}
