import { GameState } from '../types/game';

/** 対応ASP種別 */
export type AspType = 'a8' | 'amazon' | 'rakuten';

/** プレイ展開に応じた自動レコメンド用マッチタグ */
export type AffiliateMatchTag =
  | 'securities' // 新NISA・証券口座（デフレ脱却・安定完走・タイトル画面）
  | 'fx'         // FX・為替（急激な円安/円高・為替介入・リーマン編）
  | 'mortgage'   // 利上げ局面・金利上昇・バブル編
  | 'inflation'  // 物価高対策・インフレ資産防衛
  | 'book';      // 経済・日銀・金融政策の関連書籍

/** 各紹介アイテムの定義スキーマ */
export interface AffiliateItem {
  /** 一意の識別子 */
  id: string;
  /** ASP種別（"a8" | "amazon" | "rakuten"） */
  asp: AspType;
  /** 訴求カテゴリ名（バッジ表示用：例「証券口座・新NISA」「FX・為替口座」「経済書籍（Amazon）」など） */
  category: string;
  /** 表示タイトル */
  title: string;
  /** 説明文 */
  description: string;
  /** ボタン文言（※A8で a8Html を設定した場合は、規約遵守のため a8Html 内の公式テキストがそのまま表示されます） */
  ctaText: string;
  /**
   * 遷移先URL（Amazonアソシエイト / 楽天アフィリエイト / A8フリー素材リンク用）
   * - Amazon: `https://amzn.to/...` または `https://www.amazon.co.jp/...?tag=トラッキングID`
   * - 楽天: `https://hb.afl.rakuten.co.jp/...`
   */
  url: string;
  /**
   * A8.net 通常テキスト広告HTMLコード（`<a href="...">...</a><img width="1" height="1" ...>`）
   * - 改変禁止規約に準拠するため、ここに入力されたHTMLは1文字も改変・削除せずそのまま描画します。
   */
  a8Html: string;
  /** 表示有効フラグ（false または url / a8Html が未設定の場合は自動的に非表示になります） */
  enabled: boolean;
  /** プレイ結果に応じた優先表示タグ（省略可） */
  matchTags?: AffiliateMatchTag[];
}

export interface AffiliateConfig {
  /** アフィリエイト紹介枠全体のマスター表示スイッチ */
  sectionEnabled: boolean;
  /** 1画面あたりに同時表示する最大アイテム数 */
  maxDisplayItems: number;
  /** サイト運営者名（Amazonアソシエイト必須表記に使用） */
  operatorName: string;
  /**
   * Amazonアソシエイト トラッキングID（例: "kurukurun1313-22"）
   * - `amazon.co.jp` の通常商品URLを `url` に入れた場合、未付与なら自動で `?tag=` を補完します。
   */
  amazonTrackingId: string;
  /** ステマ規制対応のPR表記文言（紹介エリア上部に常時表示） */
  prDisclosureText: string;
  /** フッターにもAmazonアソシエイト適格販売文言を表示するか（紹介枠内に表示済みの場合は重複表示しません） */
  showAmazonDisclosureInFooter: boolean;
  /** URL末尾 `?affiliatePreview=1` でデザイン・導線を確認できる開発プレビューを許可するか */
  allowQueryPreview: boolean;
  /** 紹介アイテム一覧（案件追加・差し替えはここを編集するだけで反映されます） */
  items: AffiliateItem[];
}

/**
 * ============================================================================
 * アフィリエイト一元管理設定
 * ※OFUSE応援リンク（https://ofuse.me/1f78df17）は直上の応援ボックス＆フッター用として
 *   `src/config/siteConfig.ts` の `fanLetterUrl` に設定済みです。
 * ============================================================================
 */
export const AFFILIATE_CONFIG: AffiliateConfig = {
  sectionEnabled: true,
  maxDisplayItems: 4,
  operatorName: '余白ラボ',
  amazonTrackingId: 'kurukurun1313-22',
  prDisclosureText:
    '※本サイトの紹介リンクにはプロモーション（アフィリエイト広告）が含まれます。',
  showAmazonDisclosureInFooter: true,
  allowQueryPreview: true,

  items: [
    // 1. A8.net：DMM FX
    {
      id: 'a8_dmm_fx',
      asp: 'a8',
      category: 'FX・為替口座',
      title: 'DMM FX',
      description:
        '為替の動きを自分のお金で確かめたい人へ。初心者向けサポートが充実したFX口座です。',
      ctaText: 'DMM FXを見る',
      url: '',
      a8Html:
        '<a href="https://px.a8.net/svt/ejp?a8mat=4BGS1B+54KEB6+1WP2+6A4FM" rel="nofollow">初心者も安心のサポート充実</a><img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BGS1B+54KEB6+1WP2+6A4FM" alt="">',
      enabled: true,
      matchTags: ['fx', 'securities'],
    },

    // 2. Amazonアソシエイト：金利入門書
    {
      id: 'amazon_econ_book_1',
      asp: 'amazon',
      category: '経済書籍（Amazon）',
      title: '金利を見れば投資はうまくいく 日本編',
      description:
        '円金利上昇で資産はどうなるか。ゲームで感じた利上げの板挟みを、日本の金利から読み解く一冊です。',
      ctaText: 'Amazonで見る',
      url: 'https://www.amazon.co.jp/dp/4295410365/?tag=kurukurun1313-22',
      a8Html: '',
      enabled: true,
      matchTags: ['mortgage', 'securities', 'book'],
    },

    // 3. Amazonアソシエイト：元日銀総裁回顧録
    {
      id: 'amazon_econ_book_2',
      asp: 'amazon',
      category: '経済書籍（Amazon）',
      title: '中央銀行 セントラルバンカーの経験した39年',
      description:
        '元日銀総裁が39年を振り返る回顧録。総裁の判断の裏側と、中央銀行の役割が深く分かります。',
      ctaText: 'Amazonで見る',
      url: 'https://www.amazon.co.jp/dp/4492654859/?tag=kurukurun1313-22',
      a8Html: '',
      enabled: true,
      matchTags: ['book'],
    },

    // 4. Amazonアソシエイト：インフレ時代の資産形成定番書
    {
      id: 'amazon_econ_book_3',
      asp: 'amazon',
      category: '経済書籍（Amazon）',
      title: '経済評論家の父から息子への手紙 お金と人生と幸せについて',
      description:
        'インフレ時代に家計と資産をどう守るか。お金と人生の判断軸を、読みやすい手紙形式で学べます。',
      ctaText: 'Amazonで見る',
      url: 'https://www.amazon.co.jp/dp/4054069754/?tag=kurukurun1313-22',
      a8Html: '',
      enabled: true,
      matchTags: ['inflation', 'securities', 'book'],
    },

    // 5. 追加用テンプレート：A8.net（証券口座・新NISA等を追加する場合）
    {
      id: 'a8_securities_nisa',
      asp: 'a8',
      category: '証券口座・新NISA',
      title: 'インフレ・円安時代に備える新NISA・ネット証券',
      description:
        '少額から非課税でインデックス積立を始められる主要ネット証券口座。',
      ctaText: '公式サイトで詳細を見る',
      url: '',
      a8Html: '', // ← A8テキスト広告コードを貼り付け、enabled: true にすると表示されます
      enabled: false,
      matchTags: ['securities', 'inflation'],
    },

    // 6. 追加用テンプレート：楽天アフィリエイト（楽天ブックス等を追加する場合）
    {
      id: 'rakuten_econ_item_1',
      asp: 'rakuten',
      category: '経済書籍（楽天）',
      title: '楽天ブックスで読める金融政策・資産形成の厳選本',
      description:
        '楽天ポイントを活用して学べる経済・投資の名著。',
      ctaText: '楽天ブックスで見る',
      url: '', // ← https://hb.afl.rakuten.co.jp/... のURLを設定し、enabled: true にすると表示されます
      a8Html: '',
      enabled: false,
      matchTags: ['book', 'inflation'],
    },
  ],
};

/** Amazonアソシエイト規約に基づく必須表示文言を生成 */
export function getAmazonAssociateDisclosure(
  operatorName: string = AFFILIATE_CONFIG.operatorName
): string {
  const name = operatorName.trim() || '当サイト運営者';
  return `Amazonのアソシエイトとして、${name}は適格販売により収入を得ています。`;
}

/** URLが有効な外部アフィリエイトURLかどうかを判定（空文字・#を除外） */
function isValidExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === '#') return false;
  if (!/^https?:\/\//i.test(trimmed)) return false;
  return true;
}

/** A8のHTMLコードが有効な <a> タグを含んでいるか判定 */
export function hasValidA8Html(item: AffiliateItem): boolean {
  if (item.asp !== 'a8' || !item.a8Html) return false;
  const trimmed = item.a8Html.trim();
  return /<a\s+[^>]*href=["']https?:\/\/[^"']+["'][^>]*>[\s\S]+?<\/a>/i.test(
    trimmed
  );
}

/** アイテムが画面表示可能（enabled かつ URL または A8コードが設定済み）か判定 */
export function isAffiliateItemActive(item: AffiliateItem): boolean {
  if (!item.enabled) return false;
  if (item.asp === 'a8') {
    return hasValidA8Html(item) || isValidExternalUrl(item.url);
  }
  return isValidExternalUrl(item.url);
}

/**
 * AmazonのトラッキングID自動補完を含む最終遷移URLを生成
 * - `amzn.to` 短縮URLや、すでに `tag=` が付与されているURL、楽天・A8のURLは一切改変せずそのまま返します。
 */
export function resolveAffiliateUrl(
  item: AffiliateItem,
  amazonTrackingId: string = AFFILIATE_CONFIG.amazonTrackingId
): string {
  const raw = item.url.trim();
  if (!raw) return '';

  if (
    item.asp === 'amazon' &&
    amazonTrackingId.trim() &&
    /^https?:\/\/(www\.)?amazon\.co\.jp\//i.test(raw)
  ) {
    try {
      const parsed = new URL(raw);
      if (!parsed.searchParams.has('tag')) {
        parsed.searchParams.set('tag', amazonTrackingId.trim());
        return parsed.toString();
      }
    } catch {
      return raw;
    }
  }

  return raw;
}

/**
 * プレイヤーの直前のプレイ状況（円安・高金利・物価高など）に合わせて、
 * 有効なアフィリエイト案件の中から関連度の高い順に表示アイテムを選出します。
 */
export function selectActiveAffiliateItems(
  state?: GameState | null,
  sourceItems: AffiliateItem[] = AFFILIATE_CONFIG.items,
  maxItems: number = AFFILIATE_CONFIG.maxDisplayItems
): AffiliateItem[] {
  const active = sourceItems.filter(isAffiliateItemActive);
  if (active.length === 0) return [];

  const preferredTags: AffiliateMatchTag[] = [];
  if (!state) {
    preferredTags.push('fx', 'securities', 'book', 'inflation');
  } else {
    if (
      state.scenarioId === '2008' ||
      state.usdJpy >= 166 ||
      state.usdJpy <= 85 ||
      state.gameOverReason?.includes('円')
    ) {
      preferredTags.push('fx');
    }
    if (state.jpRate >= 1.75 || state.scenarioId === '1989') {
      preferredTags.push('mortgage');
    }
    if (state.cpi >= 2.5) {
      preferredTags.push('inflation');
    }
    preferredTags.push('securities', 'book');
  }

  const scored = active.map((item, index) => {
    const tags = item.matchTags ?? [];
    let score = 0;
    preferredTags.forEach((pTag, rankIdx) => {
      if (tags.includes(pTag)) {
        score += (preferredTags.length - rankIdx) * 10;
      }
    });
    return { item, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, Math.max(1, maxItems)).map((s) => s.item);
}

/**
 * `?affiliatePreview=1` 指定時のフォールバック用サンプルデータ（本番案件が1件以上有効な場合は本番案件がそのまま表示されます）
 */
export const PREVIEW_AFFILIATE_ITEMS: AffiliateItem[] = [];
