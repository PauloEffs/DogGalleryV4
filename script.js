// Informações resumidas das raças mais comuns
const breedInfo = {
    affenpinscher: { emoji: '🐭', desc: 'Pequeno e curioso, o Affenpinscher tem cara de macaco e uma personalidade gigante. Corajoso e teimoso, ama brincar.', tags: ['Pequeno', 'Brincalhão', 'Corajoso', '12–15 anos'] },
    african: { emoji: '🐕', desc: 'Cão africano primitivo e versátil, conhecido por sua resistência e adaptação ao clima tropical.', tags: ['Médio', 'Resistente', 'Ativo', '10–12 anos'] },
    airedale: { emoji: '🐕‍🦺', desc: 'O Airedale é o maior dos terriers. Inteligente, leal e versátil, foi usado em guerras e como cão policial.', tags: ['Grande', 'Inteligente', 'Leal', '10–13 anos'] },
    akita: { emoji: '🐻', desc: 'Símbolo de lealdade no Japão, o Akita é majestoso, independente e profundamente dedicado à família.', tags: ['Grande', 'Leal', 'Reservado', '10–15 anos'] },
    appenzeller: { emoji: '🏔️', desc: 'Cão pastor suíço enérgico e ágil. Excelente cão de trabalho, leal e muito ativo.', tags: ['Médio', 'Ativo', 'Trabalhador', '12–14 anos'] },
    australian: { emoji: '🦘', desc: 'Inteligente e enérgico, o Pastor Australiano é um dos cães de pastoreio mais talentosos do mundo.', tags: ['Médio', 'Ativo', 'Inteligente', '13–15 anos'] },
    basenji: { emoji: '🔕', desc: 'O "cão que não late"! O Basenji é primitivo, curioso e silencioso, com personalidade quase felina.', tags: ['Médio', 'Independente', 'Silencioso', '13–14 anos'] },
    beagle: { emoji: '👃', desc: 'Com nariz poderoso e espírito aventureiro, o Beagle é amigável, curioso e ótimo companheiro familiar.', tags: ['Pequeno/Médio', 'Amigável', 'Curioso', '12–15 anos'] },
    borzoi: { emoji: '💨', desc: 'Elegante galgo russo de pelos longos. Veloz, tranquilo e gentil, com aparência aristocrática marcante.', tags: ['Grande', 'Elegante', 'Gentil', '9–14 anos'] },
    boxer: { emoji: '🥊', desc: 'Brincalhão e protetor, o Boxer é um dos cães de família mais populares. Enérgico e muito leal.', tags: ['Grande', 'Brincalhão', 'Protetor', '10–12 anos'] },
    bulldog: { emoji: '😤', desc: 'Calmo e amigável, o Bulldog é teimoso mas gentil. Adora relaxar e é muito apegado aos donos.', tags: ['Médio', 'Calmo', 'Amigável', '8–10 anos'] },
    chihuahua: { emoji: '🌶️', desc: 'O menor cão do mundo! Apesar do tamanho, tem personalidade enorme. Corajoso e muito apegado ao dono.', tags: ['Minúsculo', 'Corajoso', 'Apegado', '14–16 anos'] },
    chow: { emoji: '🦁', desc: 'Com aparência de leão e língua azul, o Chow Chow é independente, digno e extremamente leal ao dono.', tags: ['Médio', 'Independente', 'Leal', '8–12 anos'] },
    collie: { emoji: '🌾', desc: 'Famoso pelo Lassie, o Collie é gentil, inteligente e excelente pastor. Ótimo com crianças e muito protetor.', tags: ['Grande', 'Gentil', 'Inteligente', '14–16 anos'] },
    corgi: { emoji: '👑', desc: 'Favorito da realeza britânica! O Corgi é alegre, esperto e surpreendentemente atlético para o tamanho.', tags: ['Pequeno', 'Alegre', 'Inteligente', '12–15 anos'] },
    dachshund: { emoji: '🌭', desc: 'O "cachorro-salsicha"! O Dachshund é curioso, corajoso e teimoso. Excelente companheiro e guardião.', tags: ['Pequeno', 'Curioso', 'Corajoso', '12–16 anos'] },
    dalmatian: { emoji: '🎲', desc: 'Icônico pelas pintas pretas, o Dalmata é ativo, elegante e muito enérgico. Ama correr e brincar.', tags: ['Grande', 'Ativo', 'Elegante', '11–13 anos'] },
    doberman: { emoji: '🛡️', desc: 'Leal e protetor, o Dobermann é um dos melhores cães de guarda. Inteligente e muito obediente ao treinamento.', tags: ['Grande', 'Protetor', 'Inteligente', '10–13 anos'] },
    germanshepherd: { emoji: '⭐', desc: 'Um dos cães mais versáteis do mundo. Usado como policial, guia e resgate. Extremamente inteligente e leal.', tags: ['Grande', 'Inteligente', 'Versátil', '9–13 anos'] },
    golden: { emoji: '☀️', desc: 'O Golden Retriever é sinônimo de amizade. Gentil, paciente e sempre feliz — o parceiro perfeito para famílias.', tags: ['Grande', 'Amigável', 'Paciente', '10–12 anos'] },
    husky: { emoji: '❄️', desc: 'Majestuoso e resistente ao frio, o Husky Siberiano é enérgico, vocal e adora companhia humana.', tags: ['Médio', 'Enérgico', 'Vocal', '12–14 anos'] },
    labrador: { emoji: '🎾', desc: 'O cão mais popular do mundo! O Labrador é amigável, ativo e excelente com crianças. Ama nadar.', tags: ['Grande', 'Amigável', 'Ativo', '10–12 anos'] },
    maltese: { emoji: '🤍', desc: 'Pequeno e elegante, o Maltês tem pelos brancos sedosos e personalidade carinhosa. Ótimo cão de colo.', tags: ['Pequeno', 'Carinhoso', 'Elegante', '12–15 anos'] },
    mastiff: { emoji: '🏋️', desc: 'Um dos maiores cães do mundo! Apesar do tamanho, é manso e dócil. Protetor natural da família.', tags: ['Gigante', 'Dócil', 'Protetor', '6–10 anos'] },
    papillon: { emoji: '🦋', desc: 'Nomeado pela orelhas em forma de borboleta, o Papillon é pequeno, inteligente e surpreendentemente ágil.', tags: ['Pequeno', 'Ágil', 'Inteligente', '14–16 anos'] },
    pomeranian: { emoji: '🧡', desc: 'Fofo como uma bolinha de pelo, o Lulu da Pomerânia é extrovertido, curioso e cheio de energia.', tags: ['Pequeno', 'Extrovertido', 'Curioso', '12–16 anos'] },
    poodle: { emoji: '🎩', desc: 'Um dos cães mais inteligentes do mundo! O Poodle é elegante, ativo e extremamente fácil de treinar.', tags: ['Variável', 'Inteligente', 'Elegante', '12–15 anos'] },
    pug: { emoji: '😊', desc: 'Com carinha enrugada e olhos expressivos, o Pug é brincalhão, carinhoso e adora atenção constante.', tags: ['Pequeno', 'Brincalhão', 'Carinhoso', '12–15 anos'] },
    retriever: { emoji: '🎾', desc: 'Os Retrievers são cães amigáveis, dedicados e ótimos de treinar. Adoram atividades ao ar livre.', tags: ['Grande', 'Amigável', 'Ativo', '10–12 anos'] },
    rottweiler: { emoji: '💪', desc: 'Forte e confiante, o Rottweiler é um guardião natural. Com boa socialização, é calmo e muito leal.', tags: ['Grande', 'Protetor', 'Leal', '8–10 anos'] },
    samoyed: { emoji: '🌨️', desc: 'Com sorriso permanente e pelos brancos como neve, o Samoyed é gentil, brincalhão e adora o frio.', tags: ['Médio', 'Gentil', 'Brincalhão', '12–14 anos'] },
    shiba: { emoji: '🦊', desc: 'Pequeno e esperto como uma raposa, o Shiba Inu é independente, limpo e muito popular no Japão.', tags: ['Pequeno', 'Independente', 'Esperto', '13–16 anos'] },
    shihtzu: { emoji: '👸', desc: 'O "cão leão" chinês! O Shih Tzu é afetivo, animado e ótimo para apartamentos. Adora colo.', tags: ['Pequeno', 'Afetivo', 'Animado', '10–16 anos'] },
    springer: { emoji: '🌿', desc: 'O Springer Spaniel é enérgico, alegre e excelente companheiro para atividades ao ar livre e caça.', tags: ['Médio', 'Enérgico', 'Alegre', '12–14 anos'] },
    vizsla: { emoji: '🍂', desc: 'Cão de caça húngaro elegante e afetivo. O Vizsla é energético, inteligente e muito apegado ao dono.', tags: ['Médio', 'Energético', 'Afetivo', '12–14 anos'] },
    weimaraner: { emoji: '🔮', desc: 'O "fantasma cinza"! O Weimaraner é elegante, veloz e muito inteligente. Ótimo cão de caça e companheiro.', tags: ['Grande', 'Elegante', 'Inteligente', '11–14 anos'] },
};

function getBreedInfo(breed) {
    const key = breed.toLowerCase().replace(/[^a-z]/g, '');
    // Busca exata
    if (breedInfo[key]) return breedInfo[key];
    // Busca parcial
    for (const k of Object.keys(breedInfo)) {
        if (key.includes(k) || k.includes(key)) return breedInfo[k];
    }
    return {
        emoji: '🐕',
        desc: `O ${breed} é uma raça fascinante com características únicas. Explore as fotos para descobrir mais sobre esses incríveis cães!`,
        tags: ['Cão', 'Fascinante', 'Único']
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const breedsContainer = document.getElementById('breeds-container');
    const gallery = document.getElementById('gallery');
    const selectedBreedEl = document.getElementById('selected-breed');
    const loadingEl = document.getElementById('loading');
    const refreshBtn = document.getElementById('refresh-btn');
    const errorMessage = document.getElementById('error-message');
    const welcomeDisplay = document.getElementById('welcome-display');
    const searchInput = document.getElementById('search-input');
    const breedInfoCard = document.getElementById('breed-info-card');
    const photoCountEl = document.getElementById('photo-count');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const modalCaption = document.getElementById('modal-caption');

    let currentBreed = '';
    let allBreeds = [];
    const MAX_BREED_BUTTONS = 18;

    // --- Fetch de raças ---
    async function fetchBreeds() {
        try {
            loadingEl.style.display = 'block';
            const response = await fetch('https://dog.ceo/api/breeds/list/all');
            const data = await response.json();
            if (data.status === 'success') {
                allBreeds = Object.keys(data.message).sort();
                const shuffled = [...allBreeds].sort(() => 0.5 - Math.random()).slice(0, MAX_BREED_BUTTONS);
                renderBreedButtons(shuffled);
            } else {
                throw new Error('Falha ao carregar raças');
            }
        } catch (error) {
            errorMessage.textContent = 'Não foi possível carregar a lista de raças. Por favor, recarregue a página.';
            errorMessage.classList.add('show');
        } finally {
            loadingEl.style.display = 'none';
        }
    }

    // --- Pesquisa ---
    searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase().trim();
        if (!q) {
            const shuffled = [...allBreeds].sort(() => 0.5 - Math.random()).slice(0, MAX_BREED_BUTTONS);
            renderBreedButtons(shuffled);
            return;
        }
        const filtered = allBreeds.filter(b => b.includes(q));
        renderBreedButtons(filtered.slice(0, MAX_BREED_BUTTONS));
    });

    // --- Botões de raças ---
    function renderBreedButtons(breeds) {
        breedsContainer.innerHTML = '';
        if (breeds.length === 0) {
            breedsContainer.innerHTML = '<p style="color:#888;text-align:center;width:100%">Nenhuma raça encontrada.</p>';
            return;
        }
        breeds.forEach(breed => {
            const button = document.createElement('button');
            button.classList.add('breed-btn');
            button.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
            if (breed === currentBreed) button.classList.add('active');
            button.addEventListener('click', async () => {
                document.querySelectorAll('.breed-btn').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                currentBreed = breed;
                selectedBreedEl.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
                if (welcomeDisplay) welcomeDisplay.classList.add('hidden');
                showBreedInfo(breed);
                await fetchDogImages(breed);
            });
            breedsContainer.appendChild(button);
        });
    }

    // --- Card de informações da raça ---
    function showBreedInfo(breed) {
        const info = getBreedInfo(breed);
        document.getElementById('breed-info-emoji').textContent = info.emoji;
        document.getElementById('breed-info-name').textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
        document.getElementById('breed-info-desc').textContent = info.desc;
        const tagsEl = document.getElementById('breed-info-tags');
        tagsEl.innerHTML = '';
        info.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'info-tag';
            span.textContent = tag;
            tagsEl.appendChild(span);
        });
        breedInfoCard.style.display = 'flex';
        breedInfoCard.classList.add('visible');
    }

    // --- Fetch de imagens ---
    async function fetchDogImages(breed) {
        try {
            errorMessage.classList.remove('show');
            loadingEl.style.display = 'block';
            gallery.classList.remove('show');
            photoCountEl.textContent = '';
            const response = await fetch(`https://dog.ceo/api/breed/${breed}/images/random/6`);
            const data = await response.json();
            if (data.status === 'success') {
                renderGallery(data.message);
                refreshBtn.classList.add('show');
                photoCountEl.textContent = `${data.message.length} fotos exibidas`;
            } else {
                throw new Error('Falha ao carregar imagens');
            }
        } catch (error) {
            errorMessage.textContent = 'Não foi possível carregar as imagens. Por favor, tente novamente.';
            errorMessage.classList.add('show');
            gallery.innerHTML = '';
        } finally {
            loadingEl.style.display = 'none';
        }
    }

    // --- Renderização da galeria ---
    function renderGallery(images) {
        gallery.innerHTML = '';
        images.forEach((imageUrl, i) => {
            const item = document.createElement('div');
            item.classList.add('gallery-item');
            item.style.animationDelay = `${i * 0.07}s`;

            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = `${currentBreed} dog`;
            img.loading = 'lazy';
            img.onload = () => item.classList.add('loaded');

            // Overlay com ícone de lupa
            const overlay = document.createElement('div');
            overlay.className = 'gallery-overlay';
            overlay.innerHTML = '<span class="zoom-icon">🔍</span>';

            item.appendChild(img);
            item.appendChild(overlay);
            gallery.appendChild(item);

            // Abrir modal ao clicar
            item.addEventListener('click', () => openModal(imageUrl));
        });
        setTimeout(() => gallery.classList.add('show'), 100);
    }

    // --- Modal ---
    function openModal(src) {
        modalImg.src = src;
        modalCaption.textContent = currentBreed.charAt(0).toUpperCase() + currentBreed.slice(1);
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        modalImg.src = '';
    }
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // --- Botão atualizar ---
    refreshBtn.addEventListener('click', async () => {
        if (currentBreed) {
            await fetchDogImages(currentBreed);
            refreshBtn.classList.add('pulse');
            setTimeout(() => refreshBtn.classList.remove('pulse'), 1000);
        }
    });

    fetchBreeds();
});
