# Cloudflare運用

- 公開先: https://wataru-create.pages.dev （Cloudflare Pages、プロジェクト名 wataru-create）
- GitHub: wataruteduka1973/myhomepage / main
- **mainへのpushだけでは公開先は更新されない。** 下の「公開手順」を実行する。
- 画面は静的ファイルのみ。フォームは訪問者自身のメールアプリ・Gmail・コピーで送る方式で、メールが届いたことはサイトでは判定しない。
- 直接アップロードで作成したプロジェクトのため、GitHub連携へは切り替えられない（作り直しが必要）。

## 公開手順
1. npm run lint
2. npm run build
3. npx wrangler pages deploy dist --project-name wataru-create --branch main

「wrangler.jsonc に pages_build_output_dir がない」という警告は、wrangler.jsonc が旧URL用のため問題ない。

## 旧URL（Cloudflare Workers）
- https://myhomepage.agtmpwd992.workers.dev は、worker.js で公開先の同じページへ302で移動させる。
- worker.js と wrangler.jsonc は旧URL専用。mainへpushすると自動で反映される。
- 公開済みのリンクが切れるため、Workers側のプロジェクトは削除しない。

## 確認
公開後は全5ページの直接表示・お問い合わせの3つのボタン・旧URLからの移動を確認する。
