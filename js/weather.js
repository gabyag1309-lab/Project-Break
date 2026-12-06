const apiKey = "4c2a66748cb64108b9b181408260212";

navigator.geolocation.getCurrentPosition(
    function(position) {

        const latitud = position.coords.latitude;
        const longitud = position.coords.longitude;

        console.log("Latitud:", latitud);
        console.log("Longitud:", longitud);

        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${latitud},${longitud}&days=1&aqi=no&lang=es`;

        console.log(url);

        fetch(url)
            .then(function(response) {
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

            datos.forecast.forecastday[0].hour
            console.log(datos.forecast.forecastday[0].hour);
          })

    }
);

