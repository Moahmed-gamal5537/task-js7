const products = [
  {
    id: 1,
    title: "iPhone 17",
    price: 30000,
    image: "assets/iphone.png",
    description: "Apple iPhone"
  },
  {
    id: 2,
    title: "Samsung S25",
    price: 25000,
    image: "assets/samsung.png",
    description: "Samsung Galaxy"
  },
  {
    id: 3,
    title: "MacBook",
    price: 50000,
    image: "assets/macbook.png",
    description: "Apple MacBook"
  }
];

const cardsContainer = document.querySelector(".cards-container")


products.forEach(products=>{
    cardsContainer.innerHTML += `<div class="card border border-black/10 shadow-2xs rounded-2xl">
                <div class="image-card rounded-2xl overflow-hidden ">
                <a href="product-details.html?id=${products.id}"><img src="${products.image}" alt="" class="object-contain w-full h-full"></a>
                </div>
                <div class="card-contant mt-5 border-t-2 border-gray-100 px-5 py-1.5">
                    <h2 class="mt-1.5 font-semibold text-2xl text-gray-700">${products.title}</h2>
                    <p class="text-gray-400 font-medium">${products.description}</p>
                    <p class="price-content font-bold text-2xl text-gray-700 mb-5">price: <span class="text-green-400" id="price">${products.price}</span></p>
                    </div>
                    
            </div>`
})


