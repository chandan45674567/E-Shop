const url = "https://dummyjson.com"

async function getProducts() {
    await fetch (`${url}/products`)
        .then(res => res.json())
        .then(res => {
            console.log(res)
            printData(res?.products)
        }).catch(err => console.error(err.message))
}

getProducts()

let productsBlock = document.getElementById("products")

// print data
function printData(products) {
    products.forEach(item => {
        productsBlock.innerHTML += `<div class="card">
                    <img src="${item?.thumbnail}" alt="no product image" />
                    <div>
                         <h5> ${item?.title} </h5>
                    </div>
        </div>`

    });
}

// get all categories
async function getCategories() {
    await fetch(`${url}/product/categories`)
          .then(out => out.json())
          .then(res => {
            console.log(res)
            printCategories(res)
          }).catch(err => console.error(err.message))
}

getCategories()

let categoriesBlock = document.getElementById("categories")

function printCategories(data) {
    data.forEach(item => {
        categoriesBlock.innerHTML += `<a href="${item?.url}">
                             ${item?.name}
                        </a>`     
    })
}