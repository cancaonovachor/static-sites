import PropTypes from 'prop-types'
import React, { useState } from 'react'
import zentai from '../images/nova-zentai.jpg'
import secondSession from '../images/2.0-2nd.jpg'
import thirdSession from '../images/cncn2-3rd.jpg'
import access from '../images/access.jpg'
import odorimai from '../images/小鳥舞.jpg'
import keyVisual from '../images/cncn5-ogp.jpg'

const TICKET_URL = 'https://livepocket.jp/e/6pkrl'
const TEASER_MOVIE_ID = 'ysXBB6pNGIg'

const Main = (props) => {
  const [activeSessionTab, setActiveSessionTab] = useState('1st')

  const close = (
    <div
      className="close"
      onClick={() => {
        props.onCloseArticle()
      }}
    ></div>
  )

  const articleClassName = (id) => {
    const classNames = []
    if (props.article === id) {
      classNames.push('active')
    }
    if (props.articleTimeout) {
      classNames.push('timeout')
    }
    return classNames.join(' ')
  }

  return (
    <div
      ref={props.setWrapperRef}
      id="main"
      style={props.timeout ? { display: 'flex' } : { display: 'none' }}
    >
      <article
        id="concept"
        className={articleClassName('concept')}
        style={{ display: 'none' }}
      >
        <h2 className="major">CONCEPT</h2>
        <div className="youtube">
          <iframe
            width="560"
            height="350"
            src={`https://www.youtube.com/embed/${TEASER_MOVIE_ID}`}
            title="CancaoNova Chorus Next 5.0 ティザー動画"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <p>
          合唱団{' '}
          <a className="use-border" href="https://cancaonovachor.com/">
            CancaoNova
          </a>{' '}
          5回目の定期演奏会
        </p>
        <p>
          私たちが選んだ珠玉の名曲と培ってきたテクノロジーの力を活用し、合唱の今と未来を描き出します。
        </p>
        <p>
          ステージ情報は{' '}
          <a
            className="use-border"
            href="javascript:;"
            onClick={async () => {
              await props.onCloseArticle()
              props.onOpenArticle('stage')
            }}
          >
            こちら
          </a>{' '}
          から
        </p>
        {close}
      </article>

      <article
        id="stage"
        className={articleClassName('stage')}
        style={{ display: 'none' }}
      >
        <h2 className="major">Stage</h2>

        <div className="session-tabs">
          <button
            className={`session-tab ${activeSessionTab === '1st' ? 'active' : ''}`}
            onClick={() => setActiveSessionTab('1st')}
          >
            1st Session
          </button>
          <button
            className={`session-tab ${activeSessionTab === '2nd' ? 'active' : ''}`}
            onClick={() => setActiveSessionTab('2nd')}
          >
            2nd Session
          </button>
          <button
            className={`session-tab ${activeSessionTab === '3rd' ? 'active' : ''}`}
            onClick={() => setActiveSessionTab('3rd')}
          >
            3rd Session
          </button>
        </div>

        {activeSessionTab === '1st' && (
          <div className="session-content">
            <span className="image-main main">
              <img src={zentai} alt="" />
            </span>
            <h3>1st Session</h3>
            <p>
              今年度のコンクール・演奏会で演奏した曲を中心に、解説パンフレットやMCによるガイド、聴きどころの実演を交えてお届けします。
            </p>
            <p>
              入場料￥2500 前売り￥2000
              <br />※前売りは2/28 23:59までです。
              <br />※学生の方は全期間を通して各料金から500円引きです。
            </p>
            <p>時間：13:00〜</p>
            <p>
              演奏予定曲：
              <br />・Amor, Fortuna (Adrian Willaert)
              <br />・Limu, Limu, Lima (スウェーデン民謡 / 編曲 Rasmus Krigström)
              <br />・Ave Maria (Franz Biebl)
              <br />・That Lonesome Road (James Taylor, Don Grolnick / 編曲 Simon
              Carrington)
              <br />・Nonsense Madrigalsより (Ligeti György)
              <br />　・Cuckoo in the Pear-Tree
              <br />　・The Alphabet
              <br />　・The Lobster Quadrille
              <br />・第2ヴォカリーズ (武満 徹)
              <br />・Khorumi (Mamia Khatelishvili)
              <br />・It Is Well With My Soul (Philip Bliss / 編曲 David
              Harrington)
              <br />・Remember Me (Kristen Anderson-Lopez, Robert Lopez / 編曲 Jim
              Clements)
            </p>
          </div>
        )}

        {activeSessionTab === '2nd' && (
          <div className="session-content">
            <span className="image-main main">
              <img src={secondSession} alt="" />
            </span>
            <h3>2nd Session</h3>
            <p>
              多彩なゲストを迎えた企画ステージです。関西で活躍する合唱団の演奏や、各地の合唱団による展示ブースなどをお楽しみください。
              <br />
              地元の美味しいコーヒーとチョコレートもご用意しています。
            </p>
            <p>
              料金：無料
              <br />※ご入場には 1st Session または 3rd Session
              の入場券が必要です。
              <br />
              時間：14:00〜
            </p>

            <br />

            <h3>出演合唱団</h3>
            <a
              className="use-border"
              href="https://x.com/chor_tokiwa"
              target="_blank"
              rel="noreferrer"
            >
              <b>合唱団常磐</b>
            </a>
            <br />
            <a
              className="use-border"
              href="https://x.com/konan_glee"
              target="_blank"
              rel="noreferrer"
            >
              <b>甲南大学文化会グリークラブ</b>
            </a>
            <br />
            <a
              className="use-border"
              href="https://x.com/GingamcMilkyway"
              target="_blank"
              rel="noreferrer"
            >
              <b>男声合唱団 銀河</b>
            </a>
            <br />
            <a
              className="use-border"
              href="https://x.com/chor_hanamizuki"
              target="_blank"
              rel="noreferrer"
            >
              <b>混声合唱団「花みずき」</b>
            </a>

            <br />
            <br />

            <h3>飲食協賛</h3>
            <a
              className="use-border"
              href="https://ichiji.net/"
              target="_blank"
              rel="noreferrer"
            >
              <b>ICHIJI</b>
            </a>
            {' / '}
            <a
              className="use-border"
              href="https://www.instagram.com/kwkmcoffee/"
              target="_blank"
              rel="noreferrer"
            >
              <b>川上珈琲</b>
            </a>
            <br />
            <br />
          </div>
        )}

        {activeSessionTab === '3rd' && (
          <div className="session-content">
            <span className="image-main main">
              <img src={thirdSession} alt="" />
            </span>
            <h3>3rd Session</h3>
            <p>
              「溺れるほどに満たされて」
              <br />
              AIに任せれば美しい音楽が奏でられる世界で、人が自分の声で歌い、心を動かす喜びを探す物語。丸尾喜久子先生への委嘱作品と多彩な合唱作品を、映像・照明・音の演出でつなぎます。
            </p>
            <p>
              入場料￥2500 前売り￥2000
              <br />※前売りは2/28 23:59までです。
              <br />※学生の方は全期間を通して各料金から500円引きです。
              <br />※演出の都合により、途中の入退場は原則できません。
            </p>
            <p>時間：15:30〜</p>
            <p>
              演奏予定曲：
              <br />・Everything in Its Right Place (Radiohead / 編曲 下薗大樹)
              <br />・Immortal Bach (Knut Nystedt)
              <br />・little man (Kirstina Rasmussen)
              <br />・Pyramid Song (Radiohead / 編曲 Geoff Lawson)
              <br />・Past Life Melodies (Sarah Hopkins)
              <br />・丸尾喜久子 委嘱作品 (初演)
            </p>
            <h3>ピアニスト: 小鳥舞</h3>
            <span className="image-main main">
              <img src={odorimai} alt="小鳥舞" />
            </span>
            <p>
              武庫川女子大学音楽学部演奏学科卒業。兵庫教育大学大学院修了。ピアノを奈良田朋子、木下千代の各氏に師事。武庫川女子大学新人演奏会をはじめ、様々な演奏会に出演。また、神戸フィルハーモニック、ウクライナ・リヴィウ国際音楽祭にてLviv
              Virtuosos Academic Chamber
              Ochestraと共演。東京国際芸術協会より受講費全額助成を受け、ウィーン国立音楽大学マスタークラスを修了し、教授選抜によるコンサートに出演。ディプロマを取得。現在、アンサンブルピアニストとして幅広く活動中。歌手・半﨑美子のシングル『地球へ』にピアニスト参加。混声合唱フロイデ21、関西大学初等部合唱部常任ピアニスト。
            </p>
          </div>
        )}

        {close}
      </article>

      <article
        id="access"
        className={articleClassName('access')}
        style={{ display: 'none' }}
      >
        <h2 className="major">Access</h2>
        <p>
          <a
            className="use-border"
            href="https://kiito.jp/"
            target="_blank"
            rel="noreferrer"
          >
            デザイン・クリエイティブセンター神戸 KIITOホール
          </a>
        </p>
        <span className="image-main main">
          <img src={access} alt="" />
        </span>
        {close}
      </article>

      <article
        id="ticket"
        className={articleClassName('ticket')}
        style={{ display: 'none' }}
      >
        <h2 className="major">Ticket</h2>
        <h3>入場チケット (LivePocket)</h3>
        <span className="image-main main">
          <a href={TICKET_URL} target="_blank" rel="noreferrer">
            <img src={keyVisual} alt="CancaoNova Chorus Next 5.0" />
          </a>
        </span>
        <p>
          演奏会への入場チケットは
          <a
            className="use-border"
            href={TICKET_URL}
            target="_blank"
            rel="noreferrer"
          >
            こちら
          </a>
          <br />
          前売りは2/28 23:59までです。
          <br />
          学生チケットをご購入の方は、当日学生証などの身分証をご提示ください。
        </p>
        <h3>チケット料金 (1st Session / 3rd Session 共通)</h3>
        <p>
          ・一般　2,500円（前売り 2,000円）
          <br />
          ・学生・ペア　2,000円（前売り 1,500円）
          <br />
          ・高校生以下　無料（チケットは不要です）
          <br />
          ・10周年記念チケット　2,500円（現地鑑賞と配信アーカイブのセット）
          <br />
          ※ペア料金は2名様での同時購入時に適用されます。
          <br />
          ※10周年記念チケットは各 Session 別、2/28 23:59までの限定販売です。
          <br />
          ※2nd Session は、1st Session または 3rd Session
          の入場券をお持ちの方は無料でご入場いただけます。
        </p>
        {close}
      </article>
    </div>
  )
}

Main.propTypes = {
  article: PropTypes.string,
  articleTimeout: PropTypes.bool,
  onCloseArticle: PropTypes.func,
  onOpenArticle: PropTypes.func,
  timeout: PropTypes.bool,
  setWrapperRef: PropTypes.func.isRequired,
}

export default Main
