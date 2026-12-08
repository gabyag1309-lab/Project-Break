const apiKey="2ea5aedf985a4982b16201141260712"

navigator.geolocation.getCurrentPosition(

    function(position) {

        const latitud = position.coords.latitude;
        const longitud = position.coords.longitude;

        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${latitud},${longitud}&days=1&aqi=no&lang=es`;

        fetch(url)

            .then(function(response) {
                if (!response.ok){
                    throw new Error("Error HTTP: " + response.status);
                }
                return response.json();
            })


            .then(function(datos) {

                const ciudad = datos.location.name;
                const pais = datos.location.country;
                const temperatura = datos.current.temp_c;
                const descripcion = datos.current.condition.text;
                const icono = datos.current.condition.icon;
                const humedad = datos.current.humidity;
                const precipitacion = datos.current.precip_mm;
                const viento = datos.current.wind_kph;


                document.getElementById("ciudad").textContent = ciudad;
                document.getElementById("pais").textContent = pais;
                document.getElementById("temperatura").textContent = `${temperatura} °C`;
                document.getElementById("descripcion").textContent = descripcion;
                document.getElementById("humedad").textContent = `Humedad: ${humedad}%`;
                document.getElementById("precipitacion").textContent = `Precipitación: ${precipitacion} mm`;
                document.getElementById("viento").textContent = `Viento: ${viento} km/h`;
                document.getElementById("icono-tiempo").src = `https:${icono}`;


                const datosDia = datos.forecast.forecastday[0].hour;


                const ahora = new Date();

                const horasFuturas = datosDia.filter(function(element) {

                    const horaPronostico = Number(element.time.split(" ")[1].split(":")[0]);
                    const minutosPronostico = Number(element.time.split(" ")[1].split(":")[1]);

                    return horaPronostico > ahora.getHours() ||
                        (horaPronostico === ahora.getHours() &&
                        minutosPronostico > ahora.getMinutes());

                });

                const fecha = document.getElementById("fecha");
                console.log(fecha)
                const fechaOriginal = datosDia[0].time.split(" ")[0];
                const fechaEspañola = fechaOriginal.split("-").reverse().join("/");
                fecha.textContent = fechaEspañola;

                const contenedorTarjetas = document.getElementById("tarjetas");
                contenedorTarjetas.innerHTML = "";

                horasFuturas.forEach(element => {

                    const tarjeta = document.createElement("div");
                    const hora = document.createElement("div");
                    const imagen = document.createElement("img");
                    const temperatura = document.createElement("div");


                    hora.textContent = element.time.split(" ")[1];

                    temperatura.textContent = `${element.temp_c} °C`;

                    imagen.src = `https:${element.condition.icon}`;

                    tarjeta.appendChild(hora);
                    tarjeta.appendChild(imagen);
                    tarjeta.appendChild(temperatura);

                    contenedorTarjetas.appendChild(tarjeta);

                });

            })
            .catch(function(error) {
                console.log("Error al obtener los datos meteorológicos", error);

                document.getElementById("error-api").textContent = "No hemos podido cargar la información meteorológica. Inténtalo más tarde.";
            });
         },
            function(error) {
            console.log("Error de ubicación:", error.message);
            document.getElementById("error-ubicacion").textContent = "No hemos podido obtener tu ubicación. Comprueba los permisos del navegador.";
    }

);
