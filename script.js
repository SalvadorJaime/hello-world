function filtrarUsuarios() {
    let input = document.getElementById("busquedaUsuario");
    let filter = input.value.toLowerCase();
    let table = document.getElementById("tablaParticipantes");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        let display = "none";
        let tds = tr[i].getElementsByTagName("td");
        for (let j = 0; j < tds.length; j++) {
            if (tds[j].innerHTML.toLowerCase().indexOf(filter) > -1) {
                display = "";
                break;
            }
        }
        tr[i].style.display = display;
    }
}
