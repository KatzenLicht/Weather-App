const campo_longitud = document.querySelector('#campo_longitud');
const campo_latitud = document.querySelector('#campo_latitud');

var apikey = "5d1b9e91916241897770ba83c8862a11";

const plantilla_temperatura = document.querySelector('.ContenedorTemperatura');
const ListaTemperaturas = document.querySelector('#ListaTemperaturas');

function ConsultarTemperatura() {
    var latitud = campo_latitud.value;
    var longitud = campo_longitud.value;

    if (latitud == "") {
        alert("Debe ingresar una latitud");
    } else if (longitud == "") {
        alert("Debe ingresar una longitud");       
    } else {
        fetch("https://api.openweathermap.org/data/2.5/weather?lat=" + latitud + "&lon=" + longitud + "&appid=" + apikey + "&units=metric&lang=es").then(recurso => recurso.json()).then(clima => {
            console.log(clima);

            const clonTemperatura = plantilla_temperatura.cloneNode(true);
            clonTemperatura.style.display = "block";

            const nombre_zona = clonTemperatura.querySelector('.nombre_zona');
            const siglas_pais = clonTemperatura.querySelector('.siglas_pais');
            const temperatura = clonTemperatura.querySelector('.temperatura');
            const sensacion_termica = clonTemperatura.querySelector('.sensacion_termica');
            const humedad = clonTemperatura.querySelector('.humedad');
            const viento = clonTemperatura.querySelector('.viento');
            const presion_atmosferica = clonTemperatura.querySelector('.presion_atmosferica');
            const descripcion = clonTemperatura.querySelector('.descripcion');
            const imagen = clonTemperatura.querySelector('img');
            const boton_quitar = clonTemperatura.querySelector('button');

            nombre_zona.innerHTML = clima.name;
            siglas_pais.innerHTML = clima.sys.country;
            temperatura.innerHTML = clima.main.temp + " °C";
            sensacion_termica.innerHTML = "Sensacion Termica: " + clima.main.feels_like + " °C";
            humedad.innerHTML = "Humedad: " + clima.main.humidity + "%";
            viento.innerHTML = "Viento a " + clima.wind.speed + " km/h";
            presion_atmosferica.innerHTML = "hPa: " + clima.main.pressure;
            descripcion.innerHTML = "Descripcion: " + clima.weather[0].description;
            imagen.src = "http://openweathermap.org/img/wn/" + clima.weather[0].icon + ".png";
            boton_quitar.addEventListener('click', function(){
                clonTemperatura.remove();
            })
            ListaTemperaturas.appendChild(clonTemperatura);
            });
        }
    }
const ventana_predefinidos = document.querySelector("#consultasPredefinidas");

function ActivarVentanaPredefinidos(){
    //alert("Mostrar ventana de predefinidos");

    ventana_predefinidos.style.display = "block";
}

function CerrarVentanaPredefinidos(){
    ventana_predefinidos.style.display = "none";
}

function ConsultaPredefinida(latitud, longitud){
    alert("Consulta Predefinida");
    CerrarVentanaPredefinidos();
    campo_latitud.value = latitud;
    campo_longitud.value = longitud;
    alert("Latitud: " + campo_latitud.value + " Longitud: " + campo_longitud.value);
    ConsultarTemperatura();
}