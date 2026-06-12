export const GOOGLE_REVIEWS = {
  ratingValue: '5.0',
  reviewCount: '33',
  bestRating: '5',
  worstRating: '1',
} as const;

export const getAggregateRating = () => ({
  '@type': 'AggregateRating' as const,
  ratingValue: GOOGLE_REVIEWS.ratingValue,
  reviewCount: GOOGLE_REVIEWS.reviewCount,
  bestRating: GOOGLE_REVIEWS.bestRating,
  worstRating: GOOGLE_REVIEWS.worstRating,
});
