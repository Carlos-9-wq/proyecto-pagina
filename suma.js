const tarjetas = document.querySelectorAll(".container");

tarjetas.forEach(tarjeta => {

    const btnMenos = tarjeta.querySelector(".menos");
    const btnMas = tarjeta.querySelector(".mas");
    const boletos = tarjeta.querySelector(".boletos");
    const total = tarjeta.querySelector(".total");

    const precioTexto = tarjeta.querySelector(".precio").textContent;
    const precio = parseFloat(precioTexto.replace(/[^0-9.]/g, ""));

    let cantidad = 0;

    btnMas.addEventListener("click", () => {
        cantidad++;
        actualizar();
    });

    btnMenos.addEventListener("click", () => {
        if(cantidad > 0){
            cantidad--;
            actualizar();
        }
    });

    function actualizar(){
        boletos.textContent = cantidad;
        total.textContent = "$" + (cantidad * precio).toLocaleString("es-MX", {minimumFractionDigits: 2});
    }
});
