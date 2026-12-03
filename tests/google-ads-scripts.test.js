import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

async function runAdsScript(filename, rows) {
  const source = await readFile(new URL('../examples/google-ads-scripts/' + filename, import.meta.url), 'utf8');
  const logs = [];
  const queries = [];
  const AdsApp = {
    currentAccount: () => ({ getCurrencyCode: () => 'ARS' }),
    search: (query) => {
      queries.push(query);
      let position = 0;
      return {
        hasNext: () => position < rows.length,
        next: () => rows[position++],
      };
    },
  };

  runInNewContext(source + '\nmain();', {
    AdsApp,
    console: { log: (message) => logs.push(JSON.parse(message)) },
  });
  assert.equal(queries.length, 1);
  return { query: queries[0], logs };
}

test('campaign report reads the last seven complete days and converts cost micros', async () => {
  const { query, logs } = await runAdsScript('campaign-performance.js', [
    {
      campaign: { id: 1, name: 'Demo campaign', status: 'ENABLED' },
      metrics: { impressions: '250', clicks: '20', costMicros: '3050000', conversions: '2.5' },
    },
  ]);

  assert.match(query, /metrics\.conversions/);
  assert.match(query, /FROM campaign WHERE segments\.date DURING LAST_7_DAYS/);
  assert.deepEqual(logs, [{
    campaignId: '1',
    campaignName: 'Demo campaign',
    status: 'ENABLED',
    impressions: 250,
    clicks: 20,
    cost: 3.05,
    currency: 'ARS',
    conversions: 2.5,
  }]);
});

test('conversion action inventory preserves classification and reads no tag snippets', async () => {
  const { query, logs } = await runAdsScript('conversion-action-inventory.js', [
    { conversionAction: { id: 7, name: 'Demo purchase', status: 'ENABLED', category: 'PURCHASE', type: 'WEBPAGE', primaryForGoal: false } },
  ]);

  assert.match(query, /FROM conversion_action/);
  assert.match(query, /conversion_action\.primary_for_goal/);
  assert.doesNotMatch(query, /tag_snippets/);
  assert.deepEqual(logs, [{
    conversionActionId: '7',
    name: 'Demo purchase',
    status: 'ENABLED',
    category: 'PURCHASE',
    type: 'WEBPAGE',
    primaryForGoal: false,
  }]);
});

test('both Google Ads scripts handle empty query responses', async () => {
  const scripts = ['campaign-performance.js', 'conversion-action-inventory.js'];
  const results = await Promise.all(scripts.map((script) => runAdsScript(script, [])));
  assert.deepEqual(results.map(({ logs }) => logs), [[], []]);
});
