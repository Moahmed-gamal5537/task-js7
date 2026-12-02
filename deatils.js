const params = new URLSearchParams(window.location.search)
const id = +params.get("id")

const deatilsproduct = document.querySelector(".deatils-product")

const product = products.find(product=>product.id === id)

deatilsproduct.innerHTML = `<div class="overflow-hidden rounded-2xl">
            <img src="${product.image}" alt="" class="object-cover w-full h-full ">
        </div>
        <div>
             <div class="card-deatils mt-5 border-t-2 border-gray-100 px-5 py-1.5 ">
                    <h2 class="mt-1.5 font-semibold text-2xl text-gray-700">${product.title}</h2>
                    <p class="text-gray-400 font-medium">${product.description}</p>
                    <p class="price-content font-bold text-2xl text-gray-700 mb-5">price: <span class="text-green-400" id="price">${product.price}</span></p>
                </div>
        </div>`