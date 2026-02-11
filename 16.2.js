var continentes = ["america", "antartida", "europa", "africa", "asia", "oceania"];

function cont() {
    var respuesta = prompt("Ingresa el nombre de un continente:");

    if (respuesta === null) {
        alert("Programa finalizado");
        return; 
    }

    respuesta = respuesta.toLowerCase().trim();

    if (continentes.includes(respuesta)) {
        alert("Continente válido, bien hecho ✅");
    } else {
        alert("Continente incorrecto, inténtalo de nuevo ❌");
        cont(); 
    }
}
