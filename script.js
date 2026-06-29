document.addEventListener("DOMContentLoaded", () => {
    // Referencias generales
    const pantallaInteraccion = document.getElementById("pantalla-interaccion");
    const contenedorGeneral = document.getElementById("contenedor-general");
    const tarjetaCelular = document.getElementById("tarjeta-celular");
    
    // Aquí el ID debe coincidir con el <audio id="musica-fondo"> en tu HTML
    const musicaFondo = document.getElementById("musica-fondo");
    const audioTransicion = document.getElementById("audio-transicion");

    const btnEntrarInvitacion = document.getElementById("btn-entrar-invitacion");
    const btnRegresarPortada = document.getElementById("btn-regresar-portada");
    
    const btnAbrirLibro = document.getElementById("btn-abrir-libro");
    const portadaMenu = document.getElementById("portada-menu");
    const escenarioLibro = document.getElementById("escenario-libro");

    const btnAnterior = document.getElementById("btn-anterior");
    const btnSiguiente = document.getElementById("btn-siguiente");
    const hojas = [
        document.getElementById("hoja1"),
        document.getElementById("hoja2"),
        document.getElementById("hoja3"),
        document.getElementById("hoja4"),
        document.getElementById("hoja5"),
        document.getElementById("hoja6"),
        document.getElementById("hoja7")
    ];

    let paginaActual = 0;

    // Función de sincronización para evitar parpadeos
    function actualizarZIndex() {
        hojas.forEach((hoja, index) => {
            const handler = () => {
                if (index < paginaActual) {
                    hoja.style.zIndex = index + 1;
                } else {
                    hoja.style.zIndex = hojas.length - index;
                }
                hoja.removeEventListener('transitionend', handler);
            };

            if (index === paginaActual || index === paginaActual - 1) {
                hoja.addEventListener('transitionend', handler);
            } else {
                if (index < paginaActual) {
                    hoja.style.zIndex = index + 1;
                } else {
                    hoja.style.zIndex = hojas.length - index;
                }
            }
        });
    }

    // Inicialización
    hojas.forEach((hoja, index) => {
        hoja.style.zIndex = hojas.length - index;
    });

    if (btnAnterior) {
        btnAnterior.style.opacity = "0";
        btnAnterior.style.pointerEvents = "none";
    }

    // 1. DESBLOQUEAR AUDIO Y TRANSICIÓN DE 5 SEGUNDOS
    pantallaInteraccion.addEventListener("click", () => {
        // Disparamos la clase para el desvanecimiento mágico de 5s
        pantallaInteraccion.classList.add("desvanecer-magico");
        
        // Revelamos el contenedor general inmediatamente
        contenedorGeneral.classList.remove("hidden");
        
        // Retraso de 1 segundo para la música
        setTimeout(() => {
            if (musicaFondo) {
                musicaFondo.src = "MaBelleEvangeline.mp3";
                musicaFondo.loop = true;
                musicaFondo.volume = 0.20; 
                musicaFondo.play().catch(e => console.log("Error al reproducir música:", e));
            }
        }, 300); 
        
        if (audioTransicion) {
            audioTransicion.volume = 0.15; 
            audioTransicion.play().then(() => { 
                audioTransicion.pause(); 
                audioTransicion.currentTime = 0; 
            }).catch(e => console.log(e));
        }

        // Ocultamos la pantalla después de que termine la animación de 5s
        setTimeout(() => {
            pantallaInteraccion.classList.add("hidden");
        }, 5000); 
    });

    // 2. GIRO TARJETA
    btnEntrarInvitacion.addEventListener("click", () => {
        tarjetaCelular.classList.add("volteada-horizontal");
        btnEntrarInvitacion.classList.add("hidden");
        btnRegresarPortada.classList.remove("hidden");
    });

    btnRegresarPortada.addEventListener("click", () => {
        tarjetaCelular.classList.remove("volteada-horizontal");
        btnRegresarPortada.classList.add("hidden");
        btnEntrarInvitacion.classList.remove("hidden");
    });

    // 3. ABRIR LIBRO
    btnAbrirLibro.addEventListener("click", () => {
        if (audioTransicion) {
            audioTransicion.currentTime = 0;
            audioTransicion.volume = 0.15;
            audioTransicion.play().catch(e => { audioTransicion.load(); audioTransicion.play(); });
        }
        portadaMenu.classList.add("desvanecer-magico");
        setTimeout(() => {
            portadaMenu.classList.add("hidden");
            escenarioLibro.classList.remove("hidden");
        }, 3000);
    });

    // 4. NAVEGACIÓN
    btnSiguiente.addEventListener("click", () => {
        if (paginaActual < hojas.length - 1) {
            hojas[paginaActual].classList.add("volteada");
            paginaActual++;
            actualizarZIndex();
            
            btnAnterior.style.opacity = "1";
            btnAnterior.style.pointerEvents = "auto";
            if (paginaActual === hojas.length - 1) {
                btnSiguiente.style.opacity = "0";
                btnSiguiente.style.pointerEvents = "none";
            }
        }
    });

    btnAnterior.addEventListener("click", () => {
        if (paginaActual > 0) {
            paginaActual--;
            hojas[paginaActual].classList.remove("volteada");
            actualizarZIndex();
            
            btnSiguiente.style.opacity = "1";
            btnSiguiente.style.pointerEvents = "auto";
            if (paginaActual === 0) {
                btnAnterior.style.opacity = "0";
                btnAnterior.style.pointerEvents = "none";
            }
        }
    });
});