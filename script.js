function copyNodes(text) {
  return text.split(/(\*[^*\n]+\*|\n)/).map(part => {
    if (part === "\n") return document.createElement("br");
    if (!part.startsWith("*") || !part.endsWith("*") || part.length < 3) {
      return document.createTextNode(part);
    }

    const emphasis = document.createElement("em");
    emphasis.textContent = part.slice(1, -1);
    return emphasis;
  });
}

const editableCopy = typeof portfolioContent === "undefined" ? {} : portfolioContent;
document.querySelectorAll("[data-copy]").forEach(element => {
  const value = element.dataset.copy.split(".").reduce((section, key) => section?.[key], editableCopy);

  if (typeof value === "string") {
    element.replaceChildren(...copyNodes(value));
  }

  if (Array.isArray(value)) {
    const itemTag = element.tagName === "UL" ? "li" : "p";
    const items = value.map(entry => {
      const item = document.createElement(itemTag);
      if (typeof entry === "string") {
        item.append(...copyNodes(entry));
      } else {
        const label = document.createElement("b");
        label.textContent = entry.label;
        item.append(label, " ", ...copyNodes(entry.text));
      }
      return item;
    });
    element.replaceChildren(...items);
  }
});

const showreel = document.querySelector(".hero-reel");
showreel.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const iframe = document.createElement("iframe");
  iframe.className = "header-video";
  iframe.src = showreel.dataset.embed;
  iframe.title = "Lewis Andrew Broad's portfolio showreel";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  showreel.replaceWith(iframe);
  iframe.focus();
});

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const videoWrapper = entry.target;
      const iframe = document.createElement('iframe');
      iframe.src = videoWrapper.getAttribute('data-src');
      iframe.title = videoWrapper.querySelector('img')?.alt || 'Project video';
      iframe.width = '100%';
      iframe.height = '400';
      iframe.frameBorder = '0';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;

      videoWrapper.innerHTML = ''; // Clear placeholder
      videoWrapper.appendChild(iframe);
      observer.unobserve(videoWrapper);
    }
  });
}, {
  threshold: 0.5 
});




// Observe each video wrapper element
document.querySelectorAll('.video').forEach(video => {
  observer.observe(video);
});

// Get modal elements
var modal = document.getElementById("myModal");
var modalImg = document.getElementById("img01");
var closeButton = document.getElementsByClassName("close")[0];
var prevButton = document.getElementById("prev");
var nextButton = document.getElementById("next");

// Get all images except those with class "no-modal" or videos
var images = document.querySelectorAll('img:not(.no-modal):not([data-is-video])');
var imageArray = Array.from(images); // Convert NodeList to Array
var currentIndex = 0;

// Function to open modal with selected image
function openModal(index) {
currentIndex = index;
modal.style.display = "flex";
modalImg.src = imageArray[currentIndex].src;
modalImg.alt = imageArray[currentIndex].alt;

imageArray[currentIndex].classList.add("no-hover");
document.body.classList.add("modal-open"); // ✅ add this
}

// Loop through images and add click event listener
images.forEach((img, index) => {
img.onclick = function() {
  openModal(index);
};
});
modalImg.onclick = function(event) {
    event.stopPropagation(); // Prevents the click event from propagating up to the modal
  };
// Function to find the next valid image index
function getNextValidIndex(startIndex, direction) {
let newIndex = startIndex;
do {
  newIndex = (newIndex + direction + imageArray.length) % imageArray.length;
} while (imageArray[newIndex].classList.contains("no-modal") || imageArray[newIndex].dataset.isVideo);
return newIndex;
}

// Function to show previous image
function showPrevImage() {
currentIndex = getNextValidIndex(currentIndex, -1);
openModal(currentIndex);
}

// Function to show next image
function showNextImage() {
currentIndex = getNextValidIndex(currentIndex, 1);
openModal(currentIndex);
}

// Add click event listeners for navigation
prevButton.onclick = showPrevImage;
nextButton.onclick = showNextImage;

// Keyboard navigation support
document.addEventListener("keydown", function(event) {
if (modal.style.display === "flex") {
  if (event.key === "ArrowLeft") showPrevImage();
  if (event.key === "ArrowRight") showNextImage();
  if (event.key === "Escape") {modal.style.display = "none";document.body.classList.remove("modal-open");} // ✅ remove this
}
});

// Close modal when clicking the close button
closeButton.onclick = function() {
modal.style.display = "none";
imageArray[currentIndex].classList.remove("no-hover");
document.body.classList.remove("modal-open"); // ✅ remove this
};

// Close modal when clicking outside the image
modal.onclick = function(event) {
if (event.target === modal) {
  modal.style.display = "none";
  imageArray[currentIndex].classList.remove("no-hover");
  document.body.classList.remove("modal-open"); // ✅ remove this
}
};



// Select all links with the class .clickable-image
const clickableLinks = document.querySelectorAll('.clickable-image');

// Add event listener to prevent default link navigation
clickableLinks.forEach(link => {
link.addEventListener('click', function(event) {
  event.preventDefault();
  if (event.target === link) link.querySelector('img').click();
});
});

const carousel = document.querySelector('.carousel-track');
const leftBtn = document.querySelector('.carousel-btn.left');
const rightBtn = document.querySelector('.carousel-btn.right');


let scrollInterval;

leftBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: -320, behavior: 'smooth' });
});

rightBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: 320, behavior: 'smooth' });
});
function startScrolling(direction) {
  stopScrolling(); // clear any previous intervals
  scrollInterval = setInterval(() => {
    carousel.scrollLeft += direction * 10; // Adjust speed here
  }, 16); // ~60fps
}

function stopScrolling() {
  clearInterval(scrollInterval);
}

// Event listeners
leftBtn.addEventListener('mousedown', () => startScrolling(-1));
rightBtn.addEventListener('mousedown', () => startScrolling(1));

document.addEventListener('mouseup', stopScrolling);
document.addEventListener('mouseleave', stopScrolling);
//carousel.addEventListener('scroll', () => {
 // if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 1) {
    // Reached end – go back to start
   // carousel.scrollLeft = 0;
 // }
  //if (carousel.scrollLeft === 0) {
    // Optional: scroll to end (for reverse loop)
    // scrollContainer.scrollLeft = scrollContainer.scrollWidth;
  //}
//});
const portfolioTabs = document.querySelectorAll(".tab-btn");
portfolioTabs.forEach(button => {
  button.addEventListener("click", () => {
    const tab = button.dataset.tab;

    portfolioTabs.forEach(tabButton => {
      const isActive = tabButton === button;
      tabButton.classList.toggle("active", isActive);
      tabButton.setAttribute("aria-pressed", String(isActive));
    });

    // Hide all tab panels
    document.querySelectorAll(".tab-panel").forEach(panel => panel.style.display = "none");

    // Show selected panel
    document.getElementById(tab).style.display = "block";
  });
});

const pageLinks = Array.from(document.querySelectorAll(".navbar li a"));
const pages = pageLinks.map(link => document.getElementById(link.hash.slice(1)));
const homePage = pages[0];
const siteHeader = document.querySelector(".site-header");

function showPageFromHash() {
  const linkedPage = pages.find(page => location.hash === `#${page.id}`);
  const activePage = linkedPage || homePage;

  pages.forEach((page, index) => {
    const isActive = page === activePage;
    page.hidden = !isActive;

    if (isActive) {
      pageLinks[index].setAttribute("aria-current", "location");
    } else {
      pageLinks[index].removeAttribute("aria-current");
    }
  });

  siteHeader.hidden = activePage !== homePage;
  if (linkedPage === homePage) {
    homePage.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", showPageFromHash);
showPageFromHash();

document.querySelector("[data-back-to-top]").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo(0, 0);
});

document.querySelectorAll(".video-tab-btn").forEach(button => {
  button.addEventListener("click", () => {
    const videoId = button.dataset.video;

    // Remove active state from all buttons and panels
    document.querySelectorAll(".video-tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".video-panel").forEach(panel => {
      panel.classList.remove("active");

      // 🔴 Stop video playback when panel is hidden
      const videoDiv = panel.querySelector(".video");
      if (videoDiv) {
        const thumbnail = `<img src="${videoDiv.querySelector('img')?.src || `https://img.youtube.com/vi/${videoDiv.dataset.src.split('/embed/')[1].split('?')[0]}/hqdefault.jpg`}" class="no-modal">`;
        videoDiv.innerHTML = thumbnail; // Replace iframe with thumbnail
      }
    });

    // Activate the selected tab
    button.classList.add("active");
    const activePanel = document.getElementById(videoId);
    activePanel.classList.add("active");

    // 🟢 Start playing the video for the active tab
    const videoDiv = activePanel.querySelector(".video");
    if (videoDiv) {
      const iframe = document.createElement("iframe");
      iframe.src = videoDiv.dataset.src;
      iframe.title = button.textContent.trim();
      iframe.width = "100%";
      iframe.height = "400";
      iframe.frameBorder = "0";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      videoDiv.innerHTML = ""; // Clear thumbnail
      videoDiv.appendChild(iframe);
    }
  });
});

