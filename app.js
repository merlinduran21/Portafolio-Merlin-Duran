/* ==========================================================================
   Portafolio de Datos — Merlin Durán
   Lógica de vistas, tema claro/oscuro y datos de herramientas y proyectos
   ========================================================================== */

// Aplica el tema guardado antes de pintar la página (evita destello)
(function aplicarTemaInicial() {
	var tema = localStorage.getItem('tema-portafolio');
	if (tema === 'dark' || tema === 'light') {
		document.documentElement.setAttribute('data-theme', tema);
	}
})();

/* ==========================================================================
   DATOS EDITABLES (agrega, edita o quita herramientas y proyectos aquí)
   ========================================================================== */

var HERRAMIENTAS = [
	{
		nombre: 'Power BI',
		//rol: 'Dashboards y Business Intelligence',
		icono: 'icon-tool-powerbi',
		claseIcono: 'tool-icon--powerbi'
	},
	{
		nombre: 'Excel',
		//rol: 'Análisis, limpieza y modelado',
		icono: 'icon-tool-excel',
		claseIcono: 'tool-icon--excel'
	},
	{
		nombre: 'Power Query',
		//rol: 'Extracción y transformación (ETL)',
		icono: 'icon-tool-powerquery',
		claseIcono: 'tool-icon--powerquery'
	},
	{
		nombre: 'SQL Server',
		//rol: 'Gestión y consulta de bases de datos',
		icono: 'icon-tool-sqlserver',
		claseIcono: 'tool-icon--sqlserver'
	},
	{
		nombre: 'Python',
		//rol: 'Análisis y automatización de datos',
		icono: 'icon-tool-python',
		claseIcono: 'tool-icon--python'
	}
];

var PROYECTOS = [
	{
		numero: '01',
		titulo: 'Perfilamiento, diagnóstico y visualización de datos',
		descripcion: 'Limpieza y diagnóstico de bases de datos de ventas en Power Query y construcción de un dashboard en Power BI. El análisis identifica los factores que afectan la rentabilidad de la empresa.',
		imagen: 'images/perfilamiento.webp',
		imagenCompleta: false,
		alt: 'Ilustración de perfilamiento, diagnóstico y visualización de datos',
		githubUrl: 'https://github.com/merlinduran21/PerfilamientoDiagnosticosVisualizacionDatos'
	},
	{
		numero: '02',
		titulo: 'Modelo de constelación de hechos',
		descripcion: 'Diseño de un modelo de datos en Power BI con información importada desde SQL Server. El dashboard compara el desempeño de las ventas en tienda física y en línea.',
		imagen: 'images/modeloconstelacion.webp',
		imagenCompleta: false,
		alt: 'Ilustración de modelo de constelación de hechos',
		githubUrl: 'https://github.com/merlinduran21/ModeloConstelacionHechos'
	},
	{
		numero: '03',
		titulo: 'Visualizaciones básicas y avanzadas',
		descripcion: 'Dashboard que combina visualizaciones de Power BI con gráficos estadísticos elaborados en Python. Analiza el desempeño comercial, los tiempos de envío y la tendencia de las ventas.',
		imagen: 'images/visualizaciones.webp',
		imagenCompleta: false,
		alt: 'Ilustración de visualizaciones básicas y avanzadas',
		githubUrl: 'https://github.com/merlinduran21/VisualizacionesBasicasAvanzadas'
	}
];

/* ==========================================================================
   RENDERIZADO Y NAVEGACIÓN
   ========================================================================== */

function crearIconoSVG(idIcono) {
	var ns = 'http://www.w3.org/2000/svg';
	var svg = document.createElementNS(ns, 'svg');
	var use = document.createElementNS(ns, 'use');
	svg.setAttribute('aria-hidden', 'true');
	use.setAttribute('href', '#' + idIcono);
	svg.appendChild(use);
	return svg;
}

function formatearContador(cantidad, singular, plural) {
	var numero = cantidad < 10 ? '0' + cantidad : String(cantidad);
	return numero + ' ' + (cantidad === 1 ? singular : plural);
}

function renderHerramientas() {
	var lista = document.getElementById('tools-grid');
	var contador = document.getElementById('tools-count');
	if (!lista) return;

	lista.innerHTML = '';
	HERRAMIENTAS.forEach(function (item) {
		var li = document.createElement('li');
		li.className = 'tool-card';

		var iconBox = document.createElement('span');
		iconBox.className = 'tool-icon ' + (item.claseIcono || '');
		iconBox.setAttribute('aria-hidden', 'true');
		iconBox.appendChild(crearIconoSVG(item.icono));

		var info = document.createElement('div');
		info.className = 'tool-info';

		var nombre = document.createElement('span');
		nombre.className = 'tool-name';
		nombre.textContent = item.nombre;

		var rol = document.createElement('span');
		rol.className = 'tool-role';
		rol.textContent = item.rol;

		info.appendChild(nombre);
		info.appendChild(rol);
		li.appendChild(iconBox);
		li.appendChild(info);
		lista.appendChild(li);
	});

	if (contador) {
		contador.textContent = formatearContador(HERRAMIENTAS.length, 'herramienta', 'herramientas');
	}
}

function renderProyectos() {
	var grid = document.getElementById('projects-grid');
	var contador = document.getElementById('projects-count');
	if (!grid) return;

	grid.innerHTML = '';

	PROYECTOS.forEach(function (proyecto) {
		var card = document.createElement('a');
		card.href = proyecto.githubUrl;
		card.target = '_blank';
		card.rel = 'noopener noreferrer';
		card.className = 'project-card';

		// Media
		var media = document.createElement('div');
		media.className = 'project-media';

		var badge = document.createElement('span');
		badge.className = 'project-badge';
		var dot = document.createElement('span');
		dot.className = 'project-badge-dot';
		dot.setAttribute('aria-hidden', 'true');
		badge.appendChild(dot);
		badge.appendChild(document.createTextNode('Proyecto ' + proyecto.numero));

		var img = document.createElement('img');
		img.src = proyecto.imagen;
		img.alt = proyecto.alt;
		if (proyecto.imagenCompleta) {
			img.className = 'completa';
		}

		media.appendChild(badge);
		media.appendChild(img);

		// Cuerpo
		var body = document.createElement('div');
		body.className = 'project-body';

		var title = document.createElement('h3');
		title.className = 'project-title';
		title.textContent = proyecto.titulo;

		var desc = document.createElement('p');
		desc.className = 'project-description';
		desc.textContent = proyecto.descripcion;

		var footer = document.createElement('div');
		footer.className = 'project-footer';

		var cta = document.createElement('span');
		cta.className = 'project-cta';
		cta.appendChild(crearIconoSVG('icon-github'));
		cta.appendChild(document.createTextNode('Ver en GitHub'));

		var arrow = document.createElement('span');
		arrow.className = 'project-arrow';
		arrow.setAttribute('aria-hidden', 'true');
		arrow.appendChild(crearIconoSVG('icon-arrow-up-right'));

		footer.appendChild(cta);
		footer.appendChild(arrow);
		body.appendChild(title);
		body.appendChild(desc);
		body.appendChild(footer);

		card.appendChild(media);
		card.appendChild(body);
		grid.appendChild(card);
	});

	if (contador) {
		contador.textContent = formatearContador(PROYECTOS.length, 'proyecto', 'proyectos');
	}
}

document.addEventListener('DOMContentLoaded', function () {
	var sobreMi = document.getElementById('sobre-mi');
	var proyectos = document.getElementById('proyectos');
	var enlacesMenu = document.querySelectorAll('#nav a');

	renderHerramientas();
	renderProyectos();

	function mostrarVista() {
		var id = window.location.hash.slice(1);
		var verProyectos = id === 'proyectos';

		sobreMi.hidden = verProyectos;
		proyectos.hidden = !verProyectos;

		var destinoActivo = verProyectos ? '#proyectos' : '#sobre-mi';
		enlacesMenu.forEach(function (enlace) {
			var esActivo = enlace.getAttribute('href') === destinoActivo;
			enlace.classList.toggle('is-active', esActivo);
			if (esActivo) {
				enlace.setAttribute('aria-current', 'page');
			} else {
				enlace.removeAttribute('aria-current');
			}
		});

		window.scrollTo({ top: 0, behavior: 'instant' });
	}

	window.addEventListener('hashchange', mostrarVista);
	mostrarVista();

	// Alternar modo claro / oscuro
	var btnTema = document.getElementById('theme-toggle');
	if (btnTema) {
		btnTema.addEventListener('click', function () {
			var actual = document.documentElement.getAttribute('data-theme');
			var siguiente = actual === 'dark' ? 'light' : 'dark';
			document.documentElement.setAttribute('data-theme', siguiente);
			localStorage.setItem('tema-portafolio', siguiente);
		});
	}
});
