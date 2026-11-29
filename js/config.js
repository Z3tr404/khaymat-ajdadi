window.KHAYMAT_CONFIG = {
  SUPABASE_URL: 'https://rsupbrbfivqigwnhqtvi.supabase.co',
  SUPABASE_KEY: 'sb_publishable_LCIn_XPjjDn_973yDkuSGw_6TuhEO85',
  CURRENCY: 'دج'
};

window.sb = window.supabase.createClient(
  window.KHAYMAT_CONFIG.SUPABASE_URL,
  window.KHAYMAT_CONFIG.SUPABASE_KEY
);

window.escapeHtml = function (str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.formatDzd = function (amount) {
  const num = Number(amount || 0);
  return `${num.toLocaleString('fr-DZ')} ${window.KHAYMAT_CONFIG.CURRENCY}`;
};
