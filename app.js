/* ==========================================================================
   20" JAVA MALAYSIA 10S POLKA CARBON FOLDING BIKE — Interactive Logic
   ========================================================================== */

(() => {
  const COLORWAYS = [
    {
      id: 'black',
      code: 'BLACK',
      name: 'Stealth Black',
      shortLabel: 'Black',
      tagline: 'Matte carbon finish · Multicolor polka decals · Yellow-gold JAVA wordmark',
      description:
        'Stealth matte carbon frame punctuated by confetti-bright gold, teal, magenta, and coral polka dots across the main tube, rear stays, and fork.',
      image: 'assets/BLACK.jpeg',
      studioImage: 'assets/BLACK1.jpeg',
      swatchBg: 'radial-gradient(circle at 30% 30%, #3a3d45, #141518 70%)',
      accent: '#d4a62a'
    },
    {
      id: 'white',
      code: 'WHITE',
      name: 'Pearl White',
      shortLabel: 'White',
      tagline: 'Crisp gloss white finish · Multicolor polka decals · Magenta JAVA wordmark',
      description:
        'Clean pearl-white carbon chassis accented with vivid multi-hue polka dots and a bold magenta JAVA emblem for maximum road visibility.',
      image: 'assets/WHITE.jpeg',
      studioImage: 'assets/WHITE1.jpeg',
      swatchBg: 'radial-gradient(circle at 30% 30%, #ffffff, #e2e4e8 80%)',
      accent: '#d9286f'
    },
    {
      id: 'red',
      code: 'RED',
      name: 'Racing Red',
      shortLabel: 'Red',
      tagline: 'Deep gloss crimson finish · Crisp white polka decals · White JAVA wordmark',
      description:
        'Classic racing crimson carbon finish dressed with high-contrast white polka dots along the top tube, stays, and carbon fork blades.',
      image: 'assets/RED.jpeg',
      studioImage: 'assets/RED1.jpeg',
      swatchBg: 'radial-gradient(circle at 30% 30%, #dc2626, #991b1b 75%)',
      accent: '#c81e1e'
    },
    {
      id: 'blue',
      code: 'BLUE',
      name: 'Aqua Sky Blue',
      shortLabel: 'Blue',
      tagline: 'Turquoise-to-sky gradient · Crisp white polka decals · Royal blue JAVA wordmark',
      description:
        'Breezy tropical turquoise rear stays blending smoothly into luminous sky-blue up front, finished with clean white polka accents.',
      image: 'assets/BLUE.jpeg',
      studioImage: 'assets/BLUE1.jpeg',
      swatchBg: 'linear-gradient(135deg, #25c2c9 0%, #8ad7f5 100%)',
      accent: '#189ab4'
    },
    {
      id: 'purple',
      code: 'PURPLE',
      name: 'Lilac Ombré Purple',
      shortLabel: 'Purple',
      tagline: 'Rose-pink to lavender gradient · Crisp white polka decals · Indigo JAVA wordmark',
      description:
        'Expressive two-tone fade transitioning from soft rose pink through the rear triangle into vibrant lilac purple across the carbon fork.',
      image: 'assets/PURPLE.jpeg',
      studioImage: 'assets/PURPLE1.jpeg',
      swatchBg: 'linear-gradient(135deg, #f48cc1 0%, #9b7bf0 100%)',
      accent: '#835de3'
    },
    {
      id: 'champ_brown',
      code: 'CHAMP_BROWN',
      name: 'Champagne Brown',
      shortLabel: 'Champagne',
      tagline: 'Metallic champagne-bronze & piano black · White polka decals · Rose-champagne JAVA wordmark',
      description:
        'Bespoke two-tone metallic champagne-bronze lower structure fading into gloss piano black along the top tube, accented with white polka dots.',
      image: 'assets/CHAMP_BROWN.jpeg',
      studioImage: 'assets/CHAM_BROWN1.jpeg',
      swatchBg: 'linear-gradient(135deg, #1b1b1e 35%, #c99d88 75%, #e5c6b6 100%)',
      accent: '#b6866e'
    }
  ];

  const HOTSPOTS = [
    {
      id: 'cockpit',
      num: '01',
      x: 66,
      y: 12,
      category: 'Cockpit & Controls',
      title: 'Carbon Handlebar & Shimano Tiagra 10S Shifter',
      spec: 'HANDLE : CARBON · SHIFTER : SHIMANO TIAGRA 10S',
      shortVal: 'Carbon / Tiagra 10S',
      description:
        'A carbon handlebar reduces upper-mast mass and damps pavement vibration, paired directly with a Shimano Tiagra 10-speed trigger shifter for crisp, light-action gear changes.'
    },
    {
      id: 'seatpost',
      num: '02',
      x: 33,
      y: 31,
      category: 'Saddle Support',
      title: 'Full Carbon Seatpost',
      spec: 'SEATPOST : CARBON',
      shortVal: 'Carbon',
      description:
        'Extended folding-bike seatpost constructed in carbon fiber to balance low weight with natural micro-flex over urban expansion joints and rough tarmac.'
    },
    {
      id: 'frame',
      num: '03',
      x: 56,
      y: 44,
      category: 'Main Chassis',
      title: 'Carbon Folding Frame · Joe Graphic Decal',
      spec: 'FRAME : CARBON · DECAL BY JOE GRAPHIC MALAYSIA',
      shortVal: 'Carbon Frame',
      description:
        'Sculpted carbon folding frame with clean integrated hinge geometry and custom Malaysia-edition polka-dot livery designed by Joe Graphic Malaysia.'
    },
    {
      id: 'fork',
      num: '04',
      x: 74,
      y: 53,
      category: 'Front Steering',
      title: 'Full Carbon Fork',
      spec: 'FORK : CARBON',
      shortVal: 'Carbon Fork',
      description:
        'Matched carbon front fork provides crisp steering accuracy on 20-inch wheels while helping absorb road chatter from uneven asphalt.'
    },
    {
      id: 'crank',
      num: '05',
      x: 44,
      y: 62,
      category: 'Power Transfer',
      title: '53T Hollow Crankset',
      spec: 'CRANK : 53T HOLLOW',
      shortVal: '53T Hollow',
      description:
        'Stiff hollow-spindle 53-tooth chainring tailored specifically for 20-inch wheel gearing—delivering confident flat-road cruising speed without spinning out.'
    },
    {
      id: 'drivetrain',
      num: '06',
      x: 21,
      y: 65,
      category: 'Rear Drivetrain',
      title: 'Shimano Tiagra 10S RD & 11–32T Cassette',
      spec: 'RD : SHIMANO TIAGRA 10S · CASSETTE : 11-32T',
      shortVal: 'Tiagra 10S / 11-32T',
      description:
        'Road-proven Shimano Tiagra 10-speed rear derailleur tracking a wide 11–32T cassette, giving smooth cadence transitions from steep flyovers to fast straights.'
    },
    {
      id: 'brakes',
      num: '07',
      x: 78,
      y: 62,
      category: 'Stopping Power',
      title: 'Shimano MT200 Hydraulic Disc Brake',
      spec: 'BRAKE : SHIMANO MT200 HYDRAULIC DISC',
      shortVal: 'Shimano MT200',
      description:
        'Reliable Shimano MT200 hydraulic disc calipers and rotors provide predictable one- or two-finger stopping power in both dry city traffic and wet Malaysian downpours.'
    },
    {
      id: 'wheels',
      num: '08',
      x: 88,
      y: 72,
      category: 'Rolling Assembly',
      title: '20" Straight-Pull Loud Hub & Kenda 20×1.95 Tire',
      spec: 'WHEELSET : 20" ALUMINIUM STRAIGHT PULL LOUD HUB · TIRE : 20X1.95 KENDA',
      shortVal: '20" Loud Hub / Kenda',
      description:
        'Responsive 20-inch aluminium straight-pull wheelset featuring a signature loud-buzz freehub, shod in high-volume 20×1.95 Kenda tires for confident grip and comfort.'
    }
  ];

  // Standard Shimano Tiagra 10-speed 11-32T cassette progression
  const CASSETTE_COGS = [
    { gear: 1, teeth: 32, character: 'Steep Climbs & Bridges', note: 'Lowest climbing ratio for effortless seated spins up flyovers, ramps, and hilly routes.' },
    { gear: 2, teeth: 28, character: 'Steady Ascents', note: 'Balanced hill gear keeping cadence smooth on sustained urban inclines.' },
    { gear: 3, teeth: 25, character: 'Rolling Hills', note: 'Ideal for light climbs, headwinds, and easy starts from traffic lights.' },
    { gear: 4, teeth: 22, character: 'Relaxed City Pace', note: 'Comfortable park-connector and neighborhood cruising cadence.' },
    { gear: 5, teeth: 20, character: 'Urban Commute', note: 'Responsive everyday gear for weaving through city streets and quick acceleration.' },
    { gear: 6, teeth: 18, character: 'All-Round Cruise', note: 'The sweet-spot cruising gear on 20×1.95 Kenda tires for steady fitness rides.' },
    { gear: 7, teeth: 16, character: 'Brisk Tempo', note: 'Picks up road pace smoothly once you hit open tarmac or bike lanes.' },
    { gear: 8, teeth: 14, character: 'Fast Fitness', note: 'Strong forward drive for group rides and spirited weekend loops.' },
    { gear: 9, teeth: 12, character: 'High-Speed Flats', note: 'Road-bike-like gear inches enabled by the 53T hollow chainring.' },
    { gear: 10, teeth: 11, character: 'Top-End Sprint', note: 'Maximum 4.82× ratio—keeps pedaling effective even on fast descents and sprints.' }
  ];

  const RETAIL_PRICE = 'RM 3,980.00';
  const WHATSAPP_NUMBER = '60163253629';
  const WHATSAPP_DISPLAY = '+60 16-325 3629';

  function buildWhatsAppUrl(message, number = WHATSAPP_NUMBER) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  const SPECS = [
    { key: 'Model', val: '20" JAVA MALAYSIA 10S POLKA CARBON FOLDING BIKE', cat: 'edition', catLabel: 'Edition' },
    { key: 'Retail Price', val: RETAIL_PRICE, cat: 'edition', catLabel: 'Edition' },
    { key: 'Decal Design', val: 'Joe Graphic Malaysia (JOEGRAPHIC 廣告設計)', cat: 'edition', catLabel: 'Edition' },
    { key: 'Colorways', val: 'Black · White · Red · Blue · Purple · Champagne Brown', cat: 'edition', catLabel: 'Edition' },
    { key: 'Frame', val: 'Carbon', cat: 'carbon', catLabel: 'Carbon Chassis' },
    { key: 'Fork', val: 'Carbon', cat: 'carbon', catLabel: 'Carbon Chassis' },
    { key: 'Handlebar', val: 'Carbon', cat: 'carbon', catLabel: 'Carbon Chassis' },
    { key: 'Seatpost', val: 'Carbon', cat: 'carbon', catLabel: 'Carbon Chassis' },
    { key: 'Shifter', val: 'Shimano Tiagra 10S', cat: 'drivetrain', catLabel: 'Drivetrain' },
    { key: 'Rear Derailleur (RD)', val: 'Shimano Tiagra 10S', cat: 'drivetrain', catLabel: 'Drivetrain' },
    { key: 'Crankset', val: '53T Hollow', cat: 'drivetrain', catLabel: 'Drivetrain' },
    { key: 'Cassette', val: '11-32T (10-Speed)', cat: 'drivetrain', catLabel: 'Drivetrain' },
    { key: 'Brake System', val: 'Shimano MT200 Hydraulic Disc', cat: 'brakes-wheels', catLabel: 'Brakes & Wheels' },
    { key: 'Wheelset', val: '20" Aluminium Straight Pull Loud Hub', cat: 'brakes-wheels', catLabel: 'Brakes & Wheels' },
    { key: 'Tire', val: '20×1.95 Kenda', cat: 'brakes-wheels', catLabel: 'Brakes & Wheels' },
    { key: 'Weight', val: '9.9 kg (without pedals)', cat: 'dimensions', catLabel: 'Size & Weight' },
    { key: 'Unfolded Size', val: '1500 × 990 mm (Saddle Height 890–990 mm)', cat: 'dimensions', catLabel: 'Size & Weight' },
    { key: 'Wheelbase', val: '1000 mm', cat: 'dimensions', catLabel: 'Size & Weight' },
    { key: 'Folded Size', val: '800 × 450 × 700 mm', cat: 'dimensions', catLabel: 'Size & Weight' }
  ];

  const DEALERS_BY_STATE = [
    {
      id: 'negeri-sembilan',
      state: 'NEGERI SEMBILAN',
      dealers: [
        {
          name: 'XL MOTOR SDN BHD',
          address: 'NO. 522, 524, Jalan Bandar Senawang 16, Pusat Bandar Senawang, 70450 Seremban, Negeri Sembilan',
          whatsapp: '60102102771',
          whatsappDisplay: '+60 10-210 2771'
        }
      ]
    },
    {
      id: 'klang-valley',
      state: 'KLANG VALLEY',
      dealers: [
        {
          name: 'ELEGANT BIKES',
          address: '59, Jalan Perdana 6/4, Pandan Perdana, 55300 Kuala Lumpur',
          whatsapp: '60177770880',
          whatsappDisplay: '+60 17-777 0880'
        },
        {
          name: 'CHAP KHOON HUAT SDN BHD',
          address: '24, Jalan SG 3/2, Taman Sri Gombak, 68100 Batu Caves, Selangor'
        }
      ]
    },
    {
      id: 'pahang',
      state: 'PAHANG',
      dealers: [
        {
          name: 'AH SUN MOTORS BIKE SHOP',
          address: 'No. 23, Jalan Datuk Wong AH JANG, 25100 Kuantan, Pahang',
          whatsapp: '60129686336',
          whatsappDisplay: '+60 12-968 6336'
        }
      ]
    },
    {
      id: 'penang',
      state: 'PENANG',
      dealers: [
        {
          name: 'LIM CYCLE OUTLET',
          address: '36, Jalan Mayang Pasir, Bayan Baru, 11950 Bayan Lepas, Pulau Pinang',
          whatsapp: '60149095517',
          whatsappDisplay: '+60 14-909 5517'
        }
      ]
    },
    {
      id: 'johor',
      state: 'JOHOR',
      dealers: [
        {
          name: 'SSR CYCLIST CENTRE',
          address: 'No.27, Jalan Bakawali 50, Taman Johor Jaya, Johor Bahru, Johor',
          whatsapp: '60177327784',
          whatsappDisplay: '+60 17-732 7784'
        }
      ]
    },
    {
      id: 'perak',
      state: 'PERAK',
      dealers: [
        {
          name: 'YS BICYCLES',
          address: '27, Laluan Klebang 21, Taman Perdana, 31200 Ipoh, Perak',
          whatsapp: '60165386328',
          whatsappDisplay: '+60 16-538 6328'
        },
        {
          name: 'PERNIAGAAN ENG HERN',
          address: 'No. 161, Jalan Taming Sari, 34000 Taiping, Perak',
          whatsapp: '60165479977',
          whatsappDisplay: '+60 16-547 9977'
        }
      ]
    },
    {
      id: 'sarawak',
      state: 'SARAWAK',
      dealers: [
        {
          name: 'W.G. CYCLE',
          address: '36A, Nam Meng Building, Ban Hock Road, Kuching 93100, Sarawak',
          whatsapp: '60138010026',
          whatsappDisplay: '+60 13-801 0026'
        }
      ]
    }
  ];

  // State
  let activeColorIndex = 0;
  let activeHotspotId = HOTSPOTS[0].id;
  let activeGearIndex = 5; // Gear 6 (18T)
  let isComparing = false;
  let pinsHidden = false;
  let toastTimer = null;

  // DOM References
  const singleStageWrap = document.getElementById('single-stage-wrap');
  const studioStage = document.getElementById('studio-stage');
  const swatchList = document.getElementById('swatch-list');
  const activeSwatchDot = document.getElementById('active-swatch-dot');
  const activeColorName = document.getElementById('active-color-name');
  const activeColorDetail = document.getElementById('active-color-detail');
  const stageCounter = document.getElementById('stage-counter');
  const compareToggleBtn = document.getElementById('compare-toggle-btn');
  const compareSelectA = document.getElementById('compare-select-a');
  const compareSelectB = document.getElementById('compare-select-b');
  const compareImgA = document.getElementById('compare-img-a');
  const compareImgB = document.getElementById('compare-img-b');

  const anatomyStage = document.getElementById('anatomy-stage');
  const anatomyBikeImg = document.getElementById('anatomy-bike-img');
  const anatomyList = document.getElementById('anatomy-list');
  const anatomyTag = document.getElementById('anatomy-tag');
  const anatomyTitle = document.getElementById('anatomy-title');
  const anatomySpec = document.getElementById('anatomy-spec');
  const anatomyDesc = document.getElementById('anatomy-desc');
  const togglePinsBtn = document.getElementById('toggle-pins-btn');

  const cassetteBars = document.getElementById('cassette-bars');
  const gearSelectedVal = document.getElementById('gear-selected-val');
  const gearRatioVal = document.getElementById('gear-ratio-val');
  const gearSpeedVal = document.getElementById('gear-speed-val');
  const gearTerrainBadge = document.getElementById('gear-terrain-badge');
  const gearNote = document.getElementById('gear-note');

  const galleryGrid = document.getElementById('gallery-grid');
  const specSheet = document.getElementById('spec-sheet');
  const specFilterTabs = document.getElementById('spec-filter-tabs');
  const dealerFilterTabs = document.getElementById('dealer-filter-tabs');
  const dealersDirectory = document.getElementById('dealers-directory');
  const dealersCount = document.getElementById('dealers-count');

  const inquireBikeImg = document.getElementById('inquire-bike-img');
  const inquireColorTitle = document.getElementById('inquire-color-title');
  const inqColorSelect = document.getElementById('inq-color');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryConfirmation = document.getElementById('inquiry-confirmation');
  const inquiryOutputText = document.getElementById('inquiry-output-text');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxSubtitle = document.getElementById('lightbox-subtitle');
  const toastEl = document.getElementById('toast');

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch (_) {
      // Fallback below
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast('Copy not available in this browser');
    }
    document.body.removeChild(ta);
  }

  // --------------------------------------------------------------------------
  // 1. Initialize Hero Colorway Studio & Compare Mode
  // --------------------------------------------------------------------------
  function initStudio() {
    COLORWAYS.forEach((c, idx) => {
      // Stage stacked images for smooth crossfade
      const img = document.createElement('img');
      img.src = c.studioImage;
      img.alt = `20 inch JAVA POLKA 10S Carbon Folding Bike in ${c.name} — Decal by Joe Graphic Malaysia`;
      img.className = 'stage-image' + (idx === 0 ? ' is-active' : '');
      img.dataset.colorId = c.id;
      singleStageWrap.appendChild(img);

      // Swatch button
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (idx === 0 ? ' is-active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', idx === 0 ? 'true' : 'false');
      btn.dataset.index = String(idx);
      btn.id = `swatch-${c.id}`;
      btn.innerHTML = `
        <span class="swatch-chip" style="background:${c.swatchBg};" aria-hidden="true"></span>
        <span class="swatch-label">${c.shortLabel}</span>
      `;
      btn.addEventListener('click', () => selectColorway(idx));
      swatchList.appendChild(btn);

      // Compare selects & Inquiry select
      [compareSelectA, compareSelectB, inqColorSelect].forEach((sel) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        sel.appendChild(opt);
      });
    });

    compareSelectA.value = COLORWAYS[0].id;
    compareSelectB.value = COLORWAYS[5].id; // Stealth Black vs Champagne Brown default
    updateCompareImages();

    compareSelectA.addEventListener('change', updateCompareImages);
    compareSelectB.addEventListener('change', updateCompareImages);

    compareToggleBtn.addEventListener('click', () => {
      isComparing = !isComparing;
      studioStage.classList.toggle('is-comparing', isComparing);
      compareToggleBtn.setAttribute('aria-pressed', String(isComparing));
      compareToggleBtn.textContent = isComparing ? 'Single Studio View' : 'Compare Two Finishes';
      if (isComparing) {
        compareSelectA.value = COLORWAYS[activeColorIndex].id;
        if (compareSelectB.value === compareSelectA.value) {
          const nextIdx = (activeColorIndex + 1) % COLORWAYS.length;
          compareSelectB.value = COLORWAYS[nextIdx].id;
        }
        updateCompareImages();
      }
    });

    document.getElementById('stage-prev-btn').addEventListener('click', () => {
      selectColorway((activeColorIndex - 1 + COLORWAYS.length) % COLORWAYS.length);
    });

    document.getElementById('stage-next-btn').addEventListener('click', () => {
      selectColorway((activeColorIndex + 1) % COLORWAYS.length);
    });

    document.getElementById('stage-zoom-btn').addEventListener('click', () => {
      openLightbox(COLORWAYS[activeColorIndex], true);
    });

    // Keyboard navigation when not typing in form fields
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('is-open')) {
        if (e.key === 'Escape') closeLightbox();
        return;
      }
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        selectColorway((activeColorIndex + 1) % COLORWAYS.length);
      } else if (e.key === 'ArrowLeft') {
        selectColorway((activeColorIndex - 1 + COLORWAYS.length) % COLORWAYS.length);
      }
    });
  }

  function updateCompareImages() {
    const cA = COLORWAYS.find((c) => c.id === compareSelectA.value) || COLORWAYS[0];
    const cB = COLORWAYS.find((c) => c.id === compareSelectB.value) || COLORWAYS[5];
    compareImgA.src = cA.studioImage;
    compareImgA.alt = `JAVA POLKA 10S in ${cA.name}`;
    compareImgB.src = cB.studioImage;
    compareImgB.alt = `JAVA POLKA 10S in ${cB.name}`;
  }

  function selectColorway(index, options = {}) {
    activeColorIndex = index;
    const c = COLORWAYS[index];

    document.documentElement.style.setProperty('--bike-accent', c.accent);

    // Update Hero studio images
    singleStageWrap.querySelectorAll('.stage-image').forEach((img, idx) => {
      img.classList.toggle('is-active', idx === index);
    });

    // Update Swatches
    swatchList.querySelectorAll('.swatch-btn').forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    // Update Toolbar Meta
    activeSwatchDot.style.background = c.swatchBg;
    activeColorName.textContent = c.name;
    activeColorDetail.textContent = c.tagline;
    stageCounter.textContent = `${String(index + 1).padStart(2, '0')} / 0${COLORWAYS.length}`;

    // Sync Anatomy bike photo
    anatomyBikeImg.src = c.image;
    anatomyBikeImg.alt = `20 inch JAVA POLKA 10S Carbon Folding Bike in ${c.name} component map`;

    // Sync Gallery cards
    galleryGrid.querySelectorAll('.edition-card').forEach((card, idx) => {
      const selected = idx === index;
      card.classList.toggle('is-selected', selected);
      const btn = card.querySelector('.edition-select-btn');
      if (btn) btn.textContent = selected ? 'Active Finish' : 'Select Finish';
    });

    // Sync Inquiry section
    inquireBikeImg.src = c.image;
    inquireBikeImg.alt = `Selected 20 inch JAVA POLKA 10S in ${c.name}`;
    inquireColorTitle.textContent = `${c.name} · ${c.code.replace('_', ' ')}`;
    if (inqColorSelect.value !== c.id) {
      inqColorSelect.value = c.id;
    }

    // Sync all direct WhatsApp click-to-chat links with active colorway + retail price
    const quickWaMsg = `Hi JAVA Malaysia, I'm interested in the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${c.name} (${c.code}). Could you share current stock and order details?`;
    const quickWaUrl = buildWhatsAppUrl(quickWaMsg);
    [
      'header-whatsapp-btn',
      'hero-whatsapp-btn',
      'hero-wa-number-link',
      'inquire-direct-wa-link',
      'footer-wa-link',
      'wa-float-btn'
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = quickWaUrl;
    });

    dealersDirectory.querySelectorAll('.dealer-wa-link').forEach((link) => {
      const dealerName = link.dataset.dealerName || '';
      const dealerState = link.dataset.dealerState || '';
      const dealerWa = link.dataset.dealerWhatsapp || '';
      const dealerMsg = dealerWa
        ? `Hi ${dealerName}, I'd like to inquire about the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${c.name} (${c.code}). Is it currently in stock?`
        : `Hi JAVA Malaysia, I'd like to inquire about the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${c.name} (${c.code}) via dealer ${dealerName} (${dealerState}).`;
      link.href = buildWhatsAppUrl(dealerMsg, dealerWa || WHATSAPP_NUMBER);
    });

    if (options.scrollToStudio) {
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
    }
  }

  // --------------------------------------------------------------------------
  // 2. Interactive Component Anatomy Explorer
  // --------------------------------------------------------------------------
  function initAnatomy() {
    HOTSPOTS.forEach((spot) => {
      // Pin over image
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'hotspot-pin' + (spot.id === activeHotspotId ? ' is-active' : '');
      pin.style.left = `${spot.x}%`;
      pin.style.top = `${spot.y}%`;
      pin.textContent = spot.num;
      pin.dataset.spotId = spot.id;
      pin.setAttribute('aria-label', `${spot.num}: ${spot.title}`);
      pin.addEventListener('click', () => selectHotspot(spot.id));
      anatomyStage.appendChild(pin);

      // List button in inspector panel
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'anatomy-list-btn' + (spot.id === activeHotspotId ? ' is-active' : '');
      row.dataset.spotId = spot.id;
      row.innerHTML = `
        <span class="anatomy-list-left">
          <span class="anatomy-list-num">${spot.num}</span>
          <span class="anatomy-list-name">${spot.category}</span>
        </span>
        <span class="anatomy-list-value">${spot.shortVal}</span>
      `;
      row.addEventListener('click', () => selectHotspot(spot.id));
      anatomyList.appendChild(row);
    });

    togglePinsBtn.addEventListener('click', () => {
      pinsHidden = !pinsHidden;
      anatomyStage.classList.toggle('pins-hidden', pinsHidden);
      togglePinsBtn.setAttribute('aria-pressed', String(pinsHidden));
      togglePinsBtn.textContent = pinsHidden ? 'Show Pins' : 'Hide Pins';
    });

    selectHotspot(HOTSPOTS[0].id);
  }

  function selectHotspot(id) {
    activeHotspotId = id;
    const spot = HOTSPOTS.find((h) => h.id === id) || HOTSPOTS[0];

    anatomyStage.querySelectorAll('.hotspot-pin').forEach((pin) => {
      pin.classList.toggle('is-active', pin.dataset.spotId === id);
    });
    anatomyList.querySelectorAll('.anatomy-list-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.spotId === id);
    });

    anatomyTag.textContent = `${spot.num} · ${spot.category}`;
    anatomyTitle.textContent = spot.title;
    anatomySpec.textContent = spot.spec;
    anatomyDesc.textContent = spot.description;
  }

  // --------------------------------------------------------------------------
  // 3. Interactive 10-Speed Gear Visualizer (53T × 11–32T on 20×1.95 Kenda)
  // --------------------------------------------------------------------------
  function initGearVisualizer() {
    const maxTeeth = 32;
    CASSETTE_COGS.forEach((cog, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cog-btn' + (idx === activeGearIndex ? ' is-active' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', idx === activeGearIndex ? 'true' : 'false');
      btn.setAttribute('aria-label', `Gear ${cog.gear}, ${cog.teeth} teeth`);

      const heightPct = Math.round((cog.teeth / maxTeeth) * 100);
      btn.innerHTML = `
        <span class="cog-bar" style="height:${Math.max(heightPct, 28)}%;"></span>
        <span class="cog-label">${cog.teeth}T</span>
      `;
      btn.addEventListener('click', () => selectGear(idx));
      cassetteBars.appendChild(btn);
    });

    selectGear(activeGearIndex);
  }

  function selectGear(idx) {
    activeGearIndex = idx;
    const cog = CASSETTE_COGS[idx];
    const chainring = 53;
    const tireCircumferenceM = 1.59; // 20x1.95 (ISO 50-406)
    const ratio = chainring / cog.teeth;
    const speedKmh = (ratio * tireCircumferenceM * 85 * 60) / 1000;

    cassetteBars.querySelectorAll('.cog-btn').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    gearSelectedVal.textContent = `Gear ${cog.gear} · ${cog.teeth}T`;
    gearRatioVal.textContent = `${ratio.toFixed(2)}×`;
    gearSpeedVal.textContent = `${speedKmh.toFixed(1)} km/h`;
    gearTerrainBadge.textContent = cog.character;
    gearNote.textContent = cog.note;
  }

  // --------------------------------------------------------------------------
  // 4. Joe Graphic Malaysia 6-Colorway Gallery
  // --------------------------------------------------------------------------
  function initGallery() {
    COLORWAYS.forEach((c, idx) => {
      const card = document.createElement('article');
      card.className = 'edition-card' + (idx === 0 ? ' is-selected' : '');
      card.innerHTML = `
        <button type="button" class="edition-img-btn" aria-label="Zoom ${c.name} livery">
          <img src="${c.image}" alt="20 inch JAVA POLKA 10S in ${c.name} — Designed by Joe Graphic Malaysia" loading="lazy" />
          <span class="photo-disclaimer photo-disclaimer--compact">*colours may vary in the actual product</span>
        </button>
        <div class="edition-body">
          <div class="edition-head">
            <div class="edition-title-wrap">
              <span class="swatch-chip" style="background:${c.swatchBg};width:16px;height:16px;" aria-hidden="true"></span>
              <h3 class="edition-title">${c.name}</h3>
            </div>
            <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">0${idx + 1}</span>
          </div>
          <p class="edition-desc">${c.description}</p>
          <div class="edition-actions">
            <button type="button" class="edition-select-btn">${idx === 0 ? 'Active Finish' : 'Select Finish'}</button>
            <button type="button" class="edition-zoom-link">Zoom</button>
          </div>
        </div>
      `;

      card.querySelector('.edition-img-btn').addEventListener('click', () => openLightbox(c));
      card.querySelector('.edition-zoom-link').addEventListener('click', () => openLightbox(c));
      card.querySelector('.edition-select-btn').addEventListener('click', () => {
        selectColorway(idx, { scrollToStudio: true });
        showToast(`Switched studio to ${c.name}`);
      });

      galleryGrid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // 5. Filterable Technical Specification Sheet
  // --------------------------------------------------------------------------
  function initSpecs() {
    SPECS.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'spec-row';
      row.dataset.cat = item.cat;
      row.innerHTML = `
        <div class="spec-key">${item.key}</div>
        <div class="spec-val">${item.val}</div>
        <div class="spec-cat">${item.catLabel}</div>
      `;
      specSheet.appendChild(row);
    });

    specFilterTabs.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        specFilterTabs.querySelectorAll('.filter-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        specSheet.querySelectorAll('.spec-row').forEach((row) => {
          const show = filter === 'all' || row.dataset.cat === filter;
          row.classList.toggle('is-hidden', !show);
        });
      });
    });

    document.getElementById('copy-specs-btn').addEventListener('click', () => {
      const text = [
        '20" JAVA MALAYSIA 10S POLKA CARBON FOLDING BIKE (DECAL BY JOE GRAPHIC MALAYSIA)',
        `RETAIL PRICE : ${RETAIL_PRICE} | WHATSAPP : ${WHATSAPP_DISPLAY}`,
        '------------------------------------------------------------',
        'FRAME : CARBON',
        'FORK : CARBON',
        'HANDLE : CARBON',
        'SEATPOST : CARBON',
        'SHIFTER : SHIMANO TIAGRA 10S',
        'RD : SHIMANO TIAGRA 10S',
        'BRAKE : SHIMANO MT200 HYDRAULIC DISC',
        'CRANK : 53T HOLLOW',
        'CASSETTE : 11-32T',
        'TIRE : 20X1.95 KENDA',
        'WHEELSET : 20" ALUMINIUM STRAIGHT PULL LOUD HUB',
        'WEIGHT : 9.9 KG (WITHOUT PEDALS)',
        'UNFOLDED SIZE : 1500 X 990 MM (WHEELBASE 1000 MM)',
        'FOLDED SIZE : 800 X 450 X 700 MM',
        'COLORWAYS : BLACK / WHITE / RED / BLUE / PURPLE / CHAMPAGNE BROWN'
      ].join('\n');
      copyText(text, 'Full spec sheet copied to clipboard');
    });
  }

  // --------------------------------------------------------------------------
  // 6. Order / Dealer Inquiry Form & Lightbox & Mobile Menu
  // --------------------------------------------------------------------------
  function initInquiry() {
    const openGeneratedWaBtn = document.getElementById('open-generated-wa-btn');

    inqColorSelect.addEventListener('change', () => {
      const idx = COLORWAYS.findIndex((c) => c.id === inqColorSelect.value);
      if (idx !== -1) selectColorway(idx);
    });

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim() || 'Prospective Rider';
      const phone = document.getElementById('inq-phone').value.trim() || 'Not provided';
      const color = COLORWAYS[activeColorIndex];
      const type = document.getElementById('inq-type').value;
      const notes = document.getElementById('inq-notes').value.trim();

      const summary = [
        'Hi JAVA Malaysia Team,',
        `I would like to inquire about the 20" JAVA POLKA 10S Carbon Folding Bike (Decal by Joe Graphic Malaysia).`,
        '',
        `• Retail Price: ${RETAIL_PRICE}`,
        `• Preferred Colorway: ${color.name} (${color.code})`,
        `• Inquiry Type: ${type}`,
        `• Name: ${name}`,
        `• Contact: ${phone}`,
        notes ? `• Notes: ${notes}` : null,
        '',
        'Key Specs: Full Carbon (Frame/Fork/Handle/Seatpost) · Shimano Tiagra 10S · Shimano MT200 Hydraulic Disc · 53T Hollow · 11-32T · 20x1.95 Kenda · 20" Straight Pull Loud Hub.'
      ]
        .filter((line) => line !== null)
        .join('\n');

      const waUrl = buildWhatsAppUrl(summary);
      inquiryOutputText.textContent = summary;
      if (openGeneratedWaBtn) openGeneratedWaBtn.href = waUrl;
      inquiryConfirmation.classList.add('is-visible');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp chat with your inquiry');
    });

    document.getElementById('copy-inquiry-btn').addEventListener('click', () => {
      const color = COLORWAYS[activeColorIndex];
      const msg = `Hi JAVA Malaysia, I'm interested in the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${color.name}. Could you share current stock and delivery details?`;
      copyText(msg, `Quick inquiry for ${color.name} copied`);
    });

    document.getElementById('copy-generated-btn').addEventListener('click', () => {
      copyText(inquiryOutputText.textContent, 'Inquiry message copied to clipboard');
    });
  }

  function openLightbox(colorway, useStudio = false) {
    const lightboxStageEl = lightbox.querySelector('.lightbox-stage');
    if (lightboxStageEl) {
      lightboxStageEl.classList.toggle('is-studio', Boolean(useStudio));
    }
    lightboxImg.src = useStudio ? colorway.studioImage : colorway.image;
    lightboxImg.alt = `Full resolution view of 20 inch JAVA POLKA 10S in ${colorway.name}`;
    lightboxTitle.textContent = colorway.name;
    lightboxSubtitle.textContent = `${colorway.tagline} · Decal by Joe Graphic Malaysia`;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initChrome() {
    document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5b. Authorized Dealers Directory (Grouped by Malaysian State)
  // --------------------------------------------------------------------------
  function initDealers() {
    const totalDealers = DEALERS_BY_STATE.reduce((sum, g) => sum + g.dealers.length, 0);

    const makeFilterBtn = (id, label, active) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab' + (active ? ' is-active' : '');
      btn.dataset.stateFilter = id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));
      btn.textContent = label;
      btn.addEventListener('click', () => filterDealersByState(id));
      return btn;
    };

    dealerFilterTabs.appendChild(makeFilterBtn('all', `All States (${totalDealers})`, true));
    DEALERS_BY_STATE.forEach((group) => {
      const titleCase = group.state
        .toLowerCase()
        .replace(/\b\w/g, (ch) => ch.toUpperCase());
      dealerFilterTabs.appendChild(makeFilterBtn(group.id, titleCase, false));
    });

    DEALERS_BY_STATE.forEach((group, idx) => {
      const section = document.createElement('div');
      section.className = 'dealer-state-group';
      section.dataset.stateId = group.id;

      const countLabel = group.dealers.length === 1 ? '1 Dealer' : `${group.dealers.length} Dealers`;

      section.innerHTML = `
        <div class="dealer-state-header">
          <h3 class="dealer-state-title">
            <span class="dealer-state-index">0${idx + 1}</span>
            <span>${group.state}</span>
          </h3>
          <span class="dealer-state-count">${countLabel}</span>
        </div>
        <div class="dealer-cards-grid"></div>
      `;

      const grid = section.querySelector('.dealer-cards-grid');

      group.dealers.forEach((dealer) => {
        const mapsQuery = encodeURIComponent(`${dealer.name}, ${dealer.address}`);
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
        const activeColor = COLORWAYS[activeColorIndex];
        const initialMsg = dealer.whatsapp
          ? `Hi ${dealer.name}, I'd like to inquire about the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${activeColor.name} (${activeColor.code}). Is it currently in stock?`
          : `Hi JAVA Malaysia, I'd like to inquire about the 20" JAVA POLKA 10S Carbon Folding Bike (${RETAIL_PRICE}) in ${activeColor.name} (${activeColor.code}) via dealer ${dealer.name} (${group.state}).`;
        const initialWaUrl = buildWhatsAppUrl(initialMsg, dealer.whatsapp || WHATSAPP_NUMBER);

        const phoneLine = dealer.whatsappDisplay
          ? `<div class="dealer-phone mono">WhatsApp: ${dealer.whatsappDisplay}</div>`
          : '';

        const card = document.createElement('article');
        card.className = 'dealer-card';
        card.innerHTML = `
          <div class="dealer-card-top">
            <h4 class="dealer-name">${dealer.name}</h4>
            <p class="dealer-address">${dealer.address}</p>
            ${phoneLine}
          </div>
          <div class="dealer-actions">
            <a
              href="${initialWaUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="dealer-action-btn dealer-action-btn--wa dealer-wa-link"
              data-dealer-name="${dealer.name}"
              data-dealer-state="${group.state}"
              data-dealer-whatsapp="${dealer.whatsapp || ''}"
              aria-label="WhatsApp ${dealer.name}"
            >
              WhatsApp
            </a>
            <a
              href="${mapsUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="dealer-action-btn"
              aria-label="Open ${dealer.name} in Google Maps"
            >
              Open in Maps
            </a>
            <button type="button" class="dealer-action-btn dealer-action-btn--ghost dealer-copy-btn">
              Copy Address
            </button>
          </div>
        `;

        card.querySelector('.dealer-copy-btn').addEventListener('click', () => {
          const copyContent = dealer.whatsappDisplay
            ? `${dealer.name}\n${dealer.address}\nWhatsApp: ${dealer.whatsappDisplay}`
            : `${dealer.name}\n${dealer.address}`;
          copyText(copyContent, `${dealer.name} details copied`);
        });

        grid.appendChild(card);
      });

      dealersDirectory.appendChild(section);
    });

    dealersCount.textContent = `${totalDealers} Dealers · ${DEALERS_BY_STATE.length} States`;
  }

  function filterDealersByState(stateId) {
    dealerFilterTabs.querySelectorAll('.filter-tab').forEach((tab) => {
      const active = tab.dataset.stateFilter === stateId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    let visibleDealers = 0;
    let visibleStates = 0;

    dealersDirectory.querySelectorAll('.dealer-state-group').forEach((groupEl) => {
      const show = stateId === 'all' || groupEl.dataset.stateId === stateId;
      groupEl.classList.toggle('is-hidden', !show);
      if (show) {
        visibleStates += 1;
        visibleDealers += groupEl.querySelectorAll('.dealer-card').length;
      }
    });

    const dLabel = visibleDealers === 1 ? '1 Dealer' : `${visibleDealers} Dealers`;
    const sLabel = visibleStates === 1 ? '1 State' : `${visibleStates} States`;
    dealersCount.textContent = `${dLabel} · ${sLabel}`;
  }

  // Boot
  initStudio();
  initAnatomy();
  initGearVisualizer();
  initGallery();
  initSpecs();
  initDealers();
  initInquiry();
  initChrome();
  selectColorway(0);
})();
