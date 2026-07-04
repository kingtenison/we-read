const CPM_RATE = 1.50;
const AUTHOR_SHARE = 0.70;

export function shouldShowAd(pageNumber: number, adInterval: number): boolean {
  return pageNumber > 0 && pageNumber % adInterval === 0;
}

export function calculateRevenue(impressions: number) {
  const total = impressions * (CPM_RATE / 1000);
  return {
    revenuePlatform: parseFloat((total * (1 - AUTHOR_SHARE)).toFixed(4)),
    revenueAuthor: parseFloat((total * AUTHOR_SHARE).toFixed(4)),
  };
}
