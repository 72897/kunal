const btn = document.getElementById("btn");
const country_container = document.getElementById("country-container");
const map = document.getElementById("map");
// Address details come from the BigDataCloud browser API, which needs no key

function geo() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(function (position) {
      const lat = position.coords.latitude;
      const long = position.coords.longitude;
      map.innerHTML = `<iframe src="https://maps.google.com/maps?q=${lat},${long}&z=15&output=embed" width="100%" height="100%" frameborder="0" style="border:0" allowfullscreen></iframe>`;

      getLocation(lat, long);
    }, function (error) {
      map.textContent = `Unable to get your location: ${error.message}`;
    });
  }
}

const getLocation = async (lat, long) => {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`
    );

    const data = await response.json();
    const country = data.countryName ? data : null;
    if (!country) {
      country_container.innerHTML = "<p>Address details are unavailable.</p>";
      return;
    }

    country_container.innerHTML = `
    <div class="content">
    <h2>City</h2>
    <p>${country.city || "-"}</p>
  </div>
  <div class="region">
    <h2>Region</h2>
    <p>${country.principalSubdivision || "-"}</p>
  </div>
  <div class="street">
    <h2>Area</h2>
    <p>${country.locality || "-"}</p>
  </div>
  <div class="region">
    <h2>Country</h2>
    <p>${country.countryName}</p>
  </div>
  <div class="Address">
    <h2>Continent</h2>
    <p>${country.continent || "-"}</p>
  </div>`;
  } catch (error) {
    console.log(error);
    country_container.innerHTML = "<p>Address details are unavailable.</p>";
  }
};

btn.addEventListener("click", geo);
