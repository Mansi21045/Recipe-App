const login = document.querySelector(".Login");
const signup = document.querySelector(".Signup");
const searchBox = document.querySelector(".searchBox");
const searchbtn = document.querySelector(".searchbtn");
const recipeContainer = document.querySelector(".recipe-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeClosebtn = document.querySelector(".recipe-close-btn");

//Function to get recipies
const fetchRecipies = async (query) => {
    recipeContainer.innerHTML = " <h2>Fetching recipes.....</h2>";
    try {
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const response = await data.json();
        // console.log(response.meals);

        recipeContainer.innerHTML = "";
        response.meals.forEach(meal => {
            const recipediv = document.createElement('div');
            recipediv.classList.add('recipe');
            recipediv.innerHTML = `
        <img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p><span>${meal.strArea}</span> Dish</p>
        <p><span>${meal.strCategory}</span></p>
        `

            const button = document.createElement('button');
            button.textContent = "View Recipe";
            recipediv.appendChild(button);

            //Adding EventListener to recipe view button
            button.addEventListener("click", () => {
                openReciePopup(meal);
            });

            recipeContainer.appendChild(recipediv);
        });
    }
    catch (error){
            recipeContainer.innerHTML = " <h2> Error in fetching recipes.....</h2>";
    }
}

//Function to fetch ingredients and measurements
const fetchIngredients = (meal) => {
    let ingredientlists = "";
    for (let i = 1; i <= 20; i++){
        const ingredients = meal[`strIngredient${i}`];
        if (ingredients) {
            const measure = meal[`strMeasure${i}`];
            ingredientlists +=`<li>${measure} ${ingredients}</li>`
        } else {
            break;
        }
    }
    return ingredientlists;
}

const openReciePopup = (meal)=> {
    recipeDetailsContent.innerHTML = `
      <h2 class="recipeName">${meal.strMeal}</h2>
      <h3>Ingredients:</h3>
      <ul class="recipeList">${fetchIngredients(meal)}</ul>
      <div class="recipeInstructions">
         <h3>Instructions:</h3>
         <p>${meal.strInstructions}</p>
      </div>
    `
    recipeDetailsContent.parentElement.style.display = "block";
}

recipeClosebtn.addEventListener("click", () => {
    recipeDetailsContent.parentElement.style.display = "none";
});


searchbtn.addEventListener("click", (e) => {
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    if (!searchInput) {
        recipeContainer.innerHTML = `<h2>Type the meal in the search box.</h2>`;
        return;
    }
    fetchRecipies(searchInput);

});
