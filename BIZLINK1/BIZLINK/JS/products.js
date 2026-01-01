document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      name: " Labortary Pliers ",
      category: "desk",
      shortDesc: "Handcrafted from solid American walnut.",
      longDesc:
        "  Laboratory pliers are precision tools designed for delicate handling, manipulating, and cutting tasks in scientific and electronic work without causing damage or contamination.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1509019857.jpg",
    },
    {
      id: 2,
      name: "Latex Surgical Gloves",
      category: "desk",
      shortDesc: "Premium full-grain leather.",
      longDesc:
        "                  Latex surgical gloves are disposable medical-grade gloves made from natural rubber latex. They provide excellent tactile sensitivity, dexterity, and a secure, elastic fit for precise procedures. They offer reliable barrier protection against bloodborne pathogens and contaminants.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508935455.jpg",
    },
    {
      id: 3,
      name: "Latex Exam Gloves",
      category: "desk",
      shortDesc: "Solid machined brass.",
      longDesc:
        "                  Latex exam gloves are disposable, non-sterile gloves made from natural rubber latex, designed for medical procedures and tasks that do not require a sterile field. They provide excellent tactile sensitivity, a snug fit, and reliable barrier protection against bodily fluids and contaminants. Their primary use is for patient examination, non-surgical procedures, and general protection in medical and dental settings.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508935052.jpg",
    },
    {
      id: 4,
      name: "Vinyl / PVC Gloves",
      category: "desk",
      shortDesc: "Minimalist catch-all tray.",
      longDesc:
        "                  Vinyl gloves are disposable, loose-fitting gloves made from Polyvinyl Chloride (PVC) plastic, serving as a low-cost, latex-free alternative for minimal hazard tasks. They are produced using a simpler and cheaper manufacturing process than latex or nitrile, making them ideal for short-duration, low-risk applications where high barrier protection or tactile sensitivity is not required.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508935133.jpg",
    },
    {
      id: 5,
      name: "Podiatry Nail Nippers",
      category: "desk",
      shortDesc: "Ergonomic and stylish.",
      longDesc:
        "Podiatry nail nippers are specialized, heavy-duty mechanical cutters designed specifically for trimming thick, tough, and diseased toenails. They feature a compound lever mechanism and extremely sharp, precision-ground jaws to apply maximum cutting force with minimal hand pressure, making them an essential tool for podiatrists, foot care nurses, and individuals with challenging nail conditions.                </p>",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1509019524.jpg",
    },
    {
      id: 6,
      name: "Orthodontic Pliers",
      category: "desk",
      shortDesc: "Absorbent merino wool felt.",
      longDesc:
        "                  Orthodontic pliers are specialized, high-precision instruments designed for the bending, shaping, placing, and adjusting of orthodontic appliances like braces, wires, and ligatures. They feature unique, task-specific jaw designs that allow an orthodontist to apply controlled forces in the confined space of the mouth without causing patient discomfort. Their primary purpose is to ensure the accurate application of forces needed to move teeth into their correct positions.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1509019668.jpg",
    },
    {
      id: 7,
      name: "First Aid Kit  PP/ABS",
      category: "desk",
      shortDesc: "Sleek and functional.",
      longDesc:
        "                  A PP/ABS first aid kit is a hard-bodied case made from the impact-resistant plastics Polypropylene (PP) and Acrylonitrile Butadiene Styrene (ABS). This construction provides superior durability, weather resistance, and protection for medical contents from crushing, moisture, and dust, making it ideal for use in vehicles, worksites, outdoor adventures, and industrial settings.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508934637.jpg",
    },
    {
      id: 8,
      name: "Fabric First Aid Kit (Oxygen Cylinder Bag)",
      category: "desk",
      shortDesc: "For small desk plants.",
      longDesc:
        "                  A fabric first aid kit designed as an oxygen cylinder bag is a specialized dual-purpose carry case that securely holds a portable medical oxygen cylinder while also integrating comprehensive compartments for first aid supplies. Its primary function is to provide an organized, portable, and protective solution for emergency oxygen therapy and immediate medical response, commonly used by first responders, in aviation, and for individuals with medical needs.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508934752.jpg",
    },
    {
      id: 9,
      name: "Refrigerated Containers",
      category: "tech",
      shortDesc: "Wooden magnetic cable holders.",
      longDesc:
        "                  Refrigerated containers, commonly called 'reefers,' are intermodal shipping containers with an integrated refrigeration unit, designed to maintain a specific, controlled temperature (from -30°C to +30°C) for perishable cargo during transport. They function as mobile cold storage units, allowing goods like fruits, vegetables, meat, pharmaceuticals, and chemicals to be shipped globally by sea, rail, or road while preserving their quality and shelf life.",
      img: "https://raw.githubusercontent.com/muneerhadi/Kappa-/0aa9422a663716fc01c54ab31f2de2357f087b45/images/1508307483.png",
    }
  ];

  const productGrid = document.getElementById("product-grid");
  const filterControls = document.getElementById("filter-controls");
  const galleryView = document.getElementById("product-gallery-view");
  const detailView = document.getElementById("product-detail-view");
  const detailContent = document.getElementById("detail-content");
  const backButton = document.getElementById("back-to-gallery");

  const renderProducts = (category = "all") => {
    productGrid.innerHTML = "";
    const filteredProducts = products.filter(
      (p) => category === "all" || p.category === category
    );

    filteredProducts.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.id = product.id;
      card.innerHTML = `
                        <div class="product-image-placeholder">
                        <img src=${product.img}>
                        </div>
                        <div class="product-info">
                            <span class="product-category">${
                              product.category === "desk"
                                ? "Medical Equipment"
                                : "IT Porducts"
                            }</span>
                            <h3 class="product-title">${product.name}</h3>
                        </div>
                    `;
      productGrid.appendChild(card);
    });
  };

  const showDetailView = (productId) => {
    const product = products.find((p) => p.id == productId);
    if (!product) return;

    detailContent.innerHTML = `
                    <div class="detail-layout">
                        <div class="detail-image-placeholder">
                            <img src=${product.img} alt="${
      product.name
    } hight="70px">
                        </div>
                        <div class="detail-info">
                            <span class="product-category">${
                              product.category === "desk"
                                ? "Medical Equipment"
                                : "IT Porducts"
                            }</span>
                            <h2 class="product-title">${product.name}</h2>
                            <p class="detail-description">${
                              product.longDesc
                            }</p>
                        </div>
                    </div>
                `;

    galleryView.classList.remove("active");
    detailView.classList.add("active");
    window.scrollTo(0, 0);
  };

  const showGalleryView = () => {
    detailView.classList.remove("active");
    galleryView.classList.add("active");
  };

  filterControls.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      document.querySelector(".filter-btn.active").classList.remove("active");
      e.target.classList.add("active");
      renderProducts(e.target.dataset.category);
    }
  });

  productGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (card) {
      showDetailView(card.dataset.id);
    }
  });

  backButton.addEventListener("click", showGalleryView);

  renderProducts();
});
