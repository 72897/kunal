const btn = document.getElementById("btn");
const country_container = document.getElementById("country-container");
const map = document.getElementById("map");
// Address details come from the BigDataCloud browser API, which needs no key

function geo() {
  map.textContent = "Looking for your location...";
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(function (position) {
      const lat = position.coords.latitude;
      const long = position.coords.longitude;
      map.innerHTML = `<iframe src="https://maps.google.com/maps?q=${lat},${long}&z=15&output=embed" title="Your location" width="100%" height="100%" style="border:0" allowfullscreen></iframe>`;

      getLocation(lat, long);
    }, function (error) {
      map.textContent = `Unable to get your location: ${error.message}`;
    });
  } else {
    map.textContent = "This browser cannot share your location.";
  }
}

const getLocation = async (lat, long) => {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`
    );

    const country = await response.json();
    if (!response.ok || !country.countryName) throw new Error("No address");

    const details = {
      City: country.city,
      Region: country.principalSubdivision,
      Area: country.locality,
      Country: country.countryName,
      Continent: country.continent,
      Coordinates: `${lat.toFixed(4)}, ${long.toFixed(4)}`,
    };
    country_container.replaceChildren(
      ...Object.entries(details).map(([label, value]) => {
        const row = document.createElement("p");
        const name = document.createElement("strong");
        name.textContent = `${label}: `;
        row.append(name, value || "-");
        return row;
      })
    );
  } catch {
    country_container.textContent = "Address details are unavailable.";
  }
};

btn.addEventListener("click", geo);
