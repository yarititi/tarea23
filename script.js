document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM (igual que antes)
    
    // Variables de estado
    let currentLocation = '';
    let isCelsius = true;
    
    // Datos de ejemplo para demostración
    const sampleWeatherData = {
        "Madrid, ES": {
            current: {
                name: "Madrid",
                sys: { country: "ES" },
                main: { temp: 22, temp_min: 18, temp_max: 26, humidity: 65 },
                wind: { speed: 5.5 },
                weather: [{ 
                    id: 800, 
                    main: "Clear", 
                    description: "cielo despejado", 
                    icon: "01d" 
                }]
            },
            forecast: [
                { time: "12:00", temp: 22, icon: "01d", description: "cielo despejado", wind: 5.5, pop: 0 },
                { time: "15:00", temp: 24, icon: "01d", description: "cielo despejado", wind: 6.2, pop: 0 },
                { time: "18:00", temp: 21, icon: "02d", description: "algo de nubes", wind: 4.8, pop: 10 },
                { time: "21:00", temp: 19, icon: "02n", description: "algo de nubes", wind: 3.5, pop: 10 },
                { time: "00:00", temp: 17, icon: "01n", description: "cielo despejado", wind: 2.8, pop: 0 },
                { time: "03:00", temp: 16, icon: "01n", description: "cielo despejado", wind: 2.1, pop: 0 },
                { time: "06:00", temp: 15, icon: "01d", description: "cielo despejado", wind: 1.8, pop: 0 },
                { time: "09:00", temp: 19, icon: "01d", description: "cielo despejado", wind: 2.5, pop: 0 }
            ]
        },
        "Londres, UK": {
            current: {
                name: "Londres",
                sys: { country: "UK" },
                main: { temp: 15, temp_min: 13, temp_max: 17, humidity: 78 },
                wind: { speed: 8.2 },
                weather: [{ 
                    id: 803, 
                    main: "Clouds", 
                    description: "nubes rotas", 
                    icon: "04d" 
                }]
            },
            forecast: [
                { time: "12:00", temp: 15, icon: "04d", description: "nubes rotas", wind: 8.2, pop: 20 },
                { time: "15:00", temp: 16, icon: "09d", description: "lluvia ligera", wind: 7.5, pop: 60 },
                { time: "18:00", temp: 14, icon: "10d", description: "lluvia", wind: 6.8, pop: 80 },
                { time: "21:00", temp: 13, icon: "10n", description: "lluvia", wind: 5.2, pop: 70 },
                { time: "00:00", temp: 12, icon: "10n", description: "lluvia ligera", wind: 4.5, pop: 50 },
                { time: "03:00", temp: 11, icon: "04n", description: "nubes rotas", wind: 3.8, pop: 30 },
                { time: "06:00", temp: 11, icon: "04d", description: "nubes rotas", wind: 3.2, pop: 20 },
                { time: "09:00", temp: 13, icon: "04d", description: "nubes rotas", wind: 4.1, pop: 20 }
            ]
        },
        "Nueva York, US": {
            current: {
                name: "Nueva York",
                sys: { country: "US" },
                main: { temp: 28, temp_min: 25, temp_max: 30, humidity: 55 },
                wind: { speed: 6.8 },
                weather: [{ 
                    id: 801, 
                    main: "Clouds", 
                    description: "algo de nubes", 
                    icon: "02d" 
                }]
            },
            forecast: [
                { time: "12:00", temp: 28, icon: "02d", description: "algo de nubes", wind: 6.8, pop: 10 },
                { time: "15:00", temp: 29, icon: "02d", description: "algo de nubes", wind: 7.2, pop: 15 },
                { time: "18:00", temp: 26, icon: "03d", description: "nubes dispersas", wind: 5.5, pop: 20 },
                { time: "21:00", temp: 24, icon: "03n", description: "nubes dispersas", wind: 4.8, pop: 15 },
                { time: "00:00", temp: 22, icon: "02n", description: "algo de nubes", wind: 3.9, pop: 10 },
                { time: "03:00", temp: 21, icon: "01n", description: "cielo despejado", wind: 3.1, pop: 5 },
                { time: "06:00", temp: 20, icon: "01d", description: "cielo despejado", wind: 2.8, pop: 5 },
                { time: "09:00", temp: 23, icon: "01d", description: "cielo despejado", wind: 3.5, pop: 5 }
            ]
        }
    };
    
    // Inicializar la aplicación
    initApp();
    
    // Event listeners (igual que antes)
    searchBtn.addEventListener('click', searchWeather);
    useLocationBtn.addEventListener('click', getCurrentLocationWeather);
    refreshBtn.addEventListener('click', refreshWeather);
    toggleUnitBtn.addEventListener('click', toggleTemperatureUnit);
    
    // Permitir buscar con la tecla Enter
    locationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchWeather();
        }
    });
    
    // Función para inicializar la aplicación
    function initApp() {
        // Actualizar el año en el footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();
        
        // Mostrar mensaje de bienvenida
        showWeatherContent();
        showError('Esta es una versión de demostración. Para datos reales, necesitas una API Key de OpenWeatherMap.');
        
        // Establecer datos de ejemplo por defecto
        setTimeout(() => {
            locationInput.value = "Madrid, ES";
            searchWeather();
        }, 1000);
    }
    
    // Función para buscar el clima por ubicación
    function searchWeather() {
        const location = locationInput.value.trim();
        
        if (!location) {
            showError('Por favor, introduce una ubicación');
            return;
        }
        
        // Buscar en los datos de ejemplo
        const cityKey = Object.keys(sampleWeatherData).find(key => 
            key.toLowerCase().includes(location.toLowerCase())
        );
        
        if (cityKey) {
            currentLocation = cityKey;
            localStorage.setItem('lastWeatherLocation', cityKey);
            showLoading();
            
            // Simular carga de API
            setTimeout(() => {
                processWeatherData(sampleWeatherData[cityKey].current, sampleWeatherData[cityKey].forecast);
                hideLoading();
            }, 800);
        } else {
            showError(`Ubicación "${location}" no encontrada en datos de ejemplo. Prueba con: Madrid, Londres o Nueva York`);
        }
    }
    
    // Función para obtener el clima de la ubicación actual
    function getCurrentLocationWeather() {
        showError('Geolocalización deshabilitada en versión de demostración. Usa el campo de búsqueda.');
    }
    
    // Función para procesar los datos meteorológicos
    function processWeatherData(weatherData, forecastData) {
        hideError();
        
        // Actualizar la información de ubicación
        locationName.textContent = `${weatherData.name}, ${weatherData.sys.country}`;
        
        // Actualizar la fecha actual
        const now = new Date();
        currentDate.textContent = now.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Actualizar el clima actual
        updateCurrentWeather(weatherData);
        
        // Actualizar el pronóstico por horas
        updateHourlyForecast(forecastData);
        
        // Mostrar el contenido del clima
        showWeatherContent();
    }
    
    // Función para actualizar el clima actual (igual que antes)
    function updateCurrentWeather(weatherData) {
        // Convertir temperatura si es necesario
        const temp = isCelsius ? Math.round(weatherData.main.temp) : celsiusToFahrenheit(weatherData.main.temp);
        const tempMin = isCelsius ? Math.round(weatherData.main.temp_min) : celsiusToFahrenheit(weatherData.main.temp_min);
        const tempMax = isCelsius ? Math.round(weatherData.main.temp_max) : celsiusToFahrenheit(weatherData.main.temp_max);
        
        // Actualizar temperaturas
        currentTemp.textContent = temp;
        minTemp.textContent = tempMin;
        maxTemp.textContent = tempMax;
        
        // Actualizar velocidad del viento
        const windKmh = Math.round(weatherData.wind.speed * 3.6);
        windSpeed.textContent = `${windKmh} km/h`;
        
        // Actualizar humedad
        humidity.textContent = `${weatherData.main.humidity}%`;
        
        // Probabilidad de precipitación
        precipitation.textContent = '10%';
        
        // Actualizar descripción e icono
        const description = weatherData.weather[0].description;
        weatherDescription.textContent = capitalizeFirstLetter(description);
        
        // Actualizar icono
        updateWeatherIcon(weatherData.weather[0].icon, weatherData.weather[0].main);
        
        // Aplicar clase CSS según las condiciones climáticas
        applyWeatherTheme(weatherData.weather[0].main);
    }
    
    // Función para actualizar el pronóstico por horas
    function updateHourlyForecast(forecastData) {
        // Limpiar el contenedor
        hourlyContainer.innerHTML = '';
        
        forecastData.forEach((forecast, index) => {
            // Crear elemento de hora
            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item';
            
            // Obtener icono según condiciones
            const weatherIconClass = getWeatherIconClass(forecast.icon, forecast.description);
            
            // Convertir temperatura si es necesario
            const temp = isCelsius ? Math.round(forecast.temp) : celsiusToFahrenheit(forecast.temp);
            
            hourlyItem.innerHTML = `
                <div class="hourly-time">${forecast.time}</div>
                <div class="hourly-icon"><i class="${weatherIconClass}"></i></div>
                <div class="hourly-temp">${temp}°${isCelsius ? 'C' : 'F'}</div>
                <div class="hourly-desc">${capitalizeFirstLetter(forecast.description)}</div>
                <div class="hourly-details">
                    <div><i class="fas fa-wind"></i> ${Math.round(forecast.wind * 3.6)} km/h</div>
                    <div><i class="fas fa-cloud-rain"></i> ${forecast.pop}%</div>
                </div>
            `;
            
            hourlyContainer.appendChild(hourlyItem);
        });
    }
    
    // Las demás funciones (updateWeatherIcon, getWeatherIconClass, etc.) son iguales que en la versión anterior
    
    // ... (copiar el resto de las funciones auxiliares de la versión anterior)
    
    // Función para refrescar los datos meteorológicos
    function refreshWeather() {
        if (currentLocation) {
            searchWeather();
        }
    }
    
    // Función para cambiar la unidad de temperatura
    function toggleTemperatureUnit() {
        isCelsius = !isCelsius;
        
        // Actualizar el texto del botón
        toggleUnitBtn.innerHTML = isCelsius ? 
            '<i class="fas fa-temperature-high"></i> Cambiar a °F' : 
            '<i class="fas fa-temperature-high"></i> Cambiar a °C';
        
        // Actualizar las temperaturas si hay datos
        if (currentLocation && sampleWeatherData[currentLocation]) {
            updateCurrentWeather(sampleWeatherData[currentLocation].current);
            updateHourlyForecast(sampleWeatherData[currentLocation].forecast);
        }
    }
    
    // Función para convertir Celsius a Fahrenheit
    function celsiusToFahrenheit(celsius) {
        return Math.round((celsius * 9/5) + 32);
    }
    
    // Función para capitalizar la primera letra
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    // Funciones para mostrar/ocultar estados
    function showLoading() {
        loadingContainer.classList.add('active');
    }
    
    function hideLoading() {
        loadingContainer.classList.remove('active');
    }
    
    function showError(message) {
        errorContainer.innerHTML = `
            <p><strong><i class="fas fa-exclamation-triangle"></i> Nota:</strong> ${message}</p>
        `;
        errorContainer.classList.add('active');
    }
    
    function hideError() {
        errorContainer.classList.remove('active');
    }
    
    function showWeatherContent() {
        weatherContent.classList.add('active');
    }
});