// ==================== CONSTANTS & HELPERS ====================
const PUBLISHED_BASE_URL = 'https://sriad-creator.github.io/bible-collectible-cards/';

const CATEGORY_COLORS = {
    'Divine': '#DAA520',
    'Theotokos': '#1565C0',
    'Patriarch': '#6D4C41',
    'Matriarch': '#AD1457',
    'Prophet': '#7B1FA2',
    'King': '#9C27B0',
    'Leader': '#C62828',
    'Apostle': '#00838F',
    'Judge': '#E65100',
    'Heroine': '#D81B60',
    'Martyr': '#B71C1C',
    'Saint': '#00695C',
    'Archangel': '#1E88E5',
    'Priest': '#FF8F00'
};

const RARITY_RANK = { Uncommon: 1, Rare: 2, Epic: 3, Legendary: 4 };

const HOLO_LABELS = {
    divine: '✝ Divine Holo',
    celestial: '✧ Celestial',
    legendary: '✦ Prism Holo',
    foil: '◈ Foil'
};

function getCardStoryURL(card) {
    return `${PUBLISHED_BASE_URL}?card=${encodeURIComponent(card.slug)}`;
}

// Cache generated QR SVG strings per card slug (encodes direct Synaxarium / Bible chapter / biography URL)
const qrCache = new Map();
function getCardQR(card, level = 'L') {
    const key = `${card.slug}_${level}`;
    if (!qrCache.has(key)) {
        const target = getPrimaryReadingTarget(card);
        qrCache.set(key, window.BibleQR.toSVG(target.url, { level, margin: 2, fg: '#1a1a2e', bg: '#ffffff' }));
    }
    return qrCache.get(key);
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.4 + 0.1,
            color: Math.random() > 0.7 ? '#ffd700' : '#ffffff'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(animate);
    }
    animate();
}

// ==================== CARD RENDERING ====================
function createCardHTML(card, index) {
    const catColor = CATEGORY_COLORS[card.category] || '#555';
    const abMeta = ABILITY_TYPES[card.ability.type] || { label: 'Ability', icon: '✦', color: '#444', rule: card.ability.desc };

    const statBars = STAT_META.map(s => {
        const val = card.stats[s.key];
        const pct = val * 10;
        return `
            <div class="stat-row stat-${s.key}">
                <span class="stat-label">${s.label}</span>
                <div class="stat-bar-bg">
                    <div class="stat-bar-fill" style="width:${pct}%"></div>
                </div>
                <span class="stat-value">${val}</span>
            </div>`;
    }).join('');

    const holoBadge = card.holo && card.holo !== 'none'
        ? `<span class="holo-tag ${card.holo}">${HOLO_LABELS[card.holo]}</span>`
        : '';

    const qrSVG = getCardQR(card, 'L');

    return `
    <div class="card-wrapper" data-rarity="${card.rarity}" data-category="${card.category}" data-holo="${card.holo}" data-slug="${card.slug}" style="animation-delay: ${Math.min(index * 0.03, 0.7)}s">
        <div class="card" id="card-${card.slug}">
            <div class="card-face card-front">
                ${holoBadge}
                <div class="card-image-area">
                    <img class="card-art-img" src="${card.image}" alt="${card.name}" loading="lazy">
                    <div class="card-category-strip" style="background: ${catColor}">${card.category}</div>
                </div>
                <div class="card-name-area">
                    <div class="card-name">${card.name}</div>
                    <div class="card-title-sub">${card.title}</div>
                </div>
            </div>
            <div class="card-face card-back">
                <div class="back-header" style="border-color: ${catColor}">
                    <div class="back-name">${card.name}</div>
                    <div class="back-title">${card.title}</div>
                </div>
                <div class="back-body">
                    <div class="back-verse-wrap" style="border-color: ${catColor}">
                        <div class="back-verse">${card.verse}</div>
                        <div class="back-reference">— ${card.reference}</div>
                    </div>
                    <div class="back-ability">
                        <div class="ability-top-row">
                            <span class="ability-name">${abMeta.icon} ${card.ability.name}</span>
                            <span class="ability-type-chip" style="background: ${abMeta.color}">${abMeta.label}</span>
                        </div>
                        <div class="ability-rule">${abMeta.rule}</div>
                    </div>
                    <div class="back-stats">${statBars}</div>
                </div>
                <div class="back-footer">
                    <div class="back-meta-col">
                        <div class="back-badges-inline">
                            <span class="back-category-badge" style="background: ${catColor}">${card.category}</span>
                            <span class="back-rarity-badge ${card.rarity}">${card.rarity}</span>
                        </div>
                        <button type="button" class="story-open-btn" data-story-slug="${card.slug}">📖 Read Story</button>
                    </div>
                    <div class="back-qr-box" data-story-slug="${card.slug}" title="Scan QR → ${getPrimaryReadingTarget(card).label} (or click for Story)">
                        ${qrSVG}
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}

function renderCards(cards) {
    const grid = document.getElementById('card-grid');
    grid.innerHTML = cards.map((c, i) => createCardHTML(c, i)).join('');
    document.getElementById('collected-count').textContent = cards.length;
    attachCardEvents();
}

// ==================== CARD INTERACTIONS ====================
function attachCardEvents() {
    document.querySelectorAll('.card-wrapper').forEach(wrapper => {
        const card = wrapper.querySelector('.card');

        wrapper.addEventListener('click', (e) => {
            const storyTrigger = e.target.closest('[data-story-slug]');
            if (storyTrigger) {
                e.stopPropagation();
                openStoryModal(storyTrigger.dataset.storySlug);
                return;
            }
            card.style.transform = '';
            card.classList.add('flipping');
            card.classList.toggle('flipped');
            setTimeout(() => card.classList.remove('flipping'), 800);
        });

        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -8;
            const rotY = ((x - cx) / cx) * 8;
            const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI) + 180;

            if (!card.classList.contains('flipped')) {
                card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            }
            wrapper.style.setProperty('--holo-angle', `${angle}deg`);
            card.querySelector('.card-front').style.setProperty('--holo-angle', `${angle}deg`);
        });

        wrapper.addEventListener('mouseleave', () => {
            if (!card.classList.contains('flipped')) {
                card.style.transform = '';
            }
        });

        const holo = wrapper.dataset.holo;
        if (holo === 'divine' || holo === 'celestial' || holo === 'legendary') {
            addSparkles(wrapper, holo === 'divine' ? 7 : 5);
        }
    });
}

function addSparkles(wrapper, count = 5) {
    const front = wrapper.querySelector('.card-front');
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 88 + 6}%`;
        sparkle.style.top = `${Math.random() * 78 + 6}%`;
        sparkle.style.animationDelay = `${Math.random() * 2.2}s`;
        sparkle.style.animationDuration = `${1.1 + Math.random() * 1.4}s`;
        front.appendChild(sparkle);
    }
}

// ==================== FILTERING ====================
let activeCategory = 'all';
let activeRarity = 'all';
let activeHolo = 'all';
let searchQuery = '';

function filterCards() {
    const filtered = CARDS.filter(card => {
        const catMatch = activeCategory === 'all' || card.category === activeCategory;
        const rarMatch = activeRarity === 'all' || card.rarity === activeRarity;
        const holoMatch = activeHolo === 'all'
            || (activeHolo === 'holos' && (card.holo === 'divine' || card.holo === 'celestial' || card.holo === 'legendary'))
            || card.holo === activeHolo;
        const abMeta = ABILITY_TYPES[card.ability.type];
        const searchMatch = searchQuery === ''
            || card.name.toLowerCase().includes(searchQuery)
            || card.title.toLowerCase().includes(searchQuery)
            || card.category.toLowerCase().includes(searchQuery)
            || card.ability.name.toLowerCase().includes(searchQuery)
            || (abMeta && abMeta.label.toLowerCase().includes(searchQuery))
            || card.reference.toLowerCase().includes(searchQuery);
        return catMatch && rarMatch && holoMatch && searchMatch;
    });
    renderCards(filtered);
}

function bindFilterGroup(containerId, setter) {
    document.getElementById(containerId).addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll(`#${containerId} .filter-btn`).forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            setter(e.target.dataset.filter);
            filterCards();
        }
    });
}

bindFilterGroup('category-filters', v => { activeCategory = v; });
bindFilterGroup('rarity-filters', v => { activeRarity = v; });
bindFilterGroup('holo-filters', v => { activeHolo = v; });

document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    filterCards();
});

// ==================== STORY & QR MODAL ====================
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalContainer = document.getElementById('modal-card-container');

// Verified direct Coptic Synaxarium entries on copticchurch.net/synaxarium/<month>_<day>.html
const SYNAXARIUM_LINKS = {
    'virgin-mary':               { code: '5_21',  date: 'Toba 21' },
    'elijah':                    { code: '5_6',   date: 'Toba 6' },
    'daniel':                    { code: '7_23',  date: 'Baramhat 23' },
    'job':                       { code: '9_2',   date: 'Bashans 2' },
    'king-hezekiah':             { code: '12_4',  date: 'Mesra 4' },
    'joel':                      { code: '2_21',  date: 'Baba 21' },
    'saint-paul':                { code: '11_5',  date: 'Abib 5' },
    'saint-peter':               { code: '11_5',  date: 'Abib 5' },
    'saint-john':                { code: '5_4',   date: 'Toba 4' },
    'saint-mark':                { code: '8_30',  date: 'Baramouda 30' },
    'pope-athanasius':           { code: '9_7',   date: 'Bashans 7' },
    'saint-anthony':             { code: '5_22',  date: 'Toba 22' },
    'saint-george':              { code: '8_23',  date: 'Baramouda 23' },
    'mary-magdalene':            { code: '11_28', date: 'Abib 28' },
    'saint-matthew':             { code: '2_12',  date: 'Baba 12' },
    'saint-stephen':             { code: '5_1',   date: 'Toba 1' },
    'saint-mina':                { code: '3_15',  date: 'Hathor 15' },
    'saint-thomas':              { code: '9_26',  date: 'Bashans 26' },
    'saint-andrew':              { code: '4_4',   date: 'Kiahk 4' },
    'saint-barnabas':            { code: '4_21',  date: 'Kiahk 21' },
    'saint-luke':                { code: '2_22',  date: 'Baba 22' },
    'saint-timothy':             { code: '5_23',  date: 'Toba 23' },
    'saint-philip':              { code: '3_18',  date: 'Hathor 18' },
    'lazarus':                   { code: '7_17',  date: 'Baramhat 17' },
    'saint-marina':              { code: '11_23', date: 'Abib 23' },
    'saint-demiana':             { code: '5_13',  date: 'Toba 13' },
    'saint-barbara':             { code: '4_8',   date: 'Kiahk 8' },
    'pope-kyrillos-vi':          { code: '6_30',  date: 'Amshir 30' },
    'saint-mercurius':           { code: '3_25',  date: 'Hathor 25' },
    'saint-moses-the-black':     { code: '10_24', date: 'Paona 24' },
    'archangel-michael':         { code: '3_12',  date: 'Hathor 12' },
    'archangel-raphael':         { code: '13_3',  date: 'Nasie 3' },
    'saint-bishoy':              { code: '11_8',  date: 'Abib 8' },
    'saint-john-the-baptist':    { code: '1_2',   date: 'Tout 2' },
    'archangel-gabriel':         { code: '4_22',  date: 'Kiahk 22' },
    'simeon-the-elder':          { code: '6_8',   date: 'Amshir 8' },
    'the-three-holy-youth':      { code: '9_10',  date: 'Bashans 10' },
    'cornelius':                 { code: '3_23',  date: 'Hathor 23' },
    'saint-james':               { code: '8_17',  date: 'Baramouda 17' },
    'saint-mary-of-egypt':       { code: '8_6',   date: 'Baramouda 6' },
    'saint-pachomius':           { code: '9_14',  date: 'Bashans 14' },
    'saint-macarius-the-great':  { code: '7_27',  date: 'Baramhat 27' },
    'saint-paul-the-hermit':     { code: '6_2',   date: 'Amshir 2' },
    'pope-cyril-the-great':      { code: '11_3',  date: 'Abib 3' },
    'saint-karas':               { code: '11_8',  date: 'Abib 8' },
    'saint-abaskhyroun':         { code: '10_7',  date: 'Paona 7' },
    'saint-justus':              { code: '11_15', date: 'Abib 15' },
    'saint-bartholomew':         { code: '1_1',   date: 'Tout 1' },
    'saint-matthias':            { code: '7_8',   date: 'Baramhat 8' },
    'saint-jude-thaddaeus':      { code: '11_2',  date: 'Abib 2' },
    'saint-thekla':              { code: '1_23',  date: 'Tout 23' },
    'saint-abraam-of-fayoum':    { code: '10_3',  date: 'Paona 3' },
    'pope-dioscorus':            { code: '1_7',   date: 'Tout 7' },
    'saint-helena':              { code: '9_9',   date: 'Bashans 9' },
    'saint-ignatius-of-antioch': { code: '4_24',  date: 'Kiahk 24' },
    'pope-peter-the-seal':       { code: '3_29',  date: 'Hathor 29' },
    'saint-basil-the-great':     { code: '1_13',  date: 'Tout 13' },
    'saint-ephrem-the-syrian':   { code: '11_15', date: 'Abib 15' },
    'archangel-suriel':          { code: '5_27',  date: 'Toba 27' },
    'saint-abanoub':             { code: '11_24', date: 'Abib 24' },
    'anba-noufer':               { code: '10_16', date: 'Paona 16' },
    'saint-john-the-short':      { code: '2_20',  date: 'Baba 20' },
    'the-maccabee-martyrs':      { code: '12_8',  date: 'Mesra 8' },
    'saint-john-chrysostom':     { code: '3_17',  date: 'Hathor 17' },
    'saint-reweis':              { code: '2_21',  date: 'Baba 21' }
};

// Direct biography pages for beloved Coptic saints not listed in the classic copticchurch.net Synaxarium dates
const DIRECT_BIO_LINKS = {
    'pope-shenouda-iii':            { label: '☦ Read Biography (Pope Shenouda III)', url: 'https://en.wikipedia.org/wiki/Pope_Shenouda_III_of_Alexandria' },
    'saint-verena':                 { label: '☦ Read Biography (Saint Verena)', url: 'https://en.wikipedia.org/wiki/Saint_Verena' },
    'saint-catherine':              { label: '☦ Read Biography (St. Catherine)', url: 'https://en.wikipedia.org/wiki/Catherine_of_Alexandria' },
    'didymus-the-blind':            { label: '☦ Read Biography (Didymus the Blind)', url: 'https://en.wikipedia.org/wiki/Didymus_the_Blind' },
    'saint-clement-of-alexandria':  { label: '☦ Read Biography (St. Clement)', url: 'https://en.wikipedia.org/wiki/Clement_of_Alexandria' }
};

// Curated Introduction / Story-Start chapters for Biblical figures whose card quote comes later in their life
const BIBLE_INTRO_CHAPTERS = {
    'jesus-christ':         { ref: 'John 1',            version: 'NKJV' },
    'moses':                { ref: 'Exodus 2-3',        version: 'NKJV' },
    'abraham':              { ref: 'Genesis 12',        version: 'NKJV' },
    'king-david':           { ref: '1 Samuel 16-17',    version: 'NKJV' },
    'elijah':               { ref: '1 Kings 17',        version: 'NKJV' },
    'daniel':               { ref: 'Daniel 1',          version: 'NKJV' },
    'solomon':              { ref: '1 Kings 3',         version: 'NKJV' },
    'joseph':               { ref: 'Genesis 37',        version: 'NKJV' },
    'samson':               { ref: 'Judges 13-14',      version: 'NKJV' },
    'esther':               { ref: 'Esther 2',          version: 'NKJV' },
    'isaiah':               { ref: 'Isaiah 6',          version: 'NKJV' },
    'jonah':                { ref: 'Jonah 1',           version: 'NKJV' },
    'jacob':                { ref: 'Genesis 25',        version: 'NKJV' },
    'elisha':               { ref: '1 Kings 19',        version: 'NKJV' },
    'deborah':              { ref: 'Judges 4',          version: 'NKJV' },
    'nehemiah':             { ref: 'Nehemiah 1',        version: 'NKJV' },
    'eve':                  { ref: 'Genesis 2',         version: 'NKJV' },
    'isaac':                { ref: 'Genesis 21',        version: 'NKJV' },
    'miriam':               { ref: 'Exodus 2',          version: 'NKJV' },
    'ezekiel':              { ref: 'Ezekiel 1-2',       version: 'NKJV' },
    'micah':                { ref: 'Micah 1',           version: 'NKJV' },
    'caleb':                { ref: 'Numbers 13-14',     version: 'NKJV' },
    'martha':               { ref: 'Luke 10',           version: 'NKJV' },
    'aaron':                { ref: 'Exodus 4',          version: 'NKJV' },
    'king-hezekiah':        { ref: '2 Kings 18',        version: 'NKJV' },
    'melchizedek':          { ref: 'Genesis 14',        version: 'NKJV' },
    'hosea':                { ref: 'Hosea 1',           version: 'NKJV' },
    'amos':                 { ref: 'Amos 1',            version: 'NKJV' },
    'habakkuk':             { ref: 'Habakkuk 1',        version: 'NKJV' },
    'zechariah':            { ref: 'Zechariah 1',       version: 'NKJV' },
    'malachi':              { ref: 'Malachi 1',         version: 'NKJV' },
    'jael':                 { ref: 'Judges 4',          version: 'NKJV' },
    'priscilla-and-aquila': { ref: 'Acts 18',           version: 'NKJV' },
    'judith':               { ref: 'Judith 8',          version: 'NRSVCE' },
    'tobit':                { ref: 'Tobit 1',           version: 'NRSVCE' },
    'jonathan':             { ref: '1 Samuel 14',       version: 'NKJV' },
    'joel':                 { ref: 'Joel 1',            version: 'NKJV' },
    'zephaniah':            { ref: 'Zephaniah 1',       version: 'NKJV' },
    'zipporah':             { ref: 'Exodus 2',          version: 'NKJV' },
    'king-jehoshaphat':     { ref: '2 Chronicles 17',   version: 'NKJV' }
};

function getBibleChapterInfo(card) {
    const curated = BIBLE_INTRO_CHAPTERS[card.slug];
    if (curated) {
        const url = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(curated.ref)}&version=${curated.version}`;
        return { chapterRef: curated.ref, version: curated.version, url, isIntro: true };
    }
    const bibleMatch = card.reference.match(/^((?:[1-3]\s+)?[A-Za-z]+(?:\s+[A-Za-z]+)?)\s+(\d+)(?::\d+(?:-\d+)?)?$/);
    if (!bibleMatch) return null;
    const book = bibleMatch[1];
    const chap = parseInt(bibleMatch[2], 10);
    const chapterRef = `${book} ${chap}`;
    // Use NRSVCE for Deuterocanonical books not present in NKJV on BibleGateway
    const isDeuterocanon = ['Tobit', 'Judith', '1 Maccabees', '2 Maccabees'].includes(book)
        || (book === 'Daniel' && chap >= 13);
    const version = isDeuterocanon ? 'NRSVCE' : 'NKJV';
    const url = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(chapterRef)}&version=${version}`;
    return { chapterRef, version, url, isIntro: false };
}

// Primary destination encoded directly into each card's scannable QR code
function getPrimaryReadingTarget(card) {
    const synax = SYNAXARIUM_LINKS[card.slug];
    const bio = DIRECT_BIO_LINKS[card.slug];
    const bible = getBibleChapterInfo(card);
    const isOldTestamentHero = card.era && card.era.startsWith('Old Testament') && card.category !== 'Martyr' && card.category !== 'Saint';

    // Biblical Old Testament figures (and Jesus Christ) open their full Bible chapter directly
    if (card.slug === 'jesus-christ' && bible) {
        return { url: bible.url, label: `${bible.chapterRef} (${bible.version})` };
    }
    if (isOldTestamentHero && bible) {
        return { url: bible.url, label: `${bible.chapterRef} (${bible.version})` };
    }
    // Coptic Saints, Martyrs, Theotokos, Archangels, Apostles, and Church Fathers open the Coptic Synaxarium directly
    if (synax) {
        return {
            url: `https://www.copticchurch.net/synaxarium/${synax.code}.html`,
            label: `Coptic Synaxarium (${synax.date})`
        };
    }
    if (bio) {
        return { url: bio.url, label: `${card.name} Biography` };
    }
    if (bible) {
        return { url: bible.url, label: `${bible.chapterRef} (${bible.version})` };
    }
    return { url: getCardStoryURL(card), label: `${card.name} Story` };
}

function getFullReadingLinks(card) {
    const links = [];
    const bible = getBibleChapterInfo(card);
    if (bible) {
        const prefix = bible.isIntro ? 'Start Story:' : 'Read';
        links.push(`<a class="reading-ext-btn bible-btn" href="${bible.url}" target="_blank" rel="noopener noreferrer">📖 ${prefix} ${bible.chapterRef} (${bible.version})</a>`);
    }
    const synax = SYNAXARIUM_LINKS[card.slug];
    if (synax) {
        const url = `https://www.copticchurch.net/synaxarium/${synax.code}.html`;
        links.push(`<a class="reading-ext-btn synax-btn" href="${url}" target="_blank" rel="noopener noreferrer">☦ Coptic Synaxarium (${synax.date})</a>`);
    } else if (DIRECT_BIO_LINKS[card.slug]) {
        const bio = DIRECT_BIO_LINKS[card.slug];
        links.push(`<a class="reading-ext-btn synax-btn" href="${bio.url}" target="_blank" rel="noopener noreferrer">${bio.label}</a>`);
    }
    return links.join('');
}

function openStoryModal(slug, updateUrl = true) {
    const card = CARDS.find(c => c.slug === slug);
    if (!card) return;

    const catColor = CATEGORY_COLORS[card.category] || '#555';
    const abMeta = ABILITY_TYPES[card.ability.type];
    const qrSVG = getCardQR(card, 'M');
    const qrTarget = getPrimaryReadingTarget(card);
    const shareURL = qrTarget.url;

    const holoPill = card.holo !== 'none'
        ? `<span class="holo-tag ${card.holo}" style="position:static;display:inline-block;">${HOLO_LABELS[card.holo]}</span>`
        : '';

    const statsHTML = STAT_META.map(s => `
        <div class="story-stat-pill">
            <span class="stat-pill-icon">${s.icon}</span>
            <small>${s.label}</small>
            <strong>${card.stats[s.key]}</strong>
        </div>
    `).join('');

    modalContainer.innerHTML = `
        <div class="story-layout">
            <div class="story-portrait-col">
                <div class="story-portrait">
                    <img src="${card.image}" alt="${card.name}">
                </div>
                <div class="story-qr-panel">
                    <div class="story-qr-svg">${qrSVG}</div>
                    <div class="story-qr-caption">Scan → ${qrTarget.label}</div>
                    <div class="story-qr-actions">
                        <button type="button" class="qr-action-btn" id="copy-story-link">Copy Link</button>
                        <button type="button" class="qr-action-btn" id="download-qr-svg">Save QR SVG</button>
                    </div>
                </div>
            </div>
            <div class="story-info-col">
                <div class="story-badges">
                    <span class="back-category-badge" style="background:${catColor}">${card.category}</span>
                    <span class="back-rarity-badge ${card.rarity}">${card.rarity}</span>
                    ${holoPill}
                    <span class="story-era-badge">${card.era}</span>
                </div>
                <h2 class="story-name" id="story-name">${card.name}</h2>
                <div class="story-subtitle">${card.title}</div>
                <p class="story-bio">${card.story}</p>
                <div class="story-reading-links">${getFullReadingLinks(card)}</div>
                <div class="story-verse-card">
                    <p>${card.verse}</p>
                    <span>— ${card.reference}</span>
                </div>
                <div class="story-ability-card">
                    <div class="story-ability-head">
                        <strong>${abMeta.icon} ${card.ability.name}</strong>
                        <span class="ability-type-chip" style="background:${abMeta.color}">${abMeta.label}</span>
                    </div>
                    <p class="story-ability-lore">${card.ability.desc}</p>
                    <p class="story-ability-mech">Game Effect: ${abMeta.rule}</p>
                </div>
                <div class="story-stats-grid">${statsHTML}</div>
            </div>
        </div>
    `;

    document.getElementById('copy-story-link').addEventListener('click', (e) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareURL).then(() => {
                e.target.textContent = 'Copied!';
                setTimeout(() => { e.target.textContent = 'Copy Link'; }, 1600);
            });
        }
    });

    document.getElementById('download-qr-svg').addEventListener('click', () => {
        const blob = new Blob([qrSVG], { type: 'image/svg+xml;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `qr-${card.slug}.svg`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    modalOverlay.classList.add('active');
    if (updateUrl && window.history && window.history.replaceState) {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set('card', card.slug);
            window.history.replaceState({}, '', url);
        } catch (_) {}
    }
}

function closeStoryModal() {
    modalOverlay.classList.remove('active');
    if (window.history && window.history.replaceState) {
        try {
            const url = new URL(window.location.href);
            url.searchParams.delete('card');
            url.searchParams.delete('c');
            window.history.replaceState({}, '', url);
        } catch (_) {}
    }
}

modalClose.addEventListener('click', closeStoryModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeStoryModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeStoryModal();
});

// ==================== MODE SWITCHER ====================
const collectionView = document.getElementById('collection-view');
const battleView = document.getElementById('battle-view');
const modeButtons = document.querySelectorAll('.mode-btn');

function setMode(mode) {
    modeButtons.forEach(btn => {
        const active = btn.dataset.mode === mode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (mode === 'battle') {
        collectionView.classList.add('hidden');
        battleView.classList.remove('hidden');
        if (!battleState.started) startBattleMatch();
    } else {
        battleView.classList.add('hidden');
        collectionView.classList.remove('hidden');
    }
}

modeButtons.forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

// ==================== 1v1 FAITH DUEL ENGINE ====================
const battleState = {
    started: false,
    ruleMode: 'dice',
    rounds: 5,
    currentRound: 0,
    p1Deck: [],
    p2Deck: [],
    p1Score: 0,
    p2Score: 0,
    p1NextBuff: { all: 0, chosen: 0 },
    p2NextBuff: { all: 0, chosen: 0 },
    peeked: false,
    rerolled: false,
    wildSix: false,
    rolledValue: null,
    resolved: false,
    chosenStat: null,
    history: []
};

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function getBattlePool(deckChoice) {
    if (deckChoice === 'holos') {
        return CARDS.filter(c => c.holo === 'divine' || c.holo === 'celestial' || c.holo === 'legendary');
    }
    if (deckChoice === 'ot') {
        return CARDS.filter(c => c.era.startsWith('Old Testament'));
    }
    if (deckChoice === 'nt') {
        return CARDS.filter(c => !c.era.startsWith('Old Testament'));
    }
    return CARDS;
}

function startBattleMatch() {
    const rounds = parseInt(document.getElementById('battle-rounds').value, 10) || 5;
    const deckChoice = document.getElementById('battle-deck').value || 'all';
    const ruleMode = document.getElementById('battle-rules').value || 'dice';
    const pool = shuffle(getBattlePool(deckChoice));

    battleState.started = true;
    battleState.ruleMode = ruleMode;
    battleState.rounds = Math.min(rounds, Math.floor(pool.length / 2));
    battleState.currentRound = 0;
    battleState.p1Deck = pool.slice(0, battleState.rounds);
    battleState.p2Deck = pool.slice(battleState.rounds, battleState.rounds * 2);
    battleState.p1Score = 0;
    battleState.p2Score = 0;
    battleState.p1NextBuff = { all: 0, chosen: 0 };
    battleState.p2NextBuff = { all: 0, chosen: 0 };
    battleState.history = [];

    document.getElementById('battle-summary').classList.add('hidden');
    document.getElementById('battle-stage').classList.remove('hidden');
    loadBattleRound();
}

function renderBattleCardHTML(card, { interactive, chosenStat, highlight, buffText }) {
    const catColor = CATEGORY_COLORS[card.category] || '#555';
    const abMeta = ABILITY_TYPES[card.ability.type];
    const holoPill = card.holo !== 'none'
        ? `<span class="holo-tag ${card.holo}" style="position:static;display:inline-block;">${HOLO_LABELS[card.holo]}</span>`
        : '';

    const statsButtons = STAT_META.map(s => {
        const isChosen = chosenStat === s.key;
        return `
            <button type="button" class="battle-stat-btn ${isChosen ? 'chosen-stat' : ''}" data-stat="${s.key}" ${interactive ? '' : 'disabled'}>
                <span>${s.icon} ${s.label}</span>
                <span class="b-stat-val">${card.stats[s.key]}</span>
            </button>`;
    }).join('');

    return `
        <div class="battle-card ${highlight || ''}">
            <div class="battle-card-top" style="border-color:${catColor}">
                <img class="battle-thumb" src="${card.image}" alt="${card.name}" data-battle-story="${card.slug}" title="Click portrait to read story">
                <div class="battle-card-meta">
                    <h3>${card.name}</h3>
                    <div class="b-sub">${card.title}</div>
                    <div class="b-badges">
                        <span class="back-category-badge" style="background:${catColor}">${card.category}</span>
                        <span class="back-rarity-badge ${card.rarity}">${card.rarity}</span>
                        ${holoPill}
                    </div>
                </div>
            </div>
            <div class="battle-ability-strip">
                <div class="ab-head">
                    <strong>${abMeta.icon} ${card.ability.name}</strong>
                    <span class="ability-type-chip" style="background:${abMeta.color}">${abMeta.label}</span>
                </div>
                <p>${abMeta.rule}</p>
            </div>
            <div class="battle-stats-list">${statsButtons}</div>
        </div>
    `;
}

function renderFaceDownCard() {
    return `
        <div class="battle-card-facedown">
            <div class="facedown-emblem">✝</div>
            <div class="facedown-label">Bible Collectible Cards</div>
            <div class="facedown-sub">Hidden Card — Choose a stat to reveal!</div>
        </div>
    `;
}

function formatBuffLabel(buff) {
    const parts = [];
    if (buff.all > 0) parts.push(`+${buff.all} all stats (Shepherd's Call)`);
    if (buff.chosen > 0) parts.push(`+${buff.chosen} stat (Generous Grace)`);
    return parts.join(' · ');
}

function loadBattleRound() {
    battleState.peeked = false;
    battleState.rerolled = false;
    battleState.wildSix = false;
    battleState.rolledValue = null;
    battleState.resolved = false;
    battleState.chosenStat = null;

    const p1 = battleState.p1Deck[battleState.currentRound];
    const isDice = battleState.ruleMode === 'dice';

    document.getElementById('p1-score').textContent = battleState.p1Score;
    document.getElementById('p2-score').textContent = battleState.p2Score;
    document.getElementById('p1-buff').textContent = '';
    document.getElementById('p2-buff').textContent = '';
    document.getElementById('battle-round-label').textContent = `Round ${battleState.currentRound + 1} / ${battleState.rounds}`;
    document.getElementById('battle-turn-label').textContent = isDice
        ? 'Roll the die to pick the Gift Stat (6 = Wild Grace — each picks!)'
        : 'Your turn — choose one of the 5 gift stats!';

    const p1Slot = document.getElementById('p1-card-slot');
    const p2Slot = document.getElementById('p2-card-slot');
    p1Slot.innerHTML = renderBattleCardHTML(p1, { interactive: !isDice });
    p2Slot.innerHTML = renderFaceDownCard();

    const dicePanel = document.getElementById('battle-dice-panel');
    const diceCube = document.getElementById('battle-dice-cube');
    const rollBtn = document.getElementById('battle-roll-btn');
    dicePanel.classList.toggle('hidden', !isDice);
    diceCube.textContent = '🎲';
    diceCube.className = 'dice-cube';
    rollBtn.disabled = false;
    rollBtn.textContent = '🎲 Roll Dice';
    rollBtn.classList.remove('hidden');

    // In Classic Call, show Peek button for PROPHETIC_SIGHT; in Dice Duel, Prophetic Sight unlocks Re-roll after rolling
    const peekWrap = document.getElementById('battle-peek-wrap');
    peekWrap.classList.toggle('hidden', isDice || p1.ability.type !== 'PROPHETIC_SIGHT');

    document.getElementById('battle-result-box').innerHTML = isDice
        ? `<p class="battle-prompt">Click <strong>🎲 Roll Dice</strong> to determine which gift stat <strong>${p1.name}</strong> battles with!</p>`
        : `<p class="battle-prompt">Click a <strong>gift stat</strong> on <strong>${p1.name}</strong> to challenge your opponent!</p>`;
    document.getElementById('battle-next-btn').classList.add('hidden');

    bindBattleSlotClicks();
}

function getBestStatKey(card) {
    let bestKey = STAT_META[0].key;
    let bestVal = -1;
    for (const s of STAT_META) {
        if (card.stats[s.key] > bestVal) {
            bestVal = card.stats[s.key];
            bestKey = s.key;
        }
    }
    return bestKey;
}

function executeDiceRoll(isReroll = false) {
    if (battleState.resolved || battleState.ruleMode !== 'dice') return;
    const rollBtn = document.getElementById('battle-roll-btn');
    const diceCube = document.getElementById('battle-dice-cube');
    rollBtn.disabled = true;
    diceCube.classList.remove('wild-six');
    diceCube.classList.add('rolling');

    let ticks = 0;
    const anim = setInterval(() => {
        diceCube.textContent = String(Math.floor(Math.random() * 6) + 1);
        ticks++;
        if (ticks >= 7) {
            clearInterval(anim);
            diceCube.classList.remove('rolling');
            const roll = Math.floor(Math.random() * 6) + 1;
            battleState.rolledValue = roll;
            diceCube.textContent = String(roll);

            const p1 = battleState.p1Deck[battleState.currentRound];
            const prefix = isReroll ? '👁 Re-rolled ' : '🎲 Rolled ';

            if (roll === 6) {
                battleState.wildSix = true;
                diceCube.classList.add('wild-six');
                rollBtn.classList.add('hidden');
                document.getElementById('battle-turn-label').textContent = '🌟 Rolled a 6 (Wild Grace)! Pick your preferred stat!';
                document.getElementById('p1-card-slot').innerHTML = renderBattleCardHTML(p1, { interactive: true });
                bindBattleSlotClicks();
                document.getElementById('battle-result-box').innerHTML =
                    `<p class="battle-prompt">🌟 <strong>${prefix}6 — Wild Grace!</strong> Both players choose their own preferred stat! Click your best stat on <strong>${p1.name}</strong>.</p>`;
            } else {
                const statObj = STAT_META[roll - 1];
                rollBtn.classList.add('hidden');
                // If player has PROPHETIC_SIGHT and hasn't re-rolled yet, offer Keep vs Re-roll!
                if (p1.ability.type === 'PROPHETIC_SIGHT' && !battleState.rerolled) {
                    document.getElementById('battle-turn-label').textContent = `👁 Prophetic Sight: Keep ${statObj.label} or re-roll once!`;
                    document.getElementById('battle-result-box').innerHTML = `
                        <p class="battle-prompt">🎲 Rolled <strong>${roll} (${statObj.label})</strong> — ${p1.name}'s ${statObj.label} is <strong>${p1.stats[statObj.key]}</strong>.</p>
                        <div class="reroll-actions">
                            <button type="button" class="gold-action-btn" id="keep-roll-btn">Battle with ${statObj.label}</button>
                            <button type="button" class="peek-btn" id="use-reroll-btn">👁 Re-roll Die (Once)</button>
                        </div>
                    `;
                    document.getElementById('keep-roll-btn').addEventListener('click', () => {
                        resolveBattleRound(statObj.key, statObj.key, `🎲 Rolled ${roll} (${statObj.label})`);
                    });
                    document.getElementById('use-reroll-btn').addEventListener('click', () => {
                        battleState.rerolled = true;
                        executeDiceRoll(true);
                    });
                } else {
                    resolveBattleRound(statObj.key, statObj.key, `${prefix}${roll} (${statObj.label})`);
                }
            }
        }
    }, 60);
}

document.getElementById('battle-roll-btn').addEventListener('click', () => executeDiceRoll(false));

function bindBattleSlotClicks() {
    document.querySelectorAll('#p1-card-slot .battle-stat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (battleState.resolved) return;
            const p1Stat = btn.dataset.stat;
            if (battleState.wildSix) {
                const p2 = battleState.p2Deck[battleState.currentRound];
                const p2Stat = getBestStatKey(p2);
                resolveBattleRound(p1Stat, p2Stat, '🌟 Rolled 6 (Wild Grace — Gift vs. Gift)');
            } else {
                resolveBattleRound(p1Stat, p1Stat, null);
            }
        });
    });
    document.querySelectorAll('[data-battle-story]').forEach(el => {
        el.addEventListener('click', () => openStoryModal(el.dataset.battleStory));
    });
}

document.getElementById('battle-peek-btn').addEventListener('click', () => {
    if (battleState.resolved || battleState.peeked) return;
    battleState.peeked = true;
    const p2 = battleState.p2Deck[battleState.currentRound];
    document.getElementById('p2-card-slot').innerHTML = renderBattleCardHTML(p2, { interactive: false });
    document.getElementById('battle-peek-wrap').classList.add('hidden');
    document.getElementById('battle-result-box').innerHTML =
        `<p class="battle-prompt">👁 <strong>Prophetic Sight!</strong> You foresaw <strong>${p2.name}</strong> — now pick your strongest counter-stat!</p>`;
    bindBattleSlotClicks();
});

function resolveBattleRound(p1StatKey, p2StatKey = p1StatKey, rollBanner = null) {
    battleState.resolved = true;
    battleState.chosenStat = p1StatKey;

    const p1 = battleState.p1Deck[battleState.currentRound];
    const p2 = battleState.p2Deck[battleState.currentRound];
    const p1StatLabel = STAT_META.find(s => s.key === p1StatKey).label;
    const p2StatLabel = STAT_META.find(s => s.key === p2StatKey).label;
    const isWild = p1StatKey !== p2StatKey || battleState.wildSix;
    const statSummary = isWild ? `${p1StatLabel} vs ${p2StatLabel}` : p1StatLabel;
    const triggers = [];
    if (rollBanner) triggers.push(rollBanner);

    let v1 = p1.stats[p1StatKey];
    let v2 = p2.stats[p2StatKey];

    // Determine ability negation (INTERCESSION shields against non-DIVINE_TRIUMPH)
    const p1Divine = p1.ability.type === 'DIVINE_TRIUMPH';
    const p2Divine = p2.ability.type === 'DIVINE_TRIUMPH';
    let p1Negated = p2.ability.type === 'INTERCESSION' && !p1Divine;
    let p2Negated = p1.ability.type === 'INTERCESSION' && !p2Divine;

    if (p1.ability.type === 'INTERCESSION') {
        v1 += 1;
        triggers.push(`🛡 ${p1.name} (Intercession): +1 ${p1StatLabel}` + (p2Negated ? ` & shielded opponent's ability` : ''));
    }
    if (p2.ability.type === 'INTERCESSION') {
        v2 += 1;
        triggers.push(`🛡 ${p2.name} (Intercession): +1 ${p2StatLabel}` + (p1Negated ? ` & shielded your ability` : ''));
    }

    function applyOffensiveAbility(card, opp, isP1, negated, myStat, oppStat) {
        if (negated) return;
        const type = card.ability.type;
        const oppBase = opp.stats[oppStat];
        const oppDivine = opp.ability.type === 'DIVINE_TRIUMPH';
        const tag = card.name;

        if (type === 'GIANT_SLAYER' && oppBase >= 9) {
            if (isP1) v1 += 3; else v2 += 3;
            triggers.push(`⚔ ${tag} (${card.ability.name}): +3 vs ${oppBase} stat!`);
        } else if (type === 'MIRACLE_SURGE' && myStat === 'miracles') {
            if (isP1) v1 += 2; else v2 += 2;
            triggers.push(`✨ ${tag} (Miracle Surge): +2 Miracles!`);
        } else if (type === 'MARTYR_STAND' && myStat === 'courage') {
            if (isP1) v1 += 2; else v2 += 2;
            triggers.push(`🔥 ${tag} (Stand Firm): +2 Courage!`);
        } else if (type === 'SHEPHERD_COMMAND') {
            if (myStat === 'leadership') {
                if (isP1) v1 += 2; else v2 += 2;
                triggers.push(`👑 ${tag} (Shepherd's Call): +2 Leadership!`);
            } else if (card.stats.leadership >= 9) {
                if (isP1) v1 += 1; else v2 += 1;
                triggers.push(`👑 ${tag} (Shepherd's Call): +1 (Leadership ${card.stats.leadership})!`);
            }
        } else if (type === 'GENEROUS_GRACE') {
            if (myStat === 'compassion') {
                if (isP1) v1 += 2; else v2 += 2;
                triggers.push(`💚 ${tag} (Generous Grace): +2 Compassion!`);
            } else if (card.stats.compassion > opp.stats.compassion) {
                if (isP1) v1 += 1; else v2 += 1;
                triggers.push(`💚 ${tag} (Generous Grace): +1 (higher Compassion ${card.stats.compassion} vs ${opp.stats.compassion})!`);
            }
        } else if (type === 'SCHOLAR_WISDOM') {
            if (myStat === 'wisdom') {
                if (isP1) v1 += 2; else v2 += 2;
                triggers.push(`📜 ${tag} (Keen Wisdom): +2 Wisdom!`);
            }
            if (opp.stats.courage > opp.stats.wisdom && !oppDivine) {
                if (isP1) v2 = Math.max(1, v2 - 1); else v1 = Math.max(1, v1 - 1);
                triggers.push(`📜 ${tag} outwitted ${opp.name}: -1 to opponent!`);
            }
        } else if (type === 'SECOND_CHANCE') {
            const behind = isP1 ? battleState.p1Score < battleState.p2Score : battleState.p2Score < battleState.p1Score;
            if (behind) {
                if (isP1) v1 += 3; else v2 += 3;
                triggers.push(`🕊 ${tag} (Redemption): +3 comeback boost!`);
            }
        } else if (type === 'UNDERDOG_BLESSING') {
            const myR = RARITY_RANK[card.rarity] || 1;
            const oppR = RARITY_RANK[opp.rarity] || 1;
            const bonus = oppR > myR ? 2 : (oppR === myR ? 1 : 0);
            if (bonus > 0) {
                if (isP1) v1 += bonus; else v2 += bonus;
                triggers.push(`⭐ ${tag} (Hidden Strength): +${bonus} vs ${opp.rarity}!`);
            }
        }
    }

    applyOffensiveAbility(p1, p2, true, p1Negated, p1StatKey, p2StatKey);
    applyOffensiveAbility(p2, p1, false, p2Negated, p2StatKey, p1StatKey);

    // Determine winner + Divine Triumph (Unconquerable) + tiebreakers + Stand Firm
    let outcome = 'draw';
    if (p1Divine && !p2Divine) {
        outcome = 'win';
        triggers.push(`✝ ${p1.name} (Divine Triumph): Unconquerable — Christ always wins the round!`);
    } else if (p2Divine && !p1Divine) {
        outcome = 'lose';
        triggers.push(`✝ ${p2.name} (Divine Triumph): Unconquerable — Christ always wins the round!`);
    } else if (v1 > v2) {
        if (p2.ability.type === 'MARTYR_STAND' && !p2Negated && (v1 - v2) <= 2) {
            outcome = 'draw';
            triggers.push(`🔥 ${p2.name} stood firm (within 2 pts) — forced a Draw!`);
        } else {
            outcome = 'win';
        }
    } else if (v2 > v1) {
        if (p1.ability.type === 'MARTYR_STAND' && !p1Negated && (v2 - v1) <= 2) {
            outcome = 'draw';
            triggers.push(`🔥 ${p1.name} stood firm (within 2 pts) — forced a Draw!`);
        } else {
            outcome = 'lose';
        }
    } else {
        // Tie-breakers
        if (p1StatKey === 'miracles' && p1.ability.type === 'MIRACLE_SURGE' && !p1Negated && p2.ability.type !== 'MIRACLE_SURGE') {
            outcome = 'win';
            triggers.push(`✨ ${p1.name} (Miracle Surge) wins the Miracles tie!`);
        } else if (p2StatKey === 'miracles' && p2.ability.type === 'MIRACLE_SURGE' && !p2Negated && p1.ability.type !== 'MIRACLE_SURGE') {
            outcome = 'lose';
            triggers.push(`✨ ${p2.name} (Miracle Surge) wins the Miracles tie!`);
        }
    }

    // Update match score (zero carry-over — every round stands on its own!)
    if (outcome === 'win') {
        battleState.p1Score++;
    } else if (outcome === 'lose') {
        battleState.p2Score++;
    }

    battleState.history.push({ round: battleState.currentRound + 1, p1, p2, statLabel: statSummary, v1, v2, outcome });

    // Render revealed cards
    document.getElementById('p1-card-slot').innerHTML = renderBattleCardHTML(p1, {
        interactive: false,
        chosenStat: p1StatKey,
        highlight: outcome === 'win' ? 'winner-glow' : (outcome === 'lose' ? 'loser-dim' : '')
    });
    document.getElementById('p2-card-slot').innerHTML = renderBattleCardHTML(p2, {
        interactive: false,
        chosenStat: p2StatKey,
        highlight: outcome === 'lose' ? 'winner-glow' : (outcome === 'win' ? 'loser-dim' : '')
    });
    bindBattleSlotClicks();

    document.getElementById('battle-peek-wrap').classList.add('hidden');
    document.getElementById('p1-score').textContent = battleState.p1Score;
    document.getElementById('p2-score').textContent = battleState.p2Score;
    document.getElementById('p1-buff').textContent = formatBuffLabel(battleState.p1NextBuff);
    document.getElementById('p2-buff').textContent = formatBuffLabel(battleState.p2NextBuff);

    const headline = outcome === 'win' ? '🏆 You Win the Round!' : (outcome === 'lose' ? 'Opponent Wins the Round' : '🤝 Round Drawn!');
    const trigHTML = triggers.length
        ? `<ul class="result-triggers">${triggers.map(t => `<li>${t}</li>`).join('')}</ul>`
        : '';

    const calcLine = isWild
        ? `${p1StatLabel} (${v1}) vs ${p2StatLabel} (${v2})`
        : `${p1StatLabel}: ${v1} vs ${v2}`;

    document.getElementById('battle-result-box').innerHTML = `
        <div class="result-headline ${outcome}">${headline}</div>
        <div class="result-calc">${calcLine}</div>
        ${trigHTML}
    `;

    const nextBtn = document.getElementById('battle-next-btn');
    const isFinalRound = (battleState.currentRound + 1 >= battleState.rounds);
    nextBtn.textContent = isFinalRound ? 'View Match Results →' : 'Next Round →';
    nextBtn.classList.remove('hidden');
    document.getElementById('battle-turn-label').textContent = isFinalRound
        ? 'Match complete — view your final results!'
        : 'Round resolved — click Next Round to continue!';
}

document.getElementById('battle-next-btn').addEventListener('click', () => {
    battleState.currentRound++;
    if (battleState.currentRound >= battleState.rounds) {
        showBattleSummary();
    } else {
        loadBattleRound();
    }
});

function showBattleSummary() {
    document.getElementById('battle-stage').classList.add('hidden');
    const summary = document.getElementById('battle-summary');
    summary.classList.remove('hidden');

    const verdict = battleState.p1Score > battleState.p2Score
        ? '🏆 Victory in Faith!'
        : (battleState.p1Score < battleState.p2Score ? '⚔ Well Fought — Try Again!' : '🤝 Match Drawn!');

    const rows = battleState.history.map(h => {
        const badge = h.outcome === 'win' ? '✅ Win' : (h.outcome === 'lose' ? '❌ Loss' : '🤝 Draw');
        return `
            <div class="summary-row">
                <span>R${h.round} · <strong>${h.statLabel}</strong></span>
                <span>
                    <button type="button" class="summary-card-link" data-summary-slug="${h.p1.slug}">${h.p1.name}</button> (${h.v1})
                    vs
                    <button type="button" class="summary-card-link" data-summary-slug="${h.p2.slug}">${h.p2.name}</button> (${h.v2})
                </span>
                <strong>${badge}</strong>
            </div>`;
    }).join('');

    summary.innerHTML = `
        <h3>${verdict}</h3>
        <p>Final Score: <strong>${battleState.p1Score}</strong> – <strong>${battleState.p2Score}</strong> · Click any hero below to read their story!</p>
        <div class="summary-log">${rows}</div>
        <button type="button" class="gold-action-btn" id="play-again-btn">Play Another Match</button>
    `;

    summary.querySelectorAll('[data-summary-slug]').forEach(btn => {
        btn.addEventListener('click', () => openStoryModal(btn.dataset.summarySlug));
    });
    document.getElementById('play-again-btn').addEventListener('click', startBattleMatch);
}

document.getElementById('battle-new-btn').addEventListener('click', startBattleMatch);
document.getElementById('battle-rules').addEventListener('change', startBattleMatch);

function renderAbilityGuide() {
    const grid = document.getElementById('ability-guide-grid');
    grid.innerHTML = Object.values(ABILITY_TYPES).map(ab => `
        <div class="guide-item">
            <strong style="color:${ab.color === '#1565C0' ? '#60a5fa' : '#ffd700'}">${ab.icon} ${ab.label}</strong>
            <p>${ab.rule}</p>
        </div>
    `).join('');
}

// ==================== INIT ====================
document.getElementById('total-count').textContent = CARDS.length;
initParticles();
renderCards(CARDS);
renderAbilityGuide();

// Deep-link support for scanned QR codes (?card=saint-george or ?c=moses)
(function checkDeepLink() {
    try {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get('card') || params.get('c');
        if (slug) {
            const match = CARDS.find(c => c.slug === slug.toLowerCase());
            if (match) openStoryModal(match.slug, false);
        }
    } catch (_) {}
})();
