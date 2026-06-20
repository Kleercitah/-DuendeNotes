
class NotaCard extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        // 1. capturar datos de los datasets
        let id = this.dataset.id;
        let titulo = this.dataset.titulo;
        let contenido = this.dataset.contenido;
        let fecha = this.dataset.fecha;
        let favorita = this.dataset.favorita === 'true';

        // iconos Pixel Art encapsulados
        const COMPONENT_SVG_STAR_EMPTY = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        const COMPONENT_SVG_STAR_FULL  = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        const COMPONENT_SVG_TRANS_TRASH = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M9 6V4h6v2"/></svg>`;

        // 2. sincronizar clases y atributos en la propia etiqueta personalizada
        this.className = 'nota-card' + (favorita ? ' nota-favorita' : '');
        this.setAttribute('data-id', id);

        const escapar = function(texto) {
            let div = document.createElement('div');
            div.appendChild(document.createTextNode(texto));
            return div.innerHTML;
        };

        // 3.  estructura interna 
        this.innerHTML = `
            <div class="nota-header">
                <h2 class="nota-titulo">${escapar(titulo)}</h2>
                <div class="nota-acciones">
                    <button
                        class="btn-fav${favorita ? ' activa' : ''}"
                        data-id="${id}"
                        title="${favorita ? 'Quitar favorita' : 'Favorita'}"
                        aria-label="${favorita ? 'Quitar de favoritos' : 'Marcar como favorita'}"
                    >${favorita ? COMPONENT_SVG_STAR_FULL : COMPONENT_SVG_STAR_EMPTY}</button>
                    <button
                        class="btn-eliminar"
                        data-id="${id}"
                        title="Eliminar nota"
                        aria-label="Eliminar nota"
                    >${COMPONENT_SVG_TRANS_TRASH}</button>
                </div>
            </div>
            <p class="nota-contenido">${escapar(contenido)}</p>
            <time class="nota-fecha" datetime="${id}">${fecha}</time>
        `;
    }
}

customElements.define('nota-card', NotaCard);