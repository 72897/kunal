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

      getLocation(lat, long, position.coords.accuracy);
    }, function (error) {
      map.textContent = `Unable to get your location: ${error.message}`;
    });
  } else {
    map.textContent = "This browser cannot share your location.";
  }
}

function copyButton(text) {
  const button = document.createElement("button");
  button.textContent = "Copy coordinates";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      button.textContent = text; // can still be selected and copied by hand
    }
  });
  return button;
}

function mapsLink(lat, long) {
  const link = document.createElement("a");
  link.href = `https://www.google.com/maps/search/?api=1&query=${lat},${long}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Open in Google Maps";
  link.style.marginLeft = "1rem";
  return link;
}

const getLocation = async (lat, long, accuracy) => {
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
      "Exact to": accuracy < 1000 ? `${Math.round(accuracy)} m` : `${(accuracy / 1000).toFixed(1)} km`,
    };
    country_container.replaceChildren(
      ...Object.entries(details).map(([label, value]) => {
        const row = document.createElement("p");
        const name = document.createElement("strong");
        name.textContent = `${label}: `;
        row.append(name, value || "-");
        return row;
      }),
      copyButton(`${lat}, ${long}`),
      mapsLink(lat, long)
    );
  } catch {
    country_container.textContent = "Address details are unavailable.";
  }
};

btn.addEventListener("click", geo);
