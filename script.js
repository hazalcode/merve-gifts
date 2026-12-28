const sepet = [];

document.querySelectorAll(".sepete-ekle").forEach((buton) => {
  buton.addEventListener("click", () => {
    const urun = buton.closest(".urun");

    const bulunan = sepet.find(
      (item) => item.ad === urun.dataset.urun
    );

    if (bulunan) {
      bulunan.adet++;
    } else {
      sepet.push({
        ad: urun.dataset.urun,
        fiyat: Number(urun.dataset.fiyat),
        adet: 1
      });
    }

    sepetiGoster();
  });
});

function sepetiGoster() {
  const liste = document.getElementById("sepet-listesi");
  const toplamAlani = document.getElementById("toplam");

  if (sepet.length === 0) {
    liste.innerHTML = "<p>Sepetiniz boş.</p>";
    toplamAlani.textContent = "0";
    return;
  }

  liste.innerHTML = sepet.map((urun, index) => `
    <div class="sepet-urun">
      <strong>${urun.ad}</strong>
      <span>${urun.fiyat} TL x ${urun.adet}</span>
      <button onclick="adetAzalt(${index})">−</button>
      <button onclick="adetArtir(${index})">+</button>
      <button onclick="urunuSil(${index})">Sil</button>
    </div>
  `).join("");

  const toplam = sepet.reduce(
    (sonuc, urun) => sonuc + urun.fiyat * urun.adet,
    0
  );

  toplamAlani.textContent = toplam;
}

function adetArtir(index) {
  sepet[index].adet++;
  sepetiGoster();
}

function adetAzalt(index) {
  if (sepet[index].adet > 1) {
    sepet[index].adet--;
  } else {
    sepet.splice(index, 1);
  }

  sepetiGoster();
}

function urunuSil(index) {
  sepet.splice(index, 1);
  sepetiGoster();
}
document.querySelectorAll(".kategori-butonu").forEach((buton) => {
  buton.addEventListener("click", () => {
    const secilenKategori = buton.dataset.kategori;

    document.querySelectorAll(".urun").forEach((urun) => {
      if (urun.dataset.kategori === secilenKategori) {
        urun.style.display = "block";
      } else {
        urun.style.display = "none";
      }
    });

    document.getElementById("urunler").scrollIntoView({
      behavior: "smooth"
    });
  });
});

const tumUrunlerButonu = document.querySelector(".tum-urunler");

if (tumUrunlerButonu) {
  tumUrunlerButonu.addEventListener("click", () => {
    document.querySelectorAll(".urun").forEach((urun) => {
      urun.style.display = "block";
    });

    document.getElementById("urunler").scrollIntoView({
      behavior: "smooth"
    });
  });
}
