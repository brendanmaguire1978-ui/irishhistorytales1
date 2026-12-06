(() => {
  const toolbar = document.querySelector('.archive-tools');
  const archive = document.getElementById('episode-archive');
  if (!toolbar || !archive) return;
  const query = document.getElementById('archive-query');
  const collection = document.getElementById('archive-collection');
  const count = toolbar.querySelector('.archive-count');
  const empty = document.querySelector('.archive-empty');
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
  const news = document.getElementById('archive-news');
  const cards = [...archive.children, ...(news?.querySelectorAll('article') || [])].map(card => ({
    card, text: normalize(card.textContent.replace(/→/g, ' ').replace(/\bview episode\b/gi, ''))
  }));
  function filter() {
    const terms = normalize(query.value).split(' ').filter(Boolean);
    let shown = 0, newsShown = 0;
    for (const {card, text} of cards) {
      card.hidden = !terms.every(term => /^2\.\d+$/.test(term) ? card.dataset.episodeCode === term : text.includes(term)) ||
        !!(collection.value && collection.value !== card.dataset.collection);
      if (!card.hidden) {
        shown++;
        if (card.dataset.collection === 'news') newsShown++;
      }
    }
    if (news) news.hidden = !newsShown;
    archive.hidden = shown === newsShown;
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' entries';
    empty.hidden = shown > 0;
  }
  query.addEventListener('input', filter);
  collection.addEventListener('change', filter);
  toolbar.querySelector('.archive-clear').addEventListener('click', () => {
    query.value = '';
    collection.value = '';
    filter();
    query.focus();
  });
  toolbar.hidden = false;
  filter();
})();
