// Inicializar el mapa
const map = L.map('map').setView([19.4326, -99.1332], 10); // Ciudad de México

// Usar OpenStreetMap como capa base
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Añadir un marcador
L.marker([19.4326, -99.1332])
  .addTo(map)
  .bindPopup('¡Hola, CDMX!')
  .openPopup();
