//====================
//PANIER D'ACHAT - JS DOM Events
//====================

const car = document.getElementById('cart');
const carTotalEl = document.getElementById(cart-total');

// Formate un nombre en "15 000 CFA"
function   formatPrice(nombre) {
  return nombre.toLocaleString('fr-FR') + ' CFA;
}

// Recalcule et affiche le total du panier 
function updateCarTotal() {
  const items = cart.querySelectorAll('cart-item');
  let total = 0;

items.forEach((item) => { 
    const prixUnitaire = Number(item.dataset.price);
    const quantite = Number(item.querySelectorAll('.quantity').textContent);
    total += prixUnitaire * quantite;
});

carTotalEl.textContent = formatPrice(total);
}

// Met a jour le sous-totalaffiche sur UN article
function updateItemTotal(item) {
   const prixUnitaire = Number(item.dataset.price);
   const quantite = Number(item.querySelector('.quantity');
   
}
    
