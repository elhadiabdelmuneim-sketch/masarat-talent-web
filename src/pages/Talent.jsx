import PageHead from '../components/PageHead'
import TalentSignupForm from '../components/TalentSignupForm'
import usePageMeta from '../hooks/usePageMeta'

const steps = [
  {
    title: 'Tell us about your work',
    text: 'Your skills, experience, English level and a link to your CV.',
  },
  {
    title: 'We screen your profile',
    text: 'Our AI pipeline screens it against open roles, and a person reviews the result.',
  },
  {
    title: 'We check when a role fits',
    text: 'Your identity, your references and a short work sample. We ask you first.',
  },
  {
    title: 'We introduce you',
    text: 'You see the role and the employer, and you decide whether to go ahead.',
  },
]

const expectations = [
  [
    'Roles',
    'Our first pilots are remote support and back-office roles. Other skills are welcome, and we will write to you when a matching role comes in.',
  ],
  [
    'Cost',
    'Nothing. Job seekers never pay Masarat Talent, at any stage. Employers pay for the service.',
  ],
  [
    'Promises',
    'We do not promise a job or a date. We tell you where your profile stands.',
  ],
  [
    'Your data',
    'We use it only to match you with roles, and an employer sees it only when you agree to be put forward.',
  ],
]

export default function Talent() {
  usePageMeta(
    'For job seekers',
    'Join the Masarat Talent pool. We check your skills and credentials once and put you forward to employers in other countries. Job seekers never pay.',
  )

  return (
    <>
      <PageHead title="Join the talent pool. It is free.">
        We check your skills and credentials once, then put you forward for roles with
        employers in other countries.
      </PageHead>

      <section className="section section--white" aria-labelledby="talent-how-title">
        <div className="container cols">
          <div>
            <h2 id="talent-how-title">How it works for you</h2>
            <ol className="path path--compact">
              {steps.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>What to expect</h2>
            <dl className="ledger ledger--narrow">
              {expectations.map(([label, value]) => (
                <div key={label} className="ledger__row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="sign-up" className="section" aria-labelledby="signup-title">
        <div className="container cols cols--form">
          <div>
            <h2 id="signup-title">Send us your profile</h2>
            <p className="lede">
              One form. We write to you when a role fits.
            </p>
            <p className="aside-note">
              Your profile goes to our intake service, which runs on Amazon Web
              Services in the United States.
            </p>
          </div>
          <TalentSignupForm />
        </div>
      </section>
    </>
  )
}
