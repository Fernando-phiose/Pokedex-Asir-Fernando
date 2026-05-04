let pokemonActuales = []; // Para poder descargar el JSON luego

async function buscarPokemon() {
    const nombre = document.getElementById('busqueda').value;
    const tipo = document.getElementById('filtroTipo').value;
    const contenedor = document.getElementById('lista-pokemon');

    try {
        // Llama a tu archivo de conexión PHP
        const respuesta = await fetch(`api/pokemon.php?nombre=${nombre}&tipo=${tipo}`);
        const datos = await respuesta.json();
        
        pokemonActuales = datos; // Guardamos los datos recibidos
        contenedor.innerHTML = ''; // Limpiamos la pantalla

        datos.forEach(p => {
            // Formatear el número para que sea N.º 0001
            const idFormateado = p.id.toString().padStart(4, '0');
            const urlImagen = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`;

            // Crear la tarjeta
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';
            
            // Función para hacer clic e ir al detalle (opcional por ahora)
            tarjeta.onclick = () => window.location.href = `detalle.html?id=${p.id}`;

            // HTML interno de la tarjeta (exactamente como en la imagen)
            tarjeta.innerHTML = `
                <div class="imagen-contenedor">
                    <img src="${urlImagen}" alt="${p.name}">
                </div>
                <div class="info-pokemon">
                    <span class="numero-id">N.º ${idFormateado}</span>
                    <h3 class="nombre-pokemon">${p.name}</h3>
                    <div class="tipos">
                        <span class="tipo ${p.type1.toLowerCase()}">${p.type1}</span>
                        ${p.type2 ? `<span class="tipo ${p.type2.toLowerCase()}">${p.type2}</span>` : ''}
                    </div>
                </div>
            `;
            
            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error al cargar los Pokémon:", error);
        contenedor.innerHTML = '<p>Error conectando a la base de datos.</p>';
    }
}

function descargarJSON() {
    if (pokemonActuales.length === 0) {
        alert("Primero busca algún Pokémon para descargar.");
        return;
    }
    
    const stringDatos = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(pokemonActuales, null, 2));
    const enlace = document.createElement('a');
    enlace.setAttribute("href", stringDatos);
    enlace.setAttribute("download", "pokedex.json");
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
}

// Cargar todos los Pokémon al abrir la página
document.addEventListener('DOMContentLoaded', buscarPokemon);