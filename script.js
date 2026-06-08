let cart =
JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(nama,harga){

    cart.push({
        nama:nama,
        harga:harga
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Produk berhasil ditambahkan ke keranjang");
}

function showCart(){

    let data =
    JSON.parse(localStorage.getItem("cart")) || [];

    let html = "";
    let total = 0;

    data.forEach((item,index)=>{

        html += `
        <div class="produk">
            <p>${item.nama}</p>
            <p>Rp ${item.harga}</p>
        </div>
        `;

        total += item.harga;

    });

    document.getElementById("cartItems").innerHTML = html;
    document.getElementById("total").innerHTML =
    "Total Belanja : Rp " + total.toLocaleString("id-ID");
}

function checkout(){

    let nama =
    document.getElementById("nama").value;

    let alamat =
    document.getElementById("alamat").value;

    let metode =
    document.getElementById("metode").value;

    if(nama=="" || alamat==""){
        alert("Lengkapi data terlebih dahulu");
        return;
    }

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item=>{
        total += item.harga;
    });

    let history =
    JSON.parse(localStorage.getItem("history")) || [];

    let nomorPesanan =
    "ORD" + Date.now();

    history.push({

        nomor:nomorPesanan,
        nama:nama,
        alamat:alamat,
        metode:metode,
        produk:cart,
        total:total,
        tanggal:new Date().toLocaleString(),
        status:"Selesai"

    });

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    localStorage.removeItem("cart");

    alert("Pembayaran Berhasil");

    window.location.href =
    "history.html";
}

function showHistory(){

    let history =
    JSON.parse(localStorage.getItem("history")) || [];

    let html = "";

    history.forEach(order=>{

        html += `

        <div class="produk">

            <h3>${order.nomor}</h3>

            <p>
            <b>Tanggal:</b><br>
            ${order.tanggal}
            </p>

            <p>
            <b>Nama:</b><br>
            ${order.nama}
            </p>

            <p>
            <b>Total:</b><br>
            Rp ${order.total.toLocaleString("id-ID")}
            </p>

            <p>
            <b>Status:</b><br>
            ${order.status}
            </p>

        </div>

        `;
    });

    document.getElementById("historyList").innerHTML =
    html;
}