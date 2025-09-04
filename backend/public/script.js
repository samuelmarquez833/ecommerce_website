


/*-------------------------------------- REGISTER*/

const registerForm = document.getElementById('auth-register-form');
if (registerForm) {

const sectionError = document.querySelector('.auth-errors'); // o usa '#id' si tiene id

registerForm.addEventListener('submit', e => {
  e.preventDefault();      // ← Aquí evitas la recarga

  const alias = document.querySelector('#register-username').value;
  const password = document.querySelector('#register-password').value;

  fetch('http://localhost:3000/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ alias, password })
  })
  .then(response => {
    // Parseamos siempre el JSON y manejamos dentro de este then
    return response.json().then(data => {
      if (response.ok) {
        localStorage.setItem('userName', alias); // Guarda el alias
        console.log(`✅ Registro exitoso (${response.status}):`, data.mensaje);
        registerForm.reset();
        sectionError.classList.remove('visible');
        window.location.href = '/product/products';

      } else {
        console.error(`❌ Error ${response.status}:`, data.error);
        sectionError.classList.add('visible');
      }
      return data; // por si quieres encadenar otro then
    });
  })
  .catch(err => {
    console.log('Fallo en la red');
    console.error('⚠️ Fallo de red u otro:', err);
  });
  });
}


/*-------------------------------------- LOG IN*/

const loginForm = document.getElementById('auth-login-form');
if (loginForm) {
  const sectionError = document.querySelector('.auth-errors'); // o usa '#id' si tiene id


loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const alias = document.querySelector('#login-username').value;
  userName = alias;
  const password = document.querySelector('#login-password').value;


  const res = await fetch("/auth/csrf-token");
  const { csrfToken } = await res.json();

  fetch('http://localhost:3000/auth/login', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      "CSRF-Token": csrfToken 
     },
    body: JSON.stringify({ alias, password })
  })
    .then(response => {
      return response.json().then(data => {
        if (response.ok) {
          localStorage.setItem('userName', alias); // Guarda el alias
          console.log(`✅ Registro exitoso (${response.status}):`, data.mensaje);
          loginForm.reset();
          sectionError.classList.remove('visible');
          window.location.href = '/product/products';
        } else {
          console.error(`❌ Error ${response.status}:`, data.error, data);
          sectionError.classList.add('visible');
        }
        return data;
      });
    })
    .catch(err => {
      console.log('Fallo en la red');
      console.error('⚠️ Fallo de red u otro:', err);
    });
});
}










































document.addEventListener('DOMContentLoaded', () => {


const currentPage = window.location.pathname.split('/').filter(Boolean).pop();


  if (currentPage.endsWith('products')) {
    
    console.log('hola')
    
    fetch('http://localhost:3000/product/api/products', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(data => {
        const father = document.querySelector('.products-main');
        const sellingButton = document.querySelector('#navbar-sell-btn');

        if (!father || !sellingButton) return;

        let nombre = '';
        data.forEach(element => {
          const newDiv = document.createElement("div");
          newDiv.classList.add("products_product");

          newDiv.dataset.nombre = element.title;

          newDiv.innerHTML = `<p>${element.title}</p><p>${element.price}</p>`;     
          father.appendChild(newDiv);
        });


        const profile_button = document.querySelector('#profile-shyt');
        profile_button.addEventListener('click', () => {
          window.location.href = `/user/panelPage`;
        });

        sellingButton.addEventListener('click', () => {
          window.location.href = '/product/venderPage';
        });

        const help_button = document.querySelector('#help-button')
        help_button.addEventListener('click', () => {
          alert('esta funcion no nos importa de momento');
        });











        const end_sesion = document.querySelector('#end-sesion');
        end_sesion.addEventListener('click', () => {
          
        fetch('http://localhost:3000/auth/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
        .then(res => {
          console.log(res);
          window.location.href = '/auth/login';
        })
        .catch(err => {
          console.log(err)
          ;
        })

        });







        const products = document.querySelectorAll('.products_product');
        products.forEach(product =>{
          product.addEventListener('click', () => {
            const producto = encodeURIComponent(product.dataset.nombre);
            localStorage.setItem('productToBehold', producto);
            window.location.href = '/product/closerLook';
              //window.location.href = `product.html?product=${producto}`;
          });
        });



        const sellingsButton = document.querySelector('#sellings-panel');
        sellingsButton.addEventListener('click', (e) => {
          window.location.href = `/user/sellingsPage`
        })



      })
      .catch(err => {
        console.log('Fallo en la red');
        console.error('⚠️ Fallo de red u otro:', err);
      });

  } 
  else if (currentPage.endsWith('closerLook')){
    //const params = new URLSearchParams(window.location.search);
    const product = localStorage.getItem('productToBehold');


    if (!product) {
      console.error('No se especificó el producto');
      return;
    }

    fetch(`http://localhost:3000/product/specific/${product}`, {
      method: 'GET',
      headers: {'Content-Type': 'application/json'}
    })
    .then(res => res.json())
    .then(data => {
      const producto = data.producto[0].title;
      const price = data.producto[0].price;
      const descripcion = data.producto[0].description;
      const vendedor_alias = data.seller_alias[0].alias;


      localStorage.setItem('producto', producto); 
      localStorage.setItem('price', price); 
      localStorage.setItem('vendedor_alias', vendedor_alias); 
      

      const elProductTitle = document.querySelector('.product-name');
      const elProductPrice = document.querySelector('.price');
      const elProductDescription = document.querySelector('.description');
      const elSellerAlias = document.querySelector('.user-name');

      elProductTitle.textContent = producto;
      elProductPrice.textContent = `$${price}`;
      elProductDescription.textContent = `Descripcion: ${descripcion}`;
      elSellerAlias.textContent = `Publicado por: ${vendedor_alias}`;

      const buyer_alias = localStorage.getItem('userName');


      const buyButton = document.querySelector('.comprar');
      buyButton.addEventListener('click', () => {
        window.location.href = '/product/purchase';
      });
    
    
    const cart_button = document.querySelector('.cart_button');
    cart_button.addEventListener('click', () => {
      fetch('http://localhost:3000/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ buyer_alias, producto })
      })
      .then(res => res.json())
      .then(data => {
        console.log(data);
      })
      .catch(e => {
        console.log(e);
      })

    });    

    })
    .catch(e => {
      console.log('Error:', e);
    })

  } 
  else if (currentPage.endsWith('venderPage')){


  const productPostForm = document.getElementById('sell-product-form');
  if (productPostForm) {

  const sectionError = document.querySelector('.auth-errors'); // o usa '#id' si tiene id

  productPostForm.addEventListener('submit', e => {
  e.preventDefault();      

  const title = document.querySelector('#product-name').value;
  const price = document.querySelector('#product-price').value;
  const description = document.querySelector('#product-description').value;

  fetch('http://localhost:3000/product/vender', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title, price, description })
  }).then(res =>{
    if(!res.ok){
      return res.json().then(data =>{
          sectionError.classList.add('visible');
          console.log(data);
      })
    }
    return res.json();
  }).then(data =>{

    productPostForm.reset();
    sectionError.classList.remove('visible');

    console.log(data.mensaje);

  }).catch(err =>{
    console.error(err);
 
  });
  });
  }
  } 
  else if (currentPage.endsWith('purchase')){

    const producto = localStorage.getItem('producto'); 
    const price = localStorage.getItem('price'); 
    const vendedor_alias = localStorage.getItem('vendedor_alias');


    const name = document.querySelector('.nombre');
    const precio = document.querySelector('.precio');


    name.textContent = producto;
    precio.textContent = `$${price}`;


    const botonComprar = document.querySelector('.comprar');
    botonComprar.addEventListener('click', () => {
      fetch('http://localhost:3000/purchase/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({vendedor_alias, producto, price})
      })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        alert('compra registrada con exito');
        
      })
      .catch(e => {
        console.log(e);
      })
    })
    
    
    

  }
  else if (currentPage.endsWith('panelPage')) {
  


  console.log('llegamos aqui');

  fetch(`http://localhost:3000/user/info/userPanel`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  })
    .then(res => res.json())
    .then(data => {
      // ====== Renderizar carrito ======
      const carritoContainer = document.querySelector('.products');
      carritoContainer.innerHTML = ''; // Limpiar

      if (Array.isArray(data.saved_products)) {
        data.saved_products.forEach(prod => {
          const prodDiv = document.createElement('div');
          prodDiv.classList.add('carrito-item');
          prodDiv.textContent = `Producto: ${prod.product_id} | Cantidad: ${prod.quantity}`;
          carritoContainer.appendChild(prodDiv);
        });
      } else {
        carritoContainer.textContent = data.saved_products; // Mensaje del backend
      }

      // ====== Renderizar transacciones ======
      const transContainer = document.querySelector('.transactions-container');
      transContainer.innerHTML = '';

      if (Array.isArray(data.transactions)) {
        data.transactions.forEach(tx => {
          const txDiv = document.createElement('div');
          txDiv.classList.add('transaction');

          const productDiv = document.createElement('div');
          productDiv.classList.add('transaction-product');
          productDiv.textContent = `Producto: ${tx.product_id}`;

          const sellerDiv = document.createElement('div');
          sellerDiv.classList.add('transaction-seller');
          sellerDiv.textContent = `Vendedor: ${tx.seller_id}`;

          const priceDiv = document.createElement('div');
          priceDiv.classList.add('transaction-price');
          priceDiv.textContent = `Precio: $${tx.precio}`;

          const dateDiv = document.createElement('div');
          dateDiv.classList.add('transaction-date');
          const date = new Date(tx.transaction_date);
          dateDiv.textContent = `Fecha: ${date.toLocaleString()}`;

          txDiv.appendChild(productDiv);
          txDiv.appendChild(sellerDiv);
          txDiv.appendChild(priceDiv);
          txDiv.appendChild(dateDiv);

          transContainer.appendChild(txDiv);
        });
      } else {
        transContainer.textContent = data.transactions; // Mensaje del backend
      }
    })
    .catch(e => {
      console.error(e);
    });


    
    const passwordChangeButton = document.querySelector('.change_password');
    const passwordInput = document.querySelector('.password_input');


    passwordChangeButton.addEventListener('click', (e) => {   

      const nuevaPassword = passwordInput.value;
      fetch(`http://localhost:3000/user/changePassWord`, {
          method: "PUT", // O PATCH si solo actualizas una parte
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify ({userAlias, nuevaPassword })
      })
      .then(res => res.json())
      .then(data => {
          console.log("Respuesta del servidor:", data);
          passwordInput.value = '';
      })
      .catch(err => console.error("Error:", err));
    });


















    const userNameChangeButton = document.querySelector('.change_user_name');
    const userNameInput = document.querySelector('.userName_input');

    userNameChangeButton.addEventListener('click', (e) => {

      const newUserName = userNameInput.value;
      localStorage.setItem('userName', newUserName);
      fetch(`http://localhost:3000/user/changeUserName`, {
          method: "PUT", // O PATCH si solo actualizas una parte
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify ({newUserName})
      })
      .then(res => res.json())
      .then(data => {
          console.log("Respuesta del servidor:", data);
          userNameInput.value = '';
      })
      .catch(err => console.error("Error:", err));





    });





  }
  else if (currentPage.endsWith('sellingsPage')) {

      fetch(`http://localhost:3000/user/info/sellingsPanel`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
      })
      .then(res => res.json())
      .then(data => {

          console.log(data);

          const main = document.querySelector("main");

          // Si no hay ventas
          if (typeof data.transactions === "string") {
              main.innerHTML = `<p>${data.transactions}</p>`;
              return;
          }

          // Crear contenedor
          const table = document.createElement("div");
          table.classList.add("sales-table");

          // Encabezado
          const headerRow = document.createElement("div");
          headerRow.classList.add("row", "header");
          headerRow.innerHTML = `
              <div>Fecha</div>
              <div>Comprador</div>
              <div>Producto</div>
              <div>Precio</div>
          `;
          table.appendChild(headerRow);

          // Filas de ventas
          data.transactions.forEach(t => {
              const row = document.createElement("div");
              row.classList.add("row");

              const fecha = new Date(t.transaction_date).toLocaleString();

              row.innerHTML = `
                  <div>${fecha}</div>
                  <div>${t.buyer_id}</div>
                  <div>${t.product_id}</div>
                  <div>$${parseFloat(t.precio).toFixed(2)}</div>
              `;
              table.appendChild(row);
          });

          main.appendChild(table);
      })
      .catch(e => {
          console.log(e);
          document.querySelector("main").innerHTML = `<p style="color:red;">Error cargando ventas</p>`;
      });
  }






});















