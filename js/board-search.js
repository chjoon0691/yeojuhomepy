const boardSearchStyle = document.createElement('style');
boardSearchStyle.textContent = `select.board-search-select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='m1 1 5 5 5-5' fill='none' stroke='%23374151' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.8rem center;
    padding-right: 2.25rem;
}`;
document.head.appendChild(boardSearchStyle);

// Shared search behavior and select spacing for board pages.
document.addEventListener('DOMContentLoaded', () => {
    const keywordInput = document.querySelector('input[placeholder="검색어 입력"]');
    if (!keywordInput) return;

    const select = keywordInput.parentElement.querySelector('select');
    select.classList.add('board-search-select');

    const board = window.boardSearch;
    if (!board) return;

    const button = keywordInput.nextElementSibling;
    const count = document.getElementById('total-count');
    let originalData;

    function search() {
        const data = board.data();
        if (!originalData) {
            if (!data.length) return;
            originalData = [...data];
        }

        const keyword = keywordInput.value.trim().toLocaleLowerCase();
        const condition = select.selectedOptions[0].textContent.trim();
        const field = condition === '설교자' ? 'preacher'
            : condition === '본문' ? 'text'
            : 'title';
        const matches = keyword
            ? originalData.filter(item => String(item[field] || '').toLocaleLowerCase().includes(keyword))
            : originalData;

        data.splice(0, data.length, ...matches);
        if (count) count.textContent = String(matches.length);
        board.render();
        if (matches.length === 0) {
            document.querySelectorAll('tbody[id], [id$="-grid"], [id$="-mobile-body"]').forEach(container => {
                if (container.children.length) return;
                const message = document.createElement(container.tagName === 'TBODY' ? 'tr' : 'div');
                message.className = 'py-10 text-center text-gray-500 col-span-full';
                if (container.tagName === 'TBODY') {
                    const cell = document.createElement('td');
                    cell.colSpan = 8;
                    cell.textContent = '검색 결과가 없습니다.';
                    message.appendChild(cell);
                } else {
                    message.textContent = '검색 결과가 없습니다.';
                }
                container.appendChild(message);
            });
        }
    }

    button.addEventListener('click', search);
    keywordInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') search();
    });
});
