import PageHead from '../components/PageHead'
import EmployerRequestForm from '../components/EmployerRequestForm'
import usePageMeta from '../hooks/usePageMeta'

const youGet = [
  'A 20-minute intake call to pin down the role, three must-haves, hours, pay range and start date.',
  'A shortlist of three to five candidates, with a delivery date agreed at intake.',
  'Every candidate marked verified, pending or flagged on identity, references, a work-sample test and remote-work readiness, with the reason.',
  'Interview scheduling, and an onboarding checklist once you choose someone.',
]

const terms = [
  ['Cost', 'Free for 30 days.'],
  ['Scope', 'One live role in remote support or back office.'],
  ['Places', 'Three employers.'],
  [
    'What we ask',
    'A 20-minute intake call, a 20-minute review call at day 30, and permission to use the results. We use your company name only if you agree.',
  ],
  [
    'After the pilot',
    'A monthly subscription for a standing pipeline of checked candidates, priced with our pilot partners. Help with compliance and onboarding is a paid add-on.',
  ],
  ['Candidates', 'They never pay us, and they contract with you directly.'],
]

const measures = [
  'Days from the intake call to the shortlist.',
  'Share of shortlisted candidates you choose to interview.',
  'Offers made and hires.',
  'Your score out of 10, and what you would change.',
]

export default function Employers() {
  usePageMeta(
    'For employers',
    'Request a shortlist of candidates whose skills, identity and references are checked before you see them. Free 30-day pilot for three employers.',
  )

  return (
    <>
      <PageHead title="Hire across borders without doing the checks yourself.">
        Tell us the role. We return a shortlist of candidates whose skills, identity
        and references are already checked.
      </PageHead>

      <section className="section section--white" aria-labelledby="get-title">
        <div className="container cols">
          <div>
            <h2 id="get-title">What you get</h2>
            <ol className="path path--compact">
              {youGet.map((item) => (
                <li key={item}><p>{item}</p></li>
              ))}
            </ol>
          </div>
          <div>
            <h2>What we measure with you</h2>
            <ul className="plain-list">
              {measures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="aside-note">
              We are pre-revenue and these are our first pilots, so we publish no
              results yet. Yours will be among the first.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="terms-title">
        <div className="container">
          <div className="section__head">
            <h2 id="terms-title">The pilot, in plain terms</h2>
          </div>
          <dl className="ledger">
            {terms.map(([label, value]) => (
              <div key={label} className="ledger__row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="request" className="section section--white" aria-labelledby="request-title">
        <div className="container cols cols--form">
          <div>
            <h2 id="request-title">Request talent</h2>
            <p className="lede">
              Tell us about one role. We reply by email to arrange the intake call.
            </p>
            <p className="aside-note">
              Your request goes to our team by email. We use it only to reply to you.
            </p>
          </div>
          <EmployerRequestForm />
        </div>
      </section>
    </>
  )
}
