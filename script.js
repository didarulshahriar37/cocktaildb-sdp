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
            <button>Add to group</button>
            <button>Details</button>
        </div>
        `

        container.appendChild(div);
    });
}