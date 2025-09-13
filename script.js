const reposList = document.getElementById('repos-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageNumbers = document.getElementById('page-numbers');
let currentPage = 1;
let totalPages = 10; // Assuming 1000 repos / 100 per page
let currentRepos = [];

async function fetchRepos(page) {
    const response = await fetch(`https://api.github.com/search/repositories?q=stars:>1&sort=stars&order=desc&per_page=100&page=${page}`);
    const data = await response.json();
    return data.items;
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

async function loadPage(page) {
    currentRepos = await fetchRepos(page);
    displayRepos(currentRepos, page);
    updatePagination(page);
}

function displayRepos(repos, page) {
    reposList.innerHTML = '';
    repos.forEach((repo, index) => {
        const rank = (page - 1) * 100 + index + 1;
        const row = document.createElement('tr');
        row.className = 'repo-row'; // Add class for styling
        row.innerHTML = `
            <td class="rank-cell">${rank}</td>
            <td class="repo-cell"><a href="${repo.html_url}" target="_blank" class="repo-link">${repo.name}</a></td>
            <td class="stars-cell">${repo.stargazers_count.toLocaleString()}</td>
            <td class="forks-cell">${formatNumber(repo.forks_count)}</td>
        `;
        reposList.appendChild(row);
    });
}

function createPageButtons() {
    pageNumbers.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;
        button.className = 'page-btn';
        if (i === currentPage) {
            button.classList.add('active');
        }
        button.addEventListener('click', () => {
            currentPage = i;
            loadPage(currentPage);
        });
        pageNumbers.appendChild(button);
    };
}

function updatePagination(page) {
    prevBtn.disabled = page === 1;
    nextBtn.disabled = page === totalPages;
    
    // Update active page button
    const pageBtns = pageNumbers.querySelectorAll('.page-btn');
    pageBtns.forEach((btn, index) => {
        if (index + 1 === page) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        loadPage(currentPage);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadPage(currentPage);
    }
});

// Initialize page buttons and load first page
createPageButtons();
loadPage(1);