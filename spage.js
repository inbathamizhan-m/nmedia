/* search bar suggestions */
const data = [
    "pot",
    "pots",
    "seed",
    "sand",
    "mint",
    "tree",
    "herbs",
    "plant",
    "chiku",
    "mango",
    "basil",
    "fruit",
    "thyme",
    "tomato",
    "indoor",
    "flower",
    "banyan",
    "papaya",
    "majesty",
    "outdoor",
    "coconut",
    "eggplant",
    "hibiscus",
    "rosemary",
    "vegetable",
    "clay pots",
    "jackfruit",
    "drumstick",
    "coriander",
    "cast iron",
    "watermelon",
    "pomegranate",
    "tomato seed",
    "snake plant",
    "panner rose",
    "hanging pots",
    "plastic pots",
    "pothos plant",
    "pumpkin seed",
    "chinese money",
    "monstera plam",
    "jasmine flower",
    "sunflower seed",
    "coriander seed",
    "jungle geranium",
    "crossandra flower",
    "horticultural sand",
];

const searchInput = document.getElementById("search-item");
const suggestionsBox = document.getElementById("suggestions");

let currentIndex = -1;

/*Suggestions */
searchInput.addEventListener("input", function () {
    const input = this.value.toLowerCase();
    suggestionsBox.innerHTML = "";
    currentIndex = -1;

    if (input === "") return;

    const matches = data.filter(item =>
        item.toLowerCase().startsWith(input)
    );

    matches.forEach((match, index) => {
        const div = document.createElement("div");
        div.className = "suggestion";
        div.textContent = match;

        div.addEventListener("click", () => {
            selectSuggestion(match);
        });

        suggestionsBox.appendChild(div);
    });
});

/*Keyboard navigation */
searchInput.addEventListener("keydown", function (e) {
    const suggestions = document.querySelectorAll(".suggestion");

    if (e.key === "ArrowDown" && suggestions.length) {
        e.preventDefault();
        currentIndex = (currentIndex + 1) % suggestions.length;
        updateActive(suggestions);
    }

    if (e.key === "ArrowUp" && suggestions.length) {
        e.preventDefault();
        currentIndex =
            ((currentIndex - 1 + suggestions.length) % suggestions.length);
        updateActive(suggestions);
    }

    if (e.key === "Enter") {
        e.preventDefault();
        if (currentIndex === -1 && suggestions.length) {
            selectSuggestion(suggestions[0].textContent);
            return;
        }
        if (currentIndex > -1 && suggestions.length) {
            selectSuggestion(suggestions[currentIndex].textContent);
        } else {
            search(); //ALWAYS runs on Enter
            suggestionsBox.innerHTML = "";
            currentIndex = -1;
        }


    }
});


/* Highlight active suggestion */
function updateActive(suggestions) {
    suggestions.forEach(item => item.classList.remove("active"));
    suggestions[currentIndex].classList.add("active");
}

/* Select suggestion */
function selectSuggestion(value) {
    searchInput.value = value;
    suggestionsBox.innerHTML = "";
    currentIndex = -1;
    search();
}

/* Hide suggestions when clicking outside */
document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-container")) {
        suggestionsBox.innerHTML = "";
        currentIndex = -1;
    }
    if (e.target.closest(".fa-search")) {
        suggestionsBox.innerHTML = "";
        currentIndex = -1;
    }
});

/*Product Search */
function search() {
    const searchbox = searchInput.value.toUpperCase();
    const products = document.querySelectorAll(".prodects");

    products.forEach(product => {
        const match = product.querySelector(".tag");
        if (match) {
            const textvalue = match.textContent.toUpperCase();
            product.style.display =
                textvalue.includes(searchbox) ? "" : "none";
        }
    });
}
/* products list */

const products = [
    {
        n_product: "hibiscus",
        t_product: "plant",
        tag_product: "hibiscus plant flower outdoor",
        price: "100",
        img_product: "image/plants/flowers/hibiscus.jpg",
    },
    {
        n_product: "monstera plam",
        t_product: "plant",
        tag_product: "monstera plam plant indoor",
        price: "100",
        img_product: "image/plants/indoor/monstera.jpg",
    },
    {
        n_product: "jungle geranium",
        t_product: "plant",
        tag_product: "jungle geranium plant flower outdoor",
        price: "100",
        img_product: "image/plants/flowers/jungle_geranium.jpg",
    },
    {
        n_product: "pothos plant",
        t_product: "plant",
        tag_product: "Pothos plant indoor ",
        price: "100",
        img_product: "image/plants/indoor/Pothos.jpg",
    },
    {
        n_product: "jasmine flower",
        t_product: "plant",
        tag_product: "Jasmine flower plant outdoor ",
        price: "100",
        img_product: "image/plants/flowers/Jasmine.jpg",
    },
    {
        n_product: "snake plant",
        t_product: "plant",
        tag_product: "Snake plant indoor",
        price: "100",
        img_product: "image/plants/indoor/Snake.jpg",
    },
    {
        n_product: "majesty ",
        t_product: "tree",
        tag_product: "majesty tree indoor",
        price: "100",
        img_product: "image/plants/indoor/Majesty_palm.jpg",
    },
    {
        n_product: "crossandra flower",
        t_product: "plant",
        tag_product: "crossandra palnt flower outdoor",
        price: "100",
        img_product: "image/plants/flowers/crossandra.jpg",
    },
    {
        n_product: "panner rose",
        t_product: "plant",
        tag_product: "panner rose plant flower outdoor",
        price: "100",
        img_product: "image/plants/flowers/paneer_rose.jpg",
    },
    {
        n_product: "Chinese money",
        t_product: "plant",
        tag_product: "Chinese money plant indoor",
        price: "100",
        img_product: "image/plants/indoor/Chinese_money.jpg",
    },
    {
        n_product: "cast iron",
        t_product: "plant",
        tag_product: "Cast iron plant indoor",
        price: "100",
        img_product: "image/plants/indoor/Cast_iron.jpg",
    },
    {
        n_product: "banyan",
        t_product: "tree",
        tag_product: "banyan tree outdoor",
        price: "100",
        img_product: "image/plants/tree/Banyan.jpg",
    },
    {
        n_product: "Coconut",
        t_product: "tree",
        tag_product: "Coconut tree fruit outdoor",
        price: "100",
        img_product: "image/plants/tree/Coconut.jpg",
    },
    {
        n_product: "Pomegranate",
        t_product: "tree",
        tag_product: "Pomegranate fruit tree outdoor",
        price: "100",
        img_product: "image/plants/tree/Pomegranate.jpg",
    },
    {
        n_product: "papaya",
        t_product: "tree",
        tag_product: "papaya frout tree outdoor",
        price: "100",
        img_product: "image/plants/tree/papaya.jpg",
    },
    {
        n_product: "mango",
        t_product: "tree",
        tag_product: "mango frout tree outdoor",
        price: "100",
        img_product: "image/plants/tree/mango.jpg",
    },
    {
        n_product: "drumstick",
        t_product: "tree",
        tag_product: "drumstick Vegetable tree outdoor",
        price: "100",
        img_product: "image/plants/tree/drumstick.jpg",
    },
    {
        n_product: "tomato",
        t_product: "plant",
        tag_product: "tomatoes Vegetable plant outdoor",
        price: "100",
        img_product: "image/plants/vegetables/tomatoes.jpg",
    },
    {
        n_product: "eggplant",
        t_product: "plant",
        tag_product: "eggplant Vegetable plant outdoor",
        price: "100",
        img_product: "image/plants/vegetables/eggplant.jpg",
    },
    {
        n_product: "watermelon",
        t_product: "plant",
        tag_product: "watermelon fruit plant outdoor",
        price: "100",
        img_product: "image/plants/frout/Watermelon.jpg",
    },
    {
        n_product: "Chiku",
        t_product: "plant",
        tag_product: "Chiku fruit tree outdoor",
        price: "100",
        img_product: "image/plants/frout/Chiku.jpg",
    },
    {
        n_product: "Jackfruit",
        t_product: "plant",
        tag_product: "Jackfruit fruit tree outdoor",
        price: "100",
        img_product: "image/plants/frout/Jackfruit.jpg",
    },
    {
        n_product: "Basil",
        t_product: "plant",
        tag_product: "basil herb plant outdoor",
        price: "100",
        img_product: "image/plants/herbs/Basil.jpg",
    },
    {
        n_product: "mint",
        t_product: "plant",
        tag_product: "mint herb plant outdoor",
        price: "100",
        img_product: "image/plants/herbs/mint.jpg",
    },
    {
        n_product: "Coriander",
        t_product: "plant",
        tag_product: "Coriander herb plant outdoor",
        price: "100",
        img_product: "image/plants/herbs/Coriander.jpg",
    },
    {
        n_product: "Rosemary",
        t_product: "plant",
        tag_product: "Rosemary herb plant outdoor",
        price: "100",
        img_product: "image/plants/herbs/Rosemary.jpg",
    },
    {
        n_product: "Thyme",
        t_product: "plant",
        tag_product: "Thyme herb plant outdoor",
        price: "100",
        img_product: "image/plants/herbs/Thyme.jpg",
    },
    {
        n_product: "Clay pots",
        t_product: "pot",
        tag_product: "Clay pots pot",
        price: "100",
        img_product: "image/plants/pots/Clay.jpg",
    },
    {
        n_product: "Plastic pots",
        t_product: "pot",
        tag_product: "Plastic pots pot",
        price: "100",
        img_product: "image/plants/pots/Plastic.jpg",
    },
    {
        n_product: "Hanging pots",
        t_product: "pot",
        tag_product: "Hanging pots pot",
        price: "100",
        img_product: "image/plants/pots/Hanging.jpg",
    },
    {
        n_product: "Horticultural sand",
        t_product: "sand",
        tag_product: "Horticultural sand",
        price: "100",
        img_product: "image/plants/sand/Horticultural.jpg",
    },
    {
        n_product: "Tomato seeds",
        t_product: "seed",
        tag_product: "Tomato seeds seed vegetable",
        price: "100",
        img_product: "image/plants/seeds/Tomato_seed.jpg",
    },
    {
        n_product: "Sunflower seeds",
        t_product: "seed",
        tag_product: "Sunflower seeds seed",
        price: "100",
        img_product: "image/plants/seeds/Sunflower_seed.jpg",
    },
    {
        n_product: "Coriander seeds",
        t_product: "seed",
        tag_product: "Coriander seeds seed",
        price: "100",
        img_product: "image/plants/seeds/Coriander_seed.jpg",
    },
    {
        n_product: "Pumpkin seeds",
        t_product: "seed",
        tag_product: "Pumpkin seeds seed vegetable",
        price: "100",
        img_product: "image/plants/seeds/Pumpkin_seed.jpg",
    },
];

/* product random suffleing */
function shufflearray(ar) {
    for (let i = ar.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [ar[i], ar[j]] = [ar[j], ar[i]];
    }
}

shufflearray(products);


for (let i = 0; i < products.length; i++) {
    document.getElementById("products").innerHTML += `
    <div class="prodects">
        
        <a href="product.html?name=`+ products[i].n_product + `&type=` + products[i].t_product + `&price=` + products[i].price + `&img=` + products[i].img_product + `">
        <div class="im"><img src="`+ products[i].img_product + `"></div>

            <div class="prodect-name">
                <span>`+ products[i].t_product + `</span>
                <h5>`+ products[i].n_product + `</h5>
                <div class="star">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <h4>$`+ products[i].price + `</h4>
                <p class="tag" hidden>`+ products[i].tag_product + `</p>

            </div>
            <i class="fal fa-shopping-cart shop"></i>
        </a>
    </div>`;

};

