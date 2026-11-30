import React, { useState, useEffect, useCallback, useRef } from 'react'
import { graphql, useStaticQuery } from 'gatsby'
import Layout from '../components/layout'

import Header from '../components/Header'
import Main from '../components/Main'
import Footer from '../components/Footer'
import VideoModal from '../components/VideoModal'
import ogpImage from '../images/cncn5-ogp.jpg'

const DESCRIPTION =
  'カンサォン・ノーヴァ コーラスネクスト 5.0「溺れるほどに満たされて」2027年3月28日 (日) デザイン・クリエイティブセンター神戸 KIITOホール'

const IndexPage = ({ location }) => {
  const [loading, setLoading] = useState('is-loading')
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [isArticleVisible, setIsArticleVisible] = useState(false)
  const [timeout, setTimeoutState] = useState(false)
  const [articleTimeout, setArticleTimeout] = useState(false)
  const [article, setArticle] = useState('')
  const wrapperRef = useRef(null)
  const isArticleVisibleRef = useRef(false)
  const closeVideo = useCallback(() => setIsVideoOpen(false), [])

  useEffect(() => {
    isArticleVisibleRef.current = isArticleVisible
  }, [isArticleVisible])

  const openArticle = useCallback((nextArticle, delay = 0) => {
    setTimeout(() => {
      setIsArticleVisible(true)
      setArticle(nextArticle)
    }, delay)
    setTimeout(() => setTimeoutState(true), delay + 325)
    setTimeout(() => setArticleTimeout(true), delay + 350)
  }, [])

  const closeArticle = useCallback(() => {
    setArticleTimeout(false)
    setTimeout(() => setTimeoutState(false), 325)
    setTimeout(() => {
      setIsArticleVisible(false)
      setArticle('')
    }, 350)
  }, [])

  const changeArticle = useCallback(
    (nextArticle) => openArticle(nextArticle, 400),
    [openArticle]
  )

  const setWrapperRef = useCallback((node) => {
    wrapperRef.current = node
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading('')
    }, 100)

    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!wrapperRef.current || wrapperRef.current.contains(event.target)) {
        return
      }
      if (!isArticleVisibleRef.current) {
        return
      }
      closeArticle()
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [closeArticle])

  return (
    <Layout location={location}>
      <div
        className={`body ${loading} ${isArticleVisible ? 'is-article-visible' : ''}`}
      >
        <div id="wrapper">
          <Header
            onOpenArticle={openArticle}
            onOpenVideo={() => setIsVideoOpen(true)}
            timeout={timeout}
          />
          <Main
            timeout={timeout}
            articleTimeout={articleTimeout}
            article={article}
            onCloseArticle={closeArticle}
            onOpenArticle={changeArticle}
            setWrapperRef={setWrapperRef}
          />
          <Footer timeout={timeout} />
          {isVideoOpen && <VideoModal onClose={closeVideo} />}
        </div>
        <div id="bg"></div>
      </div>
    </Layout>
  )
}

export const Head = () => {
  const { site } = useStaticQuery(graphql`
    query SiteMetadataQuery {
      site {
        siteMetadata {
          title
          siteUrl
        }
      }
    }
  `)
  const { title, siteUrl } = site.siteMetadata

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta
        name="keywords"
        content="sample, something, cancaonova, カンサォンノーヴァ, カンサォン・ノーヴァ, cancaonovachor, 演奏会, chorus next, CNCN5.0, cncn5"
      />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={`${siteUrl}/`} />
      <meta property="og:image" content={`${siteUrl}${ogpImage}`} />
      <meta property="og:image:width" content="3996" />
      <meta property="og:image:height" content="2250" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}

export default IndexPage
