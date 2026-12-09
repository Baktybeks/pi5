// 1. Данные проектов
const projects = [
    {
        "id": 1,
        "title": "Growing Landing",
        "description": "Лендинг для продвижения продукта",
        "category": "landing",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "rating": 5,
        "year": 2024,
        "image": "💻"
    },
    {
        "id": 2,
        "title": "Online Shop",
        "description": "Интернет-магазин одежды",
        "category": "shop",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "rating": 4,
        "year": 2025,
        "image": "🛒"
    },
    {
        "id": 3,
        "title": "Task Manager",
        "description": "Управление ежедневными задачами",
        "category": "app",
        "technologies": [
            "JavaScript",
            "React"
        ],
        "rating": 5,
        "year": 2026,
        "image": "📊"
    },
    {
        "id": 4,
        "title": "Student CRM",
        "description": "Система учёта студентов",
        "category": "app",
        "technologies": [
            "React",
            "JavaScript"
        ],
        "rating": 5,
        "year": 2025,
        "image": "📊"
    },
    {
        "id": 5,
        "title": "Travel Landing",
        "description": "Сайт туристического агентства",
        "category": "landing",
        "technologies": [
            "HTML",
            "CSS"
        ],
        "rating": 4,
        "year": 2024,
        "image": "✈️"
    },
    {
        "id": 6,
        "title": "Tech Store",
        "description": "Магазин электроники",
        "category": "shop",
        "technologies": [
            "React",
            "CSS"
        ],
        "rating": 5,
        "year": 2026,
        "image": "🖥️"
    },
    {
        "id": 7,
        "title": "Calculator",
        "description": "Приложение калькулятор",
        "category": "app",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "rating": 4,
        "year": 2025,
        "image": "🧮"
    },
    {
        "id": 8,
        "title": "Fitness Landing",
        "description": "Сайт фитнес-клуба",
        "category": "landing",
        "technologies": [
            "HTML",
            "CSS"
        ],
        "rating": 4,
        "year": 2023,
        "image": "🏋️"
    },
    {
        "id": 9,
        "title": "Book Shop",
        "description": "Интернет-магазин книг",
        "category": "shop",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "rating": 3,
        "year": 2024,
        "image": "📚"
    },
    {
        "id": 10,
        "title": "Cafe Landing",
        "description": "Сайт кафе",
        "category": "landing",
        "technologies": [
            "HTML",
            "CSS"
        ],
        "rating": 5,
        "year": 2026,
        "image": "☕"
    },
    {
        "id": 11,
        "title": "Music Shop",
        "description": "Магазин инструментов",
        "category": "shop",
        "technologies": [
            "HTML",
            "CSS"
        ],
        "rating": 4,
        "year": 2025,
        "image": "🎸"
    },
    {
        "id": 12,
        "title": "Weather App",
        "description": "Прогноз погоды",
        "category": "app",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "rating": 4,
        "year": 2026,
        "image": "🌤️"
    }
];

// 2. Элементы DOM и состояние
const container = document.getElementById('projects-list');
const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.getElementById('tech');
const sortSelect = document.getElementById('sort');
const counter = document.getElementById('count');
const emptyState = document.getElementById('empty-state');
const showMoreBtn = document.getElementById('show-more');
let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;

// 3. Создание карточки
function createProjectCard(project) {
    const card = document.createElement('article');
    card.classList.add('project-card');
    const image = document.createElement('div');
    image.classList.add('project-image');
    image.textContent = project.image;
    const content = document.createElement('div');
    content.classList.add('project-content');
    const title = document.createElement('h3');
    title.textContent = project.title;
    const description = document.createElement('p');
    description.textContent = project.description;
    const technologies = document.createElement('div');
    technologies.classList.add('technologies');
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.classList.add('tech-tag');
        tag.textContent = tech;
        technologies.appendChild(tag);
    });
    const footer = document.createElement('div');
    footer.classList.add('project-footer');
    const rating = document.createElement('span');
    rating.classList.add('rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    const year = document.createElement('span');
    year.textContent = project.year;
    footer.appendChild(rating);
    footer.appendChild(year);
    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(technologies);
    content.appendChild(footer);
    card.appendChild(image);
    card.appendChild(content);
    return card;
}

// 4. Отображение карточек
function renderProjects(projects, limit = 4) {
    container.textContent = '';
    projects.slice(0, limit).forEach(project => {
        container.appendChild(createProjectCard(project));
    });
}

// 5. Фильтрация
function filterProjects(projects, category = 'all') {
    if (category === 'all') return projects;
    return projects.filter(project => project.category === category);
}
function filterByTechnology(projects, technology = 'all') {
    if (technology === 'all') return projects;
    return projects.filter(project => project.technologies.includes(technology));
}

// 6. Сортировка без изменения исходного массива
function sortProjects(projects, sortBy = 'default') {
    const result = [...projects];
    switch (sortBy) {
        case 'name-asc': return result.sort((a, b) => a.title.localeCompare(b.title));
        case 'rating-desc': return result.sort((a, b) => b.rating - a.rating);
        case 'year-desc': return result.sort((a, b) => b.year - a.year);
        default: return result;
    }
}

// 7. Счётчик и пустое состояние
function updateCounter(count) {
    counter.textContent = `Найдено ${count} из ${projects.length} проектов · Показано ${Math.min(count, limit)}`;
}
function updateEmptyState(projects) {
    emptyState.classList.toggle('hidden', projects.length !== 0);
    showMoreBtn.classList.toggle('hidden', limit >= projects.length);
}

// 8. Объединение функций
function updateProjects() {
    let result = filterProjects(projects, category);
    result = filterByTechnology(result, technology);
    result = sortProjects(result, sortBy);
    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// 9. События
categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        category = btn.dataset.category;
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        limit = 4;
        updateProjects();
    });
});
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});
function showMore() {
    limit += 4;
    updateProjects();
}
showMoreBtn.addEventListener('click', showMore);
updateProjects();
// Поиск и событие input добавим в лабораторной №13.
