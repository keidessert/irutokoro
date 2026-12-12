# ロゴデザイナーのいるところ（v30 保存エラー対応・新規登録時許諾・ファビコン）

## ローカルで画面を確認する

1. ZIPを解凍します。
2. Macの「ターミナル」を開き、解凍したフォルダ `irutokoro_v30_work` に移動します。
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

## アカウント削除機能（v02）

退会処理はSupabase Edge Function `delete-account` を使用します。ブラウザにService Role Keyを置かず、ログイン中の本人確認後にサーバー側でAuthアカウントを削除します。`designers` と `logo_works` は `supabase-schema.sql` の外部キー制約（`on delete cascade`）により連動して削除され、Storage内のユーザーUUIDフォルダも後処理で削除します。

### Edge Functionのデプロイ

Supabase CLIでプロジェクトにログインした状態で、ZIPを解凍したプロジェクトフォルダから実行してください。

```bash
supabase functions deploy delete-account --project-ref whxmgbwmthfwfoazmlsf
```

Edge FunctionにはSupabase側の `SUPABASE_URL`、`SUPABASE_ANON_KEY`、`SUPABASE_SERVICE_ROLE_KEY` 環境変数が必要です。これらのサーバー環境変数はブラウザ用 `assets/config.js` に絶対に記載しないでください。

### 削除時の動作

- マイページ下部の「アカウントを削除する」から実行します。
- 確認ダイアログに加え、入力欄に「削除」と入力する二段階確認があります。
- Authアカウント削除に成功すると、プロフィールとロゴ作品データは外部キー制約で削除されます。
- StorageのユーザーUUIDフォルダ内にある画像も削除します。画像の後処理だけ失敗した場合は、アカウント削除自体は完了し、画面に管理者への連絡を促します。
- Edge Functionをデプロイするまでは、画面の削除ボタンから退会処理は完了しません。

## 公式SNS・広報での紹介許諾管理（v09）

`supabase-consent-admin.sql` をSupabase SQL Editorで実行してください。デザイナーはマイページから公式SNS・広報での紹介を「許可する」「許可しない」のいずれかを必ず選択して保存できます。保存後もマイページから変更できます。許諾状態・許諾日時はプロフィールとは別テーブルに保存され、公開プロフィールには表示されません。

運営者管理画面は `?page=admin` で開きます。運営者としてログインするメールアドレスは `dolphin15ks@gmail.com` に設定しています。画面側の表示制御に加え、Supabase RLSでもこのメールアドレスの認証済みユーザーだけに全登録者・全許諾情報の閲覧を許可します。運営者アカウントがSupabase Authに存在し、ログインできることが前提です。

既存登録者も、次回ログイン後にマイページの「公式SNS・広報での紹介について」から許諾できます。初期状態は未許諾です。許諾を確認できるまでは、公式SNS等で紹介しないでください。


## v12 変更点

- 公式SNS・広報の回答を「許可する」「許可しない」「未回答」の3状態で管理します。
- 回答日時を `responded_at` に保存します。
- 管理画面に3状態それぞれの人数と回答日時を表示します。
- Supabase SQL Editorで `supabase-consent-status-v12.sql` を実行してから公開ファイルを更新してください。

## v16の変更点
- マイページの「アカウント」枠を削除しました。
- プロフィール更新への重複導線をなくし、ログアウトだけをマイページ下部に残しました。

## v14から継承した変更点

- ログイン後の遷移先を、プロフィール編集フォームではなく独立した「マイページ」に変更。
- マイページから「プロフィール更新ページ」へ移動する構成に分離。
- ヘッダーの「マイページ」は常にマイページ概要を開く。
- プロフィール更新ページには「マイページに戻る」リンクを設置。
- プロフィール更新ページを開いただけで保存を要求しない。変更内容の保存はユーザーが保存ボタンを押したときのみ。
- Supabaseの追加SQLは不要。

## v21 パスワード管理

- プロフィール更新画面に「パスワード変更」を追加しました。現在のパスワードで再認証し、新しいパスワード（8文字以上）へ変更します。
- ログイン画面に「パスワードを忘れた方はこちら」を追加しました。登録メールアドレスへSupabase Authの再設定メールを送信します。
- メール内リンクから `?page=password-reset` に戻り、新しいパスワードを設定できます。
- Supabase Dashboard → Authentication → URL Configuration の Redirect URLs に、次のURLを許可してください。
  `https://keidessert.github.io/irutokoro/?page=password-reset`
- メール送信にはSupabase Authのメール配信設定が必要です。送信制限やSMTP設定はSupabaseプロジェクト側の設定に従います。


## v25 UMINEKO DESIGNの初回プロフィール作成対策

- ログイン後のマイページ遷移前に、Authユーザーに対応する `designers` 行の存在を確認します。
- 行がなければ `ensureProfile()` で作成し、作成に失敗した場合は原因となるSupabaseエラーを画面に表示します。
- メール認証後にプロフィール行が未作成のままになるケースを対象にした修正です。

## v24 保存操作の一本化・未保存警告

- 公式SNS・広報紹介の回答保存ボタンを廃止し、プロフィールと同じ「変更を保存」に統合しました。
- 紹介許諾の回答はプロフィール保存時に同時に保存します。回答未選択の場合は保存前に案内します。
- プロフィール編集画面で変更後、保存せずにブラウザの戻る・タブを閉じる等で離脱しようとした場合、ブラウザ標準の未保存警告を表示します。
- パスワード変更は認証情報の更新なので、プロフィール保存とは独立した操作として維持しています。
- 管理ユーザーのログアウト、v23のパスワード変更処理を引き継いでいます。


## v27 新規登録時の公式SNS紹介許諾

- 新規登録フォームに「許可する／許可しない」の必須選択を追加しました。
- 選択内容はSupabase Authのユーザーメタデータに保持し、メール認証後の初回ログイン時に許諾テーブルへ回答日時付きで登録します。
- 登録時に即時ログインできる場合も、その場で許諾テーブルへ保存します。
- 既存の許諾記録がある場合は上書きしません。既存ユーザーの未回答を推測で補完することもありません。
- 既存のプロフィール編集画面からの許諾変更機能は維持しています。
- 追加のSupabase SQL実行は不要です（v12の `responded_at` 列と既存RLS設定を使用）。


修正: プロフィール保存時に未定義変数 pendingPreview / pendingLogoFiles を参照していた不具合を修正。選択中のロゴ画像ファイルをフォームから直接取得するよう変更。既存作品一覧もDOMから直接取得。
