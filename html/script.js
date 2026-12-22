// show or hide the menu on phones
function openMenu() {
  var x = document.getElementById("links");
  x.classList.toggle("open");
}

// open a modal
function openModal(id) {
  document.getElementById(id).style.display = "block";
}

// close a modal
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// close a modal when the dark background around it is clicked
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// show a bigger picture
function showPicture(link) {
  var img = link.tagName === "IMG" ? link : link.getElementsByTagName("img")[0];
  var big = document.getElementById("big");

  big.src = img.src;
  big.alt = img.alt;
  openModal("zoom");
}

// big pic title and description
function openProject(link, file) {
  var heading = link.getElementsByTagName("h3")[0];
  var words = link.getElementsByTagName("p")[0];
  var img = link.getElementsByTagName("img")[0];
  var bigPicture = document.getElementById("detailsImg");
  var projectImages = document.getElementById("projectImages");
  var detailImages = link.dataset.detailImages
    ? link.dataset.detailImages.split("|")
    : link.dataset.detailImage
      ? [link.dataset.detailImage]
      : [];
  var detailAlts = link.dataset.detailAlts
    ? link.dataset.detailAlts.split("|")
    : [link.dataset.detailAlt || ""];
  var pdfLink = document.getElementById("pdfLink");

  projectImages.replaceChildren(bigPicture);
  projectImages.classList.toggle("single", detailImages.length === 0);
  projectImages.classList.toggle("compact-rows", Boolean(link.dataset.fullWidthImage));
  bigPicture.src = img.src;
  bigPicture.alt = img.alt;
  for (var i = 0; i < detailImages.length; i++) {
    var extraPicture = document.createElement("img");
    extraPicture.className = "big";
    if (detailImages[i] === link.dataset.fullWidthImage) {
      extraPicture.classList.add("full-width");
    }
    extraPicture.src = detailImages[i];
    extraPicture.alt = detailAlts[i] || "";
    extraPicture.onclick = function () {
      showPicture(this);
    };
    projectImages.appendChild(extraPicture);
  }

  //title and description
  // picture's alt text is used as the title if no headings and ps etc
  if (heading && words) {
    document.getElementById("title").textContent = heading.textContent;
    document.getElementById("text").textContent = words.textContent;
  } else {
    document.getElementById("title").textContent = img.alt;
    document.getElementById("text").textContent = "";
  }

  //   pdf link only if there is a pdf file 
  if (file) {
    pdfLink.href = file;
    pdfLink.style.display = "block";
  } else {
    pdfLink.style.display = "none";
  }

  openModal("details");
}

// filtering the project gallery
function filterGallery(type, button) {
  var items = document.querySelectorAll(".photo, .heading");
  var buttons = document.getElementsByClassName("filter");
  var i;

  // take "show" off everything n add it back to the ones that match 
  for (i = 0; i < items.length; i++) {
    items[i].classList.remove("show");
    if (type == "all" || items[i].classList.contains(type)) {
      items[i].classList.add("show");
    }
  }

  // underline the button that was clicked
  for (i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  button.classList.add("active");
}

// show all when the gallery page opens as a uhh deafult

var first = document.querySelector(".filter");
if (first) {
  filterGallery("all", first);
}
