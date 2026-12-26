import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter, SiteHeader } from './SiteChrome'
import './SystemaPage.css'
import './WorksPage.css'

const works = [
  {
    to: '/works/masking-tool',
    status: '公開中・無料',
    released: true,
    title: ['個人データ', 'マスキングツール'],
    text: 'AIに文章を送る前に、氏名や連絡先などを記号に置き換えるツールです。AIの回答を貼り戻せば、元の言葉に戻せます。',
    image: '/masking-tool-mask.webp',
    alt: 'マスキングツールの画面。文章の中の氏名や住所が、色の付いた記号に置き換わっている。',
  },
  {
    to: '/works/systema',
    status: '開発中',
    released: false,
    title: ['市場分析ツール', '「システマ」'],
    text: 'ヤフオクの購入・出品を考えるときに、相場を調べ、比べ、見通しを立てるまでを一つにまとめた分析ツールです。',
    image: '/systema-preview.png',
    alt: 'システマのトップ画面。相場検索や価格分析などのメニューが並ぶ。',
  },
]

export default function WorksPage() {
  useEffect(() => {
    const previous = document.title
    document.title = '開発したアプリ | 手塚 航'
    window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = previous }
  }, [])
  return <div className="systema-page">
    <a className="skip-link" href="#works-main">本文へ移動</a><SiteHeader />
    <main id="works-main">
      <section className="section systema-hero">
        <p className="eyebrow">WORKS</p>
        <h1>開発したアプリ</h1>
        <p className="systema-lead">個人で開発しているアプリをご紹介します。</p>
        <div className="works-grid">{works.map(w => <Link className="works-card" to={w.to} key={w.to}>
          <img src={w.image} alt={w.alt} />
          <div className="works-card-text">
            <span className={w.released ? 'works-status works-status-released' : 'works-status'}>{w.status}</span>
            <h2>{w.title[0]}<wbr />{w.title[1]}</h2>
            <p>{w.text}</p>
            <span className="works-more">紹介を見る <span aria-hidden="true">→</span></span>
          </div>
        </Link>)}</div>
      </section>
    </main><SiteFooter />
  </div>
}
