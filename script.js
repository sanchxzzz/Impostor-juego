// Lista masiva de personajes
const palabras = [
  // Cantantes
  "Bad Bunny","J Balvin","Karol G","Kris R.","Pirlo","Blessd","Ryan Castro","GeezyDee",
  "Maluma","Shakira","Anuel AA","Feid","Sech","Rauw Alejandro","Tainy",
  "Travis Scott","Drake","Kanye West","The Weeknd","Adele","Billie Eilish","Taylor Swift",
  "Ed Sheeran","Doja Cat","Dua Lipa","Post Malone","Nicki Minaj","Ozuna","Natti Natasha",
  // Futbolistas
  "Messi","Cristiano Ronaldo","Neymar","Mbappe","Lewandowski","Modric","Salah","Kante",
  "De Bruyne","Ramos","Pogba","Dybala","Vinicius Jr","Rodrygo","Frenkie de Jong",
  "Zlatan Ibrahimovic","Eden Hazard","Luis Suárez","Thiago Silva","Marcelo","Gavi",
  "Erling Haaland","Joshua Kimmich","Raheem Sterling","Alisson Becker","Casemiro",
  "Kai Havertz","Jordi Alba","Phil Foden","Jadon Sancho",
  // Streamers
  "WestCol","Ibai","AuronPlay","Rubius","Fernanfloo","elXokas","Coscu","Reven",
  "NathZ","xQc","Shroud","Ninja","LIRIK","Pokimane","Myth","Sodapoppin",
  // Actores
  "Robert Downey Jr.","Chris Hemsworth","Scarlett Johansson","Tom Holland","Zendaya",
  "Gal Gadot","Leonardo DiCaprio","Brad Pitt","Will Smith","Emma Watson",
  "Chris Evans","Hugh Jackman","Ryan Reynolds","Margot Robbie","Tom Hanks",
  // Personajes de ficción
  "Spider-Man","Iron Man","Batman","Superman","Wonder Woman","Harry Potter",
  "Hermione","Ron Weasley","Frodo","Gandalf","Darth Vader","Luke Skywalker",
  "Elsa","Anna","Simba","Mufasa","Pikachu","Ash Ketchum","Sonic","Mario","Luigi"
];

let jugadores = [];
let turno = 0;
let palabraActual = "";
let impostores = [];

// Inicialización de pantalla de nombres
const numJugadoresInput = document.getElementById("numJugadores");
const numImpostoresInput = document.getElementById("numImpostores");
const nombresContainer = document.getElementById("nombresJugadoresContainer");

function crearInputsNombres() {
  nombresContainer.innerHTML = "";
  for(let i=0; i<numJugadoresInput.value; i++){
    const input = document.createElement("input");
    input.type="text";
    input.placeholder=`Nombre Jugador ${i+1}`;
    input.classList.add("nombreJugador");
    nombresContainer.appendChild(input);
  }
}

numJugadoresInput.addEventListener("change", crearInputsNombres);
crearInputsNombres();

document.getElementById("btnEmpezar").addEventListener("click", ()=>{
  jugadores = [];
  const inputs = document.querySelectorAll(".nombreJugador");
  inputs.forEach(input => {
    jugadores.push(input.value || `Jugador ${jugadores.length+1}`);
  });

  // Elegir impostores al azar según cantidad
  const cantImpostores = Math.min(numImpostoresInput.value, jugadores.length);
  impostores = [];
  while(impostores.length < cantImpostores){
    let index = Math.floor(Math.random() * jugadores.length);
    if(!impostores.includes(index)){
      impostores.push(index);
    }
  }

  turno = 0;
  document.getElementById("pantallaInicio").style.display="none";
  document.getElementById("pantallaJuego").style.display="block";
  document.getElementById("resultadoVotacion").textContent="";
  siguienteTurno();
});

// Función turno
function siguienteTurno(){
  if(turno >= jugadores.length){
    mostrarVotaciones();
    return;
  }
  const nombre = jugadores[turno];
  document.getElementById("turnoActual").textContent=`Turno de: ${nombre}`;
  
  if(impostores.includes(turno)){
    palabraActual = "IMPOSTOR";
  } else {
    palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
  }

  document.getElementById("palabraJugador").textContent=`Palabra: ${palabraActual}`;
  turno++;
}

document.getElementById("btnSiguienteTurno").addEventListener("click", siguienteTurno);

// Votaciones
function mostrarVotaciones(){
  const votosDiv = document.getElementById("votos");
  votosDiv.innerHTML="";
  document.getElementById("votacionesContainer").style.display="block";

  jugadores.forEach((j, i)=>{
    const btn = document.createElement("button");
    btn.textContent=`Votar por ${j}`;
    btn.onclick = ()=>{
      let resultado = impostores.includes(i) ? "¡Has eliminado a un impostor!" : "Has eliminado a un inocente";
      document.getElementById("resultadoVotacion").textContent = resultado;

      // Remover jugador votado del turno (opcional)
      jugadores.splice(i,1);
      impostores = impostores.filter(index => index !== i).map(index => index>i? index-1:index);
      
      turno = 0;
      document.getElementById("votacionesContainer").style.display="none";
      siguienteTurno();
    }
    votosDiv.appendChild(btn);
  });
}
