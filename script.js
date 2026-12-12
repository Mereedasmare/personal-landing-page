const projects = [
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
                <img src="${project.imageURL}" alt="${project.title}">
                <span class="category-badge">${project.category}</span>
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <a href="${project.link}">Visit site</a>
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