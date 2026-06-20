
let notas = [];


// ────────────────────────────────────────────────────────────
//  inicializarNotas() — DADA ✅
// ────────────────────────────────────────────────────────────
function inicializarNotas() {
    notas = cargarNotas();
}


// ────────────────────────────────────────────────────────────
//  crearNota() — RESUELTA EN CLASE ✅
// ────────────────────────────────────────────────────────────
function crearNota(titulo, contenido) {
    let nota = {
        id:        Date.now(),
        titulo:    titulo.trim(),
        contenido: contenido.trim(),
        fecha:     new Date().toLocaleDateString('es-ES', {
                       day: '2-digit', month: 'short', year: 'numeric'
                   }),
        favorita:  false
    };
    notas.unshift(nota);
    guardarNotas(notas);
    return nota;
}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 1 HOMEWORK — eliminarNota(id)
// ────────────────────────────────────────────────────────────
function eliminarNota(id) {
    // Sobrescribimos el array conservando solo las notas que NO coinciden con el id
    notas = notas.filter(function(n) {
        return n.id !== id;
    });
    
    guardarNotas(notas);
}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 2 HOMEWORK — toggleFavorita(id)
// ────────────────────────────────────────────────────────────
function toggleFavorita(id) {
    // Buscamos la referencia exacta del objeto en memoria
    let nota = notas.find(function(n) {
        return n.id === id;
    });

    if (nota) {
        // Invertimos el valor booleano y guardamos los cambios
        nota.favorita = !nota.favorita;
        guardarNotas(notas);
        return nota.favorita; 
    }

    return false;
}


// ────────────────────────────────────────────────────────────
//  🎫 TICKET 3 HOMEWORK — obtenerNotas(filtro)
// ────────────────────────────────────────────────────────────
function obtenerNotas(filtro) {
    if (!filtro || filtro.trim() === '') {
        return notas;
    }

    // Pasamos el filtro a minúsculas una sola vez por eficiencia
    let textoBusqueda = filtro.toLowerCase();

    // Retornamos un array filtrado con las coincidencias en título O contenido
    return notas.filter(function(nota) {
        let tituloMatch = nota.titulo.toLowerCase().includes(textoBusqueda);
        let contenidoMatch = nota.contenido.toLowerCase().includes(textoBusqueda);
        
        return tituloMatch || contenidoMatch;
    });
}


// ────────────────────────────────────────────────────────────
//  🔥 BONUS HOMEWORK — borrarTodasLasNotas()
// ────────────────────────────────────────────────────────────
function borrarTodasLasNotas() {
    // Vaciamos el array en memoria
    notas = [];
    // Destruimos la clave en localStorage
    limpiarStorage();
}


// ────────────────────────────────────────────────────────────
//  totalNotas() — DADA ✅
// ────────────────────────────────────────────────────────────
function totalNotas() {
    return notas.length;
}