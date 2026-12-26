import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter, SiteHeader } from './SiteChrome'
import './SystemaPage.css'
import './WorksPage.css'

const APP_URL = 'https://masking-tool.pages.dev/'

const steps = [
  { title: '分析', text: '送りたい文章を貼り付けると、見つかった情報の種類と件数が表示されます。', note: '氏名・組織名・住所は、画面の「自動検出を使う」を押して辞書（約19MB）を読み込むと検出できます。', image: 'analyze', alt: '分析の画面。貼り付けた文章の下に、氏名1件、組織名1件、住所1件などの検出結果が並ぶ。' },
  { title: 'マスク', text: '伏せた箇所を色で確認し、残っている言葉はクリックして伏せます。', image: 'mask', alt: 'マスクの画面。氏名や住所が［人物A］［住所A］のような色付きの記号に置き換わっている。' },
  { title: 'プロンプト生成', text: '送信前チェックを見てからコピーし、お使いのAIに貼り付けます。', image: 'prompt', alt: 'プロンプト生成の画面。目的に「返信の下書き」を選び、AIに渡す文章ができている。' },
  { title: '復元', text: 'AIの回答を貼り付けると、記号が元の言葉に戻ります。', image: 'restore', alt: '復元の画面。貼り付けた回答の記号が、復元結果では元の氏名や住所に戻っている。' },
]

const principles = [
  ['入力した文章を外に送らない', '処理はブラウザの中だけで行い、文章は保存しません。'],
  ['最後は人が確かめる', '見落としの可能性がある箇所を「要確認」として示します。'],
  ['できないことも伝える', '情報が漏れるリスクを下げるツールで、漏れがないことは保証しません。送信前に必ず内容をご確認ください。'],
]

function OpenApp() {
  return <a className="works-open" href={APP_URL} target="_blank" rel="noopener noreferrer">アプリを使ってみる <span aria-hidden="true">↗</span></a>
}

export default function MaskingToolPage() {
  useEffect(() => {
    const previous = document.title
    document.title = '個人データマスキングツール | 手塚 航'
    window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = previous }
  }, [])
  return <div className="systema-page">
    <a className="skip-link" href="#masking-main">本文へ移動</a><SiteHeader />
    <main id="masking-main">
      <section className="section systema-hero">
        <Link className="systema-back works-back" to="/works">← 開発したアプリ</Link>
        <span className="works-status works-status-released">公開中・無料</span>
        <h1>個人データ<wbr />マスキングツール</h1>
        <p className="systema-lead">AIに文章を送る前に、氏名や連絡先などを記号に置き換えるツールです。AIの回答を貼り戻せば、元の言葉に戻せます。</p>
        <OpenApp />
      </section>

      <section className="section works-steps-section">
        <p className="eyebrow">HOW TO USE</p><h2>使い方</h2>
        <p className="works-sample-note">画面の氏名・住所・連絡先は、すべて架空のサンプルです。</p>
        <ol className="works-steps">{steps.map((s, i) => <li key={s.title}>
          <span className="step-number">0{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          {s.note && <p className="works-step-note">{s.note}</p>}
          <a className="works-shot" href={`/masking-tool-${s.image}.webp`} target="_blank" rel="noopener noreferrer">
            <img src={`/masking-tool-${s.image}.webp`} alt={s.alt} width="1600" height="1440" loading="lazy" />
            <span>画像を拡大する ↗</span>
          </a>
        </li>)}</ol>
      </section>

      <section className="section systema-principles">
        <p className="eyebrow">DESIGN PRINCIPLES</p><h2>大切にしたこと</h2>
        <div className="systema-cards">{principles.map(([t, b]) => <article key={t}><h3>{t}</h3><p>{b}</p></article>)}</div>
        <div className="works-final"><OpenApp /><Link className="sub-link" to="/contact">開発のご相談はこちら →</Link></div>
      </section>
    </main><SiteFooter />
  </div>
}
