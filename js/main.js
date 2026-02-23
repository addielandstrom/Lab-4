
// Initialize map
var map = L.map('map').setView([39.5, -98.35], 4);

L.tileLayer('https://api.mapbox.com/styles/v1/addielandstrom/cmlzm35pi002n01sm6mfzfahf/tiles/256/{z}/{x}/{y}?access_token=pk.eyJ1IjoiYWRkaWVsYW5kc3Ryb20iLCJhIjoiY21sZmh1b2F3MDIzazNmb2ttN2lhYTF3bSJ9.cRSmYv9tp-yssgvOWFcAsQ',{
    maxZoom: 18,
}).addTo(map);

// Load GeoJSON
fetch('data/ChinatownsUS.geojson')
.then(response => response.json())
.then(data => {

    L.geoJSON(data, {

        pointToLayer: function(feature, latlng){
            return L.circleMarker(latlng, {
                radius: 6,
                fillColor: "#f26d2bff",
                color: "#bc2e12ff",
                weight: 1,
                fillOpacity: 0.9
            });
        },

        onEachFeature: function(feature, layer){

        var name = feature.properties.Name || "Unknown";
        var description = feature.properties.Description || "No information available";
        var type = feature.properties.layer || "Not specified";

        var popupContent =
            "<b>" + name + "</b><br>" +
            "<b>Years:</b> " + description + "<br>" +
            "<b>Type:</b> " + type;

        layer.bindPopup(popupContent);

    }

    }).addTo(map);

});

