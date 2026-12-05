# ロゴデザイナーのいるところ（実装一式）

## 含まれる機能
- 公開トップページ、デザイナー一覧、キーワード検索、スタイル絞り込み
- デザイナープロフィールとロゴ作品ギャラリー
- メールアドレス・パスワードによる新規登録／ログイン
- メール認証リンクの戻り先をGitHub Pagesに固定し、認証完了後にマイページへ自動遷移
- プロフィール編集、プロフィール画像・複数ロゴ画像のアップロード／削除
- 主連絡先（Instagram／X／メール／自由リンク）への連絡ボタン
- 初回プロフィール保存時にロゴ画像が1点以上あれば公開
- Supabase Row Level Security と Storage ポリシー

## ファイル
- `index.html`：画面の入口
- `assets/style.css`：デザイン
- `assets/app.js`：画面・動作
- `assets/logo.svg`：提供された正式ロゴ
- `assets/config.js`：今回のSupabase接続設定（Publishable key）
- `assets/config.example.js`：Supabase接続設定のひな形
- `supabase-schema.sql`：DB・権限設定

## Supabaseの初期設定（実際の接続時）
1. 「いるところ」専用のSupabaseプロジェクトをFreeで作成。
2. SQL Editorで `supabase-schema.sql` の内容を実行。
3. Storageで `designer-assets` という名前のPublic bucketを作成。
4. SQL内のStorageポリシーも実行済みであることを確認。
5. `assets/config.js` には今回確認したProject URLとPublishable keyを設定済みです。Publishable keyはブラウザ利用を前提とした公開用キーです。Secret key（`sb_secret_`）は絶対にブラウザへ置かないでください。
6. `index.html` と `assets` をホスティング先へ配置。

## 現在の設定
- Supabase接続先とPublishable keyは `assets/config.js` に設定済みです。
- メール認証後の戻り先は `https://keidessert.github.io/irutokoro/` に設定しています。SupabaseのAuthentication > URL ConfigurationでもSite URLとRedirect URLを同じURLにしてください。
- `designer-assets` はPublic bucketを使用します。

## 公開前・更新後の確認
- GitHub Pagesへアップロード後、登録→メール認証→マイページ→プロフィール入力→ロゴ画像登録→公開プロフィール表示を一通りテストしてください。
- 以前に発行した認証メールは古いlocalhost宛てのリンクを含む場合があります。修正ファイル公開後に新しく登録・認証メールを発行してください。
- メール認証を有効にしている場合、登録者は確認メールのリンクを開きます。認証が完了するとマイページへ移動します。
- 初回登録後、プロフィールを保存しロゴ画像を1点以上登録すると公開されます。
- 運営者向けの非表示管理画面は未実装です。現段階ではSupabase管理画面から `is_public` を false に変更して非表示にできます。
- 画像はPublic bucketに保存されるため、アップロードした画像URLは公開されます。
- 本番公開前に、実際のSupabaseプロジェクトで登録・ログイン・画像保存・他人のデータへアクセスできないことをテストしてください。
