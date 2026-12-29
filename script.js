// Список ваших проектов. Просто добавляйте новые объекты сюда!
const projects = [
    {
        title: "2048",
        description: "Клон игры, написанной Gabriele Cirulli",
        category: "games",
        categoryLabel: "Мини-игры",
        demoUrl: "projects/2028/index.html",
        codeUrl: "https://github.com/savsietov/frontend-lab/tree/master/projects/2028"// Сюда можно вставить ссылку на GitHub
    },
    {
        title: "Dyno",
        description: "Клон игры, встроенной в браузер Google Chrome",
        category: "games",
        categoryLabel: "Мини-игры",
        demoUrl: "projects/dyno/index.html",
        codeUrl: "https://github.com/savsietov/frontend-lab/tree/master/projects/2028"// Сюда можно вставить ссылку на GitHub
    }
];

const grid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Функция отрисовки карточек
function renderProjects(filter = "all") {
    grid.innerHTML = "";

    const filtered = filter === "all"
        ? projects
        : projects.filter(project => project.category === filter);

    if (filtered.length === 0) {
        grid.innerHTML = "<p>В этой категории пока нет проектов.</p>";
        return;
    }

    filtered.forEach(project => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
      <div>
        <span class="card-tag">${project.categoryLabel}</span>
        <h2>${project.title}</h2>
        <p>${project.description}</p>
      </div>
      <div class="card-links">
        <a href="${project.demoUrl}" class="btn btn-primary">Открыть</a>
        <a href="${project.codeUrl}" class="btn btn-outline" target="_blank">Код</a>
      </div>
    `;
        grid.appendChild(card);
    });
}

// Обработка кликов по фильтрам
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.category);
    });
});

// Первый запуск
renderProjects();