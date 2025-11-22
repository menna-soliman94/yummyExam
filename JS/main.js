let sideNav = document.getElementById("sideNav")
let closeBtn = document.getElementById("closeBtn")
let openBtn = document.getElementById("openBtn")
let whiteBox = document.querySelector(".white-box")
let openBox = document.querySelector(".open-button-box")

let searchByName = document.querySelector("#searchByName")
let searchByFL = document.querySelector("#searchByFL")

let searchBtn = document.querySelector("#searchBtn")
let categoriesBtn = document.querySelector("#categoriesBtn")
let areaBtn = document.querySelector("#areaBtn")
let ingredientsBtn = document.querySelector("#ingredientsBtn")
let contactUsBtn = document.querySelector("#contactUsBtn")

let showMealsSection = document.querySelector(".showMeals")
let searchSection = document.querySelector(".search")
let categoriesSection = document.querySelector(".categories")
let areaSection = document.querySelector(".area")
let ingredientsSection = document.querySelector(".ingredients")
let contactSection = document.querySelector(".contact")
let mealDetailsSection = document.querySelector(".mealDetails")


let contactName = document.querySelector("#nameInput")
let contactEmail = document.querySelector("#emailInput")
let contactPhone = document.querySelector("#phoneInput")
let contactAge = document.querySelector("#ageInput")
let contactPassword = document.querySelector("#passwordInput")
let contactRepassword = document.querySelector("#repasswordInput")
let contactList = []

let nameAlert = document.querySelector("#nameAlert")
let emailAlert = document.querySelector("#emailAlert")
let phoneAlert = document.querySelector("#phoneAlert")
let ageAlert = document.querySelector("#ageAlert")
let passwordAlert = document.querySelector("#passwordAlert")
let repasswordAlert = document.querySelector("#repasswordAlert")

let submitBtn = document.querySelector("#submitBtn")


displayAll()
function validateName() {
    return /^[A-Za-z ]+$/.test(contactName.value)
}
function validateEmail() {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(contactEmail.value)
}

function validatePhone() {
    return /^(010|011|012|015)[0-9]{8}$/.test(contactPhone.value)
}

function validateAge() {
    return /^([1-9][0-9]?|100)$/.test(contactAge.value)
}

function validatePassword() {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(contactPassword.value)
}
function validateRepassword() {
    return contactRepassword.value == contactPassword.value
}
function validateForm() {
    if (validateName() && validateEmail() && validatePhone() && validateAge() && validatePassword() && validateRepassword()) {
        submitBtn.removeAttribute("disabled");
    } else {
        submitBtn.setAttribute("disabled", true);
    }
}


contactName.addEventListener("input", function () {
    if (validateName()) nameAlert.classList.add("d-none")
    else nameAlert.classList.remove("d-none")
    validateForm()
})
contactEmail.addEventListener("input", function () {
    if (validateEmail()) emailAlert.classList.add("d-none")
    else emailAlert.classList.remove("d-none")
    validateForm()
})
contactPhone.addEventListener("input", function () {
    if (validatePhone()) phoneAlert.classList.add("d-none")
    else phoneAlert.classList.remove("d-none")
    validateForm()
})
contactAge.addEventListener("input", function () {
    if (validateAge()) ageAlert.classList.add("d-none")
    else ageAlert.classList.remove("d-none")
    validateForm()
})
contactPassword.addEventListener("input", function () {
    if (validatePassword()) passwordAlert.classList.add("d-none")
    else passwordAlert.classList.remove("d-none")
    validateForm()
})
contactRepassword.addEventListener("input", function () {
    if (validateRepassword()) repasswordAlert.classList.add("d-none")
    else repasswordAlert.classList.remove("d-none")
    validateForm()
})



openBtn.addEventListener("click", function () {
    sideNav.classList.add("open");
    openBox.classList.add("d-none")
    whiteBox.classList.remove("d-none")
})
closeBtn.addEventListener("click", function () {
    sideNav.classList.remove("open");
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

searchBtn.addEventListener("click", function () {
    showMealsSection.classList.add("d-none")
    categoriesSection.classList.add("d-none")
    searchSection.classList.remove("d-none")
    areaSection.classList.add("d-none")
    ingredientsSection.classList.add("d-none")
    contactSection.classList.add("d-none")
    sideNav.classList.remove("open")
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

categoriesBtn.addEventListener("click", function () {
    searchCategories()
    showMealsSection.classList.add("d-none")
    categoriesSection.classList.remove("d-none")
    searchSection.classList.add("d-none")
    areaSection.classList.add("d-none")
    ingredientsSection.classList.add("d-none")
    contactSection.classList.add("d-none")
    sideNav.classList.remove("open")
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

areaBtn.addEventListener("click", function () {
    searchArea()
    areaSection.classList.remove("d-none")
    showMealsSection.classList.add("d-none")
    categoriesSection.classList.add("d-none")
    searchSection.classList.add("d-none")
    ingredientsSection.classList.add("d-none")
    contactSection.classList.add("d-none")
    sideNav.classList.remove("open")
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

ingredientsBtn.addEventListener("click", function () {
    searchIngredients()
    areaSection.classList.add("d-none")
    showMealsSection.classList.add("d-none")
    categoriesSection.classList.add("d-none")
    searchSection.classList.add("d-none")
    ingredientsSection.classList.remove("d-none")
    contactSection.classList.add("d-none")
    sideNav.classList.remove("open")
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

contactUsBtn.addEventListener("click", function () {
    areaSection.classList.add("d-none")
    showMealsSection.classList.add("d-none")
    categoriesSection.classList.add("d-none")
    searchSection.classList.add("d-none")
    ingredientsSection.classList.add("d-none")
    contactSection.classList.remove("d-none")
    sideNav.classList.remove("open")
    openBox.classList.remove("d-none")
    whiteBox.classList.add("d-none")
})

searchByName.addEventListener("input", function () {
    searchName(searchByName.value)
})

searchByFL.addEventListener("input", function () {
    if (searchByFL.value.length > 1) {
        searchByFL.value = searchByFL.value.slice(0, 1)
        return
    }
    searchFL(searchByFL.value)
})

async function displayAll() {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`)
        const data = await response.json()
        showMeals(data.meals.slice(0, 20))
        areaSection.classList.add("d-none")
        showMealsSection.classList.remove("d-none")
        categoriesSection.classList.add("d-none")
        searchSection.classList.add("d-none")
        ingredientsSection.classList.add("d-none")
        contactSection.classList.add("d-none")
        mealDetailsSection.classList.add("d-none")

    } catch (error) {
        console.log(error)
    }
}

async function searchName(name) {
    if (name.length == 0) {
        document.querySelector(".meals-container").innerHTML = ""
        return
    }
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
        const data = await response.json()
        console.log(data)
        displayMeals(data.meals)

    } catch (error) {
        console.log(error)
    }
}

async function searchFL(letter) {
    if (letter.length != 1) {
        document.querySelector(".meals-container").innerHTML = ""
        return
    }
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
        const data = await response.json();
        displayMeals(data.meals);

    } catch (error) {
        console.log(error);
    }
}
async function searchCategories() {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
        const data = await response.json()
        displayCategories(data.categories)

    } catch (error) {
        console.log(error)
    }
}
async function searchArea() {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
        const data = await response.json()
        displayArea(data.meals)

    } catch (error) {
        console.log(error)
    }
}
async function searchIngredients() {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
        const data = await response.json()
        displayIngredients(data.meals.slice(0, 20))

    } catch (error) {
        console.log(error)
    }
}
async function getMealsByCategory(category) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        const data = await response.json()
        showMeals(data.meals.slice(0, 20))
        areaSection.classList.add("d-none")
        showMealsSection.classList.remove("d-none")
        categoriesSection.classList.add("d-none")
        searchSection.classList.add("d-none")
        ingredientsSection.classList.add("d-none")
        contactSection.classList.add("d-none")
        mealDetailsSection.classList.add("d-none")

    } catch (error) {
        console.log(error)
    }
}
async function getMealsByArea(area) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
        const data = await response.json()
        showMeals(data.meals.slice(0, 20))
        areaSection.classList.add("d-none")
        showMealsSection.classList.remove("d-none")
        categoriesSection.classList.add("d-none")
        searchSection.classList.add("d-none")
        ingredientsSection.classList.add("d-none")
        contactSection.classList.add("d-none")
        mealDetailsSection.classList.add("d-none")

    } catch (error) {
        console.log(error)
    }
}
async function getMealsByIngredient(ingredient) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
        const data = await response.json()
        showMeals(data.meals.slice(0, 20))
        areaSection.classList.add("d-none")
        showMealsSection.classList.remove("d-none")
        categoriesSection.classList.add("d-none")
        searchSection.classList.add("d-none")
        ingredientsSection.classList.add("d-none")
        contactSection.classList.add("d-none")
        mealDetailsSection.classList.add("d-none")


    } catch (error) {
        console.log(error)
    }
}
async function getMealById(mealID) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
        const data = await response.json()
        displayMealDetails(data.meals[0])

        areaSection.classList.add("d-none")
        showMealsSection.classList.add("d-none")
        categoriesSection.classList.add("d-none")
        searchSection.classList.add("d-none")
        ingredientsSection.classList.add("d-none")
        contactSection.classList.add("d-none")
        mealDetailsSection.classList.remove("d-none")

    } catch (error) {
        console.log(error)
    }
}

// function contactForm() {
//     let form = {
//         name: contactName.value,
//         email: contactEmail.value,
//         phone: contactPhone.value,
//         age: contactAge.value,
//         password: contactPassword.value,
//         repassword: contactRepassword.value
//     }
//     contactList.push(form)
//     localStorage.setItem("signupArray", JSON.stringify(contactList))
//     console.log(contactList)

// }

// function MealClick() {
//     let items = document.querySelectorAll(".mealItem")

//     for (let i = 0; i < items.length; i++) {
//         items[i].addEventListener("click", function () {
//             let mealID = this.dataset.id;
//             getMealDetails(mealID)
//         })
//     }
// }

function showMeals(array) {
    let showMealsBox = ""
    for (let i = 0; i < array.length; i++) {
        showMealsBox +=
            `<div class="col-md-3 col-sm-12">
            <div
              class="card mealItem position-relative overflow-hidden border-0 rounded-3"
              data-id="${array[i].idMeal}"
            >
              <img
                src="${array[i].strMealThumb}"
                class="card-img-top rounded-3"
                alt=".${array[i].strMeal}"
              />
              <div
                class="meal-layer position-absolute d-flex align-items-center text-black w-100 h-100"
              >
                <h3 class="ps-2">${array[i].strMeal}</h3>
              </div>
            </div>
          </div>`

    }
    document.querySelector(".showMeals-container").innerHTML = showMealsBox

    let items = document.querySelectorAll(".mealItem")

    for (let i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
            let mealID = this.dataset.id
            getMealById(mealID)
        })
    }
}

function displayMeals(array) {
    let mealsBox = ""
    for (let i = 0; i < array.length; i++) {
        mealsBox +=
            `<div class="col-md-3 col-sm-12">
            <div
              class="card mealItem position-relative overflow-hidden border-0 rounded-3"
              data-id="${array[i].idMeal}"
            >
              <img
                src="${array[i].strMealThumb}"
                class="card-img-top rounded-3"
                alt=".${array[i].strMeal}"
              />
              <div
                class="meal-layer position-absolute d-flex align-items-center text-black w-100 h-100"
              >
                <h3 class="ps-2">${array[i].strMeal}</h3>
              </div>
            </div>
          </div>`

    }
    document.querySelector(".meals-container").innerHTML = mealsBox

    let items = document.querySelectorAll(".mealItem")

    for (let i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
            let mealID = this.dataset.id;
            getMealById(mealID)
        })
    }
}

function displayCategories(array) {
    let categoriesBox = ""
    for (let i = 0; i < array.length; i++) {
        categoriesBox += `<div class="col-md-3 col-sm-12">
          <div
            class="card categoryItem position-relative overflow-hidden border-0 rounded-3"
            data-category="${array[i].strCategory}"
          >
            <img
              src="${array[i].strCategoryThumb}"
              class="card-img-top rounded-3"
              alt="..."
            />
            <div
              class="meal-layer position-absolute d-flex flex-column align-items-center justify-content-center text-center text-black w-100 h-100 py-2 px-2"
            >
              <h3 class="ps-2 pt-2 mb-2">${array[i].strCategory}</h3>
              <p>
                ${array[i].strCategoryDescription.slice(0, 120)}
              </p>
            </div>
          </div>
        </div>`
    }
    document.querySelector(".categories-container").innerHTML = categoriesBox

    let items = document.querySelectorAll(".categoryItem");

    for (let i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
            let categoryName = this.dataset.category
            getMealsByCategory(categoryName)
        })
    }
}

function displayArea(array) {
    let areaBox = ""
    for (let i = 0; i < array.length; i++) {
        areaBox +=
            `<div class="col-md-3 col-sm-12">
          <div class="card areaItem d-flex align-items-center border-0"
          data-area="${array[i].strArea}">
            <i
              class="fa-solid fa-house-laptop fa-4x"
              style="color: #ffffff"
            ></i>
            <h3 class="mt-2 text-white">${array[i].strArea}</h3>
          </div>
        </div>`

    }
    document.querySelector(".area-container").innerHTML = areaBox;

    let items = document.querySelectorAll(".areaItem");

    for (let i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
            let areaName = this.dataset.area
            getMealsByArea(areaName)
        })
    }
}

function displayIngredients(array) {
    let ingredientsBox = ""
    for (let i = 0; i < array.length; i++) {
        ingredientsBox +=
            `<div class="col-md-3 col-sm-12">
          <div class="card ingredientItem d-flex align-items-center text-center border-0"
          data-ingredient="${array[i].strIngredient}">
            <i
              class="fa-solid fa-drumstick-bite fa-4x"
              style="color: #ffffff"
            ></i>
            <h3 class="mt-2 text-white">${array[i].strIngredient}</h3>
            <p class="text-white">
              ${array[i].strDescription.slice(0, 120)}
            </p>
          </div>
        </div>`

    }
    document.querySelector(".ingredients-container").innerHTML = ingredientsBox;

    let items = document.querySelectorAll(".ingredientItem");

    for (let i = 0; i < items.length; i++) {
        items[i].addEventListener("click", function () {
            let ingredientName = this.dataset.ingredient
            getMealsByIngredient(ingredientName)
        })
    }
}

function getIngredientsList(meal) {
    let ingredientsList = ""

    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`]
        let measure = meal[`strMeasure${i}`]

        if (ingredient && measure != "") {
            ingredientsList += `
                <li class="alert alert-info m-2 p-1">
                    ${measure} ${ingredient}
                </li>`
        }
    }
    return ingredientsList
}

function getTagsList(meal) {
    if (!meal.strTags) return ""

    let tagsArray = meal.strTags.split(",")
    let tagsList = ""

    for (let i = 0; i < tagsArray.length; i++) {
        tagsList += `
            <li class="alert alert-danger m-2 p-1">${tagsArray[i]}</li>
       `
    }
    return tagsList
}

function displayMealDetails(meal) {
    let ingredientsList = getIngredientsList(meal)
    let tagsList = getTagsList(meal)

    let mealDetailsBox =
        `<div class="col-md-4 col-sm-12">
          <img
            src="${meal.strMealThumb}"
            alt=""
            class="rounded-3 w-100"
          />
          <h2 class="text-white">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8 col-sm-12 text-white">
          <h2>Instructions</h2>
          <p>
            ${meal.strInstructions}
          </p>
          <h3><span class="fw-bold">Area :</span> ${meal.strArea}</h3>
          <h3><span class="fw-bold">Category :</span> ${meal.strCategory}</h3>
          <h3><span class="fw-bold">Recipes :</span></h3>
          <ul class="d-flex list-unstyled flex-wrap">
            ${ingredientsList}
          </ul>
          <h3><span class="fw-bold">Tags :</span></h3>
          <ul class="d-flex list-unstyled flex-wrap">
            ${tagsList}
          </ul>
          <a
            target="_blank"
            href="${meal.strSource}"
            class="btn btn-success me-2"
            >Source</a
          >
          <a
            target="_blank"
            href="${meal.strYoutube}"
            class="btn btn-danger"
            >Youtube</a
          >
        </div>`


    document.querySelector(".mealDetails-container").innerHTML = mealDetailsBox

}
