Chart.defaults.color = '#333333';
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.scale.grid.color = 'rgba(0, 0, 0, 0.05)';

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SPA Navigation Logic ---
    const navLinks = document.querySelectorAll('.nav-links li');
    const viewSections = document.querySelectorAll('.view-section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            viewSections.forEach(sec => {
                sec.style.display = 'none';
                sec.classList.remove('animate-fade-in');
            });

            const targetId = link.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
                void targetSection.offsetWidth;
                targetSection.classList.add('animate-fade-in');
            }
        });
    });

    // --- 2. Charts Initialization ---

    const colorOlive = 'rgba(85, 107, 47, 0.7)';
    const colorOliveSolid = 'rgba(85, 107, 47, 1)';
    const colorRed = 'rgba(211, 47, 47, 0.7)';
    const colorRedSolid = 'rgba(211, 47, 47, 1)';
    const colorLightOlive = 'rgba(107, 142, 35, 0.7)';
    const colorLightOliveSolid = 'rgba(107, 142, 35, 1)';

    const ctxIntl = document.getElementById('intlChart');
    if (ctxIntl) {
        new Chart(ctxIntl, {
            type: 'bar',
            data: {
                labels: ['Tiempo Permanencia (+40 a 120%)', 'Interacción (+30 a 80%)', 'Confianza (+20 a 45%)', 'Conversión (+10 a 30%)'],
                datasets: [{
                    label: 'Incremento Promedio %',
                    data: [80, 55, 32, 20],
                    backgroundColor: colorOlive,
                    borderColor: colorOliveSolid,
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: { x: { beginAtZero: true, max: 100 } }
            }
        });
    }

    const ctxRadar = document.getElementById('radarChart');
    if (ctxRadar) {
        new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['Diseño Visual', 'Contenido', 'Compra Entradas', 'UX', 'Conversión', 'SEO', 'Contenido Inmersivo', 'Storytelling', 'Interactividad'],
                datasets: [{
                    label: 'Calificación Actual',
                    data: [9, 8.5, 8.5, 7.5, 7, 7, 3, 6, 5],
                    backgroundColor: 'rgba(211, 47, 47, 0.2)',
                    borderColor: colorRedSolid,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: colorRedSolid,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' },
                        pointLabels: { color: '#333', font: { size: 11 } },
                        ticks: { display: false, max: 10, min: 0 }
                    }
                }
            }
        });
    }

    const ctxRoi = document.getElementById('roiBarChart');
    if (ctxRoi) {
        new Chart(ctxRoi, {
            type: 'bar',
            data: {
                labels: ['Conservador (5%)', 'Moderado (7%)', 'Optimista (10%)'],
                datasets: [{
                    label: 'Ingreso Adicional (Millones COP)',
                    data: [1125, 1650, 2625],
                    backgroundColor: [
                        colorLightOlive,
                        colorOlive,
                        colorRed
                    ],
                    borderColor: [
                        colorLightOliveSolid,
                        colorOliveSolid,
                        colorRedSolid
                    ],
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

});
