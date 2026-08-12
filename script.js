/* ==========================================
   CONFIGURAÇÕES
========================================== */

const DELIVERY_FEE = 5;

let cart =
  JSON.parse(
    localStorage.getItem("lanchesGordaoCart")
  ) || [];


/*
  COLOQUE AQUI O WHATSAPP REAL.

  Formato:
  55 + DDD + número

  Exemplo:
  5541999999999
*/

const WHATSAPP_NUMBER = "5541999999999";


/* ==========================================
   FUNÇÕES GERAIS
========================================== */

function money(value) {

  return value.toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL"
    }
  );

}


function saveCart() {

  localStorage.setItem(
    "lanchesGordaoCart",
    JSON.stringify(cart)
  );

}


/* ==========================================
   ADICIONAR AO CARRINHO
========================================== */

function addToCart(
  name,
  price,
  image
) {

  const existingProduct =
    cart.find(
      item => item.name === name
    );


  if (existingProduct) {

    existingProduct.quantity++;

  } else {

    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1
    });

  }


  saveCart();

  updateCart();

  showToast();

}


/* ==========================================
   ATUALIZAR CARRINHO
========================================== */

function updateCart() {

  const cartItems =
    document.getElementById("cartItems");

  const cartCount =
    document.getElementById("cartCount");


  let quantityTotal = 0;


  cart.forEach(item => {

    quantityTotal += item.quantity;

  });


  cartCount.textContent =
    quantityTotal;


  if (cart.length === 0) {

    cartItems.innerHTML = `
      <div class="empty">
        🛒

        <br><br>

        Seu carrinho está vazio.

        <br>

        Adicione um lanche delicioso!
      </div>
    `;

  } else {

    cartItems.innerHTML =
      cart.map(
        (item, index) => `

          <div class="cart-item">

            <img
              src="${item.image}"
              alt="${item.name}"
            >

            <div class="cart-item-info">

              <h4>
                ${item.name}
              </h4>

              <strong>
                ${money(item.price)}
              </strong>

              <div class="quantity">

                <button
                  onclick="changeQuantity(${index}, -1)"
                >
                  −
                </button>

                <span>
                  ${item.quantity}
                </span>

                <button
                  onclick="changeQuantity(${index}, 1)"
                >
                  +
                </button>

                <button
                  class="remove"
                  onclick="removeItem(${index})"
                  title="Remover"
                >
                  🗑️
                </button>

              </div>

            </div>

          </div>

        `
      ).join("");

  }


  updateTotals();

  updateCheckout();

}


/* ==========================================
   ALTERAR QUANTIDADE
========================================== */

function changeQuantity(
  index,
  amount
) {

  cart[index].quantity += amount;


  if (
    cart[index].quantity <= 0
  ) {

    cart.splice(index, 1);

  }


  saveCart();

  updateCart();

}


/* ==========================================
   REMOVER PRODUTO
========================================== */

function removeItem(index) {

  cart.splice(index, 1);

  saveCart();

  updateCart();

}


/* ==========================================
   SUBTOTAL
========================================== */

function getSubtotal() {

  return cart.reduce(
    (
      total,
      item
    ) => {

      return total +
        (
          item.price *
          item.quantity
        );

    },
    0
  );

}


/* ==========================================
   TOTAIS DO CARRINHO
========================================== */

function updateTotals() {

  const subtotal =
    getSubtotal();

  const total =
    subtotal +
    DELIVERY_FEE;


  document.getElementById(
    "cartSubtotal"
  ).textContent =
    money(subtotal);


  document.getElementById(
    "cartTotal"
  ).textContent =
    money(total);

}


/* ==========================================
   CHECKOUT
========================================== */

function updateCheckout() {

  const checkoutItems =
    document.getElementById(
      "checkoutItems"
    );


  if (cart.length === 0) {

    checkoutItems.innerHTML =
      "Nenhum produto adicionado.";

  } else {

    checkoutItems.innerHTML =
      cart.map(
        item => `

          <div
            class="total-line"
          >

            <span>
              ${item.quantity}x
              ${item.name}
            </span>

            <strong>
              ${money(
                item.price *
                item.quantity
              )}
            </strong>

          </div>

        `
      ).join("");

  }


  const subtotal =
    getSubtotal();

  const total =
    subtotal +
    DELIVERY_FEE;


  document.getElementById(
    "checkoutSubtotal"
  ).textContent =
    money(subtotal);


  document.getElementById(
    "checkoutTotal"
  ).textContent =
    money(total);

}


/* ==========================================
   ABRIR CARRINHO
========================================== */

function openCart() {

  document
    .getElementById("cartOverlay")
    .classList.add("active");

}


/* ==========================================
   FECHAR CARRINHO
========================================== */

function closeCart() {

  document
    .getElementById("cartOverlay")
    .classList.remove("active");

}


/* ==========================================
   IR PARA CHECKOUT
========================================== */

function goToCheckout() {

  closeCart();


  document
    .getElementById("checkout")
    .scrollIntoView({
      behavior: "smooth"
    });

}


/* ==========================================
   NOTIFICAÇÃO
========================================== */

function showToast() {

  const toast =
    document.getElementById(
      "toast"
    );


  toast.classList.add("show");


  setTimeout(
    () => {

      toast.classList.remove(
        "show"
      );

    },
    2000
  );

}


/* ==========================================
   PAGAMENTO
========================================== */

function paymentChanged(element) {

  document
    .querySelectorAll(
      ".payment-option"
    )
    .forEach(
      option => {

        option.classList.remove(
          "selected"
        );

      }
    );


  element
    .parentElement
    .classList.add(
      "selected"
    );


  const trocoArea =
    document.getElementById(
      "trocoArea"
    );

  const pixArea =
    document.getElementById(
      "pixArea"
    );


  trocoArea.style.display =
    "none";

  pixArea.style.display =
    "none";


  if (
    element.value ===
    "Dinheiro"
  ) {

    trocoArea.style.display =
      "block";

  }


  if (
    element.value ===
    "Pix"
  ) {

    pixArea.style.display =
      "block";

  }

}


/* ==========================================
   FINALIZAR PEDIDO
========================================== */

function finishOrder() {

  if (cart.length === 0) {

    alert(
      "Seu carrinho está vazio!"
    );

    return;

  }


  const nome =
    document.getElementById(
      "nome"
    ).value.trim();


  const telefone =
    document.getElementById(
      "telefone"
    ).value.trim();


  const endereco =
    document.getElementById(
      "endereco"
    ).value.trim();


  const numero =
    document.getElementById(
      "numero"
    ).value.trim();


  const bairro =
    document.getElementById(
      "bairro"
    ).value.trim();


  const complemento =
    document.getElementById(
      "complemento"
    ).value.trim();


  const observacao =
    document.getElementById(
      "observacao"
    ).value.trim();


  const pagamento =
    document.querySelector(
      'input[name="pagamento"]:checked'
    );


  /* ======================
     VALIDAR DADOS
  ====================== */

  if (
    !nome ||
    !telefone ||
    !endereco ||
    !numero ||
    !bairro
  ) {

    alert(
      "Preencha todos os campos obrigatórios."
    );

    return;

  }


  if (!pagamento) {

    alert(
      "Escolha uma forma de pagamento."
    );

    return;

  }


  /* ======================
     TROCO
  ====================== */

  let troco = "";


  if (
    pagamento.value ===
    "Dinheiro"
  ) {

    troco =
      document.getElementById(
        "troco"
      ).value;


    if (!troco) {

      alert(
        "Informe o valor para o troco."
      );

      return;

    }

  }


  /* ======================
     VALORES
  ====================== */

  const subtotal =
    getSubtotal();


  const total =
    subtotal +
    DELIVERY_FEE;


  /* ======================
     MONTAR PEDIDO
  ====================== */

  let message = "";

  message +=
    "🍔 *NOVO PEDIDO - LANCHES DO GORDÃO*";

  message += "\n\n";


  message +=
    "*CLIENTE*";

  message += "\n";

  message +=
    `Nome: ${nome}`;

  message += "\n";

  message +=
    `Telefone: ${telefone}`;

  message += "\n\n";


  message +=
    "*ENDEREÇO DE ENTREGA*";

  message += "\n";

  message +=
    `${endereco}, nº ${numero}`;

  message += "\n";

  message +=
    `Bairro: ${bairro}`;

  message += "\n";


  if (complemento) {

    message +=
      `Complemento: ${complemento}`;

    message += "\n";

  }


  message += "\n";


  message +=
    "*PEDIDO*";

  message += "\n";


  cart.forEach(
    item => {

      const itemTotal =
        item.price *
        item.quantity;


      message +=
        `${item.quantity}x ${item.name} - ${money(itemTotal)}`;

      message += "\n";

    }
  );


  message += "\n";


  message +=
    `Subtotal: ${money(subtotal)}`;

  message += "\n";


  message +=
    `Entrega: ${money(DELIVERY_FEE)}`;

  message += "\n";


  message +=
    `*TOTAL: ${money(total)}*`;

  message += "\n\n";


  message +=
    `Pagamento: ${pagamento.value}`;

  message += "\n";


  if (
    pagamento.value ===
    "Dinheiro"
  ) {

    message +=
      `Troco para: ${money(Number(troco))}`;

    message += "\n";

  }


  if (
    pagamento.value ===
    "Pix"
  ) {

    message +=
      "Pagamento via Pix";

    message += "\n";

  }


  if (observacao) {

    message += "\n";

    message +=
      `Observação: ${observacao}`;

    message += "\n";

  }


  message += "\n";

  message +=
    "Obrigado por pedir no Lanches do Gordão! 🍔🔥";


  /* ======================
     WHATSAPP
  ====================== */

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


  window.open(
    url,
    "_blank"
  );

}


/* ==========================================
   FECHAR CARRINHO CLICANDO FORA
========================================== */

document
  .getElementById("cartOverlay")
  .addEventListener(
    "click",
    function(event) {

      if (
        event.target === this
      ) {

        closeCart();

      }

    }
  );


/* ==========================================
   INICIALIZAR
========================================== */

updateCart();