import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { site, isPreview } from '../site'
import './Forms.css'

// These field names match what the intake service expects. Do not rename them.
const EMPTY = {
  full_name: '',
  email: '',
  skills: '',
  location: '',
  work_auth: '',
  salary_expectation: '',
  years_experience: '',
  english_level: '',
  cv_link: '',
}

const AUTH_OPTIONS = [
  { value: 'citizen', label: 'Citizen or permanent resident' },
  { value: 'work_permit', label: 'Active work permit' },
  { value: 'sponsorship', label: 'Open to sponsorship' },
]

const ENGLISH_OPTIONS = [
  { value: 'A2', label: 'A2, elementary' },
  { value: 'B1', label: 'B1, intermediate' },
  { value: 'B2', label: 'B2, upper intermediate' },
  { value: 'C1', label: 'C1, advanced' },
  { value: 'C2', label: 'C2, proficient or native' },
]

export default function TalentSignupForm() {
  const [form, setForm] = useState(EMPTY)
  const [consent, setConsent] = useState(false)
  // idle | sending | received | failed | preview
  const [status, setStatus] = useState('idle')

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
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()

    if (isPreview) {
      setStatus('preview')
      return
    }

    setStatus('sending')
    // The intake service screens the profile before it answers, so it can be slow.
    // Wait longer than the service itself is allowed to take before giving up.
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 40000)

    try {
      const response = await fetch(site.talentApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error(`Intake service answered ${response.status}`)

      // The service answers with JSON. An answer that carries an error is a failure too.
      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }
      if (data && data.error) throw new Error('Intake service reported an error')
      setStatus('received')
    } catch (error) {
      // No confirmation came back. The profile may or may not have been saved,
      // so the message says exactly that. It is never shown as a success.
      console.error(error)
      setStatus('failed')
    } finally {
      clearTimeout(timer)
    }
  }

  if (status === 'received') {
    return (
      <div className="notice notice--ok" role="status" ref={noticeRef} tabIndex={-1}>
        <h3>Profile received</h3>
        <p>
          Thank you, {form.full_name}. We have your profile and will write to {form.email}.
        </p>
        <p>
          We contact you when a role fits. We do not promise a job or a date.
        </p>
      </div>
    )
  }

  if (status === 'preview') {
    return (
      <div className="notice" role="status" ref={noticeRef} tabIndex={-1}>
        <h3>This preview cannot send</h3>
        <p>
          On masaratalent.com this form sends the profile to the Masarat intake service.
          Nothing was sent from this preview.
        </p>
        <button type="button" className="text-button" onClick={() => setStatus('idle')}>
          Back to the form
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <p className="form__intro">All fields are needed. It takes about two minutes.</p>

      {status === 'failed' && (
        <div className="notice notice--error" role="alert" ref={noticeRef} tabIndex={-1}>
          <h3>We could not confirm your profile was saved</h3>
          <p>
            Our service did not confirm it. Check your connection and send the form
            again. If it keeps happening, email your CV to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      )}

      <div className="form__grid">
        <label className="field field--full" htmlFor="talent-name">
          <span className="field__label">Full name</span>
          <input id="talent-name" name="full_name" type="text" autoComplete="name" value={form.full_name} onChange={onChange} required />
        </label>

        <label className="field field--full" htmlFor="talent-email">
          <span className="field__label">Email address</span>
          <input id="talent-email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
          <span className="field__hint">We write to you here when a role fits.</span>
        </label>

        <label className="field field--full" htmlFor="talent-skills">
          <span className="field__label">Skills and tools</span>
          <textarea id="talent-skills" name="skills" rows={4} value={form.skills} onChange={onChange} required />
          <span className="field__hint">
            Separate them with commas. For example: customer support, Zendesk, Excel, bookkeeping.
          </span>
        </label>

        <label className="field" htmlFor="talent-location">
          <span className="field__label">Country you live in</span>
          <input id="talent-location" name="location" type="text" autoComplete="country-name" value={form.location} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="talent-years">
          <span className="field__label">Years of work experience</span>
          <input id="talent-years" name="years_experience" type="number" inputMode="numeric" min="0" max="50" value={form.years_experience} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="talent-auth">
          <span className="field__label">Right to work where you live</span>
          <select id="talent-auth" name="work_auth" value={form.work_auth} onChange={onChange} required>
            <option value="">Choose one</option>
            {AUTH_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <label className="field" htmlFor="talent-english">
          <span className="field__label">English level</span>
          <select id="talent-english" name="english_level" value={form.english_level} onChange={onChange} required>
            <option value="">Choose one</option>
            {ENGLISH_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <label className="field" htmlFor="talent-salary">
          <span className="field__label">Expected pay, US dollars a month</span>
          <input id="talent-salary" name="salary_expectation" type="number" inputMode="numeric" min="0" value={form.salary_expectation} onChange={onChange} required />
        </label>

        <label className="field" htmlFor="talent-cv">
          <span className="field__label">Link to your CV</span>
          <input id="talent-cv" name="cv_link" type="url" inputMode="url" autoCapitalize="none" value={form.cv_link} onChange={onChange} required />
          <span className="field__hint">
            A Google Drive link or your LinkedIn profile, starting with https://
          </span>
        </label>
      </div>

      <label className="check" htmlFor="talent-consent">
        <input id="talent-consent" type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />
        <span>
          I agree that Masarat Talent may store and use these details to match me
          with job opportunities, including on servers outside my country. I have
          read the <Link to="/privacy">privacy notice</Link>.
        </span>
      </label>

      <button type="submit" className="plate plate--blue plate--wide" disabled={status === 'sending'}>
        <span className="plate__mark"><Arrow size={16} /></span>
        <span className="plate__text">
          {status === 'sending' ? 'Sending your profile' : 'Send my profile'}
        </span>
      </button>

      {status === 'sending' && (
        <p className="form__wait" role="status">
          This can take up to 30 seconds. Keep this page open.
        </p>
      )}
    </form>
  )
}
