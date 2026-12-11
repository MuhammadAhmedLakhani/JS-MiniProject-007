

//menu

let foodMenu = [
    {
        name: "Biryani",
        imageSource: "assets/images/b.jpg",
        price: 300,
        description: "Fragrant, long-grain basmati rice layered with tender, spice-marinated meat, golden-fried",
        category: "Lunch"

    },
    {
        name: "Korma",
        imageSource: "assets/images/k.jpg",
        price: 250,
        description: "Succulent pieces of meat simmered slowly in a luxurious, caramelized onion and yogurt gravy infused with cardamom, cloves, and nutmeg. Finished with a hint of kewra water for that unmistakable traditional daig aroma.",
        category: "Lunch"

    },
    {
        name: "Payee",
        imageSource: "assets/images/p.jpg",
        price: 950,
        description: "Overnight slow-cooked trotters in a rich, velvety spiced broth, garnished with fresh ginger, chilies, and coriander.",
        category: "Breakfast"

    }
    ,
    {
        name: "Beef Pilao",
        imageSource: "assets/images/pi.jpg",
        price: 250,
        description: "Aromatic basmati rice slow-cooked in rich beef yakhni broth with tender beef chunks and subtle whole spices.",
        category: "Lunch"

    }
    ,
    {
        name: "Halwa Puri",
        imageSource: "assets/images/h.jpg",
        price: 450,
        description: "Fresh, golden puffed puris served with sweet cardamom suji halwa, spicy chickpea curry, and tangy potato tarkari.",
        category: "Breakfast"

    },
    {
        name: "Makhani Daal",
        imageSource: "assets/images/d.jpg",
        price: 450,
        description: "Fresh, golden puffed puris served with sweet cardamom suji halwa, spicy chickpea curry, and tangy potato tarkari.",
        category: "Lunch"

    },
    {
        name: "Mango Shake",
        imageSource: "assets/images/m.jpg",
        price: 200,
        description: "Thick, creamy, and refreshing—blended with ripe, juicy mangoes and chilled milk for a naturally sweet tropical treat.",
        category: "Shakes"

    }
    ,
    {
        name: "Strabery Shake",
        imageSource: "assets/images/s.jpg",
        price: 200,
        description: "Thick, creamy, and refreshing—blended with ripe, juicy mangoes and chilled milk for a naturally sweet tropical treat.",
        category: "Shakes"

    }
    ,
    {
        name: "Chico Shake",
        imageSource: "assets/images/c.jpg",
        price: 200,
        description: "Thick, creamy, and refreshing—blended with ripe, juicy mangoes and chilled milk for a naturally sweet tropical treat.",
        category: "Shakes"

    }
    ,
    {
        name: "Anda Paratha",
        imageSource: "assets/images/a.jpg",
        price: 400,
        description: "Crispy, flaky pan-fried paratha paired with a freshly cooked, spiced desi omelet loaded with onions, green chilies, and fresh coriander. Served hot for the ultimate anytime comfort meal.",
        category: "Breakfast"

    }
]

//getting Dom elements


const menuUI = document.querySelector(".food-items");
const inputUI = document.querySelector("input");
const priceRange = document.querySelector("#priceRange");
const priceValue = document.querySelector("#priceValue");
let userInput = "";


//rendering menu function started

let renderMenu = (category) => {
    console.log("category", category)
    let htmlDataArray = []
    //mapping menu items into html struture
    //for dynamic rendering
    if (category) {
        htmlDataArray = foodMenu.filter(item => item.category.toLowerCase() === category.toLowerCase()).map((item) => {
            foodItemUI = `<div class="food-item">
                <div class="img-container">
                    <img src="${item.imageSource}">
                </div>
                <div class="item-details">
                    <div class="name-price">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">${item.price}</span>
                    </div>
                    <div class="item-description">
                        ${item.description}
                    </div>
                </div>
            </div>`

            return foodItemUI

        })
    } else {
        htmlDataArray = foodMenu.map((item) => {
            foodItemUI = `<div class="food-item">
                <div class="img-container">
                    <img src="${item.imageSource}">
                </div>
                <div class="item-details">
                    <div class="name-price">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">${item.price}</span>
                    </div>
                    <div class="item-description">
                        ${item.description}
                    </div>
                </div>
            </div>`
            return foodItemUI
        })
        // rendering input filter function as well 
        filterInput(userInput)
    }
    //appying dynamic html to ui

    menuUI.innerHTML += htmlDataArray.join("");


}


//input filter function
let inputDataArray;
const filterInput = (input) => {
    console.log("working");
    console.log(input)
    //filtering by name
    inputDataArray = foodMenu.filter(item => item.name.toLocaleLowerCase().includes(input.toLocaleLowerCase()))  //item.name.toLocaleLowerCase() === input.toLocaleLowerCase()
    console.log(inputDataArray)
    inputDataArray = inputDataArray.filter(elem => elem.price <= Number(priceRange.value));
    console.log(inputDataArray)

    inputDataArray = inputDataArray.map((item) => {
        inputData = `<div class="food-item">
        <div class="img-container">
        <img src="${item.imageSource}">
        </div>
        <div class="item-details">
        <div class="name-price">
        <span class="item-name">${item.name}</span>
        <span class="item-price">${item.price}</span>
        </div>
        <div class="item-description">
        ${item.description}
        </div>
        </div>
        </div>`

        return inputData
    })
    menuUI.innerHTML = inputDataArray.join("")
}
// setting event on input

inputUI.addEventListener("input", (e) => {
    console.log(e.target.value)
    userInput = e.target.value
    filterInput(userInput)
})



///price  range work


priceRange.addEventListener("input", (e) => {
    //changing the range value on ui
    priceValue.textContent = `Rs. ${priceRange.value}`;

    //connecting the price range changes to ui

    // let userInput = e.target.value
    filterInput(userInput)
});
console.log(priceRange.value)

// --------------------------- program starts first time ------------------
//rendering menu
renderMenu()

// // rendering input filter function as well
// filterInput(userInput)