const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("music");
const gallery = document.getElementById("gallery");
const imagenesClick = [
    "minicapoo1.png",
    "minicapoo2.png",
    "minicapoo3.png",
    "minicapoo4.png",
    "minicapoo5.png"
];

// BOTÓN NO QUE SE MUEVE
noBtn.addEventListener("click", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// BOTÓN SÍ
yesBtn.addEventListener("click", () => {
    intro.style.display = "none";
    mainContent.style.display = "block";
    music.play();
});

// GALERÍA DE FOTOS (AQUÍ AGREGAS LAS TUYAS)
const fotos = [
    "fotomicha4.jpg",
    "fotomicha1.jpg",
    "fotomicha2.jpg",
    "fotomicha3.jpg",
    "fotomicha5.jpg",
    "fotomicha6.jpg"
];

fotos.forEach(foto => {
    const frame = document.createElement("div");
    frame.classList.add("photo-frame");

    const img = document.createElement("img");
    img.src = foto;

    frame.appendChild(img);
    gallery.appendChild(frame);
});

// MENSAJES AL TOCAR PANTALLA
const mensajes = [
    "Te amo 💕",
    "Eres la mejor persona que existe miamor 💗",
    "Contigo siempre me siento seguro 💖",
    "Gracias por existir 💞",
    "Prometo siempre amarte 💕",
    "Eres la unica cansoncita que quiero en mi vida 🩷",
    "Rezo todas las noches por ambos 🙏💕",
    "Eres mi mayor tesoro 💞",
    "La mujer más hermosa del planeta 💕",
    "ME ENCANTAS🌺🥳",
    "Si estás leyendo esto? JSJAJSJS",
    "Un lugar para nuestros momentos bonitos🥳",
    "Te amo más de lo que imaginas💕💞",
    "Siempre te apoyaré miamor💕🩷",
    "Hay 20 mensajes, ¡Encuéntralos!",
    "Me iluminas los días🥳💕",
    "Siempre estaré para joderte la vida🥳",
    "No podría amar a nadie que no seas tú 💕💕💕",
    "MI MICHA, SOLO MÍA🩷💕💞💕💞",
    "Conocerte es algo de lo que nunca me arrepentiré💕💞🩷🌺💞🌺",
    "TE SUPER ULTRA MEGA AMOOOOOO💞💕🌺🩷🩷",
    
];

document.addEventListener("click", (e) => {
    if (mainContent.style.display === "block") {
        
        // 💬 MENSAJE
        const msg = document.createElement("div");
        msg.classList.add("floating-message");
        msg.innerText = mensajes[Math.floor(Math.random() * mensajes.length)];
        msg.style.left = e.pageX + "px";
        msg.style.top = e.pageY + "px";
        document.body.appendChild(msg);
        
        // 🖼️ IMAGEN PEQUEÑA
        const img = document.createElement("img");
        img.src = imagenesClick[Math.floor(Math.random() * imagenesClick.length)];
        img.classList.add("floating-image");
        img.style.left = (e.pageX - 30) + "px";
        img.style.top = (e.pageY - 30) + "px";
        document.body.appendChild(img);
        
        setTimeout(() => {
            msg.remove();
            img.remove();
        }, 2000);
    }
});