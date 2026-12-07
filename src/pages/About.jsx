import { Link } from 'react-router-dom'
import founderPhoto from '../assets/founder-web.jpg'
import Arrow from '../components/Arrow'
import PageHead from '../components/PageHead'
import usePageMeta from '../hooks/usePageMeta'
import './About.css'

const credentials = [
  'MSc International Management',
  'AWS Certified AI Practitioner',
  'Six Sigma Black Belt training',
  'TEF Entrepreneur 2026',
]

const values = [
  {
    title: 'Access over gatekeeping',
    text: 'Merit should decide opportunity, not geography, displacement status, or which bank will accept your account.',
  },
  {
    title: 'Dignity in every placement',
    text: 'We do not process candidates. We partner with professionals, and every exchange should show the respect they are owed.',
  },
  {
    title: 'Africa as a source, not a story',
    text: 'Our talent is not a charity narrative. They are engineers, analysts, managers and operators with real credentials.',
  },
  {
    title: 'Transparency by design',
    text: 'Candidates know what employers see. Employers know what candidates expect. No hidden filters, no unexplained rejection.',
  },
]

const milestones = [
  ['Feb 2026', 'Concept shaped by the founder’s own displacement as a Sudanese professional in Dubai.'],
  ['Mar 2026', 'Masarat Talent Limited registered with the Rwanda Development Board.'],
  ['Apr 2026', 'Selected for the Tony Elumelu Foundation Entrepreneurship Programme 2026.'],
  ['Apr 2026', 'AWS AI Practitioner certification completed. Masarat Talent Career Compass built on PartyRock.'],
  ['May 2026', 'AI pipeline live on Amazon Bedrock: screening, matching, outreach drafts and email notifications.'],
  ['May 2026', '25+ verified candidates in the talent pool.'],
  ['Jun 2026', 'TEF business plan and pitch video submitted.'],
  ['Sep 2026', 'Completed the Online Sprint of AltaLab Fall 2026, the founder programme of AltaIR Capital.'],
  ['Nov 2026', 'TEF seed capital received.'],
  ['Dec 2026', 'Pilot places opened for three employers.'],
]

export default function About() {
  usePageMeta(
    'About',
    'Masarat Talent was founded by Abdelmoneim Nooh after his own displacement. Masarat means pathways in Arabic.',
  )

  return (
    <>
      <PageHead title="Built from displacement. Designed for access.">
        Masarat Talent was not designed in a boardroom. It was lived.
      </PageHead>

      <section className="section section--white" aria-labelledby="founder-title">
        <div className="container founder">
          <div className="founder__side">
            <img
              className="founder__photo"
              src={founderPhoto}
              alt="Abdelmoneim Nooh, founder of Masarat Talent"
              width="640"
              height="800"
              decoding="async"
            />
            <ul className="founder__creds">
              {credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="founder__text">
            <h2 id="founder-title">Abdelmoneim Nooh</h2>
            <p className="founder__role">Founder and Managing Director, Masarat Talent Limited</p>
            <p>
              I am a Sudanese engineer and operations leader with eleven years of
              experience across plastics manufacturing, telecom support, technical
              sales and AI data work. I hold an MSc in International Management from
              Tomsk State University and an AWS AI Practitioner certification, and I
              completed Six Sigma Black Belt training.
            </p>
            <p>
              In 2024, displacement put me on the same side of the problem I had read
              about in reports. My credentials, my network and my skills were real,
              but the systems to earn from them remotely were closed to someone in my
              situation. I could not receive payments. I could not easily verify my
              identity to platforms.
            </p>
            <p>
              Masarat Talent is the company I needed to exist. It started with
              displaced professionals like me, and today it connects employers with
              job seekers across emerging markets.
            </p>
            <blockquote className="pull">
              <p>
                I have an MSc, Six Sigma Black Belt training and eleven years of
                experience. But when I was displaced, I could not even receive a
                wire transfer.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="statement" aria-label="Our belief">
        <div className="container">
          <p className="statement__line">
            Africa doesn’t have a talent problem. It has an access problem.
          </p>
          <p className="statement__note">
            Masarat means pathways in Arabic. That is what we build.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section__head">
            <h2 id="values-title">What we stand for</h2>
          </div>
          <div className="values">
            {values.map(({ title, text }) => (
              <article key={title} className="values__item">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="timeline-title">
        <div className="container">
          <div className="section__head">
            <h2 id="timeline-title">The path so far</h2>
          </div>
          <ol className="timeline">
            {milestones.map(([date, event]) => (
              <li key={date + event}>
                <span className="timeline__date">{date}</span>
                <span className="timeline__event">{event}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--blue" aria-labelledby="about-cta-title">
        <div className="container closing">
          <h2 id="about-cta-title">Ready to be part of the bridge?</h2>
          <div className="closing__actions">
            <Link to="/employers#request" className="plate">
              <span className="plate__mark"><Arrow size={16} /></span>
              <span className="plate__text">Request talent</span>
            </Link>
            <Link to="/talent#sign-up" className="text-link text-link--light">
              Join the talent pool
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
