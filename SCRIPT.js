
window.addEventListener("scroll", function () {
    let header = document.getElementById("navbar");
    header.classList.toggle("scrolled", window.scrollY > 50);
});


function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
const counters = document.querySelectorAll('.counter');

const runCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + (target >= 100 ? "+" : "");
            }
        };
        updateCount();
    });
};

const statsSection = document.querySelector('.stats-section');
const options = { threshold: 0.5 };

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runCounters();
            observer.unobserve(entry.target);
        }
    });
}, options);

observer.observe(statsSection);
const track = document.querySelector('.news-track');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let index = 0;

nextBtn.addEventListener('click', () => {
    const itemWidth = document.querySelector('.news-item').offsetWidth + 25;
    const maxIndex = document.querySelectorAll('.news-item').length - Math.floor(track.parentElement.offsetWidth / itemWidth);
    
    if (index < maxIndex) {
        index++;
        track.style.transform = `translateX(-${index * itemWidth}px)`;
    }
});

prevBtn.addEventListener('click', () => {
    const itemWidth = document.querySelector('.news-item').offsetWidth + 25;
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * itemWidth}px)`;
    }
});

const provinceData = {
    taroudant: {
        title: "Taroudant: La Capitale du Cuir et du Tapis",
        artisanat: "Célèbre pour ses tanneries historiques et la production de cuir de haute qualité, ainsi que ses tapis berbères aux motifs géométriques uniques.",
        specialites: ["Tannerie et Cuir", "Tapis Berbères (Zaïane/Ahmar)", "Sculpture sur Pierre", "Tissage de Couvertures"],
        artisansCount: "Plus de 12 000 artisans inscrits."
    },
    agadir: {
        title: "Agadir Ida-Outanane: Vannerie et Bijouterie Moderne",
        artisanat: "Spécialisée dans la vannerie (paniers, nattes) utilisant des matériaux locaux comme le palmier-doum, et une bijouterie moderne influencée par l'argent traditionnel.",
        specialites: ["Vannerie de Palmier", "Bijouterie en Argent (Moderne)", "Poterie Utilitaire", "Broderie"],
        artisansCount: "Plus de 8 000 artisans inscrits."
    },
    tiznit: {
        title: "Tiznit: La Capitale Mondiale de l'Argent",
        artisanat: "Réputée mondialement pour son orfèvrerie et ses bijoux en argent filigranés et émaillés, un savoir-faire ancestral transmis de génération en génération.",
        specialites: ["Bijoux en Argent (Filigrane)", "Émaillage", "Ciselure", "Armes Traditionnelles Décorées"],
        artisansCount: "Plus de 15 000 artisans, dont beaucoup de maîtres-orfèvres."
    },
    tata: {
        title: "Tata: L'Artisanat des Oasis",
        artisanat: "Caractérisée par une poterie oasienne unique, souvent utilitaire mais très décorée, et un tissage traditionnel spécifique aux zones sahariennes.",
        specialites: ["Poterie Oasienne", "Tissage de 'Guelta'", "Nattes en Jonc", "Cuir Artisanal local"],
        artisansCount: "Plus de 4 000 artisans, souvent organisés en coopératives."
    },
    chtouka: {
        title: "Chtouka Ait Baha: Bois et Métaux",
        artisanat: "Un pôle important pour le travail du bois sculpté (souvent pour l'architecture et le mobilier) et une forge artisanale robuste pour les outils et la décoration.",
        specialites: ["Menuiserie et Sculpture sur Bois", "Forge Artisanal", "Tissage de laine", "Poterie"],
        artisansCount: "Environ 6 000 artisans."
    },
    inezgane: {
        title: "Inezgane Ait Melloul: Le Centre Commercial et Transversal",
        artisanat: "Un carrefour de commerce d'artisanat provenant de toute la région, avec une concentration de broderie et de confection de vêtements traditionnels.",
        specialites: ["Broderie Traditionnelle (Ait Melloul)", "Confection de Caftans et Djellabas", "Cuir d'Ameublement", "Distribution d'Artisanat"],
        artisansCount: "Un grand nombre de commerçants-artisans."
    }
};


document.querySelectorAll('.province').forEach(path => {
    path.addEventListener('click', function() {
        
        document.querySelectorAll('.province').forEach(p => p.classList.remove('active'));
        this.classList.add('active');

      
        const provinceId = this.getAttribute('data-province');

       
        const data = provinceData[provinceId];

        if (data) {
        
            document.querySelector('.instruction').style.display = 'none';

         
            const infoContent = document.getElementById('info-content');
            infoContent.style.display = 'block';
            infoContent.innerHTML = `
                <h4>Présentation</h4>
                <p>${data.artisanat}</p>
                
                <h4>Principales Spécialités</h4>
                <ul>
                    ${data.specialites.map(spec => `<li>${spec}</li>`).join('')}
                </ul>
                
                <h4>Données Clés</h4>
                <p>${data.artisansCount}</p>
                
                <a href="#" class="view-artisans-btn">Voir la liste des coopératives</a>
            `;
            
          
            document.querySelector('.details-box h3').innerText = data.title;
        }
    });
});