
const teamMembers = [
  {
    id: "team-member-1",
    name: "Camilo",
    description: "A frontend development student at Futuregames. Set up the project's GitHub repository, contributed to the shared components and Home page, and is responsible for developing the Puzzle Games page.",
    image: "../assets/about-images/male-avatar.png",
  },
  {
    id: "team-member-2",
    name: "Mandira",
    description: "A frontend development student at Futuregames. Contributed to the Home page, enhanced shared components and responsive layouts, and is responsible for developing the About Us page.",
    image: "../assets/about-images/female-avatar.png",
  },
  {
    id: "team-member-3",
    name: "Mohammed",
    description: "A frontend development student at Futuregames. Contributed to the Home page, enhanced shared components and is responsible for developing the Shooter Games page.",
    image: "../assets/about-images/male-avatar.png",
  },
  {
    id: "team-member-4",
    name: "Swagatika",
    description: "A frontend development student at Futuregames. Established the project's file structure, contributed to the shared components and Home page, and is responsible for developing the Platformer Games page.",
    image: "../assets/about-images/female-avatar.png",
  }];

const aboutContent = document.querySelector(".about-content");
const sidebar = document.querySelector(".sidebar-list");
const defaultContent = aboutContent.innerHTML;

teamMembers.forEach((member) => {
  const li = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = member.name;
  button.classList.add('sidebar-button');
  li.appendChild(button);
  sidebar.appendChild(li);
});

const sidebarButtons = document.querySelectorAll(".sidebar-button");

sidebarButtons.forEach((button) => {

  button.addEventListener("click", () => {
    if (button.classList.contains("active")) {
      aboutContent.innerHTML = defaultContent;
      button.classList.remove("active");
    } else {
      const selectedTeamMember = teamMembers.find((member) => member.name === button.textContent);

      aboutContent.innerHTML = `<div class="member-profile">
                              <h2>${selectedTeamMember.name}</h2>
                              <img src="${selectedTeamMember.image}" alt="Team member's image">
                              <p>${selectedTeamMember.description}</p>
                              </div>`;

      sidebarButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
    }
  });
});


