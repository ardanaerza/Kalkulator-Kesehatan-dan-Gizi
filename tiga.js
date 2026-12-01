// Menu hamburger
const menuButton = document.getElementById("menu-button");
const nav = document.getElementById("main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu" : "Buka menu"
    );
  });
}

// Kalkulator BMI
const bmiForm = document.getElementById("bmi-form");

if (bmiForm) {
  bmiForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const weight = Number(document.getElementById("weight").value);
    const heightCm = Number(document.getElementById("height").value);
    const error = document.getElementById("bmi-error");
    const result = document.getElementById("bmi-result");

    error.textContent = "";
    result.hidden = true;

    if (!weight || weight < 10 || weight > 500) {
      error.textContent = "Masukkan berat badan antara 10–500 kg.";
      return;
    }

    if (!heightCm || heightCm < 50 || heightCm > 250) {
      error.textContent = "Masukkan tinggi badan antara 50–250 cm.";
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);

    let category;

    if (bmi < 18.5) {
      category = "Berat badan kurang";
    } else if (bmi < 25) {
      category = "Rentang normal";
    } else if (bmi < 30) {
      category = "Berat badan berlebih";
    } else {
      category = "Obesitas";
    }

    document.getElementById("bmi-value").textContent = bmi.toFixed(1);
    document.getElementById("bmi-category").textContent = category;
    result.hidden = false;
  });
}

// Kalkulator kebutuhan kalori
const calorieForm = document.getElementById("calorie-form");

if (calorieForm) {
  calorieForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const age = Number(document.getElementById("age").value);
    const sex = document.getElementById("sex").value;
    const weight = Number(document.getElementById("cal-weight").value);
    const height = Number(document.getElementById("cal-height").value);
    const activity = Number(document.getElementById("activity").value);
    const error = document.getElementById("calorie-error");
    const result = document.getElementById("calorie-result");

    error.textContent = "";
    result.hidden = true;

    if (!age || age < 18 || age > 100) {
      error.textContent = "Kalkulator ini ditujukan untuk usia 18–100 tahun.";
      return;
    }

    if (!sex) {
      error.textContent = "Pilih jenis kelamin untuk perhitungan rumus.";
      return;
    }

    if (!weight || weight < 10 || weight > 500) {
      error.textContent = "Masukkan berat badan antara 10–500 kg.";
      return;
    }

    if (!height || height < 50 || height > 250) {
      error.textContent = "Masukkan tinggi badan antara 50–250 cm.";
      return;
    }

    if (!activity) {
      error.textContent = "Pilih tingkat aktivitas terlebih dahulu.";
      return;
    }

    // Rumus Mifflin–St Jeor untuk memperkirakan energi saat istirahat.
    let bmr;

    if (sex === "male") {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    const dailyCalories = bmr * activity;

    document.getElementById("calorie-value").textContent =
      Math.round(dailyCalories).toLocaleString("id-ID");

    document.getElementById("bmr-value").textContent =
      `Perkiraan energi saat istirahat: ${Math.round(bmr).toLocaleString("id-ID")} kkal/hari.`;

    result.hidden = false;
  });
}

// Data kalori contoh per porsi
const foods = [
  { name: "Nasi putih", portion: "1 centong (±100 g)", calories: 300 },
  { name: "Telur rebus", portion: "1 butir", calories: 78 },
  { name: "Dada ayam panggang", portion: "100 g", calories: 165 },
  { name: "Tempe goreng", portion: "1 potong", calories: 120 },
  { name: "Tahu putih", portion: "1 potong sedang", calories: 80 },
  { name: "Pisang", portion: "1 buah sedang", calories: 105 },
  { name: "Apel", portion: "1 buah sedang", calories: 95 },
  { name: "Roti tawar", portion: "1 lembar", calories: 75 },
  { name: "Mi instan", portion: "1 bungkus", calories: 380 },
  { name: "Susu UHT", portion: "1 gelas (250 ml)", calories: 150 }
];

const foodList = document.getElementById("food-list");

if (foodList) {
  const foodSearch = document.getElementById("food-search");
  const foodLog = document.getElementById("food-log");
  const dailyTotal = document.getElementById("daily-total");
  const selectedFoods = [];

  function renderFoods(searchText = "") {
    const query = searchText.toLowerCase().trim();
    const filteredFoods = foods.filter(function (food) {
      return food.name.toLowerCase().includes(query);
    });

    foodList.innerHTML = "";

    if (filteredFoods.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.textContent = "Makanan tidak ditemukan.";
      row.appendChild(cell);
      foodList.appendChild(row);
      return;
    }

    filteredFoods.forEach(function (food) {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      const portionCell = document.createElement("td");
      const caloriesCell = document.createElement("td");
      const buttonCell = document.createElement("td");
      const addButton = document.createElement("button");

      nameCell.textContent = food.name;
      portionCell.textContent = food.portion;
      caloriesCell.textContent = `${food.calories} kkal`;
      addButton.textContent = "Tambah";
      addButton.type = "button";
      addButton.className = "add-food";

      addButton.addEventListener("click", function () {
        selectedFoods.push(food);
        renderFoodLog();
      });

      buttonCell.appendChild(addButton);
      row.append(nameCell, portionCell, caloriesCell, buttonCell);
      foodList.appendChild(row);
    });
  }

  function renderFoodLog() {
    foodLog.innerHTML = "";
    let total = 0;

    selectedFoods.forEach(function (food) {
      total += food.calories;

      const item = document.createElement("li");
      item.textContent = `${food.name} — ${food.calories} kkal`;
      foodLog.appendChild(item);
    });

    dailyTotal.textContent = `${total.toLocaleString("id-ID")} kkal`;

    if (selectedFoods.length === 0) {
      const item = document.createElement("li");
      item.textContent = "Belum ada makanan yang ditambahkan.";
      foodLog.appendChild(item);
    }
  }

  foodSearch.addEventListener("input", function () {
    renderFoods(foodSearch.value);
  });

  document.getElementById("clear-foods").addEventListener("click", function () {
    selectedFoods.length = 0;
    renderFoodLog();
  });

  renderFoods();
  renderFoodLog();
}