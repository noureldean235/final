document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      const validEmail = "user@example.com";
      const validPassword = "123456";

      if (email === validEmail && password === validPassword) {
        localStorage.setItem("loggedIn", true);

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          timer: 1500,
          showConfirmButton: false
        }).then(() => {
          window.location.href = "home.html";
        });

      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: "Invalid email or password"
        });
      }
    });
  }
});
//-----------------------------------------
if (document.querySelector('.swiper')) {
    const swiper = new Swiper(".mySwiper", {
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        slidesPerView: 1,
        spaceBetween: 20,
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
}

//-----------------------------------------

let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 499,
    image: "images/download.jpg"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 950,
    image: "images/download (1).jpg"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 350,
    image: "images/Bluetooth Speaker.jpg"
  }
];


function renderProducts() {
  const container = document.getElementById("productsContainer");
  if (!container) return;

  container.innerHTML = "";
  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";

    card.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 250px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">Price: EGP ${product.price}</p>
          <div class="mt-auto d-flex gap-2">
            <button class="btn btn-success w-100">Add to Cart</button>
            <button class="btn btn-danger w-100" onclick="removeProduct(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}


function removeProduct(index) {
  Swal.fire({
    title: 'Are you sure?',
    text: "This product will be removed.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      renderProducts();
      Swal.fire('Deleted!', 'Product has been removed.', 'success');
    }
  });
}


if (document.getElementById("productsContainer")) {
  renderProducts();
}
//-----------------------------------------

const productForm = document.getElementById("productForm");
if (productForm) {
  productForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const image = document.getElementById("productImage").value.trim();

    if (!name || !price || !image) {
      Swal.fire("Error", "Please fill in all fields", "error");
      return;
    }

   
    const newProduct = {
      name,
      price,
      image
    };

   
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    Swal.fire("Success", "Product added successfully", "success").then(() => {
    
      window.location.href = "products.html";
    });
  });
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("loggedIn");
        Swal.fire("Logged Out", "You have been logged out.", "success").then(() => {
          window.location.href = "index.html";
        });
      }
    });
  });
}
