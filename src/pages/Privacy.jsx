import PageHead from '../components/PageHead'
import usePageMeta from '../hooks/usePageMeta'
import { site } from '../site'
import './Privacy.css'

export default function Privacy() {
  usePageMeta(
    'Privacy notice',
    'How Masarat Talent collects, uses, stores and shares personal data from job seekers and employers.',
  )

  return (
    <>
      <PageHead title="Privacy notice">
        What we collect, why, where it is kept and what you can ask us to do.
      </PageHead>

      <section className="section section--white">
        <div className="container">
          <div className="prose">
            <p className="prose__date">Last updated: 6 December 2026</p>

            <h2>Who we are</h2>
            <p>
              {site.legalName} is a company registered in {site.city} (company
              registration <span className="nowrap">{site.registration}</span>). We
              decide how the personal data described here is used. Rwanda’s Law No.
              058/2021 on the protection of personal data and privacy applies to us.
            </p>
            <p>
              Contact us about your data at{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li>
                <strong>From job seekers:</strong> your name, email address, skills,
                country, years of experience, right to work, English level, expected
                pay and the link to your CV.
              </li>
              <li>
                <strong>From employers:</strong> your company, your name, your work
                email, your country and the details of the role.
              </li>
              <li>
                <strong>From anyone who writes to us:</strong> your email and what you
                tell us.
              </li>
            </ul>

            <h2>Why we use it</h2>
            <ul>
              <li>To match job seekers with roles and prepare shortlists for employers.</li>
              <li>To contact you about your profile or your request.</li>
              <li>
                To check identity, references and work samples when a role fits. We ask
                you before we run these checks.
              </li>
            </ul>
            <p>
              We rely on your consent. You give it when you send a form, and you can
              withdraw it at any time by emailing us.
            </p>

            <h2>Automated screening</h2>
            <p>
              We use AI to screen and rank profiles against roles. A person reviews
              every shortlist before an employer sees it. AI does not make the final
              decision about you.
            </p>

            <h2>Who sees your data</h2>
            <ul>
              <li>The Masarat Talent team.</li>
              <li>An employer, only when you agree to be put forward for a specific role.</li>
              <li>
                Amazon Web Services, which runs our screening pipeline, and the
                providers that host this website and our email.
              </li>
            </ul>
            <p>We do not sell personal data.</p>

            <h2>Where it is kept</h2>
            <p>
              Our screening pipeline runs on Amazon Web Services in the United States.
              Your data is therefore stored and processed outside Rwanda, and may be
              outside your own country. We ask for your consent to this when you sign up.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep your profile while you are in the talent pool. Ask us to delete
              it at any time, and we will delete it and confirm by email.
            </p>

            <h2>Cookies</h2>
            <p>
              This website does not use advertising or tracking cookies. Our hosting
              provider may set a security cookie to protect the site.
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask to see your data, correct it, delete it, or withdraw your
              consent. Email <a href={`mailto:${site.email}`}>{site.email}</a>. You can
              also complain to Rwanda’s National Cyber Security Authority, which
              supervises data protection.
            </p>

            <h2>Changes to this notice</h2>
            <p>We post changes on this page and update the date at the top.</p>
          </div>
        </div>
      </section>
    </>
  )
}
