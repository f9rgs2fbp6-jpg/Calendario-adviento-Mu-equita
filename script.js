
/* =====================================
   1. REGALOS DEL CALENDARIO
===================================== */

const regalos = [
    {
        dia: 7,
        nombre: "Una cartita para ti 💌",
        titulo: "Bienvenida, mi amor",
        mensaje: "Hola, mi muñequita. ❤️\n\nQuiero que estos días estén llenos de pequeñas sorpresas. Cada una está hecha pensando en ti. Te amo muchísimo."
    },
    {
        dia: 8,
        nombre: "Un recuerdo nuestro 🥹",
        titulo: "Un momento especial",
        mensaje: "Si pudiera repetir un momento contigo, elegiría uno en el que te vi sonreír. Esos pequeños instantes son los que hacen mi vida tan bonita."
    },
    {
        dia: 9,
        nombre: "10 cosas que amo de ti 💗",
        titulo: "Mis razones favoritas",
        mensaje: "Tu sonrisa, tus ojos, tu forma de hablar, tus ocurrencias, tu ternura, tu paciencia, tus abrazos, tu risa, tu manera de querer y simplemente ser tú."
    },
    {
        dia: 10,
        nombre: "Nuestra canción 🎵",
        titulo: "Una canción para nosotros",
        mensaje: "Esta sorpresa es para que escuches una canción y pienses en nosotros. ❤️"
    },
    {
        dia: 11,
        nombre: "Vale por un abrazo 🫂",
        titulo: "Un abrazo infinito",
        mensaje: "Este vale se puede cambiar por un abrazo mío. No tiene fecha de caducidad y puedes usarlo todas las veces que quieras."
    },
    {
        dia: 12,
        nombre: "Nuestro lugar favorito 🌷",
        titulo: "Un lugar contigo",
        mensaje: "No importa tanto el lugar, sino con quién estoy. Mi lugar favorito siempre será donde pueda estar contigo."
    },
    {
        dia: 13,
        nombre: "Lo que admiro de ti ✨",
        titulo: "Eres increíble",
        mensaje: "Admiro tu forma de ser, tu fuerza, tu corazón y esa manera tan tuya de hacer especiales hasta los días normales."
    },
    {
        dia: 14,
        nombre: "Un osito para ti 🧸",
        titulo: "Tu osito virtual",
        mensaje: "Te mando este osito para que te acompañe cuando no pueda abrazarte. Imagínalo dándote un abrazo enorme."
    },
    {
        dia: 15,
        nombre: "Una carta profunda ❤️",
        titulo: "Lo que significas para mí",
        mensaje: "No siempre encuentro las palabras para explicar cuánto significas para mí. Pero quiero que sepas que eres una persona muy especial en mi vida."
    },
    {
        dia: 16,
        nombre: "Un secreto 💝",
        titulo: "Un secreto para ti",
        mensaje: "Mi secreto es que muchas veces sonrío sin darme cuenta cuando pienso en ti."
    },
    {
        dia: 17,
        nombre: "Nuestros sueños 🌙",
        titulo: "Lo que quiero vivir contigo",
        mensaje: "Quiero seguir creando recuerdos contigo, conocer lugares nuevos, reírnos de tonterías y disfrutar de cada pequeña aventura."
    },
    {
        dia: 18,
        nombre: "¿Cuánto me conoces? ❓",
        titulo: "Una preguntita",
        mensaje: "¿Qué es lo que más me gusta de ti?\n\nPista: ¡son muchísimas cosas! ❤️"
    },
    
      {
    dia: 19,
    nombre: "El día especial 🌹",
    titulo: "Tengo algo que preguntarte...",
    mensaje: "Mi muñequita... ❤️\n\nSé que sabes que este día llegaría, pero aun así me emociona muchísimo.\n\nQuiero que sepas que no eres una persona cualquiera para mí. Me haces feliz, me haces sonreír y cada día encuentro más razones para querer estar contigo.\n\nHoy quiero dar un paso muy especial contigo.\n\nHay preguntas que no quiero hacerte por una pantalla... quiero hacerlas mirándote a los ojos. 🌹\n\nTe espero para nuestro momento especial. ❤️"
},

    {
        dia: 20,
        nombre: "Una cita pendiente 🍿",
        titulo: "Tenemos una cita",
        mensaje: "Vale por una cita juntos. Tú y yo, algo rico para comer, muchas risas y un momento que podamos recordar."
    },
    {
        dia: 21,
        nombre: "Para un día difícil 💌",
        titulo: "Cuando necesites cariño",
        mensaje: "Si hoy no fue un buen día, recuerda que no tienes que poder con todo. Estoy aquí para ti y te quiero muchísimo."
    },
    {
        dia: 22,
        nombre: "Mi universo 🌌",
        titulo: "Eres mi estrellita",
        mensaje: "Entre tantas personas y tantos caminos, qué bonito haber coincidido contigo. Eres una parte preciosa de mi universo."
    },
    {
        dia: 23,
        nombre: "Una promesa 🤞",
        titulo: "Una promesa",
        mensaje: "Prometo seguir cuidando los pequeños detalles, escucharte, respetarte y demostrarte lo mucho que te quiero."
    },
    {
        dia: 24,
        nombre: "Nuestra Navidad 🎄",
        titulo: "Feliz Navidad, mi amor",
        mensaje: "Mi regalo favorito no viene envuelto en papel. Es poder compartir momentos contigo. Gracias por existir y por hacer mis días más bonitos. Te amo, muñequita. ❤️"
    }
];


/* =====================================
   2. SELECCIONAR ELEMENTOS DEL HTML
===================================== */

const contenedor = document.getElementById("contenedor-regalos");


/* =====================================
   3. CREAR LAS TARJETAS
===================================== */

function crearCalendario() {

    regalos.forEach((regalo) => {

        const tarjeta = document.createElement("button");

        tarjeta.classList.add("regalo");

        tarjeta.innerHTML = `
            <span class="numero">🎁 ${regalo.dia}</span>
            <span class="nombre">${regalo.nombre}</span>
            <span class="estado"></span>
        `;

        const fechaActual = new Date();
        const anio = 2026;
        const mes = 11; // Diciembre (enero es 0)

        const fechaDesbloqueo = new Date(
            anio,
            mes,
            regalo.dia
        );

        const desbloqueado = fechaActual >= fechaDesbloqueo;

        const estado = tarjeta.querySelector(".estado");

        if (desbloqueado) {

            estado.textContent = "Abrir sorpresa ❤️";

            tarjeta.addEventListener("click", () => {
                abrirRegalo(regalo);
            });

        } else {

            tarjeta.disabled = true;
            estado.textContent = "Próximamente 🔒";

        }

        contenedor.appendChild(tarjeta);

    });

}


/* =====================================
   4. ABRIR UNA SORPRESA
===================================== */

function abrirRegalo(regalo) {

    const ventana = document.getElementById("ventana");
    const titulo = document.getElementById("titulo-sorpresa");
    const mensaje = document.getElementById("mensaje-sorpresa");

    titulo.textContent = regalo.titulo;
    mensaje.textContent = regalo.mensaje;

    ventana.classList.remove("oculta");

}


/* =====================================
   5. CERRAR LA VENTANA
===================================== */

function cerrarVentana() {

    document.getElementById("ventana").classList.add("oculta");

}


/* =====================================
   6. EFECTO DE NIEVE
===================================== */

function crearNieve() {

    const copo = document.createElement("span");

    copo.classList.add("nieve");
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = (Math.random() * 12 + 10) + "px";
    copo.style.animationDuration = (Math.random() * 5 + 5) + "s";

    document.body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 10000);

}

setInterval(crearNieve, 400);


/* =====================================
   7. INICIAR CALENDARIO
===================================== */

crearCalendario();
