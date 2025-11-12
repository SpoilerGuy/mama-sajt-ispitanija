(function(){
	const translations = {
		lt: {
			'nav.home': 'pagrindinis',
			'nav.entertainment': 'pramogos',
			'nav.workers': 'darbininkai',
			'nav.shop': 'parduotuvė',
			'nav.place': 'vieta',
			'main.title': 'Grožio Studija ONYX',
			'entertainment.title': 'Pramogos',
			'workers.title': 'Darbininkai',
			'shop.title': 'Parduotuvė',
			'place.title': 'Vieta',
			'buy': 'Pirkti',
			'footer.copy': '© 2025 ONYX Grožio Studija'
		},
		en: {
			'nav.home': 'Home',
			'nav.entertainment': 'Entertainment',
			'nav.workers': 'Workers',
			'nav.shop': 'Shop',
			'nav.place': 'Place',
			'main.title': 'ONYX Beauty Studio',
			'entertainment.title': 'Entertainment',
			'workers.title': 'Workers',
			'shop.title': 'Shop',
			'place.title': 'Place',
			'buy': 'Buy',
			'footer.copy': '© 2025 ONYX Beauty Studio'
		}
	};

	function applyTranslations(lang){
		document.querySelectorAll('[data-i18n]').forEach(el=>{
			const key = el.getAttribute('data-i18n');
			const text = (translations[lang] && translations[lang][key]) ? translations[lang][key] : el.textContent;
			el.textContent = text;
		});
	}

	const select = document.getElementById('lang-select');
	const buttons = document.querySelectorAll('.lang-btn');
	const saved = localStorage.getItem('site-lang') || 'lt';

	function setActiveLang(lang){
		applyTranslations(lang);
		localStorage.setItem('site-lang', lang);
		// update UI states
		if(select) select.value = lang;
		buttons.forEach(b=>{
			const is = b.getAttribute('data-lang') === lang;
			b.setAttribute('aria-pressed', is ? 'true' : 'false');
			b.classList.toggle('active', is);
		});
	}

	// initialize
	setActiveLang(saved);

	if(select){
		select.addEventListener('change', function(){
			setActiveLang(select.value);
		});
	}

	if(buttons.length){
		buttons.forEach(btn=>{
			btn.addEventListener('click', function(){
				const v = btn.getAttribute('data-lang');
				setActiveLang(v);
			});
		});
	}

	/* Map overlay behavior: prevent scroll-zoom by blocking interactions until user clicks to activate.
	   Clicking the overlay enables the map (removes overlay). When mouse leaves the map container,
	   the overlay returns and interactions are blocked again. */
	const mapContainers = document.querySelectorAll('.map-container');
	mapContainers.forEach(container => {
		const overlay = container.querySelector('.map-overlay');
		if(!overlay) return;
		// Ensure overlay prevents pointer events by default (CSS handles it).
		overlay.addEventListener('click', function(){
			overlay.classList.add('hidden');
		});
		container.addEventListener('mouseleave', function(){
			overlay.classList.remove('hidden');
		});
		// also prevent wheel on overlay to allow page scroll when hovering map
		overlay.addEventListener('wheel', function(e){
			// allow page to scroll: do not preventDefault; but stop propagation so iframe won't get it
			e.stopPropagation();
		}, {passive:true});
	});
})();

