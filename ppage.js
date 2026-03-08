const params = new URLSearchParams(window.location.search);

document.getElementById("product-name").innerText = params.get("name");
document.getElementById("product-type").innerText = "type/" + params.get("type");
document.getElementById("product-price").innerText = "$" + params.get("price") + ".00";
document.getElementById("peces").innerText = "quantity: " + "10";
document.getElementById("product-img").src = params.get("img");

/* products list */

const products = [
        {
                n_product: "hibiscus",
                t_product: "flower",
                tag_product: "hibiscus flower flowers outdoor",
                price: "100",
                img_product: "image/plants/flowers/hibiscus.jpg",
        },
        {
                n_product: "monstera",
                t_product: "plant",
                tag_product: "hibiscus flower flowers outdoor",
                price: "100",
                img_product: "image/plants/indoor/monstera.jpg",
        },
        {
                n_product: "jungle geranium",
                t_product: "flower",
                tag_product: "jungle geranium flower flowers outdoor",
                price: "100",
                img_product: "image/plants/flowers/jungle_geranium.jpg",
        },
        {
                n_product: "pothos plant",
                t_product: "plant",
                tag_product: "Pothos plant plants indoor ",
                price: "100",
                img_product: "image/plants/indoor/Pothos.jpg",
        },
        {
                n_product: "jasmine flower",
                t_product: "flower",
                tag_product: "Jasmine flower flowers outdoor ",
                price: "100",
                img_product: "image/plants/flowers/Jasmine.jpg",
        },
        {
                n_product: "snake plant",
                t_product: "plant",
                tag_product: "Snake plant plants indoor",
                price: "100",
                img_product: "image/plants/indoor/Snake.jpg",
        },
        {
                n_product: "majesty palm",
                t_product: "plant",
                tag_product: "majesty plant plants indoor",
                price: "100",
                img_product: "image/plants/indoor/Majesty_palm.jpg",
        },
        {
                n_product: "crossandra flower",
                t_product: "flower",
                tag_product: "crossandra flower flowers outdoor",
                price: "100",
                img_product: "image/plants/flowers/crossandra.jpg",
        },
        {
                n_product: "panner rose",
                t_product: "flower",
                tag_product: "panner rose flower flowers outdoor",
                price: "100",
                img_product: "image/plants/flowers/paneer_rose.jpg",
        },
        {
                n_product: "Chinese money plant",
                t_product: "plant",
                tag_product: "Chinese money plant plants indoor",
                price: "100",
                img_product: "image/plants/indoor/Chinese_money.jpg",
        },
        {
                n_product: "cast iron plant",
                t_product: "plant",
                tag_product: "Cast iron plant plants indoor",
                price: "100",
                img_product: "image/plants/indoor/Cast_iron.jpg",
        },
        {
                n_product: "banyan tree",
                t_product: "tree",
                tag_product: "banyan tree trees outdoor",
                price: "100",
                img_product: "image/plants/tree/Banyan.jpg",
        },
        {
                n_product: "Coconut tree",
                t_product: "tree",
                tag_product: "Coconut tree trees outdoor",
                price: "100",
                img_product: "image/plants/tree/Coconut.jpg",
        },
        {
                n_product: "Pomegranate tree",
                t_product: "tree",
                tag_product: "Pomegranate tree trees outdoor",
                price: "100",
                img_product: "image/plants/tree/Pomegranate.jpg",
        },
        {
                n_product: "Coconut tree",
                t_product: "tree",
                tag_product: "Coconut tree trees outdoor",
                price: "100",
                img_product: "image/plants/tree/Coconut.jpg",
        },

];

/* product random suffleing */
function shufflearray(ar) {
        for (let i = ar.length - 1; i > 0; i--) {
                let j = Math.floor(Math.random() * (i + 1));
                [ar[i], ar[j]] = [ar[j], ar[i]];
        }
}


/* product page */

shufflearray(products);
for (let i = 0; i < 4; i++) {
        document.getElementById("products-page").innerHTML += `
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

/* pop up */

function openPopup() {
        const price = Number(params.get("price")) || 0;

        const overlay = document.getElementById("overlay");
        overlay.classList.add("active");

        overlay.innerHTML = `
        <div class="popup">
            <div class="close" onclick="closePopup()">x</div>

            <h1 class="title">Order Now</h1>

            <div class="form-grid">
                <label>Name</label>
                <input type="text" placeholder="Your name">

                <label>Phone</label>
                <input type="tel" maxlength="10" placeholder="Phone number">

                <label>Email</label>
                <input type="email" placeholder="Email address">

                <label>Address</label>
                <textarea placeholder="Delivery address"></textarea>
            </div>

            <div class="product">
                <div><strong>Product:</strong> `+ params.get("name") + `</div>
                <div><strong>Type:</strong> `+ params.get("type") + `</div>
                <div><strong>Price:</strong> $`+ params.get("price") + `</div>
                <div><strong>Total:</strong> $<span id="total">`+ params.get("price") + `</span></div>

                <div class="quantity">
                    <label>
                        <input type="radio" name="qty" value="1" checked>
                        <span>1 Item</span>
                    </label>
                    <label>
                        <input type="radio" name="qty" value="2">
                        <span>2 Items</span>
                    </label>
                    <label>
                        <input type="radio" name="qty" value="5">
                        <span>5 Items</span>
                    </label>
                </div>
            </div>

            <button class="buy-now" onclick="closePopup()">Buy Now</button>
        </div>
    `;

        // Update total when quantity changes
        document.querySelectorAll('input[name="qty"]').forEach(radio => {
                radio.addEventListener("change", () => {
                        document.getElementById("total").textContent = price * radio.value + "";
                });
        });
}


function closePopup(e) {
        if (!e || e.target.id === "overlay") {
                document.getElementById("overlay").classList.remove("active");
        }
}

