import './PageHead.css'

// Blue heading band at the top of every inner page.
export default function PageHead({ title, children }) {
  return (
    <header className="page-head">
      <div className="container">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  )
}
