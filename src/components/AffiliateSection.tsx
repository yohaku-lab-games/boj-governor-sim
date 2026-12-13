import React, { useMemo } from 'react';
import {
  AFFILIATE_CONFIG,
  AffiliateItem,
  getAmazonAssociateDisclosure,
  hasValidA8Html,
  PREVIEW_AFFILIATE_ITEMS,
  resolveAffiliateUrl,
  selectActiveAffiliateItems,
} from '../config/affiliateConfig';
import { GameState } from '../types/game';

interface AffiliateSectionProps {
  placement: 'title' | 'result';
  state?: GameState | null;
}

export const AffiliateSection: React.FC<AffiliateSectionProps> = ({
  placement,
  state,
}) => {
  const isPreviewMode = useMemo(() => {
    if (!AFFILIATE_CONFIG.allowQueryPreview || typeof window === 'undefined') {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    return (
      params.get('affiliatePreview') === '1' || params.get('adPreview') === '1'
    );
  }, []);

  const activeItems = useMemo(
    () => selectActiveAffiliateItems(state),
    [state]
  );

  if (!AFFILIATE_CONFIG.sectionEnabled && !isPreviewMode) {
    return null;
  }

  const usingPreviewFallback = isPreviewMode && activeItems.length === 0;
  const displayItems: AffiliateItem[] = usingPreviewFallback
    ? selectActiveAffiliateItems(state, PREVIEW_AFFILIATE_ITEMS, 3)
    : activeItems;

  if (displayItems.length === 0) {
    return null;
  }

  const hasAmazonItem = displayItems.some((item) => item.asp === 'amazon');

  return (
    <aside
      className={`affiliate-section placement-${placement}`}
      aria-label="関連サービス・書籍のご案内（プロモーション）"
    >
      {usingPreviewFallback && (
        <div className="affiliate-preview-banner">
          🛠️ プレビュー表示中（?affiliatePreview=1）：本番環境では{' '}
          <code>affiliateConfig.ts</code> で <code>enabled: true</code>{' '}
          かつURL/A8コード設定済みの案件のみ表示されます。
        </div>
      )}

      <div className="affiliate-header">
        <span className="affiliate-pr-badge">PR</span>
        <span className="affiliate-pr-disclosure">
          {AFFILIATE_CONFIG.prDisclosureText}
        </span>
      </div>

      <div className="affiliate-card-list">
        {displayItems.map((item) => {
          const useRawA8 = item.asp === 'a8' && hasValidA8Html(item);
          const resolvedUrl = useRawA8 ? '' : resolveAffiliateUrl(item);

          return (
            <div
              key={item.id}
              className={`affiliate-card asp-${item.asp}`}
            >
              <div className="affiliate-card-body">
                <div className="affiliate-card-meta">
                  <span className="affiliate-category-pill">
                    {item.category}
                  </span>
                </div>
                <h4 className="affiliate-card-title">{item.title}</h4>
                {item.description && (
                  <p className="affiliate-card-desc">{item.description}</p>
                )}
              </div>

              <div className="affiliate-card-action">
                {useRawA8 ? (
                  /* A8.net規約準拠：<a>タグおよび1x1計測用<img>タグを一切削除・改変せずそのまま描画 */
                  <div
                    className="affiliate-a8-html-wrapper"
                    dangerouslySetInnerHTML={{ __html: item.a8Html }}
                  />
                ) : (
                  <a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className={`affiliate-cta-btn asp-${item.asp}`}
                  >
                    {item.ctaText || '詳細を見る'}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {hasAmazonItem && (
        <p className="affiliate-amazon-disclosure">
          {getAmazonAssociateDisclosure()}
        </p>
      )}
    </aside>
  );
};
