const reservas = [];

//FORMULARIO DE RESERVA
const form = document.getElementById('formReserva');
const notif = document.getElementById('notificacion');
const listaReservas = document.getElementById('listaReservas');

form.addEventListener('submit' , e => {
    e.preventDefault();

    const nombre = document.getElementById('nombreReserva').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const personas = document.getElementById('personas').value;
    const mesa = document.getElementById('mesa').value;
    const notas = document.getElementById('notas').value;

    if (!fecha || !hora || personas < 1) {
        notif.textContent = "Completa todos los campos correctamente"
        notif.className = "alert alert-danger mt-3";
        notif.classList.remove("d-none");
    } else {
        const reserva = {
            nombre: nombre,
            fecha: fecha,
             hora: hora,
             personas: personas,
             mesa: mesa,
             notas: notas
        };

        reservas.push(reserva);

        notif.textContent = "Reserva realizada con éxito";
        notif.className = "alert alert-success mt-3";
        notif.classList.remove("d-none");

        console.log("Reservas guardadas:" , reservas);
        alert("La reserva se ha guardado correctamente");


        const li= document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = 
            "<div>" +
            "<strong>" + nombre + "</strong><br>" +
            "Fecha: " + fecha + "<br>" +
            "Hora: " + hora + "<br>" +
            "Personas: " + personas + "<br>" +
            "Mesa: " + mesa + "<br>" +
            "Notas: " + (notas || "Ninguna") +
            "</div>" +
            "<button class='btn btn-danger btn-sm'>Cancelar</button>";

            li.querySelector(".btn-danger").addEventListener("click", function() {
                const index = reservas.indexOf(reserva);
                if (index > -1) {
                    reservas.splice(index, 1);
                }
                li.remove();
                console.log("Reserva cancelada. Reservas actuales:", reservas);
            });

            listaReservas.appendChild(li);
        }
    });
