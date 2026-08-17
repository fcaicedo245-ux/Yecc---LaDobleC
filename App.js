
const playlist = [

    {
        titulo: "SLAP",
        artista: "YECC - LaDobleC",
        portada: "img/slap.jpg.jpeg",
        url: "https://www.youtube.com/watch?v=N-Kpi0soIFE&list=RDN-Kpi0soIFE&start_radio=1"
    },

    {
        titulo: "FeelY'Yng",
        artista: "YECC - LaDobleC",
        portada: "img/feelyyng.jpg.jpeg",
        url: "https://www.youtube.com/watch?v=ceZPkLVOr68&list=RDceZPkLVOr68&start_radio=1"
    },

    {
        titulo: "Bambara",
        artista: "YECC - LaDobleC",
        portada: "img/Bambara.jpg.jpeg",
        url: "https://www.youtube.com/watch?v=c_5-Qwj-z6o&list=RDc_5-Qwj-z6o&start_radio=1"
    },

    {
        titulo: "Llévame Preso",
        artista: "YECC - LaDobleC",
        portada: "img/llevamepreso.jpg.jpeg",
        url: "https://www.youtube.com/watch?v=eC3SaVkL6q4&list=RDeC3SaVkL6q4&start_radio=1"
    }

];




const videos = [

    {
        titulo: "FEELyYng",
        tipo: "Video Oficial",
        url: "https://www.youtube.com/watch?v=ceZPkLVOr68&list=RDceZPkLVOr68&start_radio=1"
    },

    {
        titulo: "Bambara",
        tipo: "Video Oficial",
        url: "https://www.youtube.com/watch?v=c_5-Qwj-z6o&list=RDc_5-Qwj-z6o&start_radio=1"
    },

    {
        titulo: "SLAP",
        tipo: "Audio Oficial",
        url: "https://www.youtube.com/watch?v=N-Kpi0soIFE&list=RDN-Kpi0soIFE&start_radio=1"
    },

    {
        titulo: "Llévame Preso",
        tipo: "Video Oficial",
        url: "https://www.youtube.com/watch?v=eC3SaVkL6q4&list=RDeC3SaVkL6q4&start_radio=1"
    }

];




const musicGrid = document.getElementById("musicGrid");

playlist.forEach((cancion) => {

    const tarjeta = document.createElement("article");

    tarjeta.classList.add("music-card");

    tarjeta.innerHTML = `
        <img
            src="${cancion.portada}"
            alt="${cancion.titulo}"
        >

        <h3>${cancion.titulo}</h3>

        <p>${cancion.artista}</p>

    <button class="play-btn" aria-label="Reproducir">
</button>
    `;

    const boton = tarjeta.querySelector(".play-btn");

    boton.addEventListener("click", () => {

        window.open(
            cancion.url,
            "_blank"
        );

    });

    musicGrid.appendChild(tarjeta);

});




const videoGrid = document.getElementById("videoGrid");

videos.forEach((video) => {

    const tarjeta = document.createElement("article");

    tarjeta.classList.add("video-card");

    tarjeta.innerHTML = `
        <div class="video-info">

            <h3>${video.titulo}</h3>

            <p>${video.tipo}</p>

        </div>
    `;

    tarjeta.addEventListener("click", () => {

        window.open(
            video.url,
            "_blank"
        );

    });

    videoGrid.appendChild(tarjeta);

});



console.log(
    "Página de YECC cargada correctamente."
);