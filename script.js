const teamContainer = document.getElementById("team-container");
const API_URL = "https://boolean-teachers.github.io/mock/api/members/";

console.log("JS caricato correttamente");
console.log("Container:", teamContainer);

getTeamMembers();

function getTeamMembers() {
  console.log("Sto facendo la chiamata API...");

  axios.get(API_URL)
    .then(function (response) {
      console.log("Risposta completa:", response);
      console.log("response.data:", response.data);

      const members = response.data;
      console.log("Array membri:", members);

      renderTeam(members);
    })
    .catch(function (error) {
      console.error("Errore nella chiamata API:", error);
      teamContainer.innerHTML = "<p>Errore nel caricamento dei dati.</p>";
    });
}

function renderTeam(members) {
  console.log("Funzione renderTeam avviata");
  console.log("Numero membri:", members.length);

  teamContainer.innerHTML = "";

  for (let i = 0; i < members.length; i++) {
    console.log("Stampo membro:", members[i]);
    teamContainer.innerHTML += createCard(members[i]);
  }
}

function createCard(member) {
  console.log("Creo card per:", member.name);

  return `
    <div class="card">
      <img src="${member.img}" alt="${member.name}">
      <div class="card-body">
        <h3>${member.name}</h3>
        <p>${member.role}</p>
        <p class="email">${member.email}</p>
      </div>
    </div>
  `;
}
