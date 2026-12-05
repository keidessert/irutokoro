# ロゴデザイナーのいるところ（ローカル確認版）

## ローカルで画面を確認する

1. ZIPを解凍します。
2. Macの「ターミナル」を開き、解凍したフォルダ `irutokoro_build` に移動します。
3. 次を実行します。

```bash
python3 -m http.server 8000
```

4. ブラウザで `http://localhost:8000/` を開きます。
5. 終了するときはターミナルで `Control + C` を押します。

※ `file://` で index.html を直接開くのではなく、上記のローカルサーバー経由で確認してください。Supabase認証の実動作は、Supabase側のRedirect URLsに `http://localhost:8000/**` を追加しない限りローカルでは完了しません。画面確認だけならその設定は不要です。

## Supabase接続

`assets/config.js` にProject URLとPublishable Keyを設定済みです。Publishable Keyはブラウザ公開用です。`sb_secret_` で始まるSecret keyやDBパスワードは絶対に配置しないでください。

## 現在の機能

- トップページ、公開デザイナー一覧、スタイル絞り込み・検索
- 新規登録、ログイン、ログアウト
- メール確認後のコールバック処理とマイページ誘導
- 初回マイページ表示時のプロフィール行作成
- プロフィール編集、プロフィール画像、ロゴ作品の複数登録・削除
- 必須項目とロゴ作品1点を満たした状態でプロフィール公開
- ログイン状態に応じたヘッダー・トップページCTAの切り替え

## Supabase側の前提

- `designers` と `logo_works` テーブル、およびRLSポリシーが作成済みであること
- Public bucket `designer-assets` が存在すること
- `assets/config.js` の接続先が対象Supabaseプロジェクトであること
- Supabase AuthenticationのSite URLが公開サイトURL、Redirect URLsに公開サイトURLが登録されていること

## 注意

この版はローカル確認用です。Supabaseの実アカウントを使った登録・メール認証・画像保存の一連のE2Eテストは、公開環境またはRedirect URLを追加したローカル環境で実施してください。


## 画像アップロード上限（公開前に設定）

プロフィール画像・ロゴ作品は、画面側でJPG / PNG / WebP・1点1MB以内に制限しています。Supabase側でも同じ制限を有効にしてください。Supabase Dashboard の Storage → Buckets → `designer-assets` → Edit bucket で、File size limit を `1 MB` に設定し、Allowed MIME types を `image/jpeg`, `image/png`, `image/webp` にしてください。Supabaseはバケット単位のファイルサイズ・MIME制限をサポートしています（https://supabase.com/docs/guides/storage/buckets/creating-buckets）。
