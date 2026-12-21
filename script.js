fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
    .then(res => res.json())
    .then(data => displayDrinks(data.drinks))
    .catch(err => console.log(err));

const displayDrinks = (drinksData) => {
    const container = document.getElementById("drinks-card-container");
    container.innerHTML = "";

    if (!drinksData) {
        container.innerHTML = "<h4>Not found</h4>";
        return;
    }

    drinksData.forEach(drinks => {
        // console.log(drinks);
        const div = document.createElement("div");
        div.classList.add("drinks-card");
        div.innerHTML = `
        <img src=${drinks.strDrinkThumb} alt=${drinks.strDrink} width="185" height="185"></img>
        <h4>${drinks.strDrink}</h4>
        <h5>${drinks.strCategory}</h5>
        <p>${drinks.strInstructions.slice(0, 15)}...</p>
        <div class="drinks-button-container">
            <button type="button" class="add-to-group-button">Add to group</button>
            <button type="button" class="details-button">Details</button>
        </div>
        `

        container.appendChild(div);

        const addToGroupButton = div.querySelector(".add-to-group-button");
        addToGroupButton.addEventListener("click", () => {
            handleAddToGroup(drinks.strDrink, addToGroupButton);
        });

        const detailsButton = div.querySelector(".details-button");
        detailsButton.addEventListener("click", () => {
            fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${drinks.idDrink}`)
                .then(res => res.json())
                .then(data => {
                    const drink = data.drinks[0];
                    handleShowModal(drink.strDrinkThumb, drink.strDrink, drink.strCategory, drink.strInstructions, drink.strIngredient1, drink.strIngredient2, drink.strIngredient3);
                })
                .catch(err => console.log(err));
        })
    });
}

const searchDrinks = () => {
    const searchInput = document.querySelector(".search-bar");
    const searchText = searchInput.value.trim();

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchText)}`)
        .then(res => res.json())
        .then(data => displayDrinks(data.drinks))
        .catch(err => console.log(err));
}

document.querySelector(".search-button").addEventListener("click", searchDrinks);
document.querySelector(".search-bar").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchDrinks();
    }
});

const handleAddToGroup = (drinkName, button) => {
    // console.log(drinkName);
    const container = document.getElementById("cart-container");
    const countElement = document.getElementById("count");
    let count = parseInt(countElement.innerText);
    const div = document.createElement("div");
    div.innerHTML = `
    <h4>Name: ${drinkName}</h4>
    <hr>
    `
    if (count < 7) {
        container.appendChild(div);
        count++;
        countElement.innerText = count;
        button.disabled = true;
    }
    else {
        alert("Can't add more than 7 drinks");
    }
}

const handleShowModal = (photo, name, category, instructions, ingredient1, ingredient2, ingredient3) => {
    // console.log(name, category, instructions, ingredient1, ingredient2, ingredient3);
    const body = document.getElementById("body-container");
    const oldDialog = document.getElementById("exampleDialogDark");
    if (oldDialog) {
        oldDialog.parentElement.remove();
    }

    const div = document.createElement("div");
    div.innerHTML = `
    <dialog class="dialog" id="exampleDialogDark" aria-labelledby="exampleDialogDarkLabel" data-bs-theme="dark">
  <div class="dialog-header">
    <h1 class="dialog-title" id="exampleDialogDarkLabel">Drink Details</h1>
    <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <img src=${photo} alt=${name} width="200" height="200"></img>
    <h4>Name: ${name}</h4>
    <h5>Category: ${category}</h5>
    <p>Instructions: ${instructions}</p>
    <p>Ingredient 1: ${ingredient1}</p>
    <p>Ingredient 2: ${ingredient2}</p>
    <p>Ingredient 3: ${ingredient3}</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-bs-dismiss="dialog">Close</button>
  </div>
</dialog>
    `

    body.appendChild(div);
    document.getElementById("exampleDialogDark").showModal();
}