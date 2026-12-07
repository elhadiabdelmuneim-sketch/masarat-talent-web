import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist on masaratalent.com.')

  return (
    <>
      <PageHead title="This page does not exist.">
        The address may be old or mistyped.
      </PageHead>
      <section className="section section--white">
        <div className="container">
          <ul className="plain-list">
            <li><Link to="/">Go to the home page</Link></li>
            <li><Link to="/employers">Request talent as an employer</Link></li>
            <li><Link to="/talent">Join the talent pool</Link></li>
          </ul>
        </div>
      </section>
    </>
  )
}
