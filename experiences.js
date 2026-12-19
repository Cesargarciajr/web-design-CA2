/* jshint esversion: 6, browser: true */
/* globals bootstrap */

document.addEventListener('DOMContentLoaded', function () {
  /*
    This object stores the extra information shown in the modal.
    Each key matches the data-experience-id used in the HTML cards.
  */
  const experienceDetails = {
    'hurling-final': {
      title: 'County Final Hurling Weekend',
      image: 'images/parteen.jpg',
      imageAlt: 'Hurling players competing in a match',
      location: 'Clare',
      duration: '1 Day',
      price: 150,
      description: 'Enjoy a local hurling matchday with food, community stories and the county final at Cusack Park.',
      highlights: ['Breakfast with local hosts', 'Guided introduction to Ennis', 'Ticket for the county final'],
      note: 'Available on selected match dates only. Send an enquiry to check availability.'
    },
    'play-match': {
      title: 'Hurling and Camogie Skills Day',
      image: 'images/camogie.jpg',
      imageAlt: 'Camogie players competing for the ball',
      location: 'Clare',
      duration: '1 Day',
      price: 250,
      description: 'Learn basic hurling and camogie skills with local coaches in a friendly and supervised club session.',
      highlights: ['Equipment provided', 'Beginner coaching session', 'Friendly skills challenge'],
      note: 'Participants should wear suitable sports clothing and follow the coach safety instructions.'
    },
    'bohs': {
      title: 'Bohemians FC Matchday Experience',
      image: 'images/bohs.jpg',
      imageAlt: 'Football players during a League of Ireland match',
      location: 'Dublin',
      duration: '1 Day',
      price: 299,
      description: 'Discover League of Ireland football culture with a stadium visit, local stories and a match ticket.',
      highlights: ['Pre-match stadium introduction', 'Reserved match ticket', 'Local football history'],
      note: 'Match dates and access depend on the official fixture schedule.'
    },
    'doolin-pub': {
      title: 'Doolin Traditional Pub Tour',
      image: 'images/gorgeous_doolin1.jpg',
      imageAlt: 'Colourful buildings in Doolin at sunset',
      location: 'Doolin, Clare',
      duration: '1 Day',
      price: 150,
      description: 'Visit selected traditional pubs and hear how music and hospitality shaped village life in Doolin.',
      highlights: ['Local guide', 'Traditional music stories', 'Four included refreshments'],
      note: 'Alcohol is only available to visitors aged 18 or over. Non-alcoholic options are available.'
    },
    'doolin-food': {
      title: 'Doolin Food and Cafe Tour',
      image: 'images/gorgeous_doolin2.jpg',
      imageAlt: 'Cattle grazing near the village of Doolin',
      location: 'Doolin, Clare',
      duration: '1-2 Days',
      price: 250,
      description: 'Meet selected local food businesses and sample dishes while learning about ingredients and producers.',
      highlights: ['Cafe and restaurant visits', 'Food samples included', 'Meet local producers'],
      note: 'Tell us about allergies or dietary requirements when sending your enquiry.'
    },
    'doolin-hike': {
      title: 'Doolin and Crab Island Hike',
      image: 'images/gorgeous_doolin3.jpg',
      imageAlt: 'Village road and colourful buildings in Doolin',
      location: 'Doolin, Clare',
      duration: '1 Day',
      price: 100,
      description: 'Walk through the Doolin landscape with a guide and finish with coastal views towards Crab Island.',
      highlights: ['Guided village walk', 'Coastal viewpoints', 'Local landscape stories'],
      note: 'The route may change in poor weather. Wear suitable walking shoes and a waterproof jacket.'
    },
    'collins': {
      title: 'The Michael Collins Experience',
      image: 'images/michael_collins.jpg',
      imageAlt: 'Historical photograph of Michael Collins',
      location: 'Cork',
      duration: '1 Day',
      price: 150,
      description: 'Visit selected County Cork locations connected with Michael Collins and modern Irish history.',
      highlights: ['Historical introduction', 'Visit to key locations', 'Guided discussion'],
      note: 'This is an educational visitor experience. The itinerary depends on opening hours and transport.'
    },
    'famine': {
      title: 'Great Famine Heritage Journey',
      image: 'images/famine.jpg',
      imageAlt: 'Famine Memorial sculptures beside the River Liffey in Dublin',
      location: 'West of Ireland',
      duration: '1 Day',
      price: 250,
      description: 'A respectful introduction to memorials, records and community stories connected with the Great Famine.',
      highlights: ['Museum or heritage visit', 'Local historical context', 'Memorial stop'],
      note: 'The subject is presented respectfully and may include difficult historical material.'
    },
    'hume': {
      title: 'The John Hume Experience',
      image: 'images/john_hume.jpg',
      imageAlt: 'Black-and-white photograph of John Hume being confronted by an armed soldier in Derry',
      location: 'Derry',
      duration: '1 Day',
      price: 200,
      description: 'Walk through Derry while learning about John Hume, civil rights and the Northern Ireland peace process.',
      highlights: ['Guided city walk', 'Peace and civil rights history', 'Important local landmarks'],
      note: 'The experience presents historical subjects from an educational and respectful perspective.'
    },
    'bog': {
      title: 'Guided Bogland Adventure',
      image: 'images/bog.jpg',
      imageAlt: 'Irish bogland and distant hills',
      location: 'Cavan',
      duration: '1 Day',
      price: 175,
      description: 'Discover the ecology and landscape of an Irish bog with a local guide and suitable outdoor equipment.',
      highlights: ['Guided safe route', 'Bog ecology introduction', 'Outdoor equipment advice'],
      note: 'The route is weather dependent. Visitors must remain with the guide and use the marked path.'
    },
    'foxes': {
      title: 'Fantastic Irish Foxes',
      image: 'images/fox.jpg',
      imageAlt: 'Close view of a red fox',
      location: 'Cork',
      duration: '1 Evening',
      price: 100,
      description: 'Join a responsible evening wildlife walk and learn about fox behaviour without disturbing the animals.',
      highlights: ['Wildlife guide', 'Responsible observation', 'Urban ecology facts'],
      note: 'Wildlife sightings cannot be guaranteed. Flash photography and feeding animals are not allowed.'
    },
    'ros-na-run': {
      title: 'Irish-Language TV Studio Experience',
      image: 'images/ros_na_run.jpg',
      imageAlt: 'Ros na Run television programme logo',
      location: 'Galway',
      duration: '1-3 Days',
      price: 400,
      description: 'Learn how an Irish-language television programme is planned and produced during a studio experience.',
      highlights: ['Production introduction', 'Studio tour where available', 'Irish-language media insight'],
      note: 'Studio access is subject to production schedules and must be confirmed before travel.'
    },
    'weather': {
      title: 'Irish Weather Optimism Tour',
      image: 'images/rain.jpg',
      imageAlt: 'Humorous image about Irish rain',
      location: 'Westmeath',
      duration: '1 Day',
      price: 150,
      description: 'A light-hearted outdoor tour about Irish weather, forecasting, local expressions and practical preparation.',
      highlights: ['Simple forecasting lesson', 'Local weather stories', 'Outdoor walking route'],
      note: 'The tour normally continues in light rain. Severe weather may require rescheduling.'
    },
    'grand-tour': {
      title: 'The Grand Tour',
      image: 'images/grand.jpg',
      imageAlt: 'Framed print showing the Irish expression it is grand',
      location: 'Dublin',
      duration: '1 Day',
      price: 150,
      description: 'Explore Irish expressions, conversation and comedy through the many different meanings of the word grand.',
      highlights: ['Local comedy guide', 'Language and culture examples', 'Interactive conversation stops'],
      note: 'The route and performers may vary. Final details are supplied after an enquiry.'
    },
    'potholes': {
      title: 'Mind the Pothole Scenic Byway',
      image: 'images/potholes.jpg',
      imageAlt: 'Country road with several potholes',
      location: 'Donegal',
      duration: '1 Day',
      price: 100,
      description: 'Take a humorous guided journey through Donegal scenery while hearing stories about rural roads and places.',
      highlights: ['Donegal viewpoints', 'Local guide stories', 'Planned photo stops'],
      note: 'The driver follows normal road-safety rules. The route may change because of road conditions.'
    }
  };

  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const resetButton = document.getElementById('resetFilters');
  const cards = document.querySelectorAll('.experience-column');
  const resultSummary = document.getElementById('resultSummary');
  const noResults = document.getElementById('noResults');
  const favouriteButtons = document.querySelectorAll('.favourite-btn');
  const modalElement = document.getElementById('experienceModal');
  const modalFavouriteButton = document.getElementById('modalFavouriteBtn');

  /*
    Favourites are saved in localStorage so they survive a page reload.
    try/catch is used because storage can be blocked (e.g. private browsing);
    the feature still works for the current visit if that happens.
  */
  const FAVOURITES_KEY = 'emeraldFavourites';

  function loadFavourites() {
    try {
      const stored = JSON.parse(localStorage.getItem(FAVOURITES_KEY));
      // Only keep IDs that still exist, in case the experience list changes.
      return Array.isArray(stored) ?
        stored.filter(function (id) { return id in experienceDetails; }) :
        [];
    } catch (error) {
      return [];
    }
  }

  function saveFavourites() {
    try {
      localStorage.setItem(FAVOURITES_KEY, JSON.stringify(savedExperiences));
    } catch (error) {
      // Not saved, but the favourite still toggles on the page.
    }
  }

  const savedExperiences = loadFavourites();

  function updateSummary(visibleCount) {
    const experienceWord = visibleCount === 1 ? 'experience' : 'experiences';
    const favouriteWord = savedExperiences.length === 1 ? 'favourite' : 'favourites';
    resultSummary.textContent = 'Showing ' + visibleCount + ' ' + experienceWord +
      ' - ' + savedExperiences.length + ' ' + favouriteWord;
  }

  function filterExperiences() {
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;
    let visibleCount = 0;

    cards.forEach(function (card) {
      const cardCategory = card.dataset.category;
      const cardPrice = Number(card.dataset.price);
      const categoryMatches = selectedCategory === 'all' || cardCategory === selectedCategory;
      const priceMatches = selectedPrice === 'all' || cardPrice <= Number(selectedPrice);

      card.hidden = !(categoryMatches && priceMatches);

      if (!card.hidden) {
        visibleCount += 1;
      }
    });

    noResults.classList.toggle('d-none', visibleCount !== 0);
    updateSummary(visibleCount);
  }

  function isFavourite(experienceId) {
    return savedExperiences.includes(experienceId);
  }

  function updateFavouriteButton(button, saved) {
    const icon = button.querySelector('i');
    const label = button.querySelector('span');

    button.setAttribute('aria-pressed', saved);
    icon.className = saved ? 'fa-solid fa-heart me-1' : 'fa-regular fa-heart me-1';

    if (button.id === 'modalFavouriteBtn') {
      label.textContent = saved ? 'Saved to favourites' : 'Save to favourites';
    } else {
      label.textContent = saved ? 'Saved' : 'Save';
    }
  }

  function refreshFavouriteButtons(experienceId) {
    const saved = isFavourite(experienceId);

    document.querySelectorAll('[data-experience-id="' + experienceId + '"]').forEach(function (element) {
      if (element.classList.contains('favourite-btn')) {
        updateFavouriteButton(element, saved);
      }
    });

    if (modalElement.dataset.currentExperience === experienceId) {
      updateFavouriteButton(modalFavouriteButton, saved);
    }
  }

  function toggleFavourite(experienceId) {
    const savedIndex = savedExperiences.indexOf(experienceId);

    if (savedIndex === -1) {
      savedExperiences.push(experienceId);
    } else {
      savedExperiences.splice(savedIndex, 1);
    }

    saveFavourites();
    refreshFavouriteButtons(experienceId);
    filterExperiences();
  }

  function fillModal(experienceId) {
    const experience = experienceDetails[experienceId];

    if (!experience) {
      return;
    }

    modalElement.dataset.currentExperience = experienceId;
    document.getElementById('experienceModalTitle').textContent = experience.title;
    document.getElementById('modalImage').src = experience.image;
    document.getElementById('modalImage').alt = experience.imageAlt;
    document.getElementById('modalLocation').textContent = experience.location;
    document.getElementById('modalDuration').textContent = experience.duration;
    document.getElementById('modalPrice').textContent = 'EUR ' + experience.price;
    document.getElementById('experienceModalDescription').textContent = experience.description;
    document.getElementById('modalNote').textContent = experience.note;
    document.getElementById('modalEnquireLink').href =
      'contact.html?experience=' + encodeURIComponent(experienceId);

    const highlightsList = document.getElementById('modalHighlights');
    highlightsList.innerHTML = '';

    experience.highlights.forEach(function (highlight) {
      const listItem = document.createElement('li');
      listItem.className = 'list-group-item';
      listItem.textContent = highlight;
      highlightsList.appendChild(listItem);
    });

    updateFavouriteButton(modalFavouriteButton, isFavourite(experienceId));
  }

  categoryFilter.addEventListener('change', filterExperiences);
  priceFilter.addEventListener('change', filterExperiences);

  resetButton.addEventListener('click', function () {
    categoryFilter.value = 'all';
    priceFilter.value = 'all';
    filterExperiences();
    categoryFilter.focus();
  });

  favouriteButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      toggleFavourite(button.dataset.experienceId);
    });
  });

  modalElement.addEventListener('show.bs.modal', function (event) {
    // When a "View Details" button opens the modal, it tells us which experience to show.
    // When the modal is opened from a link (see below), it has already been filled.
    const openingButton = event.relatedTarget;
    if (openingButton) {
      fillModal(openingButton.dataset.experienceId);
    }
  });

  modalFavouriteButton.addEventListener('click', function () {
    toggleFavourite(modalElement.dataset.currentExperience);
  });

  // Show the hearts for any favourites saved on a previous visit.
  savedExperiences.forEach(refreshFavouriteButtons);

  filterExperiences();

  /*
    Open a specific experience from a link, e.g. the home page's
    "View Experience" buttons: experiences.html?experience=collins
    The matching card is scrolled into view behind the modal, and focus
    returns to its "View Details" button when the modal is closed.
  */
  function openLinkedExperience() {
    const linkedId = new URLSearchParams(window.location.search).get('experience');

    if (!linkedId || !experienceDetails[linkedId]) {
      return;
    }

    const detailsButton = document.querySelector(
      '[data-bs-target="#experienceModal"][data-experience-id="' + linkedId + '"]'
    );

    if (detailsButton) {
      detailsButton.closest('.experience-column').scrollIntoView({ block: 'center' });

      modalElement.addEventListener('hidden.bs.modal', function () {
        detailsButton.focus();
      }, { once: true });
    }

    fillModal(linkedId);
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  }

  openLinkedExperience();
});
