
document.addEventListener('DOMContentLoaded', () => {

    function obtenerCiudadesStorage() {
        const guardadas = localStorage.getItem('eventpass_ciudades_dinamicas');
        if (!guardadas) {
            const iniciales = [
                { id: 1, codigo: 'CUC', nombre: 'Cúcuta' },
                { id: 2, codigo: 'BOG', nombre: 'Bogotá' },
                { id: 3, codigo: 'MED', nombre: 'Medellín' },
                { id: 4, codigo: 'BUC', nombre: 'Bucaramanga' },
                { id: 5, codigo: 'CLO', nombre: 'Cali' },
                { id: 6, codigo: 'BAQ', nombre: 'Barranquilla' },
                { id: 7, codigo: 'CTG', nombre: 'Cartagena' },
                { id: 8, codigo: 'SMR', nombre: 'Santa Marta' },
                { id: 9, codigo: 'PEI', nombre: 'Pereira' },
                { id: 10, codigo: 'MTR', nombre: 'Montería' },
                { id: 11, codigo: 'VVC', nombre: 'Villavicencio' },
                { id: 12, codigo: 'IBE', nombre: 'Ibagué' },
                { id: 13, codigo: 'PST', nombre: 'Pasto' },
                { id: 14, codigo: 'MZL', nombre: 'Manizales' },
                { id: 15, codigo: 'NVA', nombre: 'Neiva' },
                { id: 16, codigo: 'VUP', nombre: 'Valledupar' },
                { id: 17, codigo: 'AXM', nombre: 'Armenia' },
                { id: 18, codigo: 'POY', nombre: 'Popayán' },
                { id: 19, codigo: 'SAD', nombre: 'San Andrés' },
                { id: 20, codigo: 'YOP', nombre: 'Yopal' },
                { id: 21, codigo: 'FLR', nombre: 'Florencia' },
                { id: 22, codigo: 'RCH', nombre: 'Riohacha' },
                { id: 23, codigo: 'QUI', nombre: 'Quibdó' },
                { id: 24, codigo: 'TUN', nombre: 'Tunja' },
                { id: 25, codigo: 'SNC', nombre: 'Sincelejo' }
            ];
            localStorage.setItem('eventpass_ciudades_dinamicas', JSON.stringify(iniciales));//aqui el json.stringify convierte el array de objetos en un string para poder guardarlo en el localStorage
            return iniciales;//aqui retorna las ciudades iniciales si no hay nada en el storage ya que las acaba de guardar, si no se hace esto, la primera vez que se cargue la página no se verán las ciudades en los selects hasta que se recargue la página
        }
        return JSON.parse(guardadas);
    }

    function guardarCiudadesStorage(lista) {
        localStorage.setItem('eventpass_ciudades_dinamicas', JSON.stringify(lista));
        actualizarTodosLosSelectsCiudades();
    }

    function actualizarTodosLosSelectsCiudades() {
        const ciudades = obtenerCiudadesStorage();
    
        const filtroCiudadCliente = document.getElementById('filtroCiudad');
        const selectCiudadAdmin = document.getElementById('ciudad')

        if (filtroCiudadCliente) {
            const valorActual = filtroCiudadCliente.value;
            filtroCiudadCliente.innerHTML = `<option value="">Todas las ciudades</option>`;//el value vacío permite que el filtro no aplique ningún filtro y muestre todos los eventos
            ciudades.forEach(ciu => {
                filtroCiudadCliente.innerHTML += `<option value="${ciu.nombre}">${ciu.nombre}</option>`;
            });
            filtroCiudadCliente.value = valorActual;
        }

        if (selectCiudadAdmin) {
            selectCiudadAdmin.innerHTML = `<option value="">Seleccione una ciudad...</option>`;
            if (ciudades.length === 0) {
                selectCiudadAdmin.innerHTML = `<option value="">⚠️ Registre ciudades primero</option>`;
            } else {
                ciudades.forEach(ciu => {
                    selectCiudadAdmin.innerHTML += `<option value="${ciu.nombre}">${ciu.nombre} (${ciu.codigo})</option>`;
                });
            }
        }
    }

    actualizarTodosLosSelectsCiudades();

    const esAdmin = document.getElementById('listacity')
    if (!esAdmin) return;

    const estilosCiudades = document.createElement('style');
    estilosCiudades.innerHTML = `
        .btn-accion-ciu { padding: 6px 12px; border: none; border-radius: 8px; cursor: pointer; font-weight: 500; font-family: 'Poppins'; }
        .btn-edit-ciu { background: #eab308; color: black; margin-right: 8px; }
        .btn-del-ciu { background: #ef4444; color: white; }
        .modal-ciudad-formulario {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(5,9,22,0.9); backdrop-filter: blur(8px);
            display: flex; justify-content: center; align-items: center; z-index: 3000;
        }
        .modal-ciudad-formulario.oculto { display: none !important; }
    `;
    document.head.appendChild(estilosCiudades);

    const navMenu = document.querySelector('.menu');
    if (navMenu) {
        const enlaceCiudades = document.createElement('a');
        enlaceCiudades.href = '#moduloCiudadesCRUD';
        enlaceCiudades.textContent = 'Ciudades';
        navMenu.appendChild(enlaceCiudades);
    }

    const mainContainer = document.querySelector('main');
    const seccionCiudades = document.createElement('section');
    seccionCiudades.id = 'moduloCiudadesCRUD';
    seccionCiudades.className = 'seccion';
    seccionCiudades.innerHTML = `
        <div class="tituloSeccion" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:15px;">
            <div>
                <h2><i class="fa-solid fa-city"></i> Gestión de Ciudades</h2>
                <p>Administra las sedes operativas donde ejecutas conciertos y festivales.</p>
            </div>
            <button class="btnGenerar" id="btnAgregarCiudadDinamica" style="background:var(--cyan); font-weight:600; padding:12px 20px; border:none; border-radius:10px; cursor:pointer;"><i class="fa-solid fa-plus"></i> Nueva Ciudad</button>
        </div>

        <div class="panelTabla">
            <table>
                <thead>
                    <tr>
                        <th>ID Registro</th>
                        <th>Código/abreviatura</th>
                        <th>Nombre de la Ciudad</th>
                        <th style="text-align: center;">Acciones Operativas</th>
                    </tr>
                </thead>
                <tbody id="tablaCiudadesCuerpo"></tbody>
            </table>
        </div>

        <div class="modal-ciudad-formulario oculto" id="modalCiudades">
            <div class="modal-buzon-content" style="max-width: 420px; background:#0b1629; padding: 30px; border-radius:20px; border: 1px solid var(--border); position:relative;">
                <button class="btn-buzon-cerrar" id="btnCerrarModalCiudad" style="position:absolute; top:15px; right:15px; background:none; border:none; color:white; font-size:22px; cursor:pointer;">&times;</button>
                <h3 id="tituloModalCiudad" style="margin-bottom: 15px;">Agregar Ciudad</h3>
                <form id="formCiudades" class="form-buzon">
                    <input type="text" id="ciuCodigo" placeholder="Código (Ej: BOG, CUC, MED)" maxlength="5" style="text-transform: uppercase;">
                    <input type="text" id="ciuNombre" placeholder="Nombre completo de la ciudad">
                    <button type="submit" class="btn-buzon-enviar" id="btnGuardarCiudadForm" style="background:var(--cyan); color:black; font-weight:600;">Guardar Datos</button>
                </form>
            </div>
        </div>
    `;
    mainContainer.appendChild(seccionCiudades);

    const tablaCuerpo = document.getElementById('tablaCiudadesCuerpo');
    const modalCiudad = document.getElementById('modalCiudades');
    const btnNuevaCiudad = document.getElementById('btnAgregarCiudadDinamica');
    const btnCerrarModal = document.getElementById('btnCerrarModalCiudad');
    const formCiudad = document.getElementById('formCiudades');
    const txtTituloModal = document.getElementById('tituloModalCiudad');

    let idCiudadEditando = null;

    function renderTablaCiudades() {
        const ciudades = obtenerCiudadesStorage();
        tablaCuerpo.innerHTML = '';

        if (ciudades.length === 0) {
            tablaCuerpo.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--gray); padding:20px;">No hay ciudades operativas registradas. El registro de eventos quedará deshabilitado.</td></tr>`;
            return;
        }

        ciudades.forEach(ciu => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${ciu.id}</td>
                <td style="font-weight:700; color:var(--cyan);">${ciu.codigo}</td>
                <td style="color:white; font-weight:500;">${ciu.nombre}</td>
                <td style="text-align: center;">
                    <button class="btn-accion-ciu btn-edit-ciu" data-id="${ciu.id}"><i class="fa-solid fa-pen-to-square"></i> Editar</button>
                    <button class="btn-accion-ciu btn-del-ciu" data-id="${ciu.id}"><i class="fa-solid fa-trash-can"></i> Eliminar</button>
                </td>
            `;
            tablaCuerpo.appendChild(tr);
        });
    }

    btnNuevaCiudad.addEventListener('click', () => {
        idCiudadEditando = null;
        formCiudad.reset();
        txtTituloModal.textContent = "Agregar Nueva Ciudad";
        modalCiudad.classList.remove('oculto');
    });

    btnCerrarModal.addEventListener('click', () => modalCiudad.classList.add('oculto'));

    formCiudad.addEventListener('submit', (e) => {
        e.preventDefault();
        const codigo = document.getElementById('ciuCodigo').value.trim().toUpperCase();//el toUpperCase() convierte el código a mayúsculas para mantener un formato uniforme
        const nombre = document.getElementById('ciuNombre').value.trim();

        if (!codigo || !nombre) {
            alert('⚠️ El código y el nombre de la ciudad son completamente obligatorios.');
            return;
        }

        let ciudades = obtenerCiudadesStorage();

        if (idCiudadEditando === null) {
            const nuevaCiu = {
                id: Date.now(),//el date.now() genera un id único basado en la fecha y hora actual
                codigo: codigo,
                nombre: nombre
            };
            ciudades.push(nuevaCiu);
        } else {
            ciudades = ciudades.map(ciu => ciu.id === idCiudadEditando ? { ...ciu, codigo, nombre } : ciu); //aqui el ...
        }

        guardarCiudadesStorage(ciudades);
        renderTablaCiudades();
        modalCiudad.classList.add('oculto');
    });

    tablaCuerpo.addEventListener('click', (e) => {
        const boton = e.target.closest('button');
        if (!boton) return;

        const id = parseInt(boton.dataset.id);
        let ciudades = obtenerCiudadesStorage();

        if (boton.classList.contains('btn-edit-ciu')) {
            const objetivo = ciudades.find(ciu => ciu.id === id);
            if (objetivo) {
                idCiudadEditando = id;
                document.getElementById('ciuCodigo').value = objetivo.codigo;
                document.getElementById('ciuNombre').value = objetivo.nombre;
                txtTituloModal.textContent = "Modificar Ciudad";
                modalCiudad.classList.remove('oculto');
            }
        }

        if (boton.classList.contains('btn-del-ciu')) {
            if (confirm('¿Estás seguro de que deseas eliminar esta sede de ciudad?')) {
                ciudades = ciudades.filter(ciu => ciu.id !== id);
                guardarCiudadesStorage(ciudades);
                renderTablaCiudades();
            }
        }
    });

    renderTablaCiudades();
});