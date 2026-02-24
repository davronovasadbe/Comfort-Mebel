// Namuna ma'lumotlar
const locations = [
  {
    id: 1,
    name: "Trash Disposal 1",
    coords: [41.311158, 69.279737],
    distance: "13 ba",
    tags: ["#20hdcb", "5unb"],
  },
  {
    id: 2,
    name: "Trash Disposal 42",
    coords: [41.32, 69.285],
    distance: "13b",
    tags: ["#20bm", "5unb"],
  },
  {
    id: 3,
    name: "Trash Disposal 82",
    coords: [41.305, 69.27],
    distance: "150 ba",
    tags: ["$12", "TEnji 90M4"],
  },
  {
    id: 4,
    name: "Trash Disposal 13",
    coords: [41.308, 69.29],
    distance: "15 ba",
    tags: ["$13", "Hne VEnji 89N4"],
  },
  {
    id: 5,
    name: "Trash Disposal 42",
    coords: [41.315, 69.275],
    distance: "150 ham",
    tags: ["$30", "Hne TEnji 80N6"],
  },
  {
    id: 6,
    name: "Trash Disposal 8",
    coords: [41.31, 69.28],
    distance: "250 ba",
    tags: ["#10hdcb", "6unb"],
  },
  {
    id: 7,
    name: "Trash Disposal 15",
    coords: [41.305, 69.285],
    distance: "10 ham",
    tags: ["#15bm", "4unb"],
  },
];

// HTML elementlarni tanlash
const searchInput = document.getElementById("searchInput");
const useLocationBtn = document.getElementById("useLocationBtn");
const resultsSection = document.getElementById("resultsSection");

// Xarita o'rnatish
let map = L.map("map").setView([41.311158, 69.279737], 13); // Boshlang'ich manzil
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Markerlar uchun joy saqlash
const markers = {};

// Joylashuv kartasini yaratish funksiyasi
const createCard = (location, isMain = false) => {
  const card = document.createElement("div");
  card.classList.add("result-card");
  if (isMain) {
    card.classList.add("result-main");
  }

  card.innerHTML = `
      <div class="card-header">
          <i class="fas fa-trash-can card-icon ${!isMain ? "green" : ""}"></i>
          <i class="fas fa-plus card-add-icon"></i>
      </div>
      <div class="card-body">
          <h3>Result</h3>
          <h4>${location.name}</h4>
          <p>13 ba from</p>
      </div>
      <div class="card-footer">
          <span class="card-tag">${location.tags[0]}</span>
          <span class="card-distance">${location.tags[1]}</span>
      </div>
  `;

  // Kartaga bosganda xaritani joylashuvga markazlashtirish
  card.addEventListener("click", () => {
    map.setView(location.coords, 16);
    if (markers[location.id]) {
      markers[location.id].openPopup();
    }
  });

  return card;
};

// Joylashuv kartalarini ko'rsatish funksiyasi
const displayLocations = (list) => {
  resultsSection.innerHTML = "";

  // Barcha avvalgi markerlarni o'chirish
  for (const key in markers) {
    map.removeLayer(markers[key]);
  }

  // Har bir joylashuv uchun karta va marker yaratish
  list.forEach((loc, index) => {
    const isMain = index === 0; // Birinchi joylashuv asosiy hisoblanadi
    const card = createCard(loc, isMain);
    resultsSection.appendChild(card);

    // Marker yaratish va saqlash
    const marker = L.marker(loc.coords).addTo(map);
    marker.bindPopup(`<b>${loc.name}</b><br>${loc.tags.join(" ")}`);
    markers[loc.id] = marker;
  });
};

// Joylashuvni aniqlash funksiyasi
const findUserLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        map.setView([lat, lon], 14);

        L.marker([lat, lon])
          .addTo(map)
          .bindPopup("Sizning joylashuvingiz")
          .openPopup();

        // Joylashuvlarni masofaga qarab saralash
        const sortedLocations = locations
          .map((loc) => {
            const dist = map.distance([lat, lon], loc.coords);
            return { ...loc, dist };
          })
          .sort((a, b) => a.dist - b.dist);

        displayLocations(sortedLocations);
      },
      (error) => {
        console.error("Joylashuvni olishda xato:", error);
        alert("Joylashuvni olishga ruxsat bering.");
        displayLocations(locations);
      }
    );
  } else {
    alert("Brauzeringiz joylashuvni qo'llab-quvvatlamaydi.");
    displayLocations(locations);
  }
};

// Qidiruv funksiyasi
const handleSearch = () => {
  const query = searchInput.value.toLowerCase();
  const filteredLocations = locations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(query) ||
      loc.tags.some((tag) => tag.toLowerCase().includes(query))
  );
  displayLocations(filteredLocations);
};

// Voqealar tinglovchilarini qo'shish
useLocationBtn.addEventListener("click", findUserLocation);
searchInput.addEventListener("input", handleSearch);

// Sahifa yuklanganda barcha ma'lumotlarni ko'rsatish
document.addEventListener("DOMContentLoaded", () => {
  displayLocations(locations);
});
