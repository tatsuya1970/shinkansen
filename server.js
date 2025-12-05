/**
 * しゃべる名刺 Webアプリ - Express サーバ
 * 
 * セットアップ手順:
 * 1. npm install を実行して依存関係をインストール
 * 2. .env ファイルを作成し、OPENAI_API_KEY を設定
 * 3. npm start でサーバを起動
 * 
 * 起動後、http://localhost:3000 にアクセス
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// .env ファイルを読み込む
dotenv.config();

// ES Modules で __dirname を取得
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Express アプリを作成
const app = express();

// ミドルウェア設定
app.use(cors()); // CORS を有効化
app.use(express.json()); // JSON リクエストボディをパース
app.use(express.static(join(__dirname, 'public'))); // public ディレクトリを静的ホスティング

// OpenAI クライアントを初期化
// OPENAI_API_KEY は .env から取得（フロントエンドには絶対に埋め込まない）
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ポート番号を取得（環境変数またはデフォルト値 3000）
const PORT = process.env.PORT || 3000;

/**
 * POST /api/speech
 * テキストを受け取り、OpenAI TTS API で音声を生成して返す
 * 
 * リクエストボディ: { text: string }
 * レスポンス: audio/mpeg のバイナリデータ
 */
app.post('/api/speech', async (req, res) => {
  try {
    const { text } = req.body;

    // テキストが提供されていない場合はエラー
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'テキストが必要です' });
    }

    // OpenAI TTS API を呼び出し
    // モデル: gpt-4o-mini-tts
    // 音声: nova（日本語に適した音声）
    // レスポンス形式: mp3
    const mp3 = await openai.audio.speech.create({
      model: 'gpt-4o-mini-tts',
      voice: 'nova',
      input: text,
      response_format: 'mp3',
    });

    // バイナリデータを取得
    const buffer = Buffer.from(await mp3.arrayBuffer());

    // audio/mpeg として返す
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', buffer.length);
    res.send(buffer);
  } catch (error) {
    console.error('TTS API エラー:', error);
    
    // エラーレスポンスを返す
    res.status(500).json({
      error: error.message || '音声生成中にエラーが発生しました',
    });
  }
});

// サーバを起動
app.listen(PORT, () => {
  console.log(`🚀 サーバが起動しました: http://localhost:${PORT}`);
  console.log(`📝 名刺ページ: http://localhost:${PORT}`);
});

