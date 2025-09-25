// Configuración de Mermaid para los diagramas
function initializeMermaid() {
    // La inicialización se puede hacer al cargar la página si se desea forzar una configuración específica.
    // Aunque 'startOnLoad: true' en el objeto ya lo hace automáticamente.
    mermaid.initialize({
        startOnLoad: true,
        theme: 'default',
        flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'basis'
        },
        themeVariables: {
            primaryColor: '#3498db',
            primaryTextColor: '#fff',
            primaryBorderColor: '#2980b9',
            lineColor: '#34495e',
            secondaryColor: '#ecf0f1',
            tertiaryColor: '#fff'
        }
    });
}

// Lógica de Smooth Scrolling para los enlaces de navegación
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Añadir efecto de carga al inicio
function setupLoadEffect() {
    // Asegura que el cuerpo está oculto al principio para el efecto
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    // Muestra el cuerpo después de un breve retraso
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

// Ejecutar todas las configuraciones al cargar la página
window.addEventListener('load', function() {
    // Inicializar Mermaid
    initializeMermaid(); 
    
    // Configurar el scroll suave
    setupSmoothScrolling();
    
    // Aplicar el efecto de carga
    setupLoadEffect();
});