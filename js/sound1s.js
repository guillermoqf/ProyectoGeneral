$(document).ready(function () {
    $("#boton-accion").click(function () {
        $(this).toggleClass("rotar"); // Gira el botón 45 grados
        $("#formulario").slideToggle(); // Muestra/oculta el formulario principal
    });

    $("#registro").click(function () {
        $("#formulario").slideUp(300); // Oculta el formulario de inicio de sesión con animación
        $("#formulario-registro").slideDown(300); // Muestra el formulario de registro con animación
    });

    $(".boton-atras").click(function () {
        $(this).closest("div").slideUp(300); // Oculta el formulario actual con animación
        $("#formulario").slideDown(300); // Vuelve a mostrar el formulario de inicio de sesión con animación
    });

    document.querySelectorAll("form").forEach(form => {
        form.addEventListener("submit", function(event) {
            event.preventDefault(); // Evita recargar la página

            const formData = new FormData(this);
            
            fetch(this.action, {
                method: "POST",
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                console.log("Respuesta del servidor:", data); // Verifica la respuesta de PHP
                document.getElementById("resultado").innerHTML = data;

                // Ajuste: Verificar si el mensaje de bienvenida realmente está en la respuesta
                if (data.includes("Bienvenido,")) { 
                    localStorage.setItem("mostrarContactos", "true"); // Guarda la sesión para futuras visitas
                    $("#contactos-li").slideDown(300); // Muestra el <li> de "Contactos" con animación
                    $("#formulario").slideUp(300); // Oculta el formulario de inicio de sesión con animación
                }
            })
            .catch(error => console.error("Error en la petición:", error));
        });
    });

    // Verificar si el usuario ya había iniciado sesión antes para mantener visible "Contactos"
    if (localStorage.getItem("mostrarContactos") === "true") {
        $("#contactos-li").show(); // Mantener visible en futuras visitas
    }
});
document.getElementById("ocultar-contacto").addEventListener("click", function() {
    var contactoLi = document.getElementById("contactos-li");
    contactoLi.style.display = "none"; // Simplemente oculta el elemento
});
