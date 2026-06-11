// DATABASE ASSET (Ditambah data isMine dan workspace)
const assetsData = [
  {
    id: 1,
    title: "Dark Mode App Dashboard",
    cat: "ui",
    workspace: "ecommerce",
    isMine: true,
    size: "12.4 MB",
    res: "3840 x 2160",
    url: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Abstract Liquid Sphere",
    cat: "3d",
    workspace: "corporate",
    isMine: false,
    size: "45.1 MB",
    res: "4000 x 4000",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Fintech UI Wireframes",
    cat: "ui",
    workspace: "none",
    isMine: false,
    size: "8.2 MB",
    res: "2560 x 1440",
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Neon Typography Vector",
    cat: "vector",
    workspace: "corporate",
    isMine: true,
    size: "5.5 MB",
    res: "1920 x 1080",
    url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Geometric Shape Render",
    cat: "3d",
    workspace: "none",
    isMine: false,
    size: "32.0 MB",
    res: "3000 x 3000",
    url: "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    title: "E-Commerce Mobile Kit",
    cat: "ui",
    workspace: "ecommerce",
    isMine: true,
    size: "18.9 MB",
    res: "1080 x 1920",
    url: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    title: "Minimalist Wave Vector",
    cat: "vector",
    workspace: "corporate",
    isMine: false,
    size: "3.1 MB",
    res: "4K Ultra",
    url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    title: "Cyberpunk Game Env",
    cat: "3d",
    workspace: "horror",
    isMine: true,
    size: "120.5 MB",
    res: "5120 x 2880",
    url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    title: "SaaS Landing Page UI",
    cat: "ui",
    workspace: "none",
    isMine: false,
    size: "15.2 MB",
    res: "3840 x 2160",
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    title: "Holographic Gradient",
    cat: "vector",
    workspace: "none",
    isMine: false,
    size: "7.8 MB",
    res: "3000 x 2000",
    url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    title: "Glassmorphism Render",
    cat: "3d",
    workspace: "none",
    isMine: false,
    size: "22.4 MB",
    res: "4000 x 3000",
    url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    title: "Smart Home App Design",
    cat: "ui",
    workspace: "none",
    isMine: true,
    size: "9.5 MB",
    res: "1440 x 3200",
    url: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    title: "Polygon Landscape",
    cat: "vector",
    workspace: "horror",
    isMine: true,
    size: "4.2 MB",
    res: "1920 x 1080",
    url: "https://images.unsplash.com/photo-1614850715649-1d0106293cb1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    title: "Metallic Orb 3D",
    cat: "3d",
    workspace: "none",
    isMine: false,
    size: "38.0 MB",
    res: "4000 x 4000",
    url: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    title: "Social Media Kit",
    cat: "ui",
    workspace: "ecommerce",
    isMine: true,
    size: "11.1 MB",
    res: "2560 x 1440",
    url: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 16,
    title: "Vaporwave Grid Vector",
    cat: "vector",
    workspace: "none",
    isMine: false,
    size: "6.7 MB",
    res: "3840 x 2160",
    url: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 17,
    title: "Sci-Fi Corridor Render",
    cat: "3d",
    workspace: "horror",
    isMine: false,
    size: "85.2 MB",
    res: "5120 x 2880",
    url: "https://images.unsplash.com/photo-1633436374961-09b92742047b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 18,
    title: "Crypto Wallet UI",
    cat: "ui",
    workspace: "none",
    isMine: false,
    size: "14.0 MB",
    res: "3840 x 2160",
    url: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80",
  },
];

// STATE MANAGEMENT
let currentFilter = "all"; // Untuk pill button
let searchQuery = "";
let currentSidebarView = "discover"; // discover, myassets, favorites, ecommerce, horror, corporate
let favoriteItems = new Set([2, 5, 12]); // Contoh favorit awal

// DOM Elements
const galleryGrid = document.getElementById("gallery-grid");
const filterPills = document.querySelectorAll(".pill");
const searchInput = document.getElementById("search-input");
const pageTitle = document.getElementById("page-title");
const allNavItems = document.querySelectorAll(".nav-item");

const lightbox = document.getElementById("lightbox");
const closeBtn = document.getElementById("close-btn");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lb-title");
const lbCat = document.getElementById("lb-cat");
const lbRes = document.getElementById("lb-res");
const lbSize = document.getElementById("lb-size");
const downloadBtn = document.getElementById("download-btn");
const lbFavBtn = document.getElementById("lb-fav-btn");

let currentActiveAsset = null;

// 1. RENDER GALLERY LOGIC
function renderGallery() {
  galleryGrid.innerHTML = "";

  // Gabungkan filter Pencarian, Kategori (Pills), dan Navigasi Sidebar
  let filteredAssets = assetsData.filter((asset) => {
    const matchCategory =
      currentFilter === "all" || asset.cat === currentFilter;
    const matchSearch =
      asset.title.toLowerCase().includes(searchQuery) ||
      asset.cat.toLowerCase().includes(searchQuery);

    let matchSidebar = true;
    if (currentSidebarView === "favorites")
      matchSidebar = favoriteItems.has(asset.id);
    else if (currentSidebarView === "myassets")
      matchSidebar = asset.isMine === true;
    else if (currentSidebarView === "ecommerce")
      matchSidebar = asset.workspace === "ecommerce";
    else if (currentSidebarView === "horror")
      matchSidebar = asset.workspace === "horror";
    else if (currentSidebarView === "corporate")
      matchSidebar = asset.workspace === "corporate";
    // jika 'discover', matchSidebar selalu true (tampilkan semua)

    return matchCategory && matchSearch && matchSidebar;
  });

  if (filteredAssets.length === 0) {
    galleryGrid.innerHTML = `<div class="empty-state"><h3>No assets found.</h3><p>Coba sesuaikan pencarian atau pindah ke menu lain.</p></div>`;
    return;
  }

  filteredAssets.forEach((asset) => {
    const catLabel =
      asset.cat === "ui"
        ? "UI/UX Kit"
        : asset.cat === "3d"
          ? "3D Render"
          : "Vector Art";
    const isFav = favoriteItems.has(asset.id);

    const card = document.createElement("div");
    card.className = "asset-card";
    card.innerHTML = `
            <img src="${asset.url}" alt="${asset.title}">
            <div class="asset-overlay">
                <div class="overlay-top">
                    <button class="heart-btn ${isFav ? "favorited" : ""}" data-id="${asset.id}">
                        <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
                    </button>
                </div>
                <div class="overlay-bottom">
                    <h3>${asset.title}</h3>
                    <span>${catLabel}</span>
                </div>
            </div>
        `;

    card.addEventListener("click", () => openLightbox(asset, catLabel));

    const heartBtn = card.querySelector(".heart-btn");
    heartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(asset.id, heartBtn);
    });

    galleryGrid.appendChild(card);
  });
}

// 2. TOGGLE FAVORITE
function toggleFavorite(id, btnElement) {
  if (favoriteItems.has(id)) {
    favoriteItems.delete(id);
    if (btnElement) {
      btnElement.classList.remove("favorited");
      btnElement.innerHTML = '<i class="fa-regular fa-heart"></i>';
    }
    if (currentSidebarView === "favorites") renderGallery(); // Hapus langsung dari view jika di menu Favorites
  } else {
    favoriteItems.add(id);
    if (btnElement) {
      btnElement.classList.add("favorited");
      btnElement.innerHTML = '<i class="fa-solid fa-heart"></i>';
    }
  }
}

// 3. SEARCH & PILL FILTERS
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderGallery();
});

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentFilter = pill.getAttribute("data-filter");
    renderGallery();
  });
});

// 4. SIDEBAR NAVIGATION LOGIC (Dinamic untuk semua menu)
allNavItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();

    // Hapus kelas active dari semua item, tambahkan ke yang di-klik
    allNavItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");

    // Tentukan view berdasarkan ID atau Data Atribut
    if (item.id === "nav-discover") {
      currentSidebarView = "discover";
      pageTitle.innerText = "Asset Library";
    } else if (item.id === "nav-myassets") {
      currentSidebarView = "myassets";
      pageTitle.innerText = "My Uploaded Assets";
    } else if (item.id === "nav-favorites") {
      currentSidebarView = "favorites";
      pageTitle.innerText = "My Favorites";
    } else if (item.hasAttribute("data-workspace")) {
      currentSidebarView = item.getAttribute("data-workspace");
      pageTitle.innerText = item.innerText.trim() + " Workspace";
    }

    renderGallery();
  });
});

// 5. LIGHTBOX & DOWNLOAD
function openLightbox(asset, catLabel) {
  currentActiveAsset = asset;
  lbImg.src = asset.url;
  lbTitle.innerText = asset.title;
  lbCat.innerText = catLabel;
  lbRes.innerText = asset.res;
  lbSize.innerText = asset.size;

  if (favoriteItems.has(asset.id)) {
    lbFavBtn.classList.add("active-fav");
    lbFavBtn.innerHTML = '<i class="fa-solid fa-heart"></i> Favorited';
  } else {
    lbFavBtn.classList.remove("active-fav");
    lbFavBtn.innerHTML = '<i class="fa-regular fa-heart"></i> Add to Favorites';
  }

  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
  currentActiveAsset = null;
}

closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

lbFavBtn.addEventListener("click", () => {
  if (!currentActiveAsset) return;
  toggleFavorite(currentActiveAsset.id);

  if (favoriteItems.has(currentActiveAsset.id)) {
    lbFavBtn.classList.add("active-fav");
    lbFavBtn.innerHTML = '<i class="fa-solid fa-heart"></i> Favorited';
  } else {
    lbFavBtn.classList.remove("active-fav");
    lbFavBtn.innerHTML = '<i class="fa-regular fa-heart"></i> Add to Favorites';
  }
  renderGallery();
});

downloadBtn.addEventListener("click", async () => {
  if (!currentActiveAsset) return;

  const originalText = downloadBtn.innerHTML;
  downloadBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Downloading...';
  downloadBtn.style.opacity = "0.7";
  downloadBtn.style.pointerEvents = "none";

  try {
    const response = await fetch(currentActiveAsset.url);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = objectUrl;
    const filename =
      currentActiveAsset.title.replace(/\s+/g, "-").toLowerCase() + ".jpg";
    a.download = filename;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    console.error("Download failed", error);
    window.open(currentActiveAsset.url, "_blank");
  } finally {
    downloadBtn.innerHTML = originalText;
    downloadBtn.style.opacity = "1";
    downloadBtn.style.pointerEvents = "auto";
  }
});

// Inisialisasi Pertama
renderGallery();
