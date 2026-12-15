// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console.
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
let GEOLOCATION_API = {
  getCurrentPosition: function (onsuccess) {
    onsuccess({
      coords: {
        latitude: 49.01379,
        longitude: 8.390071,
        altitude: null,
        accuracy: 39,
        altitudeAccuracy: null,
        heading: null,
        speed: null,
      },
      timestamp: 1775140116396,
    });
  },
};

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
  const latitudeInput = document.querySelector('input[name="latitude"]');
  const longitudeInput = document.querySelector('input[name="longitude"]');
  
    const tags = JSON.parse(document.querySelector("#map").dataset.tags || "[]");

    const showMap = (latitude, longitude) => {
    document.querySelector("#mapView").remove();
    document.querySelector("#map span").remove();

    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    // A3 3.2.3: tags added as third parameter
    mapManager.updateMarkers(latitude, longitude, tags);
  };
  if (latitudeInput.value !== "" && longitudeInput.value !== "") {
    showMap(
      parseFloat(latitudeInput.value),
      parseFloat(longitudeInput.value),
    );
  } else {
    LocationHelper.findLocation((location) => {
      document.querySelectorAll('input[name="latitude"]').forEach((input) => {
        input.value = location.latitude;
      });

      document.querySelectorAll('input[name="longitude"]').forEach((input) => {
        input.value = location.longitude;
      });

      showMap(location.latitude, location.longitude);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateLocation();
});