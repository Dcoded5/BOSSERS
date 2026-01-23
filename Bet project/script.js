// ====== SEARCH FUNCTION ======
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', function() {
  const query = searchInput.value.toLowerCase();

  // Filter pictures
  const galleryImages = gallery.getElementsByTagName('img');
  for (let img of galleryImages) {
    if (img.alt.toLowerCase().includes(query)) {
      img.style.display = '';
    } else {
      img.style.display = 'none';
    }
  }

  // Filter videos
  const videoElements = videoList.getElementsByTagName('video');
  for (let vid of videoElements) {
    if (vid.src.toLowerCase().includes(query)) {
      vid.style.display = '';
    } else {
      vid.style.display = 'none';
    }
  }
});

// ====== SMART SEARCH & HIGHLIGHT ======
const search = document.getElementById('searchInput');

search.addEventListener('input', function() {
  const query = search.value.toLowerCase();

  // Pictures
  const galleryImages = gallery.getElementsByTagName('img');
  for (let img of galleryImages) {
    if (img.alt.toLowerCase().includes(query)) {
      img.style.display = '';           
      img.classList.add('highlight');   
    } else {
      img.style.display = '';           
      img.classList.remove('highlight');
    }
  }

  // Videos
  const videoElements = videoList.getElementsByTagName('video');
  for (let vid of videoElements) {
    const filename = vid.src.split('/').pop().toLowerCase();
    if (filename.includes(query)) {
      vid.style.display = '';           
      vid.classList.add('highlight');   
    } else {
      vid.style.display = '';           
      vid.classList.remove('highlight');
    }
  }
});
