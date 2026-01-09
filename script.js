const breeds = [
    { 
        name: "Persian cat",
        image: "images/persian.jpg",
        description: "The Persian cat is a long-haired breed of cat characterized by its round face and short muzzle. It is also known as the 'Persian Longhair' in the English-speaking countries. They are quiet, sweet, and gentle cats that prefer a serene environment."
    },
    { 
        name: "Turkish Angora",
        image: "images/turkish_angora.jpg",
        description: "The Turkish Angora is a breed of a domestic cat. Turkish Angoras are one of the ancient, natural breeds of cat, having originated in central Turkey, in the Ankara region. They are known for their silky, white coat and elegant body structure."
    },
    { 
        name: "Korean shorthair",
        image: "images/korean_shorthair.jpg",
        description: "The Korean Shorthair is the common feral cat population in Korea. While not a standardized breed, they are known for their friendly nature and adaptability. They come in various colors and patterns, often tricolor or tabby."
    },
    { 
        name: "Abyssinian",
        image: "images/abyssinian.jpg",
        description: "The Abyssinian is a breed of domestic short-haired cat with a distinctive 'ticked' tabby coat, in which individual hairs are banded with different colors. They are highly active, extremely intelligent, and love to climb."
    },
    { 
        name: "American shorthair",
        image: "images/american_shorthair.jpg",
        description: "The American Shorthair is a breed of domestic cat believed to be descended from European cats brought to North America by early settlers to protect valuable cargo from mice and rats. They are known for their longevity, robust health, and easy-going personality."
    },
    { 
        name: "Scottish Fold",
        image: "images/scottish_fold.jpg",
        description: "The Scottish Fold is a breed of domestic cat with a natural dominant-gene mutation that affects cartilage throughout the body, causing the ears to fold, bending forward and down towards the front of the head. This gives the cat what is often described as an 'owl-like' appearance."
    },
    { 
        name: "Siamese cat",
        image: "images/siamese.jpg",
        description: "The Siamese cat is one of the first distinctly recognized breeds of Asian cat. Derived from the Wichianmat landrace, one of several varieties of cat native to Thailand. They are known for their blue almond-shaped eyes, triangular head shape, large ears, and vocal nature."
    },
    { 
        name: "Bengal",
        image: "images/bengal.jpg",
        description: "The Bengal cat is a domesticated cat breed created from hybrids of domestic cats, especially the spotted Egyptian Mau, with the Asian leopard cat. The breed name comes from the leopard cat's taxonomic name. They have a wild appearance with large spots or rosettes."
    },
    { 
        name: "Munchkin",
        image: "images/munchkin.jpg",
        description: "The Munchkin cat or Sausage cat is a newer breed of cat characterized by its very short legs, which are caused by a genetic mutation. Much like the Sphynx and the Devon Rex, the Munchkin is known for a sweet-natured, playful, and outgoing personality."
    },
    { 
        name: "Russian Blue",
        image: "images/russian_blue.jpg",
        description: "The Russian Blue is a cat breed that comes in colors varying from a light shimmering silver to a darker, slate grey. They develop close bonds with their owners and are sought out as pets due to their personalities and coat. They are often shy around strangers."
    }
];

const buttonContainer = document.getElementById('button-container');
const displayArea = document.getElementById('display-area');
const hamburgerMenu = document.getElementById('hamburger-menu');
const breedNav = document.getElementById('breed-nav');

hamburgerMenu.addEventListener('click', () => {
    breedNav.classList.toggle('open');
    hamburgerMenu.classList.toggle('open');
});


function createButtons() {
    // Add Home button first
    const homeBtn = document.createElement('button');
    homeBtn.className = 'breed-btn home-btn';
    homeBtn.textContent = '🏠 Welcome Home';
    homeBtn.onclick = showWelcome;
    buttonContainer.appendChild(homeBtn);

    breeds.forEach((breed, index) => {
        const button = document.createElement('button');
        button.className = 'breed-btn';
        button.textContent = breed.name;
        button.onclick = () => showBreed(index);
        buttonContainer.appendChild(button);
    });
}

function updateActiveButton(index) {
    const buttons = document.querySelectorAll('.breed-btn');
    buttons.forEach((btn, i) => {
        // Index -1 is for Home button (which is the first button, index 0 in DOM)
        // Breed buttons start from index 1 in DOM
        if (index === -1 && i === 0) {
            btn.classList.add('active');
        } else if (i === index + 1) {
             btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function closeMenu() {
    if (window.innerWidth <= 768) {
        breedNav.classList.remove('open');
        hamburgerMenu.classList.remove('open');
    }
}

function showWelcome() {
    updateActiveButton(-1);
    displayArea.innerHTML = `
        <div class="welcome-container">
            <h1 class="welcome-title">Welcome to the Cat Breeds Showcase</h1>
            <p class="welcome-text">Discover the fascinating world of cats. Select a breed from the menu to learn more about their unique characteristics, history, and personality.</p>
            <div class="welcome-icon">🐾</div>
        </div>
    `;
    closeMenu();
}

function showBreed(index) {
    const breed = breeds[index];
    updateActiveButton(index);

    // Create and display the card
    // We use the local image path, but fallback to placeholder if it fails (handled via onerror in HTML)
    const placeholderUrl = `https://placehold.co/600x400/34495e/ffffff?text=${encodeURIComponent(breed.name)}`;

    displayArea.innerHTML = `
        <article class="breed-card">
            <div class="image-container">
                <img src="${breed.image}" 
                     alt="${breed.name}" 
                     class="breed-image" 
                     onerror="this.onerror=null; this.src='${placeholderUrl}';">
            </div>
            <div class="breed-info">
                <h2 class="breed-name">${breed.name}</h2>
                <p class="breed-description">${breed.description}</p>
            </div>
        </article>
    `;
    closeMenu();
}

// Initialize the buttons
createButtons();
// Show welcome page by default
showWelcome();
