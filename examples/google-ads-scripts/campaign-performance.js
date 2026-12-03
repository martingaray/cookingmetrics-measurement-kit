function main() {
  const currency = AdsApp.currentAccount().getCurrencyCode();
  const query = [
    'SELECT campaign.id, campaign.name, campaign.status, metrics.impressions,',
    'metrics.clicks, metrics.cost_micros, metrics.conversions',
    'FROM campaign',
    'WHERE segments.date DURING LAST_7_DAYS',
    'ORDER BY metrics.cost_micros DESC',
  ].join(' ');
  const results = AdsApp.search(query);

  while (results.hasNext()) {
    const { campaign, metrics } = results.next();
    console.log(JSON.stringify({
      campaignId: String(campaign.id),
      campaignName: campaign.name,
      status: campaign.status,
      impressions: Number(metrics.impressions),
      clicks: Number(metrics.clicks),
      cost: Number(metrics.costMicros) / 1_000_000,
      currency,
      conversions: Number(metrics.conversions),
    }));
  }
}
