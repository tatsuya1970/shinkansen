/**
 * Vercel サーバーレス関数用の TTS API エンドポイント
 * 
 * Vercel にデプロイする場合、このファイルが使用されます。
 * Render などの通常のサーバー環境では server.js が使用されます。
 */

import OpenAI from 'openai';

// OpenAI クライアントを初期化
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  // POST メソッドのみ許可
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;

    // テキストが提供されていない場合はエラー
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'テキストが必要です' });
    }

    // OpenAI TTS API を呼び出し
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
}

