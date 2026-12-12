let projects = [
    {
        title: "Car Marketplace",
        description: "This project is developed to solve the market gap between buyers and sellers in my country.",
        category: "Web Development",
        imageURL: "src/images/MisterDelala.png",
        link: "https://misterdelala.com"
    },
 {
        title: "US Dv lottery support",
        description: "This project is developed to solve the different problems users face when applying for the US dv lottery.",
        category: "Web Development",
        imageURL: "src/images/ethiodv.png",
        link: "https://ethiodv.app"
    }
];
console.log(projects);

const projectContainer = document.querySelector("#projects");

function render(projectList) {

    if (projectList.length === 0) {
    projectContainer.textContent = "No projects found.";
    return;
}

    let html = "";

    projectList.forEach((project) => {

        html += `
            <article class="project-card">
                ${project.imageURL ? `<img src="${project.imageURL}" alt="${project.title}">` : ""}
                <span class="category-badge">${project.category}</span>
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                ${project.link ? `<a href="${project.link}">Visit site</a>` : ""}
            </article>
        `;

    });

    projectContainer.innerHTML = html;
}

render(projects);

console.table(projects);
const searchBox = document.querySelector("#search");

searchBox.addEventListener("input", (e) => {

    const query = e.target.value.toLowerCase();

    const results = projects.filter(p =>
        p.title.toLowerCase().includes(query)
    );

    console.log(results);

    render(results);
});

async function loadProjects() {
    try {
        const response = await fetch(
            "https://magnetikworks.github.io/project-data/data/projects.json"
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        const apiProjects = [];

        data.forEach((project) => {
            apiProjects.push({
                title: project.projectName,
                description: project.projectDescription,
                category: "API Projects",
                imageURL: "",
                link: ""
            });
        });

        projects = projects.concat(apiProjects);

        console.table(projects);

        render(projects);

    } catch (err) {
        console.error(err);
    }
}

loadProjects();

