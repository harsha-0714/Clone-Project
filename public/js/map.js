document.addEventListener('DOMContentLoaded', function() {
    var map = L.map('map').setView([20.5937, 78.9629], 5); 

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // GeoJSON stores [lng, lat], Leaflet needs [lat, lng]
    const [lng, lat] = listing.geometry.coordinates;
    L.marker([lat, lng]).addTo(map)
        .bindPopup(`<b>${listing.title}</b><br>${listing.location}, ${listing.country}`)
        .openPopup();
    
    // Center map on the listing
    map.setView([lat, lng], 12);
    
    setTimeout(function() {
        map.invalidateSize();
    }, 100);
});