let sections = [
    { title: "Section 1" }
];

let containers = [
    { title: "Liste des tâches", sectionIndex: 0 }
];

let cards = [
    { title: "Apprendre HTML", description: "Bases du HTML et structure de page", containerIndex: 0 },
    { title: "Apprendre CSS", description: "Styliser les pages web", containerIndex: 0 }
];

const contentElement = document.getElementById('content');

function addSection() {
    const sectionTitle = prompt("Titre de la nouvelle section :");
    if (!sectionTitle) return;
    
    sections.push({ title: sectionTitle });
    renderPage();
}

function addContainer(sectionIndex) {
    const containerTitle = prompt("Titre du nouveau conteneur :");
    if (!containerTitle) return;
    
    containers.push({ 
        title: containerTitle, 
        sectionIndex: sectionIndex 
    });
    
    renderPage();
}

function addCard(containerIndex) {
    const cardTitle = prompt("Titre de la carte :");
    if (!cardTitle) return;
    
    const cardDescription = prompt("Description de la carte :");
    if (!cardDescription) return;
    
    cards.push({ 
        title: cardTitle, 
        description: cardDescription, 
        containerIndex: containerIndex 
    });
    
    renderPage();
}

function editSection(sectionIndex) {
    const section = sections[sectionIndex];
    if (!section) return;
    
    const newTitle = prompt("Nouveau titre de la section :", section.title);
    if (!newTitle) return;
    
    section.title = newTitle;
    renderPage();
}

function editContainer(containerIndex) {
    const container = containers[containerIndex];
    // if (!container) return;
    
    const newTitle = prompt("Nouveau titre du conteneur :", container.title);
    if (!newTitle) return;
    
    container.title = newTitle;
    renderPage();
}

function editCard(cardIndex) {
    const card = cards[cardIndex];
    if (!card) return;
    
    const newTitle = prompt("Nouveau titre de la carte :", card.title);
    if (!newTitle) return;
    
    const newDescription = prompt("Nouvelle description de la carte :", card.description);
    if (!newDescription) return;
    
    card.title = newTitle;
    card.description = newDescription;
    renderPage();
}

function deleteSection(sectionIndex) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette section ?")) return;
    
    sections.splice(sectionIndex, 1);
    
    containers = containers.filter(container => {
        if (container.sectionIndex === sectionIndex) {
            cards = cards.filter(card => card.containerIndex !== containers.indexOf(container));
            return false;
        } else if (container.sectionIndex > sectionIndex) {
            container.sectionIndex--;
            return true;
        }
        return true;
    });
    
    renderPage();
}

function deleteContainer(containerIndex) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce conteneur ?")) return;
    
    containers.splice(containerIndex, 1);
    
    cards = cards.filter(card => {
        if (card.containerIndex === containerIndex) {
            return false;
        } else if (card.containerIndex > containerIndex) {
            card.containerIndex--;
            return true;
        }
        return true;
    });
    
    renderPage();
}

function deleteCard(cardIndex) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette carte ?")) return;
    
    cards.splice(cardIndex, 1);
    renderPage();
}

function renderPage() {
    contentElement.innerHTML = '';
    
    sections.forEach((section, sectionIndex) => {
        const sectionElement = document.createElement('div');
        sectionElement.className = 'section';
        
        sectionElement.innerHTML = `
            <div class="section-header">
                <h2>${section.title}</h2>
                <div>
                    <button class="add-container" onclick="addContainer(${sectionIndex})">Ajouter un conteneur</button>
                    <button class="edit" onclick="editSection(${sectionIndex})">Modifier</button>
                    <button class="delete" onclick="deleteSection(${sectionIndex})">Supprimer</button>
                </div>
            </div>
        `;
        
        containers.filter(container => container.sectionIndex === sectionIndex)
            .forEach((container, relativeIndex) => {
                const containerIndex = containers.indexOf(container);
                const containerElement = document.createElement('div');
                containerElement.className = 'container';
                
                containerElement.innerHTML = `
                    <div class="container-header">
                        <h3>${container.title}</h3>
                        <div>
                            <button class="add-card" onclick="addCard(${containerIndex})">Ajouter une carte</button>
                            <button class="edit" onclick="editContainer(${containerIndex})">Modifier</button>
                            <button class="delete" onclick="deleteContainer(${containerIndex})">Supprimer</button>
                        </div>
                    </div>
                `;
                
                cards.filter(card => card.containerIndex === containerIndex)
                    .forEach((card, i) => {
                        const cardIndex = cards.indexOf(card);
                        const cardElement = document.createElement('div');
                        cardElement.className = 'card';
                        
                        cardElement.innerHTML = `
                            <h4>${card.title}</h4>
                            <p>${card.description}</p>
                            <div class="card-actions">
                                <button class="edit" onclick="editCard(${cardIndex})">Modifier</button>
                                <button class="delete" onclick="deleteCard(${cardIndex})">Supprimer</button>
                            </div>
                        `;
                        
                        containerElement.appendChild(cardElement);
                    });
                
                sectionElement.appendChild(containerElement);
            });
        
        contentElement.appendChild(sectionElement);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderPage();
    
    document.getElementById('add-section-btn').addEventListener('click', addSection);
console.log();

});