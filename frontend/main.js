const container = document.getElementById('pokemon-container');

// Botones de paginación
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const firstBtn = document.getElementById('first');
const lastBtn = document.getElementById('last');

// Filtros
const nameInput = document.getElementById('nameFilter');
const idInput = document.getElementById('idFilter');
const typeSelect = document.getElementById('typeFilter');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');

let offset = 0;
const limit = 15;
let totalPokemons = 0;

////Elementos del Modal
const modal = document.getElementById('pokemonModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeModalBtn');

///Función para Cerrar el Modal
function closeModal() {
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
        modal.classList.add('hidden');
    }, 150);
}

function openModal(name, id, typesText, imageUrl, description) {
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalID').textContent = id;
    document.getElementById('modalImage').src = imageUrl;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalTypes').textContent = typesText;

    modal.classList.remove('hidden');

    setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 8);
}

///Cerrar con X
closeBtn.onclick = closeModal;


async function getPokemons() {
    try {
        let url = `http://localhost:3000/api/pokemons?offset=${offset}&limit=${limit}`;

// Lógica de filtros
    if (nameInput.value.trim()) url += `&name=${nameInput.value.trim().toLowerCase()}`;
    if (idInput.value.trim()) url += `&id=${idInput.value.trim()}`;
    if (typeSelect.value) url += `&type=${typeSelect.value}`;

const res = await fetch(url);
const data = await res.json();

    if (!data.ok) throw new Error('Error al obtener Pokémon');

totalPokemons = data.total;
console.log(data);

container.innerHTML = '';

data.results.forEach(p => {
    const card = document.createElement('div');
    card.className = 'bg-white shadow-lg rounded-2xl p-4 text-center hover:scale-105 transition-transform cursor-pointer'; 
            
///Llamar al modal al clic
    
card.addEventListener('click', () => {
const typesText = p.types.map(t => t).join(', ');
const imageUrl = p.sprite ? p.sprite : './assets/images/avatar-default.png';
const descriptionText = `ID: ${p.id}. Los detalles adicionales se cargarían aquí (ej: peso, altura, habilidades).`;
                
openModal( p.name, p.id, typesText, imageUrl, descriptionText);

});
            
card.innerHTML = `<img src="${p.sprite ? p.sprite : './assets/images/avatar-default.png'}" alt="${p.name}" class="mx-auto w-32 h-32">
                <h2 class="text-xl font-semibold capitalize mt-2">${p.name}</h2>
                <p class="text-gray-600">Tipo: ${p.types.map(t => t).join(', ')}</p>`;
                 container.appendChild(card);
});

// Deshabilitar botones 

prevBtn.disabled = offset === 0;
nextBtn.disabled = offset + limit >= totalPokemons;
firstBtn.disabled = offset === 0;
lastBtn.disabled = offset + limit >= totalPokemons;

    } catch (error) {
        console.error('Error al obtener los Pokémon:', error);
    }
}

prevBtn.addEventListener('click', () => {
    if (offset >= limit) {
        offset -= limit;
        getPokemons();
    }
});

nextBtn.addEventListener('click', () => {
    if (offset + limit < totalPokemons) {
        offset += limit;
        getPokemons();
    }
});

firstBtn.addEventListener('click', () => {
    offset = 0;
    getPokemons();
});

lastBtn.addEventListener('click', () => {
    offset = Math.floor((totalPokemons - 1) / limit) * limit;
    getPokemons();
});

searchBtn.addEventListener('click', () => {
    offset = 0;
    getPokemons();
});

clearBtn.addEventListener('click', () => {
    nameInput.value = '';
    idInput.value = '';
    typeSelect.value = '';
    offset = 0;
    getPokemons();
});

// Cargar al inicio
getPokemons();

