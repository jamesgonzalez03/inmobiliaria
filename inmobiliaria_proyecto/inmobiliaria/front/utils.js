// Verifica sesión, redirige al login si no hay
function checkSesion() {
    const u = sessionStorage.getItem("usuario");
    if (!u) { window.location.href = "../login/login.html"; return null; }
    return JSON.parse(u);
}

function cerrarSesion() {
    if (confirm("¿Desea cerrar sesión?")) {
        sessionStorage.removeItem("usuario");
        window.location.href = "../login/login.html";
    }
}

function mostrarAlerta(id, msg, tipo = "danger") {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `alert alert-${tipo}`;
    el.innerHTML = msg;
    el.style.display = "block";
    setTimeout(() => el.style.display = "none", 4000);
}

async function cargarSelect(selectId, url, valField, labelFn) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    try {
        const res = await fetch(url);
        const data = await res.json();
        sel.innerHTML = '<option value="">-- Seleccione --</option>';
        data.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item[valField];
            opt.textContent = labelFn(item);
            sel.appendChild(opt);
        });
    } catch { sel.innerHTML = '<option value="">Error al cargar</option>'; }
}

// Sidebar HTML reutilizable
function getSidebar(active) {
    return `
    <div class="sidebar-brand">
        <div class="brand-icon"><i class="bi bi-building-fill"></i></div>
        <div class="text-white fw-bold mt-1" style="font-size:0.95rem;">Inmobiliaria</div>
        <div class="text-white-50" style="font-size:0.75rem;">Sistema de Gestión</div>
    </div>
    <nav class="mt-2">
        <div class="sidebar-section">Principal</div>
        <ul class="nav flex-column">
            <li><a href="../index.html" class="nav-link ${active==='dashboard'?'active':''}"><i class="bi bi-speedometer2"></i> Dashboard</a></li>
        </ul>
        <div class="sidebar-section">Personas</div>
        <ul class="nav flex-column">
            <li><a href="../tipoPersona/tipoPersona.html" class="nav-link ${active==='tipoPersona'?'active':''}"><i class="bi bi-tags"></i> Tipo Persona</a></li>
            <li><a href="../persona/persona.html" class="nav-link ${active==='persona'?'active':''}"><i class="bi bi-people"></i> Personas</a></li>
            <li><a href="../empleado/empleado.html" class="nav-link ${active==='empleado'?'active':''}"><i class="bi bi-person-badge"></i> Empleados</a></li>
            <li><a href="../cliente/cliente.html" class="nav-link ${active==='cliente'?'active':''}"><i class="bi bi-person-check"></i> Clientes</a></li>
            <li><a href="../propietario/propietario.html" class="nav-link ${active==='propietario'?'active':''}"><i class="bi bi-person-workspace"></i> Propietarios</a></li>
        </ul>
        <div class="sidebar-section">Ubicación</div>
        <ul class="nav flex-column">
            <li><a href="../pais/pais.html" class="nav-link ${active==='pais'?'active':''}"><i class="bi bi-globe-americas"></i> Países</a></li>
            <li><a href="../departamento/departamento.html" class="nav-link ${active==='departamento'?'active':''}"><i class="bi bi-map"></i> Departamentos</a></li>
            <li><a href="../ciudad/ciudad.html" class="nav-link ${active==='ciudad'?'active':''}"><i class="bi bi-geo-alt"></i> Ciudades</a></li>
        </ul>
        <div class="sidebar-section">Gestión</div>
        <ul class="nav flex-column">
            <li><a href="../apartamento/apartamento.html" class="nav-link ${active==='apartamento'?'active':''}"><i class="bi bi-house-door"></i> Apartamentos</a></li>
            <li><a href="../contrato/contrato.html" class="nav-link ${active==='contrato'?'active':''}"><i class="bi bi-file-earmark-text"></i> Contratos</a></li>
            <li><a href="../formaPago/formaPago.html" class="nav-link ${active==='formaPago'?'active':''}"><i class="bi bi-credit-card"></i> Forma de Pago</a></li>
            <li><a href="../pagoContrato/pagoContrato.html" class="nav-link ${active==='pagoContrato'?'active':''}"><i class="bi bi-cash-coin"></i> Pagos Contrato</a></li>
            <li><a href="../mantenimiento/mantenimiento.html" class="nav-link ${active==='mantenimiento'?'active':''}"><i class="bi bi-tools"></i> Mantenimiento</a></li>
            <li><a href="../pagoMantenimiento/pagoMantenimiento.html" class="nav-link ${active==='pagoMantenimiento'?'active':''}"><i class="bi bi-receipt"></i> Pagos Mantenimiento</a></li>
        </ul>
        <div class="sidebar-section">Seguridad</div>
        <ul class="nav flex-column">
            <li><a href="../perfil/perfil.html" class="nav-link ${active==='perfil'?'active':''}"><i class="bi bi-shield-check"></i> Perfiles</a></li>
            <li><a href="../usuario/usuario.html" class="nav-link ${active==='usuario'?'active':''}"><i class="bi bi-person-lock"></i> Usuarios</a></li>
        </ul>
        <div class="sidebar-section">Informes</div>
        <ul class="nav flex-column pb-3">
            <li><a href="../informes/informes.html" class="nav-link ${active==='informes'?'active':''}"><i class="bi bi-bar-chart-line"></i> Informes</a></li>
        </ul>
    </nav>`;
}
