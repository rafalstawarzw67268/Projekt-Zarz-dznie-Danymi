let cars = [];
function getTier(days) {
  if (days <= 3) {
    return "1-3 dni";
  }

  if (days <= 7) {
    return "4-7 dni";
  }

  if (days <= 14) {
    return "8-14 dni";
  }

  return "15+ dni";
}

function renderCars(list = cars) {
  const box = document.getElementById("carsList");

  if (!box) {
    return;
  }

  const shown = box.dataset.limit ? list.slice(0, 6) : list;

  box.innerHTML = shown
    .map(
      (car) => `
        <article class="car-card">
            <div class="car-photo">
                <div>
                    MIEJSCE NA ZDJĘCIE
                    <br>
                    ${car.name}

                    <small>
                        Wstaw plik: ${car.image}
                    </small>
                </div>
            </div>

            <div class="car-card-content">
                <div>
                    <span class="badge">
                        ${car.category}
                    </span>
                </div>

                <h3>${car.name}</h3>

                <p>${car.description}</p>

                <div class="specs">
                    <span>👥 ${car.seats} miejsc</span>
                    <span>⚙️ ${car.gearbox}</span>
                    <span>⛽ ${car.fuel}</span>
                    <span>📅 ${car.year}</span>
                    <span>🛣️ ${car.mileage}</span>
                    <span>💼 bagaż</span>
                </div>

                <div class="price">
                    od ${car.prices["15+ dni"]} zł
                    <small>/ dzień</small>
                </div>

                <a
                    class="btn"
                    href="rezerwacja.html?auto=${encodeURIComponent(car.name)}"
                >
                    Rezerwuj
                </a>
            </div>
        </article>
    `,
    )
    .join("");
}

function renderPricing() {
  const tbody = document.getElementById("pricingBody");

  if (!tbody) {
    return;
  }

  tbody.innerHTML = cars
    .map(
      (car) => `
        <tr>
            <td>${car.name}</td>
            <td>${car.category}</td>
            <td>${car.prices["1-3 dni"]} zł</td>
            <td>${car.prices["4-7 dni"]} zł</td>
            <td>${car.prices["8-14 dni"]} zł</td>
            <td>${car.prices["15+ dni"]} zł</td>
        </tr>
    `,
    )
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll("[data-filter]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      const filteredCars =
        filter === "all" ? cars : cars.filter((car) => car.category === filter);

      renderCars(filteredCars);
    });
  });
}

function setupBooking() {
  const select = document.getElementById("carSelect");

const params = new URLSearchParams(location.search);
const category = params.get("category");
const pickupFromUrl = params.get("pickup");
const startFromUrl = params.get("start");
const endFromUrl = params.get("end");
const auto = params.get("auto");

const availableCars = category
  ? cars.filter((car) => car.category === category)
  : cars;

if (select) {
  select.innerHTML = availableCars
    .map(
      (car) => `
        <option value="${car.name}">
            ${car.name} - od ${car.prices["15+ dni"]} zł/dzień
        </option>
    `,
    )
    .join("");

  if (auto) {
    select.value = auto;
  }
}

if (pickupFromUrl) {
  document.getElementById("pickup").value = pickupFromUrl;
}

if (startFromUrl) {
  document.getElementById("dateStart").value = startFromUrl;
}

if (endFromUrl) {
  document.getElementById("dateEnd").value = endFromUrl;
}

  const form = document.getElementById("bookingForm");

  if (!form) {
    return;
  }
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const carName = document.getElementById("carSelect").value;
  const start = new Date(document.getElementById("dateStart").value);
  const end = new Date(document.getElementById("dateEnd").value);
  const pickup = document.getElementById("pickup").value;

  const car = cars.find((item) => item.name === carName);

  if (!car || end <= start) {
    document.getElementById("bookingResult").innerHTML =
      "Wybierz poprawne daty rezerwacji.";
    return;
  }

  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const tier = getTier(days);
  const dayPrice = car.prices[tier];
  const total = days * dayPrice;

  document.getElementById("bookingResult").innerHTML = `
    <strong>Podsumowanie rezerwacji:</strong>
    <br>
    Auto: ${car.name}
    <br>
    Miejsce odbioru: ${pickup}
    <br>
    Liczba dni: ${days}
    <br>
    Stawka: ${dayPrice} zł / dzień (${tier})
    <br>
    <strong>Łączna cena: ${total} zł</strong>
    <br><br>
    Rezerwacja została przygotowana i wysłana do backendu.
  `;

  fetch("http://localhost:3000/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      carId: car.id,
      customerName: document.getElementById("customerName").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      pickupLocation: pickup,
      startDate: document.getElementById("dateStart").value,
      endDate: document.getElementById("dateEnd").value,
      status: "NOWA",
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Rezerwacja wysłana:", data);
    })
    .catch((error) => {
      console.error("Błąd:", error);
    });
});
}
function setupContactForm() {
  const form = document.getElementById("contactForm");

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    fetch("http://localhost:3000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name: document.getElementById("contactName").value,
        email: document.getElementById("contactEmail").value,
        message: document.getElementById("contactMessage").value,
      }),
    })
      .then((response) => response.json())

      .then((data) => {
        console.log("Kontakt wysłany:", data);

        alert("Wiadomość została wysłana.");

        form.reset();
      })

      .catch((error) => {
        console.error("Błąd:", error);

        alert("Nie udało się wysłać wiadomości.");
      });
  });
}
function setupQuickReservation() {
  const button = document.getElementById("quickReservationBtn");

  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const category = document.getElementById("quickCategory").value;
    const pickup = document.getElementById("quickPickup").value;
    const start = document.getElementById("quickStart").value;
    const end = document.getElementById("quickEnd").value;

    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (pickup) params.set("pickup", pickup);
    if (start) params.set("start", start);
    if (end) params.set("end", end);

    window.location.href = `rezerwacja.html?${params.toString()}`;
  });
}
document.addEventListener("DOMContentLoaded", async () => {
  const response = await fetch("http://localhost:3000/cars");
  const data = await response.json();

  cars = data.map((car) => ({
    ...car,
    prices: {
      "1-3 dni": car.price1_3,
      "4-7 dni": car.price4_7,
      "8-14 dni": car.price8_14,
      "15+ dni": car.price15plus,
    },
  }));

  renderCars();
  renderPricing();
  setupFilters();
  setupBooking();
  setupContactForm();
  setupQuickReservation();
});