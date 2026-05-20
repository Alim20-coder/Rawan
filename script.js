/**
 * Rawan Bedroom Showroom - Interactive Scripts
 * Handles: Custom Loader, Dynamic Gallery (Mapped), Lightbox Modal, Room Budget Calculator, and Stats Counters.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize premium page loader (night sky stars + percentage countdown)
  initLoader();

  // 2. Add scroll listener to toggle sticky glassmorphic navbar styles
  initNavbarScroll();

  // 3. Trigger animated stats counter using Intersection Observer
  initStatsCounter();

  // 4. Render portfolio items dynamically using Array.prototype.map()
  renderGallery();

  // 5. Initialize interactive room customizer & budget calculator
  initCalculator();

  // 6. Initialize AOS scroll animations if the library is loaded
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-quad'
    });
  }
});

/**
 * Handles the custom loading screen.
 * Generates dynamic glowing stars in the background and simulates a smooth progress bar.
 */
function initLoader() {
  const loader = document.getElementById("loader");
  const loaderFill = document.getElementById("loaderFill");
  const loaderPercent = document.getElementById("loaderPercent");
  const loaderStars = document.getElementById("loaderStars");

  if (!loader) return;

  // Prevent scroll during loading
  document.body.style.overflow = "hidden";

  // Create animated glowing stars for the bedroom showroom aesthetic
  for (let i = 0; i < 60; i++) {
    const star = document.createElement("div");
    star.classList.add("loader-star");
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2}s`;
    star.style.animationDuration = `${1.5 + Math.random() * 2}s`;
    loaderStars.appendChild(star);
  }

  // Simulate progressive loading bar
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      // Finished loading
      loaderFill.style.width = "100%";
      loaderPercent.textContent = "100%";

      setTimeout(() => {
        // Smoothly fade out the loader and enable body scroll
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        document.body.style.overflow = "auto";
      }, 600);
    } else {
      loaderFill.style.width = `${progress}%`;
      loaderPercent.textContent = `${progress}%`;
    }
  }, 100);
}

/**
 * Dynamically updates the styling of the sticky navbar when the user scrolls.
 */
function initNavbarScroll() {
  const navbar = document.getElementById("mainNavbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  });
}

/**
 * Animates counting numbers when the stats section becomes visible in the viewport.
 */
function initStatsCounter() {
  const statsSection = document.querySelector(".stats-section");
  const statsNumbers = document.querySelectorAll(".stat-number");

  if (!statsSection || statsNumbers.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Start counting animation for each statistic card
        statsNumbers.forEach(num => {
          const target = parseInt(num.getAttribute("data-target"), 10);
          const duration = 2000;
          const increment = target / (duration / 30);
          let current = 0;

          const updateCounter = () => {
            current += increment;
            if (current >= target) {
              num.textContent = target.toLocaleString("ar-EG") + "+";
            } else {
              num.textContent = Math.ceil(current).toLocaleString("ar-EG") + "+";
              setTimeout(updateCounter, 30);
            }
          };
          updateCounter();
        });

        // Unobserve after firing once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  observer.observe(statsSection);
}

/**
 * Dynamic portfolio and gallery data (20 bedroom designs and 1 tour video).
 * Includes detailed Arabic SEO-friendly marketing content.
 */
const galleryData = [
  {
    id: 1,
    src: "/Css/1.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم إليت التركية الجاهزة",
    desc: "غرفة نوم خشبية متناسقة بتصميم تركي مودرن هادئ، تتسع لسرير ماستر مع دولاب 3 أمتار وتسريحة وإضاءات خفيفة ممتازة وسعرها اقتصادي للغاية.",
    price: "1850 ريال"
  },
  {
    id: 2,
    src: "/Css/2.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم رويال كلاسيك زان",
    desc: "غرفة نوم تفصيل ملكي فخم مصنعة بالكامل من خشب الزان الألماني الصلب المحفور يدوياً بدهانات ذهبية براقة ورأس سرير مبطن بالشمواه الفاخر.",
    price: "4000 ريال"
  },
  {
    id: 3,
    src: "/Css/3.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم أورورا المودرن الفاخرة",
    desc: "تصميم مذهل جاهز يتميز بألوان هادئة تجمع بين البيج الدافئ والكابتشينو، تأتي مع إكسسوارات إيطالية ومفصلات هيدروليكية ناعمة الحركة.",
    price: "2200 ريال"
  },
  {
    id: 4,
    src: "/Css/4.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم نيو كلاسيك بتفصيل خاص",
    desc: "تنسيق متناسق وجميل يجمع بين بساطة المودرن وفخامة الكلاسيك، خشب سويدي طبيعي متين مع قشرة سنديان تايلاندية مقاومة للخدش.",
    price: "4000 ريال"
  },
  {
    id: 5,
    src: "/Css/5.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم كوزي الاقتصادية الكاملة",
    desc: "غرفة نوم عملية ومريحة جاهزة لغرف الضيوف أو الشباب، سرير متين مع خزانة ملابس درفتين سحاب وتسريحة مودرن صغيرة تناسب الشقق الصغيرة.",
    price: "1700 ريال"
  },
  {
    id: 6,
    src: "/Css/6.jpeg",
    type: "image",
    category: "custom",
    title: "سرير كابوتونيه وتفصيل مخملي",
    desc: "سرير تفصيل فخم برأس سرير مرتفع مبطن بأفضل أنواع الأقمشة المخملية الطاردة للأتربة والمنجدة يدوياً، مع كومودينو مدمج وشواحن لاسلكية.",
    price: "4000 ريال"
  },
  {
    id: 7,
    src: "/Css/7.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم فينيسيا البيضاء المودرن",
    desc: "غرفة جاهزة ناصعة البياض بتشطيب لامع وخطوط ذهبية أنيقة، تعطي اتساعاً للمكان ومزودة بإضاءات ليد داخلية للدولاب والتسريحة.",
    price: "1900 ريال"
  },
  {
    id: 8,
    src: "/Css/8.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم امبراطورية بخشب السويدي",
    desc: "تصميم فخم ذو طابع فندقي ممتد على الجدار بأكمله، تفصيل مخصص من الخشب السويدي الثقيل مع إضاءة مخفية وأفياش كهرباء مخفية داخل الكومودينو.",
    price: "4400 ريال"
  },
  {
    id: 9,
    src: "/Css/9.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم أوسلو الجاهزة البسيطة",
    desc: "غرفة نوم كاملة مستوحاة من التصاميم الاسكندنافية الخشبية الطبيعية، توفر إحساساً بالهدوء والدفء بفضل تدرجات البيج والخشبي.",
    price: "17500 ريال"
  },
  {
    id: 10,
    src: "/Css/10.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم قصر الزان الرمادي",
    desc: "غرفة نوم تفصيل ملكي نادرة باللون الرمادي المعتق بدهانات فرن مقاومة تماماً للرطوبة والمياه، نجارة يدوية مبهرة مع ضمان 10 سنوات.",
    price: "4000 ريال"
  },
  {
    id: 11,
    src: "/Css/11.jpeg",
    type: "image",
    category: "custom",
    title: "خزانة ملابس تفصيل ذكي مبتكر",
    desc: "خزانة ملابس تفصيل تفاعلي بأبواب زجاجية مضيئة وسحابات إيطالية صامتة، مقسمة داخلياً لترتيب الملابس الطويلة والقصيرة وحوامل الساعات والأحزمة.",
    price: "4000 ريال"
  },
  {
    id: 12,
    src: "/Css/12.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم بلاك فورست السوداء الفاخرة",
    desc: "غرفة نوم جاهزة باللون الأسود الملكي اللامع الممتزج مع تفاصيل ذهبية أنيقة، تضفي رونقاً وجمالاً على المنازل الحديثة والواسعة.",
    price: "2400 ريال"
  },
  {
    id: 13,
    src: "/Css/13.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم جولدن هارت بتفصيل خاص",
    desc: "تفصيل مخصص رائع يدمج خشب الزان بالخشب السويدي مع طلاء ذهبي فاخر، مصممة خصيصاً للمقبلين على الزواج بمقاسات تناسب الغرف الكبيرة.",
    price: "4000 ريال"
  },
  {
    id: 14,
    src: "/Css/14.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم لونا الجاهزة للبنات",
    desc: "غرفة نوم جاهزة بتصميم بناتي رقيق مفعم بالحيوية وتأثيرات ألوان هادئة، تتسع لسرير منفصل ودولاب متوسط الحجم وتسريحة أنيقة.",
    price: "1700 ريال"
  },
  {
    id: 15,
    src: "/Css/15.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم هارفارد الفندقية الفخمة",
    desc: "غرفة نوم ماستر بتصميم فندقي فخم للغاية وتفصيل مخصص من الخشب التايلاندي المغطى بقشرة البلوط الطبيعي ودهانات مطفية راقية.",
    price: "4000 ريال"
  },
  {
    id: 16,
    src: "/Css/16.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم ريو الكابتشينو الجاهزة",
    desc: "ألوان الكاكاوي والبني والبيج الفاتن تتجلى في هذا الموديل الجاهز والأكثر مبيعاً لعام 2026 في معرضنا بحراج بن جاسم الجديد.",
    price: "2100 ريال"
  },
  {
    id: 17,
    src: "/Css/17.jpeg",
    type: "image",
    category: "custom",
    title: "غرفة نوم فكتوريا الملكية المحفورة",
    desc: "تفصيل كلاسيكي أصيل بنقوشات فيكتورية دقيقة من خشب الزان الألماني الصلب وبطلاء معتق مقاوم للحرارة وضمان ذهبي كامل.",
    price: "4000 ريال"
  },
  {
    id: 18,
    src: "/Css/18.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم ميلانو العملية البيج",
    desc: "تصميم إيطالي جاهز يعتمد على البساطة والمساحات التخزينية الكبيرة داخل السرير وفي قاعدة الدولاب، فخامة مطلقة وبسعر رائع.",
    price: "1950 ريال"
  },
  {
    id: 19,
    src: "/Css/19.jpeg",
    type: "image",
    category: "custom",
    title: "سرير ماستر تفصيل مخملي وبني",
    desc: "سرير تفصيل كينج بلون بني دافئ وتنجيد قماش قطيفة ناعم للغاية مع إطار حماية مدمج وتصميم يتناغم مع الديكورات الجبسية.",
    price: "4000 ريال"
  },
  {
    id: 20,
    src: "/Css/20.jpeg",
    type: "image",
    category: "ready",
    title: "غرفة نوم ساند سويت الهادئة الجاهزة",
    desc: "غرفة نوم كاملة بتدرجات لون الرمل الفاتح والبيج، توفر نوماً هادئاً ومريحاً ومصنعة بخامات تايلاندية عالية الجودة ومقاومة للخدش.",
    price: "1800 ريال"
  },
  {
    id: 21,
    src: "/Css/v1.mp4",
    type: "video",
    category: "video",
    title: "جولة حية بالفيديو داخل معرض روان لغرف النوم بالرياض",
    desc: "شاهد بعينك جودة النجارة الفائقة، دقة تشطيب الدهانات اللامعة والفرن، متانة المفصلات الهيدروليكية، ونعومة حركة السحابات الإيطالية في غرفنا المفصلة والجاهزة.",
    price: "عرض خاص بالمعرض"
  }
];

/**
 * Loops through galleryData using Array.prototype.map() to construct the grid HTML.
 * Injects the constructed HTML cards into the #dynamicGalleryContainer.
 * Handles mouseover video preview playback automatically.
 */
function renderGallery() {
  const container = document.getElementById("dynamicGalleryContainer");
  if (!container) return;

  const galleryHTML = galleryData.map((item, index) => {
    const isVideo = item.type === "video";
    const delay = (index % 4) * 100;

    return `
      <div class="col-lg-3 col-md-6 col-sm-12" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="gallery-card">
          <div class="gallery-media-wrapper position-relative">
            ${
              isVideo 
              ? `
                <div class="video-badge"><i class="fa-solid fa-video me-1"></i> فيديو حي</div>
                <video src="${item.src}" muted loop playsinline></video>
                <div class="media-play-overlay">
                  <i class="fa-solid fa-circle-play text-gold"></i>
                </div>
                `
              : `
                <img src="${item.src}" alt="${item.title} | غرف نوم روان الرياض" loading="lazy">
                <div class="media-view-overlay">
                  <button class="media-view-btn" onclick="openLightbox(${item.id})">
                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                  </button>
                </div>
                `
            }
          </div>
          <div class="gallery-details p-4" onclick="${isVideo ? `openLightbox(${item.id})` : ''}" style="${isVideo ? 'cursor:pointer;' : ''}">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="gallery-badge font-cairo">${item.category === "custom" ? "تفصيل يدوي" : isVideo ? "جولة المعرض" : "غرفة جاهزة"}</span>
              <span class="gallery-price text-gold font-cairo fw-bold">${item.price}</span>
            </div>
            <h4 class="gallery-title text-dark-brown fw-bold fs-5 mb-2 font-cairo">${item.title}</h4>
            <p class="gallery-desc text-muted text-sm mb-0">${item.desc.substring(0, 110)}...</p>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = galleryHTML;

  // Setup hover play behavior for video cards
  const videoCards = container.querySelectorAll(".gallery-card");
  videoCards.forEach(card => {
    const video = card.querySelector("video");
    if (video) {
      card.addEventListener("mouseenter", () => {
        video.play().catch(e => console.log("Video autoplay prevented"));
      });
      card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
      });
    }
  });
}

/**
 * Opens custom premium lightbox modal with detailed Arabic content and a WhatsApp inquiry link.
 * @param {number} itemId - The ID of the item clicked.
 */
function openLightbox(itemId) {
  const item = galleryData.find(d => d.id === itemId);
  if (!item) return;

  const modalElement = document.getElementById("galleryLightboxModal");
  if (!modalElement) return;

  const mediaContainer = modalElement.querySelector(".lightbox-media-container");
  const titleElement = document.getElementById("lightboxTitle");
  const descElement = document.getElementById("lightboxDesc");
  const priceElement = document.getElementById("lightboxPrice");
  const whatsappLink = document.getElementById("lightboxWhatsAppLink");

  // Reset modal content
  mediaContainer.innerHTML = "";

  // Inject image or video tag
  if (item.type === "video") {
    mediaContainer.innerHTML = `
      <video src="${item.src}" controls autoplay class="w-100"></video>
    `;
  } else {
    mediaContainer.innerHTML = `
      <img src="${item.src}" alt="${item.title}" class="img-fluid">
    `;
  }

  // Populate data fields
  titleElement.textContent = item.title;
  descElement.textContent = item.desc;
  priceElement.textContent = `السعر التقديري: ${item.price}`;

  // Generate WhatsApp inquiry text
  const waNumber = "966536957763";
  const waText = encodeURIComponent(
    `السلام عليكم مؤسسة روان لغرف النوم بالرياض.\n` +
    `أنا مهتم جداً بطلب استفسار عن الغرفة التالية من موقعكم الإلكتروني:\n` +
    `📌 الموديل: ${item.title}\n` +
    `💰 السعر المعروض: ${item.price}\n` +
    `يرجى التواصل معي وتزويدي بتفاصيل التوصيل لـ حراج بن جاسم الجديد.`
  );
  whatsappLink.href = `https://wa.me/${waNumber}?text=${waText}`;

  // Open modal via bootstrap
  const bootstrapModal = new bootstrap.Modal(modalElement);
  bootstrapModal.show();

  // Handle cleanup when closing modal (to stop video audio)
  modalElement.addEventListener("hidden.bs.modal", () => {
    mediaContainer.innerHTML = "";
  }, { once: true });
}

// Bind lightbox opener to global scope for inline onclicks
window.openLightbox = openLightbox;

/**
 * Initializes the room specifications and price calculator simulator.
 * Dynamically computes price ranges based on whether ready-made (min 1700) or custom (4000) is chosen.
 */
function initCalculator() {
  const form = document.getElementById("bedRoomCalculatorForm");
  if (!form) return;

  const roomReadyRadio = document.getElementById("roomReady");
  const roomCustomRadio = document.getElementById("roomCustom");
  const woodTypeSelect = document.getElementById("woodType");
  const woodSelectionGroup = document.getElementById("woodSelectionGroup");
  const bedSizeInput = document.getElementById("bedSize");
  const bedSizeBtnText = document.getElementById("bedSizeBtnText");
  const bedOptionBtns = document.querySelectorAll(".bed-option-btn");
  const wardrobeSmall = document.getElementById("wardrobeSmall");
  const wardrobeMedium = document.getElementById("wardrobeMedium");
  const wardrobeLarge = document.getElementById("wardrobeLarge");
  const addonLed = document.getElementById("addonLed");
  const addonHydraulic = document.getElementById("addonHydraulic");
  
  const calculatedPriceText = document.getElementById("calculatedPrice");
  const priceNotice = document.getElementById("priceNotice");
  const submitBtn = document.getElementById("submitCalcToWhatsApp");

  // Adjust form display states based on bedroom category selected
  const updateFormFields = () => {
    if (roomReadyRadio.checked) {
      woodSelectionGroup.style.opacity = "0.5";
      woodTypeSelect.disabled = true;
      woodTypeSelect.value = "standard";
    } else {
      woodSelectionGroup.style.opacity = "1";
      woodTypeSelect.disabled = false;
    }
    calculateBudget();
  };

  // Perform baseline price calculations
  const calculateBudget = () => {
    let finalPrice = 0;
    
    if (roomReadyRadio.checked) {
      // Baseline Ready-made bedroom starts at 1700 SAR
      let basePrice = 1700;

      // Adjustments for closet widths
      if (wardrobeMedium.checked) basePrice += 250;
      if (wardrobeLarge.checked) basePrice += 450;

      // Adjustments for bed frame sizing
      if (bedSizeInput.value === "single") basePrice -= 200;
      if (bedSizeInput.value === "royal") basePrice += 200;

      // Additional options
      if (addonLed.checked) basePrice += 100;
      if (addonHydraulic.checked) basePrice += 150;

      finalPrice = basePrice;
      priceNotice.textContent = "السعر التقديري يشمل التوصيل والتركيب المجاني الفوري بالرياض 🚚";
    } else {
      // Baseline Custom-made bedroom starts at 4000 SAR
      let basePrice = 4000;

      // Premium hardwood additions
      if (woodTypeSelect.value === "swedish") basePrice += 250; // totals 4250
      if (woodTypeSelect.value === "beech") basePrice += 500; // totals 4500

      // Adjustments for custom closet designs
      if (wardrobeMedium.checked) basePrice += 300;
      if (wardrobeLarge.checked) basePrice += 600;

      // Adjustments for custom bed frames
      if (bedSizeInput.value === "single") basePrice -= 400;
      if (bedSizeInput.value === "royal") basePrice += 350;

      // Custom hardware additions
      if (addonLed.checked) basePrice += 150;
      if (addonHydraulic.checked) basePrice += 250;

      finalPrice = basePrice;
      priceNotice.textContent = "السعر يشمل تصميم 3D وتفصيل يدوي وضمان 10 سنوات شامل بالمعرض 🛡️";
    }

    calculatedPriceText.innerHTML = `${finalPrice.toLocaleString("ar-EG")} <span class="currency fs-5">ريال سعودي</span>`;
    calculatedPriceText.setAttribute("data-value", finalPrice);
  };

  // Event bindings
  roomReadyRadio.addEventListener("change", updateFormFields);
  roomCustomRadio.addEventListener("change", updateFormFields);
  woodTypeSelect.addEventListener("change", calculateBudget);
  // Handle Custom Modal Bed Size Selection
  bedOptionBtns.forEach(btn => {
    btn.addEventListener("click", function() {
      // Update hidden input
      bedSizeInput.value = this.getAttribute("data-value");
      // Update button text
      if (bedSizeBtnText) bedSizeBtnText.textContent = this.getAttribute("data-text");
      
      // Update active state
      bedOptionBtns.forEach(b => {
        b.classList.remove("btn-dark-brown", "text-gold", "active");
        b.classList.add("btn-outline-dark-brown");
      });
      this.classList.remove("btn-outline-dark-brown");
      this.classList.add("btn-dark-brown", "text-gold", "active");

      // Trigger calculation
      calculateBudget();

      // Close offcanvas
      const offcanvasEl = document.getElementById("bedSizeOffcanvas");
      if (offcanvasEl) {
        const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (offcanvas) offcanvas.hide();
      }
    });
  });
  wardrobeSmall.addEventListener("change", calculateBudget);
  wardrobeMedium.addEventListener("change", calculateBudget);
  wardrobeLarge.addEventListener("change", calculateBudget);
  addonLed.addEventListener("change", calculateBudget);
  addonHydraulic.addEventListener("change", calculateBudget);

  // Trigger initial calculation
  updateFormFields();

  // Send selected room specifications to WhatsApp
  submitBtn.addEventListener("click", () => {
    const isCustom = roomCustomRadio.checked;
    const roomTypeText = isCustom ? "تفصيل يدوي حسب الطلب" : "غرفة نوم جاهزة";
    
    let woodText = "تايلاندي تجاري ممتاز (قياسي للجاهز)";
    if (isCustom) {
      if (woodTypeSelect.value === "swedish") woodText = "خشب سويدي نقي مستورد";
      if (woodTypeSelect.value === "beech") woodText = "خشب زان ألماني صلب مقاوم للضغط";
    }

    let wardrobeText = "2 متر (اقتصادي وجاهز)";
    if (wardrobeMedium.checked) wardrobeText = "3 متر (متوسط وعائلي)";
    if (wardrobeLarge.checked) wardrobeText = "4 متر (كبير وضخم)";

    let bedSizeText = "سرير مزدوج / ماستر كينج (180 × 200 سم)";
    if (bedSizeInput.value === "single") bedSizeText = "سرير مفرد (120 × 200 سم)";
    if (bedSizeInput.value === "royal") bedSizeText = "سرير رويال ملكي ضخم (200 × 200 سم)";

    const addons = [];
    if (addonLed.checked) addons.push("إضاءات LED ذكية داخلية");
    if (addonHydraulic.checked) addons.push("مفصلات هيدروليكية إيطالية صامتة");
    const addonsText = addons.length > 0 ? addons.join(" + ") : "بدون إضافات خاصة";

    const finalPriceVal = calculatedPriceText.getAttribute("data-value");

    const waNumber = "966536957763";
    const waText = encodeURIComponent(
      `السلام عليكم ورحمة الله، مؤسسة روان لغرف النوم بالرياض.\n` +
      `لقد صممت غرفة نوم بمواصفات خاصة عبر الحاسبة التفاعلية وأرغب بطلبها وتأكيد المقاسات:\n\n` +
      `🛠️ نوع الغرفة: ${roomTypeText}\n` +
      `🪵 نوع الخشب: ${woodText}\n` +
      `📏 مقاس السرير: ${bedSizeText}\n` +
      `🚪 عرض الدولاب: ${wardrobeText}\n` +
      `✨ الإضافات المطلوبة: ${addonsText}\n` +
      `💰 السعر التقديري للحاسبة: ${finalPriceVal} ريال سعودي\n\n` +
      `الموقع المقترح للتسليم: الرياض - حراج بن جاسم الجديد، محل رقم 9 مقابل بوابة 1.\n` +
      `يرجى التواصل معي لتأكيد الألوان وموعد رفع المقاسات النهائي.`
    );

    window.open(`https://wa.me/${waNumber}?text=${waText}`, "_blank");
  });
}
