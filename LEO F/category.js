(() => {
  const params = new URLSearchParams(window.location.search);
  const key = params.get('category') || 'best-sellers';
  const category = leoCuratedCategories[key] || leoCuratedCategories['best-sellers'];

  const meta = {
    'best-sellers': { kicker:'CURATED PICKS', title:'Best Sellers', subtitle:'The 10 fragrances our customers keep coming back for.', bottle:'bottle-best' },
    mens: { kicker:'FOR HIM', title:'Mens', subtitle:'10 bold, confident fragrances selected for him.', bottle:'bottle-men' },
    womens: { kicker:'FOR HER', title:'Womens', subtitle:'10 elegant, captivating fragrances selected for her.', bottle:'bottle-women' },
    celebrity: { kicker:'ICONIC CHOICES', title:'Celebrity', subtitle:'10 star-inspired signatures with a statement of their own.', bottle:'bottle-celebrity' }
  };
  const info = meta[key] || meta['best-sellers'];

  document.title = `LEO — ${info.title}`;
  document.getElementById('categoryKicker').textContent = info.kicker;
  document.getElementById('categoryTitle').textContent = info.title;
  document.getElementById('categorySubtitle').textContent = info.subtitle;
  document.getElementById('categoryCount').textContent = `${category.ids.length} fragrances`;
  document.getElementById('categoryBottle').classList.add(info.bottle);

  const grid = document.getElementById('categoryProductGrid');
  const list = category.ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = list.map(productCardHTML).join('');
  bindProductButtons(grid, list);
  grid.querySelectorAll('.product').forEach(el => el.classList.add('visible'));
  enableProductMotion();
})();
