const cl = console.log;

const cartForm = document.getElementById('cartForm')
const cartContainer = document.getElementById('cartContainer')
const userIdcontrol = document.getElementById('userId')
const datecontrol = document.getElementById('date')
const productIdcontrol = document.getElementById('productId')
const quantitycontrol = document.getElementById('quantity')
const addcartbtn = document.getElementById('addcartbtn')
const updatecartbtn = document.getElementById('updatecartbtn')
const spinner = document.getElementById('spinner')


const BASE_URL = `https://fakestoreapi.com`
const CART_URL = `https://fakestoreapi.com/carts`

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })

}

function createcarts(arr) {
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `
        <div class="col-md-4 mb-3 mt-5" id="${arr[i].id}">
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">Cart ID : ${arr[i].id}</h5>
                    <p>UserId : ${arr[i].userId}</p>
                    <p>Date : ${arr[i].date}</p>

                    <h6>Products :</h6>
                    ${arr[i].products.map(p => `
                        <p>
                          Product ID : ${p.productId} 
                          | Qty : ${p.quantity}
                        </p>
                    `).join('')}
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">
                        Edit
                    </button>
                    <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">
                        Remove
                    </button>
                </div>

            </div>
        </div>
        `
    }

    cartContainer.innerHTML = result;
}

function fetchcart() {

    spinner.classList.remove('d-none')
    fetch(CART_URL, {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    })
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            createcarts(data)
        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
}


fetchcart()

//create

function oncartsubmit(eve) {
    eve.preventDefault()

    let cart_obj =
    {
        userId: userIdcontrol.value,
        date: datecontrol.value,
        products: [
            {
                productId: productIdcontrol.value,
                quantity: quantitycontrol.value
            }
        ]
    }

    let cart_url = `${CART_URL}`
    spinner.classList.remove('d-none')
    fetch(cart_url, {
        method: 'POST',
        body: JSON.stringify(cart_obj),
        headers: {
            "content-type": "application/json",
            "auth": "Token Form LS"
        }
    })
        .then(res => {

            if (res.ok) {
                cl(res)
                return res.json()
            }
        })
        .then(data => {
            cl(data)
            cartForm.reset()
            let col = document.createElement('div')
            col.className = `col-md-4 mb-3 mt-5`
            col.id = data.id
            col.innerHTML = `
         <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">Cart ID : ${data.id}</h5>
                    <p>UserId : ${data.userId}</p>
                    <p>Date : ${data.date}</p>

                    <h6>Products :</h6>
                    ${data.products.map(p => `
                        <p>
                          Product ID : ${data.products[0].productId} 
                          | Qty : ${data.products[0].quantity}
                        </p>
                    `).join('')}
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">
                        Edit
                    </button>
                    <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">
                        Remove
                    </button>
                </div>

            </div>
        `
            cartContainer.prepend(col)
            snackbar(`The  new cart With Id ${data.id} is Added Succefully !!`, 'success')

        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })

}





function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/carts/${EDIT_ID}`


    let configobj = {
        method: "GET",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    }

    spinner.classList.remove('d-none')
    fetch(EDIT_URL, configobj)
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            userIdcontrol.value = data.userId
            datecontrol.value = data.date
            productIdcontrol.value = data.products[0].productId
            quantitycontrol.value = data.products[0].quantity

            updatecartbtn.classList.remove('d-none')
            addcartbtn.classList.add('d-none')

        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })

}

function onupdatecart() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATE_URL = `${BASE_URL}/carts/${UPDATE_ID}`
    let UPDATED_OBJ = {
        userId: userIdcontrol.value,
        date: datecontrol.value,
        products: [
            {
                productId: productIdcontrol.value,
                quantity: quantitycontrol.value
            }
        ]

    }

    let configobj = {
        method: 'PATCH',
        body: JSON.stringify(UPDATED_OBJ),
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    }

    spinner.classList.remove('d-none')
    fetch(UPDATE_URL, configobj)
        .then(res => {
            if (res.ok) {
                return res.json()
            }
        })
        .then(data => {
            cartForm.reset()

            let col = document.getElementById(UPDATE_ID)
            col.innerHTML = `
            <div class="card h-100">

                <div class="card-body">
                    <h5 class="card-title">Cart ID : ${UPDATE_ID}</h5>
                    <p>UserId : ${UPDATED_OBJ.userId}</p>
                    <p>Date : ${UPDATED_OBJ.date}</p>

                    <h6>Products :</h6>
                    ${UPDATED_OBJ.products.map(p => `
                        <p>
                          Product ID : ${UPDATED_OBJ.products[0].productId} 
                          | Qty : ${UPDATED_OBJ.products[0].quantity}
                        </p>
                    `).join('')}
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">
                        Edit
                    </button>
                    <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">
                        Remove
                    </button>
                </div>
                </div>`

            updatecartbtn.classList.add('d-none')
            addcartbtn.classList.remove('d-none')

            spinner.classList.add('d-none')
            snackbar(`The New carts With id ${UPDATE_ID} is Updated Successfully !!!`, 'success')

        })
        .catch(err => {
            cl(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')

        })


}



function onRemove(ele) {
    let REMOVE_ID = ele.closest('.col-md-4').id
    let REMOVE_URL = `${BASE_URL}/carts/${REMOVE_ID}`

    let configobj = {
        method: "DELETE",
        body: null,
        headers: {
            "content-type": "application/json",
            "auth": "Token Form LS"
        }
    }

    Swal.fire({
        title: "Do you want to remove this ?",
        showCancelButton: true,
        confirmButtonText: "REMOVE",
    }).then((result) => {
        if (result.isConfirmed) {
            spinner.classList.remove('d-none')

            fetch(REMOVE_URL, configobj)
                .then(res => {
                    if (res.ok) {
                        return res.json()
                    }
                })
                .then(() => {
                    ele.closest('.col-md-4').remove()
                    snackbar(`the todo with id ${REMOVE_ID}is removed successfully !!!`, 'success')

                })
                .catch(err => {
                    cl(err)
                })
                .finally(() => {
                    spinner.classList.add('d-none')

                })

        }


    });

}



cartForm.addEventListener('submit', oncartsubmit)
updatecartbtn.addEventListener('click', onupdatecart)