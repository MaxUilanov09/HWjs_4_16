const container = document.querySelector('.container');
const input = document.querySelector('.input');
const loadButton = document.querySelector('.loadButton');
const backButton = document.querySelector('.backButton');
const pageCount = document.querySelector('.pageCount');
loadButton.style.display = 'none';

const API_KEY = '55269054-ea65531ede320857fafecdcf8';

let currentPage = localStorage.getItem('pageNum');
let currentQuery = localStorage.getItem('query');

if (currentPage !== null) {
    currentPage = Number(currentPage);
    input.value = currentQuery;
    getPage(Number(currentPage));
}

function nextPage() {
    loadButton.style.display = 'none';
    backButton.style.display = 'none';
    currentPage = Number(localStorage.getItem('pageNum'));
    getPage(currentPage + 1);
}

function previousPage() {
    loadButton.style.display = 'none';
    backButton.style.display = 'none';
    currentPage = Number(localStorage.getItem('pageNum'));
    getPage(currentPage - 1);
}

function createCard(Obj) {
    return `
    <div class="card notShown">
        <img src="${Obj.userImageURL}" alt="${Obj.name}" width="100px" height="100px">
        <h3>${Obj.name}</h3>
        <p>${'#' + Obj.tags.split(', ').join('#')}</p>
    </div>
    `
}

function getPage(pageId) {
    pageCount.textContent = `page: ${pageId}`
    fetch(`https://pixabay.com/api/?key=${API_KEY}&q=${input.value}&per_page=5&page=${pageId}`)
        .then(res => res.json())
        .then(data => data.hits.forEach((obj) => {
            container.innerHTML += createCard(obj);
        }))
        .then(() => {
            localStorage.setItem('pageNum', String(pageId));
            localStorage.setItem('query', String(input.value));
            document.querySelectorAll('.card').forEach(x => x.classList.toggle('notShown'));
            document.querySelectorAll('.notShown').forEach(x => x.remove());
            loadButton.style.display = 'block';
            backButton.style.display = (pageId > 1) ? 'block' : 'none';
        })
}

input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
        getPage(1);
    }
})
