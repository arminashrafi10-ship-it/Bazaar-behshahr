const listings = [
  {
    title: "آپارتمان ۸۵ متری در خیابان اصلی",
    category: "املاک",
    price: "۲٫۴ میلیارد تومان",
    location: "بهشهر، خیابان امام",
    time: "۲ ساعت پیش",
    image: "./assets/apartment.svg"
  },
  {
    title: "پژو ۲۰۰۸ مدل ۱۳۹۹، بدون رنگ",
    category: "خودرو",
    price: "۱٫۷ میلیارد تومان",
    location: "بهشهر، میدان امام",
    time: "۳ ساعت پیش",
    image: "./assets/car.svg"
  },
  {
    title: "یخچال فریزر ساید بای ساید",
    category: "وسایل برقی",
    price: "۳۸ میلیون تومان",
    location: "بهشهر، شهرک زیتون",
    time: "۵ ساعت پیش",
    image: "./assets/appliance.svg"
  },
  {
    title: "گوشی آیفون ۱۳ پرو، ۲۵۶ گیگ",
    category: "موبایل",
    price: "۳۱ میلیون تومان",
    location: "بهشهر، خیابان بهشهر",
    time: "امروز",
    image: "./assets/phone.svg"
  },
  {
    title: "مبل راحتی ۷ نفره در حد نو",
    category: "خانه و آشپزخانه",
    price: "۲۳ میلیون تومان",
    location: "بهشهر، بلوار مهر",
    time: "دیروز",
    image: "./assets/sofa.svg"
  },
  {
    title: "دوچرخه کوهستان حرفه‌ای",
    category: "تفریح و سرگرمی",
    price: "۱۲ میلیون تومان",
    location: "بهشهر، امیرکلا",
    time: "دیروز",
    image: "./assets/bicycle.svg"
  },
  {
    title: "لپ‌تاپ ایسوس مدل ۲۰۲۱",
    category: "وسایل برقی",
    price: "۲۸ میلیون تومان",
    location: "بهشهر، خیابان ورزشی",
    time: "۲ روز پیش",
    image: "./assets/laptop.svg"
  },
  {
    title: "خانه ویلایی دوطبقه دوبلکس",
    category: "املاک",
    price: "۶٫۸ میلیارد تومان",
    location: "بهشهر، جنگل‌کلا",
    time: "۲ روز پیش",
    image: "./assets/villa.svg"
  }
];

const grid = document.getElementById("listingsGrid");

function listingTemplate(item, index) {
  return `
    <article class="listing-card" data-category="${item.category}">
      <div class="listing-image">
        <img src="${item.image}" alt="${item.title}" loading="${index < 4 ? "eager" : "lazy"}" />
        <span class="listing-badge">${item.category}</span>
        <button class="favorite-card" aria-label="افزودن به علاقه‌مندی‌ها">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78a5.5 5.5 0 0 0 1.06-8.84Z"/></svg>
        </button>
      </div>
      <div class="listing-body">
        <h3 class="listing-title">${item.title}</h3>
        <div class="listing-meta">
          <svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          <span>${item.location}</span>
        </div>
        <div class="listing-footer">
          <strong class="listing-price">${item.price}</strong>
          <span class="listing-time">${item.time}</span>
        </div>
      </div>
    </article>`;
}

function renderListings(items = listings) {
  grid.innerHTML = items.map(listingTemplate).map((html, i) => html.replace('<article', `<article`).replace('index', i)).join("");
  document.querySelectorAll(".favorite-card").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
      showToast(button.classList.contains("active") ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد");
    });
  });
}
renderListings();

const modal = document.getElementById("modalBackdrop");
function openModal() {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector("input").focus();
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
["postButton", "ctaPostButton"].forEach(id => document.getElementById(id).addEventListener("click", openModal));
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("adForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const title = data.get("title").trim();
  const category = data.get("category");
  const price = data.get("price").trim();
  const photoInput = document.getElementById("photoInput");
  const file = photoInput.files[0];
  const image = file ? URL.createObjectURL(file) : "./assets/apartment.svg";

  listings.unshift({
    title,
    category,
    price: `${price} تومان`,
    location: "بهشهر",
    time: "همین الان",
    image
  });
  renderListings();
  form.reset();
  closeModal();
  showToast("آگهی شما با موفقیت ثبت شد");
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

const searchInput = document.getElementById("searchInput");
function filterListings() {
  const query = searchInput.value.trim();
  const filtered = listings.filter(item =>
    !query || `${item.title} ${item.category} ${item.location}`.includes(query)
  );
  renderListings(filtered);
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  showToast(filtered.length ? `${filtered.length} آگهی پیدا شد` : "آگهی‌ای پیدا نشد");
}
document.getElementById("searchButton").addEventListener("click", filterListings);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") filterListings();
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;
    const filtered = listings.filter(item => item.category === category);
    renderListings(filtered);
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
    showToast(`${filtered.length} آگهی در دسته ${category}`);
  });
});

document.getElementById("allCategoriesButton").addEventListener("click", () => {
  renderListings();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("loadMoreButton").addEventListener("click", () => {
  showToast("همه آگهی‌های فعلی نمایش داده شدند");
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("favoriteButton").addEventListener("click", () => {
  showToast("برای مشاهده آگهی‌های مورد علاقه وارد حساب خود شوید");
});

document.getElementById("profileButton").addEventListener("click", () => {
  showToast("ورود و ساخت حساب مشتری به‌زودی فعال می‌شود");
});

document.getElementById("locationButton").addEventListener("click", () => {
  showToast("جستجوی آگهی‌ها در محدوده بهشهر");
});

let sortNewest = true;
document.getElementById("sortButton").addEventListener("click", event => {
  sortNewest = !sortNewest;
  event.currentTarget.childNodes[0].textContent = sortNewest ? "جدیدترین " : "قدیمی‌ترین ";
  const sorted = [...listings].reverse();
  renderListings(sortNewest ? listings : sorted);
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
