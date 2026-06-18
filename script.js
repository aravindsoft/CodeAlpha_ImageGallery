// script.js – complete gallery logic

var myImages = [
    { src: 'https://picsum.photos/seed/1/700/400', category: 'nature' },
    { src: 'https://picsum.photos/seed/2/700/400', category: 'city' },
    { src: 'https://picsum.photos/seed/3/700/400', category: 'abstract' },
    { src: 'https://picsum.photos/seed/4/700/400', category: 'nature' },
    { src: 'https://picsum.photos/seed/5/700/400', category: 'city' },
    { src: 'https://picsum.photos/seed/6/700/400', category: 'abstract' },
    { src: 'https://picsum.photos/seed/7/700/400', category: 'nature' }
];

var currentIndex = 0;
var currentFilter = 'all';

function getFilteredImages() {
    if (currentFilter === 'all') {
        return myImages;
    } else {
        var result = [];
        for (var i = 0; i < myImages.length; i++) {
            if (myImages[i].category === currentFilter) {
                result.push(myImages[i]);
            }
        }
        return result;
    }
}

function showThumbnails() {
    var filtered = getFilteredImages();
    var container = document.getElementById('thumbContainer');
    container.innerHTML = '';

    for (var i = 0; i < filtered.length; i++) {
        var thumb = document.createElement('img');
        thumb.src = filtered[i].src;
        thumb.className = 'thumb';
        if (i === currentIndex) {
            thumb.classList.add('active');
        }
        thumb.alt = 'thumbnail ' + (i + 1);
        thumb.onclick = function(index) {
            return function() {
                currentIndex = index;
                updateMainImage();
                showThumbnails();
            };
        }(i);
        container.appendChild(thumb);
    }
}

function updateMainImage() {
    var filtered = getFilteredImages();
    if (filtered.length === 0) return;
    if (currentIndex >= filtered.length) currentIndex = 0;
    document.getElementById('mainImg').src = filtered[currentIndex].src;
}

function changeImage(direction) {
    var filtered = getFilteredImages();
    if (filtered.length === 0) return;
    currentIndex = currentIndex + direction;
    if (currentIndex < 0) currentIndex = filtered.length - 1;
    if (currentIndex >= filtered.length) currentIndex = 0;
    updateMainImage();
    showThumbnails();
}

function filterImages(filter) {
    currentFilter = filter;
    currentIndex = 0;

    // Update active button (using event target, but we also support direct calls)
    var btns = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
        // match by text or data attribute – we match by filter value
        if (btns[i].getAttribute('onclick') && btns[i].getAttribute('onclick').includes("'" + filter + "'")) {
            btns[i].classList.add('active');
        }
    }
    // fallback: if the above fails, find by innerText (only if needed)
    // but we rely on the onclick attribute

    showThumbnails();
    updateMainImage();
}

// extra: make sure filter button highlights correctly when clicked from inline onclick
// we also need to handle the case when event.target is not available
// we can use a small helper to set active state from the inline onclick.
// since inline onclick passes 'this', we can also use a global function
// but we already handle it via the onclick attribute check above.

// start the gallery
showThumbnails();
updateMainImage();