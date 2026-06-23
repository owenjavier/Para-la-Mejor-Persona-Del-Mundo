function abrirRegalo() {
    document.getElementById('pantalla-inicio').style.display = 'none';
    document.getElementById('contenido-principal').classList.remove('hidden');
    
    const musica = document.getElementById('musica-fondo');
    musica.play().catch(error => console.log("Interacción necesaria para música."));
}

function mostrar(id) {
    document.querySelectorAll('.seccion').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function actualizarContador() {
    const ahora = new Date();
    let año = ahora.getFullYear();
    let fechaMeta = new Date(año, 5, 20);
    if (ahora > fechaMeta) fechaMeta = new Date(año + 1, 5, 20);

    const dif = fechaMeta - ahora;
    document.getElementById("dias").innerText = Math.floor(dif / (1000 * 60 * 60 * 24));
    document.getElementById("horas").innerText = String(Math.floor((dif % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
    document.getElementById("mins").innerText = String(Math.floor((dif % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    document.getElementById("segs").innerText = String(Math.floor((dif % (1000 * 60)) / 1000)).padStart(2, '0');
}

setInterval(actualizarContador, 1000);
actualizarContador();

// Asegura que la carta se vea al abrir
window.onload = () => mostrar('carta');