const teamData = [
  {
    id: "bryan",
    name: "Bryan M. Del Rosario",
    role: "BSSE – Year 2",
    meta: "Age: 20 | Born: March 3, 2006",
    location: "San Fernando San Jose Antique",
    image: "bryan.png", // <--- ADD THIS
    hobbies: [
      "Competitive Gaming (Valorant, Roblox, Genshin Impact, League of Legends)",
      "Manhwa, Manga, and Manhua literature (Real Estate Developer, Greatest Teacher Onizuka, Golden Boy, Nanomachine)",
      "Athletics: Competed for 4 years in Sepak Takraw during Junior High School"
    ],
    retrospective: "Gained comprehensive expertise handling Calculus Integrals and Differential Equations (DE). Developed full systems codebases utilizing Next.js frameworks, contemporary Next-Auth protocols, and custom Tailwind CSS components."
  },
  {
    id: "marco",
    name: "Marco Daniel S. Castillio",
    role: "BSSE – Year 2",
    meta: "Age: 19 | Born: June 22, 2007",
    location: "Zone 3 Brgy. Bitoon Jaro Iloilo",
    image: "marco.jpg", // <--- ADD THIS
    hobbies: [
      "Reading complex fictional web novels (Lord of the Mysteries, Reverend Insanity)",
      "Audiophile Interests: Exploring J-Rock Original Soundtracks (OSTs)",
      "Mobile Action Gaming (Punishing: Gray Raven)",
      "Athletics: Experienced Football Player for 1 year during Junior High School",
      "Software Engineering & Algorithm Logic Coding"
    ],
    retrospective: "Acquired real-world engineering concepts via applications of Object-Oriented Programming (OOP) architectures, Calculus Integrals execution methodologies, and advanced engineering framework analytics review."
  },
  {
    id: "chris",
    name: "Chris Almodiente",
    role: "BSSE – Year 2",
    meta: "Age: 18 | Born: August 18, 2007",
    location: "Information Not Configured",
    image: "chris.jpg", // <--- ADD THIS
    hobbies: [
      "Systems Engineering Analysis",
      "Responsive Layout Architecture Testing"
    ],
    retrospective: "Currently focusing engineering research on core software design patterns, layout methodologies, and collaborative programmatic systems integration workflows."
  }
];

function renderTeamGrid() {
  const gridContainer = document.getElementById('team-grid');
  gridContainer.innerHTML = '';

  teamData.forEach(member => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-id', member.id);
    
    // Updated HTML structure to render an image element instead of fallback initials text
    card.innerHTML = `
      <div class="card-image-wrapper">
        <img src="${member.image}" alt="${member.name}" class="profile-img">
      </div>
      <div class="card-meta">
        <div>
          <h3>${member.name}</h3>
          <p>${member.role}</p>
        </div>
        <div class="arrow-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:16px; height:16px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openBioDrawer(member.id));
    gridContainer.appendChild(card);
  });
}

function openBioDrawer(memberId) {
  const member = teamData.find(m => m.id === memberId);
  if (!member) return;

  const body = document.getElementById('drawer-body');
  const hobbyItems = member.hobbies.map(h => `<li>${h}</li>`).join('');

  // Included the profile image inside the sidebar layout as well
  body.innerHTML = `
    <div class="drawer-image-wrapper">
      <img src="${member.image}" alt="${member.name}" class="drawer-img">
    </div>
    <div class="bio-title" style="margin-top: 20px;">
      <h2>${member.name}</h2>
      <div class="sub">${member.role}</div>
    </div>
    
    <div class="bio-section">
      <h4>Personal Metadata</h4>
      <p>${member.meta}</p>
      <p style="margin-top: 4px;"><strong style="color:var(--text-white)">Address:</strong> ${member.location}</p>
    </div>

    <div class="bio-section">
      <h4>Hobbies & Core Interests</h4>
      <ul>${hobbyItems}</ul>
    </div>

    <div class="bio-section">
      <h4>Academic Retrospective</h4>
      <p>${member.retrospective}</p>
    </div>
  `;

  document.getElementById('bio-drawer').classList.add('open');
}

document.getElementById('close-drawer').addEventListener('click', () => {
  document.getElementById('bio-drawer').classList.remove('remove');
  document.getElementById('bio-drawer').classList.remove('open');
});

document.addEventListener('DOMContentLoaded', renderTeamGrid);