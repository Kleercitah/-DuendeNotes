
const SVG_STAR_EMPTY = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> `;
const SVG_STAR_FULL  = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> `;
const SVG_TRASH      = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M9 6V4h6v2"/></svg> `;

function renderizarNotas(notasFiltradas) {
    let lista = document.getElementById('listaNotas');
    lista.innerHTML = '';

    if (notasFiltradas.length === 0) {
        let vacio = document.createElement('div');
        vacio.className = 'estado-vacio';
        vacio.innerHTML = `
            <img src="images/duende_duerme.webp" alt="El duende duerme, no hay notas" class="duende-duerme-img" />
            <p class="vacio-titulo">SIN_NOTAS.txt</p>
            <p class="vacio-sub">El duende duerme. Pulsa [+] para crear una nota.</p>
        `;
        lista.appendChild(vacio);
        return;
    }

    // construimos usando el Web Component <nota-card>
    notasFiltradas.forEach(function(nota) {
        let card = document.createElement('nota-card');
        
        card.dataset.id        = nota.id;
        card.dataset.titulo    = nota.titulo;
        card.dataset.contenido = nota.contenido;
        card.dataset.fecha     = nota.fecha;
        card.dataset.favorita  = nota.favorita;
        
        lista.appendChild(card);
    });
}

function actualizarContador(total) {
    document.getElementById('contadorNotas').textContent = total;
}

function mostrarFeedback(mensaje, tipo) {
    let el = document.getElementById('feedbackMsg');
    el.textContent = '> ' + mensaje;
    el.className = 'pixel-feedback ' + tipo;
    el.style.display = 'block';
    clearTimeout(el._timer);
    el._timer = setTimeout(function() {
        el.style.display = 'none';
        el.className = 'pixel-feedback';
    }, 3000);
}
function abrirModalCrear() {
    let modal = document.getElementById('modalCrear');
    modal.removeAttribute('hidden');
    document.getElementById('inputTitulo').focus();
}

function cerrarModalCrear() {
    document.getElementById('modalCrear').setAttribute('hidden', '');
    limpiarFormulario();
}

function limpiarFormulario() {
    document.getElementById('inputTitulo').value    = '';
    document.getElementById('inputContenido').value = '';
    let fb = document.getElementById('feedbackMsg');
    fb.style.display = 'none';
    fb.className = 'pixel-feedback';
    ocultarDuendeEscritor();
}

function mostrarDuendeEscritor() {
    document.getElementById('duendeEscritor').classList.add('visible');
}

function ocultarDuendeEscritor() {
    document.getElementById('duendeEscritor').classList.remove('visible');
}

function abrirModalEliminar(titulo) {
    let modal = document.getElementById('modalEliminar');
    let tituloEl = document.getElementById('modalEliminarTitulo');
    tituloEl.textContent = titulo ? '[ BORRAR: ' + titulo.substring(0, 18) + ' ]' : '[ BORRAR TODO ]';
    modal.removeAttribute('hidden');
    document.getElementById('btnConfirmarEliminar').focus();
}

function cerrarModalEliminar() {
    document.getElementById('modalEliminar').setAttribute('hidden', '');
}
function mostrarExplosion(callback) {
    let overlay = document.getElementById('overlayExplosion');
    overlay.removeAttribute('hidden');
    setTimeout(function() {
        overlay.setAttribute('hidden', '');
        if (typeof callback === 'function') callback();
    }, 1500);
}
function escaparHTML(texto) {
    let div = document.createElement('div');
    div.appendChild(document.createTextNode(texto));
    return div.innerHTML;
}