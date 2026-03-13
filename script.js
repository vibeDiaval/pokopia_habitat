let currentPage = 1;
let itemsPerPage = 20;
let filterQuery = '';

const listEl = document.getElementById('habitatList');
const pTop = document.getElementById('paginationTop');
const pBot = document.getElementById('paginationBottom');

function getFilteredData() {
    if (!filterQuery) return HABITAT_DATA;
    const q = filterQuery.toLowerCase();
    return HABITAT_DATA.filter(item =>
        item.conds.some(c => c.toLowerCase().includes(q))
    );
}

function render() {
    listEl.innerHTML = '';
    const filtered = getFilteredData();
    const start = (currentPage - 1) * itemsPerPage;
    const items = filtered.slice(start, start + itemsPerPage);

    const countEl = document.getElementById('filterCount');
    if (filterQuery) {
        countEl.textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''}`;
    } else {
        countEl.textContent = '';
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="habitat-header">
                <img src="${item.img}" class="habitat-img" alt="habitat">
                <div class="habitat-info">
                    <div class="habitat-id">#${item.id}</div>
                    <h3>${item.name}</h3>
                </div>
            </div>
            <div class="section-title">Conditions</div>
            <div class="conditions">${item.conds.join('<br>') || 'None'}</div>
            <div class="section-title">Available Pokemon</div>
            <div class="pokemon-list">
                ${item.pkm.map(p => `<img src="${p}" alt="pokemon">`).join('')}
            </div>
        `;
        listEl.appendChild(card);
    });
    updatePagination(filtered.length);
}

function updatePagination(totalItems) {
    const total = Math.ceil(totalItems / itemsPerPage);
    let btns = [];
    for (let i = 1; i <= total; i++) {
        if (i === 1 || i === total || (i >= currentPage - 2 && i <= currentPage + 2)) {
            btns.push(`<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`);
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            btns.push('<span>...</span>');
        }
    }
    pTop.innerHTML = btns.join('');
    pBot.innerHTML = btns.join('');
}

window.changePage = (p) => {
    currentPage = p;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.getElementById('itemsPerPage').addEventListener('change', (e) => {
    itemsPerPage = parseInt(e.target.value);
    currentPage = 1;
    render();
});

document.getElementById('condSearch').addEventListener('input', (e) => {
    filterQuery = e.target.value.trim();
    currentPage = 1;
    render();
});

window.addEventListener('scroll', () => {
    document.getElementById('topBtn').style.display = window.scrollY > 300 ? 'block' : 'none';
});

render();
