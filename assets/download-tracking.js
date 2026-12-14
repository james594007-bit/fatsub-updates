window.fatsubDownloadTracking = function (page, formAction) {
  const params = new URLSearchParams(location.search);
  const campaign = new URLSearchParams();
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = params.get(key);
    if (value && /^[a-z0-9][a-z0-9_.-]{0,79}$/i.test(value)) campaign.set(key, value);
  }

  let referrerHost = '';
  try { referrerHost = new URL(document.referrer).hostname; } catch (_) {}
  let entry = 'unknown';
  if (page === 'github-update' && params.get('entry') === 'app-update') entry = 'app-update';
  else if (campaign.size) entry = 'campaign';
  else if (params.get('entry') === 'fathub' || referrerHost === 'fathub.tw' || referrerHost === 'www.fathub.tw') entry = 'fathub';

  const metadata = ['page=' + page, 'entry=' + entry];
  for (const [key, value] of campaign) metadata.push(key + '=' + value);

  function source(event) { return [event, ...metadata].join('|'); }
  function countDownload(platform, action) {
    const body = new URLSearchParams({
      'entry.2042206199': 'download@fatsub.internal',
      'entry.1433476378': platform,
      'entry.583188982': source('下載觸發') + '|action=' + action,
    });
    fetch(formAction, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {});
  }

  return { source, countDownload };
};
