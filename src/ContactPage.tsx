import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SiteHeader, SiteFooter } from './SiteChrome'
import './ContactPage.css'

const templates: Record<string, { title: string; prompts: string[] }> = {
  'app-development': { title: '業務アプリ・ウェブアプリの開発', prompts: ['つくりたいアプリ・実現したいこと', '使う方・利用する場面', '現在の作業と困っていること', '必要な機能・参考にしたいもの'] },
  maintenance: { title: '既存システムの改善・保守', prompts: ['改善したいアプリ・仕組み', '困っていること・発生している不具合', '問題が起こる場面や頻度', '改善後に実現したいこと'] },
  quality: { title: '品質確認の自動化', prompts: ['確認したいアプリ・仕組み', '現在行っている確認作業', '確認の頻度・負担になっていること', '自動化したい確認・心配なこと'] },
  automation: { title: '日々の作業の自動化・データ整理', prompts: ['効率化したい作業', '現在の作業の流れ・使っているもの', '作業の頻度・おおよその所要時間', '減らしたい負担・実現したいこと'] },
  'ai-rag': { title: 'AI活用（社内資料の検索・質問応答など）', prompts: ['AIで実現したいこと・困っていること', '対象にしたい資料や情報（種類・量のおおよそ）', '使う方・使う場面', '回答が間違っていた場合の影響（確認の方法など）'] },
}
const RECIPIENT = 'agtmpwd992@gmail.com'
// 長いURLはGmail側で開けないことがあるため、超えたらコピーを案内する
const GMAIL_URL_LIMIT = 8000

function ContactForm({ category }: { category: string }) {
  const template = Object.hasOwn(templates, category) ? templates[category] : undefined
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(template ? template.title + 'についてのご相談' : '')
  const initial = template ? [...template.prompts, '希望時期・ご予算（未定でも構いません）', 'その他お伝えしたいこと'].map(prompt => '【' + prompt + '】\n\n').join('\n') : ''
  const [message, setMessage] = useState(initial)
  const [status, setStatus] = useState('')
  const body = 'お名前: ' + name.trim() + '\nメールアドレス: ' + email.trim() + '\n\n' + message.trim()
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !subject.trim() || !message.trim() || message.trim() === initial.trim()) {
      setStatus('お名前・件名・お問い合わせ内容をご記入ください。テンプレートにご相談を追記してください。')
      return
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    if (submitter?.value === 'gmail') openGmail()
    else if (submitter?.value === 'copy') void copyMessage()
    else openMailApp()
  }
  function openMailApp() {
    setStatus('メールアプリで内容を確認し、送信してください。サイトからはまだ送信されていません。開かない場合は、Gmailか、内容のコピーをお使いください。')
    window.location.href = 'mailto:' + RECIPIENT + '?subject=' + encodeURIComponent(subject.trim()) + '&body=' + encodeURIComponent(body)
  }
  function openGmail() {
    const url = 'https://mail.google.com/mail/?' + new URLSearchParams({ view: 'cm', fs: '1', to: RECIPIENT, su: subject.trim(), body })
    if (url.length > GMAIL_URL_LIMIT) {
      setStatus('内容が長いため、Gmailに直接渡せません。「内容をコピーする」を押し、新しいメールに貼り付けてください。')
      return
    }
    const opened = window.open(url, '_blank')
    if (!opened) {
      setStatus('Gmailを開けませんでした。ポップアップを許可するか、「内容をコピーする」をお使いください。')
      return
    }
    opened.opener = null
    setStatus('Gmailを新しいタブで開きました。内容を確認し、送信してください。サイトからはまだ送信されていません。')
  }
  async function copyMessage() {
    try {
      await navigator.clipboard.writeText('宛先: ' + RECIPIENT + '\n件名: ' + subject.trim() + '\n\n' + body)
      setStatus('宛先・件名・内容をコピーしました。お使いのメールに貼り付けて送信してください。')
    } catch { setStatus('コピーできませんでした。「メールを作成する」か「Gmailで作成する」をお試しください。') }
  }
  return <form className="contact-form" onSubmit={submit}>
    <nav className="contact-chooser" aria-label="相談内容を選ぶ"><p>ご相談内容に近いものを選ぶと、記入用のテンプレートが入ります。</p><div>{Object.entries(templates).map(([id, t]) => <Link key={id} to={'/contact?service=' + id} aria-current={id === category ? 'true' : undefined}>{t.title}</Link>)}<Link to="/contact" aria-current={template ? undefined : 'true'}>その他・まだ決まっていない</Link></div></nav>
    {template && <p className="template-notice">{template.title}の記入用テンプレートを用意しました。わかる範囲でご記入ください。見出しも自由に編集できます。</p>}
    <div className="contact-fields"><label htmlFor="contact-name">お名前 <span>必須</span><input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={name} onChange={event => setName(event.target.value)} /></label>
    <label htmlFor="contact-email">メールアドレス <span>必須</span><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label></div>
    <label htmlFor="contact-subject">件名 <span>必須</span><input id="contact-subject" name="subject" required maxLength={150} value={subject} onChange={event => setSubject(event.target.value)} /></label>
    <label htmlFor="contact-message">お問い合わせ内容 <span>必須</span><textarea id="contact-message" name="message" rows={16} required maxLength={5000} aria-describedby="message-help" value={message} onChange={event => setMessage(event.target.value)} /></label>
    <p id="message-help">まだ決まっていない項目は「未定」で大丈夫です。パスワードなどの機密情報は記入しないでください。</p>
    <p>パソコンでメールアプリをお使いでない場合は、「Gmailで作成する」か「内容をコピーする」をお選びください。</p>
    <p role="status">{status}</p><div className="contact-actions"><button type="submit" className="button">メールを作成する →</button><button type="submit" value="gmail" className="contact-alternative">Gmailで作成する ↗</button><button type="submit" value="copy" className="contact-alternative">内容をコピーする</button></div><p className="submit-note">どのボタンを押しても、まだ送信されません。内容を確認してから、ご自身で送信してください。</p><p className="reply-note">メールが届いてから、2営業日以内（土日祝を除く）に返信します。</p>
  </form>
}
export default function ContactPage() {
  const [params] = useSearchParams()
  const category = params.get('service') || ''
  useEffect(() => {
    const previous = document.title
    document.title = 'お問い合わせ | 手塚 航'
    window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = previous }
  }, [])
  return <><a className="skip-link" href="#contact-main">本文へ移動</a><SiteHeader /><main id="contact-main" className="section contact-page"><p className="eyebrow">CONTACT</p><h1>まずは、困っていることから。</h1><p className="contact-introduction">開発のご相談や、お仕事・採用に関するご連絡をお待ちしています。<br />具体的な形が決まっていなくても、お気軽にお聞かせください。</p><div className="contact-layout"><aside className="contact-guide"><p className="eyebrow">LET’S TALK</p><h2>まだ決まっていなくても<br />大丈夫です。</h2><p>「この作業が大変」「こんなことができたら」。まずは普段の言葉でお聞かせください。</p><ol><li>困っていることを書く</li><li>できたら嬉しいことを添える</li><li>メールアプリで確認して送信</li></ol><p className="contact-guide-note">時期や予算は未定でも構いません。入力内容からメールの下書きを作成します。</p></aside><ContactForm key={category} category={category} /></div></main><SiteFooter /></>
}
