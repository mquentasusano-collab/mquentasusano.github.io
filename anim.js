// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "....", time: 5 },
  { text: "....", time: 10 },
  { text: "Te amo y más de lo que puedes imaginar", time: 21.5 },
  { text: "Te amo además como nunca nadie jamás lo hará", time: 27.5 },
  { text: "En esta canción", time: 32.5 },
  { text: "va mi corazón", time: 36 },
  { text: "Amor más que amor es el nuestro y te lo vengo a dar", time: 41.5 },
  { text: "Te miro y más y más y más te quiero mirar", time: 50 },
  { text: "Te amo y sabrás puro sentimiento y no hay nada más", time: 57 },
  { text: "Y sueño llegar a tu alma tocar", time: 64 },
  { text: "Amor más que amor es el nuestro y te lo vengo a dar", time: 71 },
  { text: "Ruego a Dios tenerte a mi lado", time: 78 },
  { text: "Y entonces poderte abrazar", time: 85 },
  { text: "Si no estás aquí algo falta", time: 93 },
  { text: "Yo por ti pelearé hasta el final", time: 98 },
  { text: "Y sueño llegar a tu alma tocar", time: 120 },
  { text: "Amor más que amor es el nuestro y te lo vengo a dar", time: 128 },
  { text: "Te amo ¡y más!", time: 134 },
  { text: "Te amo y sabrás que nadie como yo te amará", time: 140 },
  { text: "En esta canción yo veo quien soy", time: 148 },
  { text: "Amor más que amor es el mío y lo siento", time: 150},
  { text: "Amor más que amor es el tuyo y presiento", time: 159 },
  { text: "Amor más que amor es el nuestro si tú me lo das", time: 162  },
  { text: "Love.", time: 170 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 7
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);