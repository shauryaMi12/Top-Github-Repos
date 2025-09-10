const reposList = document.getElementById('repos-list');
let allRepos = [];

async function fetchRepos(page) {
    const response = await fetch(`https://api.github.com/search/repositories?q=stars:>1&sort=stars&order=desc&per_page=100&page=${page}`);
    const data = await response.json();
    return data.items;
}

async function loadAllRepos() {
    for (let page = 1; page <= 10; page++) {
        const repos = await fetchRepos(page);
        allRepos = allRepos.concat(repos);
        displayRepos(allRepos);
    }
}

function displayRepos(repos) {
    reposList.innerHTML = '';
    repos.forEach(repo => {
        const repoCard = document.createElement('div');
        repoCard.className = 'repo-card';
        repoCard.innerHTML = `
            <a href="${repo.html_url}" target="_blank">
                <h3>${repo.name}</h3>
            </a>
            <p>${repo.description || 'No description available'}</p>
            <div class="stars">⭐ ${repo.stargazers_count.toLocaleString()} stars</div>
            ${repo.language ? `<span class="language">${repo.language}</span>` : ''}
        `;
        reposList.appendChild(repoCard);
    });
}

loadAllRepos();
