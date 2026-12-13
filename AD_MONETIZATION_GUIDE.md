# 『日銀総裁シミュレーション』アフィリエイト一元管理・収益化ガイド（A8.net / Amazon / 楽天）

本プロジェクトのアフィリエイト紹介リンクは **`src/config/affiliateConfig.ts`** の1ファイルで一元管理されています。

---

## 1. 特徴と規約準拠設計

1. **未設定案件の自動非表示（リンク切れ・ダミー遷移ゼロ）**
   - `enabled: false` の案件、または `url` / `a8Html` が空欄の案件はUIに一切表示されません。
   - すべての案件が未設定の間は紹介セクション自体が非表示になるため、公開後に審査が通った案件から順次ONにできます。
2. **A8.net 広告コード改変禁止ルールへの完全準拠**
   - `a8Html` フィールドに貼り付けた公式テキスト広告コード（`<a>` タグおよび `1×1` インプレッション計測用 `<img>` タグ）を削除・改変せず、そのままDOMに描画します。
   - `.affiliate-a8-html-wrapper a` のCSSラッパーにより、タグ無改変のままゲームの世界観に合ったボタンデザインで表示されます。
3. **Amazonアソシエイト・楽天アフィリエイト対応**
   - Amazon：`amzn.to/...` 短縮リンク、または `?tag=トラッキングID` 付きURLに対応（`amazonTrackingId` を設定しておけば通常の `amazon.co.jp` 商品URLにも自動で `tag` を補完します）。
   - 必須の適格販売文言（`Amazonのアソシエイトとして、余白ラボは適格販売により収入を得ています。`）を紹介エリアまたはフッターに自動表示します。
   - 楽天：`https://hb.afl.rakuten.co.jp/...` 形式のリンクをそのまま設定可能です。
4. **ステマ規制対応（PR表記）＆ セキュア外部遷移**
   - 紹介エリア上部に `PR` バッジとプロモーション表記を明示します。
   - URL指定の外部リンクには `target="_blank"` と `rel="noopener noreferrer sponsored"` を自動付与します。

---

## 2. 案件の追加・差し替え手順

`src/config/affiliateConfig.ts` の `AFFILIATE_CONFIG.items` を編集します。

### A8.net のテキスト広告を追加する場合
1. A8.net管理画面で提携済みプログラムの **「広告リンク作成（テキスト）」** を開き、「新規ウィンドウで開く」にチェックを入れてコードをコピーします。
2. `a8Html` にそのまま貼り付け、`enabled: true` に変更します。

```ts
{
  id: 'a8_securities_nisa',
  asp: 'a8',
  category: '証券口座・新NISA',
  title: 'インフレ・円安時代に備える新NISA・ネット証券',
  description: '少額から非課税でインデックス積立を始められる主要ネット証券口座。',
  ctaText: '公式サイトで詳細を見る',
  url: '',
  a8Html: '<a href="https://px.a8.net/svt/ejp?a8mat=XXXX" target="_blank" rel="nofollow">広告テキスト</a><img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=XXXX" alt="">',
  enabled: true,
  matchTags: ['securities', 'inflation'],
}
```

### Amazonアソシエイト / 楽天アフィリエイトの商品を追加する場合
1. アソシエイトツールバーまたは楽天アフィリエイトで商品リンクを発行します。
2. `url` に貼り付け、`title` / `description` / `ctaText` を整えて `enabled: true` に変更します。

---

## 3. ローカル・本番での見た目プレビュー確認

案件がすべて `enabled: false` の状態でも、URL末尾に `?affiliatePreview=1` を付けてアクセスすると、A8・Amazon・楽天の3枠サンプルとPR表記・Amazon必須表記のレイアウトを確認できます。
