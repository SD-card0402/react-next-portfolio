# 創作帖 - Vite Complete Edition
React + TypeScript + Vite + React Router + microCMS。和乃果(WANOCA)の大きな余白、生成り系、明朝体、静かなビジュアル重視の設計思想を参考に、創作ポートフォリオ向けに再構成。

## microCMS APIは5個
- site-settings (オブジェクト): content ID `main`; siteTitle / lead / about / hero
- illustrations (リスト): title / image / description(リッチエディタ) / year
- characters (リスト): name / image / catchcopy / profile(リッチエディタ) / birthday / height
- novels (リスト): title / cover / summary / body(リッチエディタ) / author
- news (リスト): title / body(リッチエディタ)

## セットアップ
1. `.env.example` を `.env` にコピー
2. `VITE_MICROCMS_SERVICE_DOMAIN`, `VITE_MICROCMS_API_KEY` を設定
3. `npm install`
4. `npm run dev`

注意: Viteの `VITE_` 環境変数はブラウザへ露出します。この構成はmicroCMSの読み取り専用APIキー前提です。書き込み権限付きキーは入れないでください。本番でAPIキーを完全に秘匿する場合はVercel Functions / Cloudflare Workers等のサーバー側プロキシを使用してください。

## 実装
- トップ、イラスト一覧/詳細、キャラクター一覧/詳細、小説一覧/本文、NEWS一覧/詳細
- 画像/カードクリックで詳細へ
- Light/Dark。初期Light、選択をlocalStorage保存
- 全スタイル CSS Modules (*.module.css)
- PC/スマホレスポンシブ
