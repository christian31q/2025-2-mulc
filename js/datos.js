window.onload = function() {
    const formulario = document.getElementById("formulario");
    const imagenInput = document.getElementById("imagen");

    ajaxGet("api/get/productos.php");

    formulario.onsubmit = function(evento) {
        evento.preventDefault(); // Stop default form submit

        const datos = new FormData(formulario);
        const dataObjeto = Object.fromEntries(datos.entries()); // Convert to JS object

        // If there is an image, read and encode it as Base64
        if (imagenInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = function(e) {
                dataObjeto.imagen = e.target.result; // Base64 string
                ajax("api/post/registro.php", dataObjeto);
            };
            reader.readAsDataURL(imagenInput.files[0]);
        } else {
            ajaxPost("api/post/registro.php", dataObjeto);
        }
    };
};

function ajaxPost(url, dataObjeto) {
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                responseServer(xhr.responseText);
            } else {
                console.error("Error:", xhr.statusText);
            }
        }
    };
    xhr.open("POST", url, true);
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    xhr.send(JSON.stringify(dataObjeto));
}

function ajaxGet(url) {
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                responseServerGet(xhr.responseText);
            } else {
                console.error("Error:", xhr.statusText);
            }
        }
    };
    xhr.open("GET", url, true);
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    xhr.send();
}

// Preview image
const preview = document.getElementById("preview");
const imagenInput = document.getElementById("imagen");
imagenInput.onchange = function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

function responseServer(response) {
    let jsonResponse = JSON.parse(response);
    console.log("Respuesta del servidor:", jsonResponse);
    const respuestaSpan = document.getElementById("respuesta");
    respuestaSpan.textContent = jsonResponse.mensaje;
}

function responseServerGet(response) {
    let productos = JSON.parse(response);
    console.log("Productos recibidos:", productos);
    const productosList = document.getElementById("productos");
    productosList.innerHTML = "";
    productos.forEach(function(producto) {
        const li = document.createElement("li");
        li.textContent = producto.nombre + " - " + "$" + producto.precio;
        productosList.appendChild(li);
    });
}

function validateForm() {
    const referenciaInput = document.getElementById("referencia");
    
    if (!referenciaInput.value) {
        respuestaSpan.textContent = "La referencia es requerida.";
        return false;
    }
    return true;
}
