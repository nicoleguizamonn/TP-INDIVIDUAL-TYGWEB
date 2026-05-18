const frases = [
    { texto: "El verdadero poder no viene de la altura o la fuerza, sino del corazón", clase: "sombra-1" },
    { texto: "Si un perdedor hace muchos esfuerzos, quizás pueda sobrepasar el poder que tiene un guerrero distinguido.", clase: "sombra-2" },
    { texto: "Los límites existen solo para ser superados.", clase: "sombra-3" }
];

document.addEventListener("DOMContentLoaded", () => {
    const elementoFrase = document.getElementById("frase-aleatoria");
    const logoInicio = document.getElementById("logo-inicio");
    const linkPersonajes = document.getElementById("link-api-1");
    const linkPlanetas = document.getElementById("link-api-2");
    const seccionInicio = document.getElementById("seccion-inicio");
    const seccionDatosApi = document.getElementById("seccion-datos-api");

    function cambiarFrase() {
        const indiceElegido = Math.floor(Math.random() * frases.length);
        if(elementoFrase) {
            elementoFrase.textContent = frases[indiceElegido].texto;
            elementoFrase.className = "";
            elementoFrase.classList.add(frases[indiceElegido].clase);
        }
    }
    
    cambiarFrase();

    function calcularKiReal(kiString) {
        if (!kiString || kiString.toLowerCase() === "unknown") return 0;
        const str = kiString.toLowerCase();
        if (str.includes("septillion")) return 1e24;
        const numeroLimpio = str.replace(/\./g, '').replace(/,/g, '');
        return parseInt(numeroLimpio, 10) || 0;
    }

    // EVENTO INICIO (Logo)
    logoInicio.addEventListener("click", () => {
        seccionInicio.style.display = 'block';
        seccionDatosApi.style.display = 'none';
        cambiarFrase();
        window.scrollTo(0,0); // Sube al inicio de la página
    });

    // EVENTO PERSONAJES
    linkPersonajes.addEventListener("click", (e) => {
        e.preventDefault();
        fetch('https://dragonball-api.com/api/characters?limit=100')
            .then(res => res.json())
            .then(datos => {
                seccionInicio.style.display = 'none';
                seccionDatosApi.style.display = 'block';
                const ordenados = datos.items.sort((a, b) => calcularKiReal(b.maxKi) - calcularKiReal(a.maxKi));
                let html = `<h2 style="color:#E65100; margin-bottom:20px;">Guerreros Z Ordenados por Ki</h2><div class="grilla-personajes">`;
                ordenados.forEach(p => {
                    html += `<div class="tarjeta-personaje">
                        <img src="${p.image}" alt="${p.name}">
                        <h3>${p.name}</h3>
                        <p><strong>Ki Max:</strong> ${p.maxKi}</p>
                    </div>`;
                });
                html += `</div>`;
                seccionDatosApi.innerHTML = html;
                window.scrollTo(0,0);
            });
    });

    // EVENTO PLANETAS
    linkPlanetas.addEventListener("click", (e) => {
        e.preventDefault();
        fetch('https://dragonball-api.com/api/planets?limit=20')
            .then(res => res.json())
            .then(datos => {
                seccionInicio.style.display = 'none';
                seccionDatosApi.style.display = 'block';
                const filtrados = datos.items.filter(p => p.name.toLowerCase() !== 'unknown');
                let html = `<h2 style="color:#2980b9; margin-bottom:20px;">Planetas del Universo Dragon Ball</h2><div class="grilla-personajes">`;
                filtrados.forEach(p => {
                    html += `<div class="tarjeta-personaje" style="height: auto;">
                        <img src="${p.image}" alt="${p.name}" style="height: 120px;">
                        <h3>${p.name}</h3>
                        <p style="font-size: 0.85rem; padding: 10px; text-align:justify;">${p.description}</p>
                    </div>`;
                });
                html += `</div>`;
                seccionDatosApi.innerHTML = html;
                window.scrollTo(0,0);
            });
    });
});