// MA'LUMOTLAR
let cart = [];
let total = 0;

// 1. SAVATGA QO'SHISH
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCartUI();
    showToast();
}

// 2. SAVAT UI YANGILASH
function updateCartUI() {
    // Soni (Desktop Header, Mobil Navigatsiya va Sidebar uchun yangilandi)
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('mobile-cart-count').innerText = cart.length;
    document.getElementById('sidebar-count').innerText = cart.length;
    
    // Narx
    document.getElementById('total-price').innerText = total.toLocaleString() + " so'm";
    
    // Ro'yxat
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    
    if(cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Savatchangiz bo'sh</p>
            </div>`;
    } else {
        cart.forEach((item, index) => {
            container.innerHTML += `
                <div class="cart-item-row">
                    <div>
                        <b>${item.name}</b><br>
                        <small style="color:#888">1 dona</small>
                    </div>
                    <div>
                        <b>${item.price.toLocaleString()} so'm</b>
                    </div>
                </div>
            `;
        });
    }
}

// 3. SIDEBARNI OCHISH/YOPISH
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

// 4. QIDIRUV TIZIMI (REAL VAQTDA)
function searchProduct() {
    let input = document.getElementById('search-input').value.toLowerCase();
    let cards = document.getElementsByClassName('card');

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].getElementsByClassName('product-title')[0].innerText.toLowerCase();
        if (title.includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// 5. KATEGORIYA BO'YICHA FILTRLASH
function filterCategory(category) {
    let cards = document.getElementsByClassName('card');
    let buttons = document.getElementsByClassName('cat-item');

    // Tugma rangini o'zgartirish
    for(let btn of buttons) {
        btn.classList.remove('active');
    }
    // Faol tugmani belgilash
    for(let btn of buttons) {
        let btnText = btn.innerText.toLowerCase();
        if ((category === 'fresh' && btnText.includes('yangi')) || 
            (category === 'canned' && btnText.includes('tuzla')) ||
            (category === 'seeds' && btnText.includes('urug')) ||
            (category === 'sauce' && btnText.includes('sous')) ||
            (category === 'all' && btnText.includes('barcha'))
            ) {
            btn.classList.add('active');
        }
    }

    // Kartalarni saralash
    for (let i = 0; i < cards.length; i++) {
        let cat = cards[i].getAttribute('data-category');
        if (category === 'all' || cat === category) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// 6. BUYURTMA BERISH
function checkout() {
    if (cart.length === 0) {
        alert("Savat bo'shku! 🍅");
    } else {
        alert("Buyurtma rasmiylashtirildi! \nJami: " + total.toLocaleString() + " so'm");
        cart = [];
        total = 0;
        updateCartUI();
        toggleCart();
    }
}

// 7. TOAST XABAR
function showToast() {
    const x = document.getElementById("toast");
    x.className = "show";
    setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}

// Sayt yuklanganda barchasi faol bo'lsin
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI(); 
});