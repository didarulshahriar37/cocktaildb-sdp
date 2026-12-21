fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
    .then(res => res.json())
    .then(data => displayDrinks(data.drinks))
    .catch(err => console.log(err));

const displayDrinks = (drinksData) => {
    const container = document.getElementById("drinks-card-container");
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
            <button>Details</button>
        </div>
        `

        container.appendChild(div);

        const addToGroupButton = div.querySelector(".add-to-group-button");
        addToGroupButton.addEventListener("click", () => {
            handleAddToGroup(drinks.strDrink, addToGroupButton);
        });
    });
}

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
    else{
        alert("Can't add more than 7 drinks");
    }
}