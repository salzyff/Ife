import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from '../components/Icons'

export default function NotFound() {
  return (
    <div className="not-found container">
      <p className="eyebrow eyebrow--plain">Error 404</p>
      <h1>
        4<span>0</span>4
      </h1>
      <h2>
        This room is <em>empty.</em>
      </h2>
      <p>
        The page you were looking for has moved, or perhaps never existed. The collection,
        however, is right this way.
      </p>
      <div className="not-found__actions">
        <Link to="/shop" className="btn btn--dark">
          <span>Explore the collection</span>
          <ArrowRight size={16} />
        </Link>
        <Link to="/" className="link-arrow">
          Back home <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  )
}
