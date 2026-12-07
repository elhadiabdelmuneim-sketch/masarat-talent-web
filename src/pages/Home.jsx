import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import Chip from '../components/Chip'
import usePageMeta from '../hooks/usePageMeta'
import './Home.css'

// Sample rows for the example shortlist in the hero. These are not real people.
const exampleShortlist = [
  {
    name: 'Candidate A',
    status: 'verified',
    reason: 'Identity, two references and the work sample are all checked.',
  },
  {
    name: 'Candidate B',
    status: 'pending',
    reason: 'The second referee has not replied yet.',
  },
  {
    name: 'Candidate C',
    status: 'flagged',
    reason: 'The certificate date differs from the issuing register. A person is reviewing it.',
  },
]

const steps = [
  {
    title: 'The employer shares the role',
    text: 'The role, three must-haves, working hours, pay range and start date.',
  },
  {
    title: 'AI screens and ranks',
    text: 'Our pipeline screens the talent pool against the role and ranks the closest matches.',
  },
  {
    title: 'Checks, then a person reviews',
    text: 'Identity, references, a work-sample test and remote-work readiness. A person reviews every shortlist.',
  },
  {
    title: 'The shortlist arrives',
    text: 'Three to five candidates, each marked verified, pending or flagged, with the reason.',
  },
  {
    title: 'Interviews and onboarding',
    text: 'We schedule the interviews and give the employer an onboarding checklist.',
  },
]

const facts = [
  ['Company', 'Masarat Talent Limited, registered in Kigali, Rwanda, in March 2026.'],
  [
    'Programmes',
    'Selected for the Tony Elumelu Foundation Entrepreneurship Programme 2026. Completed the Online Sprint of AltaLab Fall 2026, the founder programme of AltaIR Capital.',
  ],
  ['Talent pool', '25+ verified candidates.'],
  ['Technology', 'An AI screening and matching pipeline running on Amazon Web Services.'],
  ['Stage', 'Pre-revenue. Our first employer pilots are open now.'],
]

export default function Home() {
  usePageMeta(
    '',
    'Masarat Talent is an AI-powered cross-border recruitment and talent mobility platform connecting employers with job seekers across emerging markets.',
  )

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <h1>We connect employers with job seekers across emerging markets.</h1>
            <p className="hero__lede">
              Masarat Talent is an AI-powered cross-border recruitment and talent
              mobility platform. Employers get a shortlist of candidates whose skills
              and credentials are checked before they see it. Job seekers never pay.
            </p>
            <div className="signs">
              <Link to="/employers#request" className="sign">
                <span className="sign__mark"><Arrow size={20} /></span>
                <span>
                  <span className="sign__small">Employers</span>
                  <span className="sign__big">Request talent</span>
                </span>
              </Link>
              <Link to="/talent#sign-up" className="sign sign--line">
                <span className="sign__mark"><Arrow size={20} /></span>
                <span>
                  <span className="sign__small">Job seekers</span>
                  <span className="sign__big">Join the talent pool</span>
                </span>
              </Link>
            </div>
          </div>

          <figure className="board" aria-labelledby="board-title">
            <div className="board__head">
              <figcaption id="board-title" className="board__title">Example shortlist</figcaption>
              <span className="board__tag">Sample data</span>
            </div>
            <p className="board__role">Customer support specialist, remote</p>
            <ul className="board__rows">
              {exampleShortlist.map(({ name, status, reason }) => (
                <li key={name} className="board__row">
                  <span className="board__name">{name}</span>
                  <Chip status={status} />
                  <span className="board__reason">{reason}</span>
                </li>
              ))}
            </ul>
            <p className="board__foot">
              Every status comes with its reason, and a person reviews every shortlist.
            </p>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section__head">
            <h2 id="who-title">One checked shortlist, two sides.</h2>
            <p className="lede">
              Employers hire across borders with the checking already done. Job
              seekers get put forward on what they can prove.
            </p>
          </div>

          <div className="duo">
            <article className="panel panel--blue">
              <p className="panel__who">For employers</p>
              <h3>Hire across borders without doing the checks yourself.</h3>
              <ul className="ticks">
                <li><Arrow size={14} /><span>A shortlist of three to five candidates for each role.</span></li>
                <li><Arrow size={14} /><span>Skills, identity and references checked first.</span></li>
                <li><Arrow size={14} /><span>Help with the paperwork when you choose someone.</span></li>
              </ul>
              <Link to="/employers" className="text-link">See how the pilot works</Link>
            </article>

            <article className="panel panel--white">
              <p className="panel__who">For job seekers</p>
              <h3>One checked profile, put forward to employers abroad.</h3>
              <ul className="ticks">
                <li><Arrow size={14} /><span>Free at every stage.</span></li>
                <li><Arrow size={14} /><span>Remote roles first, so you can work from where you live.</span></li>
                <li><Arrow size={14} /><span>You see what employers see.</span></li>
              </ul>
              <Link to="/talent" className="text-link">See how to join</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="how-title">
        <div className="container">
          <div className="section__head">
            <h2 id="how-title">From an open role to a checked shortlist.</h2>
          </div>
          <ol className="path">
            {steps.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="pilot-title">
        <div className="container band__inner">
          <div>
            <h2 id="pilot-title">Free 30-day pilot for three employers.</h2>
            <p>
              Give us one live remote support or back-office role. We deliver a
              checked shortlist, and you tell us what worked.
            </p>
          </div>
          <Link to="/employers#request" className="plate plate--blue">
            <span className="plate__mark"><Arrow size={16} /></span>
            <span className="plate__text">Request a pilot</span>
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="facts-title">
        <div className="container">
          <div className="section__head">
            <h2 id="facts-title">Where we are today.</h2>
            <p className="lede">We are an early company, and we say so.</p>
          </div>
          <dl className="ledger">
            {facts.map(([label, value]) => (
              <div key={label} className="ledger__row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--blue" aria-labelledby="start-title">
        <div className="container closing">
          <h2 id="start-title">Tell us the role you need to fill.</h2>
          <div className="closing__actions">
            <Link to="/employers#request" className="plate">
              <span className="plate__mark"><Arrow size={16} /></span>
              <span className="plate__text">Request talent</span>
            </Link>
            <Link to="/talent#sign-up" className="text-link text-link--light">
              Looking for work? Join the talent pool
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
