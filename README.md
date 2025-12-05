# しゃべる名刺 Webアプリ

AI音声合成（TTS）を使ったインタラクティブな名刺Webアプリです。ブラウザからアクセスすると名刺風のページが表示され、ボタンを押すとOpenAIのTTSで日本語自己紹介を再生します。

## 技術スタック

- **Node.js** (ES Modules)
- **Express** - Webサーバ
- **OpenAI API** - 音声合成（TTS）
- **dotenv** - 環境変数管理
- **cors** - CORS対応
- **プレーン HTML/CSS/JavaScript** - フロントエンド（ビルドツール不要）

## セットアップ手順

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

プロジェクトルートに `.env` ファイルを作成し、以下の内容を記述してください：

```env
OPENAI_API_KEY=your_api_key_here
PORT=3000
```

**OpenAI API Key の取得方法:**
1. [OpenAI Platform](https://platform.openai.com/) にアクセス
2. アカウントを作成またはログイン
3. [API Keys](https://platform.openai.com/api-keys) ページで新しいAPIキーを作成
4. 作成したAPIキーを `.env` ファイルの `OPENAI_API_KEY` に設定

### 3. サーバの起動

```bash
npm start
```

サーバが起動すると、以下のメッセージが表示されます：

```
🚀 サーバが起動しました: http://localhost:3000
📝 名刺ページ: http://localhost:3000
```

### 4. ブラウザでアクセス

ブラウザで `http://localhost:3000` にアクセスすると、名刺ページが表示されます。

「AIボイスで自己紹介を聞く」ボタンをクリックすると、音声が生成され、自動的に再生されます。

## プロジェクト構成

```
shinkansen/
├── package.json          # プロジェクト設定と依存関係
├── server.js             # Express サーバ（TTS API エンドポイント）
├── vercel.json           # Vercel デプロイ設定
├── api/                  # Vercel サーバーレス関数
│   └── speech.js         # TTS API エンドポイント（Vercel用）
├── .env                  # 環境変数（要作成）
├── README.md             # このファイル
└── public/
    └── index.html        # 名刺ページ（フロントエンド）
```

## API エンドポイント

### POST /api/speech

テキストを受け取り、OpenAI TTS APIで音声を生成して返します。

**リクエスト:**
```json
{
  "text": "音声化したいテキスト"
}
```

**レスポンス:**
- 成功時: `audio/mpeg` 形式のバイナリデータ
- エラー時: `application/json` 形式で `{ "error": "エラーメッセージ" }`

## 機能

- ✅ 名刺風のデザイン（ダークテーマ、カードレイアウト）
- ✅ レスポンシブデザイン（PC・スマホ対応）
- ✅ OpenAI TTS API による日本語音声合成
- ✅ リアルタイムステータス表示
- ✅ エラーハンドリング

## カスタマイズ

### 自己紹介テキストの変更

`public/index.html` の `introductionText` 変数を編集してください。

### デザインの変更

`public/index.html` の `<style>` セクションを編集してください。

### ポート番号の変更

`.env` ファイルの `PORT` を変更するか、環境変数で指定してください。

## デプロイ手順

このアプリは以下のプラットフォームにデプロイできます。

### Render にデプロイ（推奨・簡単）

[Render](https://render.com/) は Express アプリをそのまま動かせるため、最も簡単です。

#### 1. GitHub にプッシュ

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### 2. Render でプロジェクトを作成

1. [Render](https://render.com/) にアカウントを作成（GitHub でログイン可能）
2. 「New +」→「Web Service」を選択
3. GitHub リポジトリを接続
4. 以下の設定を入力：
   - **Name**: `shinkansen`（任意）
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free（無料プラン）

#### 3. 環境変数を設定

Render の Dashboard で「Environment」セクションに以下を追加：

- `OPENAI_API_KEY`: あなたの OpenAI API キー
- `PORT`: `10000`（Render のデフォルトポート、または自動設定）

#### 4. デプロイ

「Create Web Service」をクリックすると自動的にデプロイが開始されます。

デプロイ完了後、`https://your-app-name.onrender.com` でアクセスできます。

---

### Vercel にデプロイ

[Vercel](https://vercel.com/) はサーバーレス関数として動作します。

#### 1. GitHub にプッシュ

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### 2. Vercel でプロジェクトを作成

1. [Vercel](https://vercel.com/) にアカウントを作成（GitHub でログイン可能）
2. 「Add New...」→「Project」を選択
3. GitHub リポジトリをインポート
4. 設定はそのままで「Deploy」をクリック

#### 3. 環境変数を設定

Vercel の Dashboard で「Settings」→「Environment Variables」に以下を追加：

- `OPENAI_API_KEY`: あなたの OpenAI API キー

#### 4. 再デプロイ

環境変数を追加した後、「Deployments」タブから最新のデプロイを「Redeploy」してください。

デプロイ完了後、`https://your-app-name.vercel.app` でアクセスできます。

**注意**: Vercel の場合、静的ファイルは `public/` ディレクトリから自動的に配信され、API ルートは `api/` ディレクトリのサーバーレス関数が使用されます。

---

### その他のデプロイオプション

- **Railway**: [railway.app](https://railway.app/) - 簡単なデプロイ、無料プランあり
- **Fly.io**: [fly.io](https://fly.io/) - グローバルデプロイ
- **Heroku**: [heroku.com](https://www.heroku.com/) - 有料プランが中心

どのプラットフォームでも、基本的には：
1. GitHub にプッシュ
2. プラットフォームでリポジトリを接続
3. 環境変数 `OPENAI_API_KEY` を設定
4. デプロイ

という流れです。

## トラブルシューティング

### 音声が生成されない

- `.env` ファイルに正しい `OPENAI_API_KEY` が設定されているか確認
- OpenAI API の利用制限に達していないか確認
- ブラウザのコンソールでエラーメッセージを確認

### サーバが起動しない

- Node.js がインストールされているか確認（`node --version`）
- `npm install` が正常に完了したか確認
- ポート3000が既に使用されていないか確認

## ライセンス

MIT

## 作成者

武村 達也

