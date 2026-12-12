const loadButton = document.getElementById("loadButton");
const restaurantList = document.getElementById("restaurantList");
const message = document.getElementById("message");

async function loadRestaurants() {
  message.textContent = "Loading restaurants...";
  restaurantList.replaceChildren();

  try {
    const response = await fetch("./restaurants.json");

    if (!response.ok) {
      throw new Error(`Could not load restaurant data. Status: ${response.status}`);
    }

    const restaurants = await response.json();

    if (!Array.isArray(restaurants)) {
      throw new Error("The restaurant data is not in the expected format.");
    }

    restaurants.forEach(restaurant => {
      const card = document.createElement("article");
      card.className = "restaurant-card";

      const name = document.createElement("h2");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.textContent = `Food category: ${restaurant.category}`;

      const location = document.createElement("p");
      location.textContent = `Location: ${restaurant.location}`;

      card.append(name, category, location);
      restaurantList.appendChild(card);
    });

    message.textContent = `${restaurants.length} restaurants loaded.`;
  } catch (error) {
    message.textContent = `Error: ${error.message}`;
  }
}

loadButton.addEventListener("click", loadRestaurants);