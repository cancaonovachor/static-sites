import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { TEASER_MOVIE_ID } from './VideoModal'

const NAV_ARTICLES = [
  { id: 'concept', label: 'CONCEPT' },
  { id: 'stage', label: 'Stage' },
  { id: 'access', label: 'Access' },
  { id: 'ticket', label: 'Ticket' },
]

const Header = ({ onOpenArticle, onOpenVideo, timeout }) => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 736)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => {
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  return (
    <header id="header" style={timeout ? { display: 'none' } : {}}>
      <div className="content">
        <div className="inner">
          <h1>
            カンサォン・ノーヴァ {isMobile && <br />}コーラスネクスト 5.0
          </h1>
          <h3>溺れるほどに満たされて</h3>
          <h2>2027年3月28日 (日) </h2>
          <p>1st Session 13:00〜</p>
          <p>2nd Session 14:00〜</p>
          <p>3rd Session 15:30〜</p>
          <h2>
            デザイン・クリエイティブセンター神戸 {isMobile && <br />}KIITOホール
          </h2>
        </div>
      </div>
      <nav>
        <ul>
          {NAV_ARTICLES.map(({ id, label }) => (
            <li key={id}>
              <a
                className="use-border"
                href="javascript:;"
                onClick={() => {
                  onOpenArticle(id)
                }}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="use-border"
              href={`https://www.youtube.com/watch?v=${TEASER_MOVIE_ID}`}
              onClick={(event) => {
                event.preventDefault()
                onOpenVideo()
              }}
            >
              Teaser Movie
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

Header.propTypes = {
  onOpenArticle: PropTypes.func.isRequired,
  onOpenVideo: PropTypes.func.isRequired,
  timeout: PropTypes.bool,
}

export default Header
