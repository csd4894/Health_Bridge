"use strict";
// The API key is now kept on the server in .env.
const countryInput = document.getElementById("country");
const cityInput = document.getElementById("city");
const addressInput = document.getElementById("address");
const verifyButton = document.getElementById("verify_address");
const showMapButton = document.getElementById("show_map");
const addressMessage = document.getElementById("address_message");
const mapContainer = document.getElementById("map_container");

let latitude = null;
let longitude = null;
let map = null;

function clearAddress() {
    latitude = null;
    longitude = null;
    showMapButton.hidden = true;
    addressMessage.textContent = "";
    if (map !== null) {
        map.remove();
        map = null;
    }
    mapContainer.textContent = "";
}

function verifyAddress() {
    clearAddress();
    let country = countryInput.options[countryInput.selectedIndex].text;
    let city = cityInput.value.trim();
    let street = addressInput.value.trim();
    if (city === "" || street === "") {
        addressMessage.textContent = "Please enter a city and address.";
        return;
    }
    if (countryInput.value !== "GR") {
        addressMessage.textContent = "The service is only available in Greece.";
        return;
    }
    let address = street + ", " + city + ", " + country;
    let url = "/geocode?q=" + encodeURIComponent(address);
    let xhr = new XMLHttpRequest();
    verifyButton.disabled = true;
    addressMessage.textContent = "Checking address...";
    xhr.addEventListener("readystatechange", function () {
        if (xhr.readyState === xhr.DONE) {
            verifyButton.disabled = false;
            if (cityInput.value.trim() !== city || addressInput.value.trim() !== street || countryInput.value !== "GR") return;
            if (xhr.status !== 200) {
                addressMessage.textContent = "Address verification is not connected yet.";
                return;
            }
            let locations;
            try { locations = JSON.parse(xhr.responseText); }
            catch (error) {
                addressMessage.textContent = "Error reading the response.";
                return;
            }
            if (!Array.isArray(locations) || locations.length === 0) {
                addressMessage.textContent = "Address not found.";
                return;
            }
            let location = locations[0];
            if (!location.address || location.address.country_code !== "gr") {
                addressMessage.textContent = "Location is not in Greece.";
                return;
            }
            latitude = Number(location.lat);
            longitude = Number(location.lon);
            if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
                clearAddress();
                addressMessage.textContent = "Coordinates not found.";
                return;
            }
            addressMessage.textContent = "Address found. You can show the map.";
            showMapButton.hidden = false;
        }
    });
    xhr.open("GET", url);
    xhr.send();
}

function showMap() {
    if (latitude === null || longitude === null) return;
    if (map !== null) { map.remove(); map = null; }
    mapContainer.textContent = "";
    let mapDiv = document.createElement("div");
    mapDiv.id = "map";
    mapContainer.appendChild(mapDiv);
    if (typeof L === "undefined") {
        addressMessage.textContent = "Leaflet could not load.";
        return;
    }
    map = L.map("map");
    map.setView([latitude, longitude], 16);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    L.marker([latitude, longitude]).addTo(map);
}
countryInput.addEventListener("change", clearAddress);
cityInput.addEventListener("input", clearAddress);
addressInput.addEventListener("input", clearAddress);
verifyButton.addEventListener("click", verifyAddress);
showMapButton.addEventListener("click", showMap);
