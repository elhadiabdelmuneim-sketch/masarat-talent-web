import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import usePageMeta from '../hooks/usePageMeta'
import { site } from '../site'
import './Contact.css'

const faqs = [
  {
    q: 'Is Masarat Talent free for job seekers?',
    a: 'Yes. Job seekers never pay Masarat Talent, at any stage. Employers pay for the service.',
  },
  {
    q: 'What does it cost employers?',
    a: 'The pilot is free for 30 days. After that, employers pay a monthly subscription, and we are setting the price with our pilot partners.',
  },
  {
    q: 'Which roles do you cover?',
    a: 'Our first pilots cover remote support and back-office roles. Tell us about other roles and we will say honestly whether we can help.',
  },
  {
    q: 'How do you check employers?',
    a: 'A person checks every employer before they see a candidate. We speak to them first and confirm the role, the hours and the pay range.',
  },
  {
    q: 'Do you support candidates with displacement or documentation problems?',
    a: 'Yes. That is where Masarat Talent started. We look for remote work arrangements that do not need you to relocate or go through a complex visa process.',
  },
  {
    q: 'How long does a placement take?',
    a: 'We do not promise a timeline yet. Our first employer pilots are open now, and we will publish real figures once they finish.',
  },
]

export default function Contact() {
  usePageMeta(
    'Contact',
    'Contact Masarat Talent in Kigali, Rwanda. Employers, job seekers and partner organisations can write to hello@masaratalent.com.',
  )

  return (
    <>
      <PageHead title="Let’s build the bridge together.">
        Employers, job seekers and partner organisations: write to us.
      </PageHead>

      <section className="section section--white">
        <div className="container cols">
          <div>
            <h2>Reach us directly</h2>
            <dl className="ledger ledger--narrow">
              <div className="ledger__row">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div className="ledger__row">
                <dt>LinkedIn</dt>
                <dd>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    Masarat Talent company page
                  </a>
                  <br />
                  <a href={site.founderLinkedin} target="_blank" rel="noopener noreferrer">
                    Abdelmoneim Nooh, founder
                  </a>
                </dd>
              </div>
              <div className="ledger__row">
                <dt>Office</dt>
                <dd>
                  {site.city}
                  <br />
                  {site.legalName}, company registration{' '}
                  <span className="nowrap">{site.registration}</span>
                </dd>
              </div>
            </dl>

            <div className="partner">
              <h3>Partnerships</h3>
              <p>
                We welcome partnerships with remote staffing platforms, diaspora and
                refugee-serving organisations, development agencies and employers
                that hire across borders.
              </p>
              <p>
                Write to <a href={`mailto:${site.email}`}>{site.email}</a> with a line
                about your organisation.
              </p>
            </div>
          </div>

          <div>
            <h2>Common questions</h2>
            <div className="faq">
              {faqs.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <p className="aside-note">
              For how we handle personal data, read the{' '}
              <Link to="/privacy">privacy notice</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
