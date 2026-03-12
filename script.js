const searchForm = document.getElementById("search-form");
const resultsContainer = document.getElementById("results-container");
const paginationSection = document.getElementById("pagination-section");
const loadMoreBtn = document.getElementById("load-more-btn");

let currentPage = 1;
let currentSearchTerm = "";

searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    currentSearchTerm = document.getElementById("search-input").value;
    currentPage = 1;

    resultsContainer.innerHTML = "<p>Searching for artworks...</p>";
    paginationSection.style.display = "none";

    fetchArtworks(currentSearchTerm, currentPage);
});

loadMoreBtn.addEventListener("click", function () {
    currentPage++;
    fetchArtworks(currentSearchTerm, currentPage);
});

async function fetchArtworks(term, page) {
    const f1 = "id,title,artist_display,date_display,artwork_type_title,";
    const fields = f1 + "gallery_title,image_id,place_of_origin,dimensions,term_titles";

    const baseUrl = "https://api.artic.edu/api/v1/artworks/search";
    const url = `${baseUrl}?q=${term}&page=${page}&limit=10&fields=${fields}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const results = data.data;

        if (page === 1) {
            resultsContainer.innerHTML = "";
        }

        if (results && results.length > 0) {
            paginationSection.style.display = "block";
            results.forEach(artwork => createArtworkCard(artwork));
        } else if (page === 1) {
            resultsContainer.innerHTML = "<p>No results found.</p>";
            paginationSection.style.display = "none";
        }
    } catch (error) {
        console.error("Search error:", error);
        resultsContainer.innerHTML = "<p>Something went wrong fetching the data.</p>";
    }
}

function createArtworkCard(artwork) {
    const card = document.createElement("article");
    card.className = "artwork-item";

    const galleryInfo = artwork.gallery_title
        ? `Currently can be viewed at ${artwork.gallery_title}`
        : "Not on display";

    const thumbUrl = artwork.image_id
        ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/200,/0/default.jpg`
        : "https://placehold.co/200x150?text=No+Image";

    const largeImageUrl = artwork.image_id
        ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
        : "https://placehold.co/843x600?text=No+Large+Image";

    card.innerHTML = `
        <div class="header-info">
            <h2><a href="#">${artwork.title}</a></h2>
            <p>Work by <em>${artwork.artist_display || "Unknown artist"}</em></p>
            <p>${artwork.artwork_type_title || "Unknown type"} made in ${artwork.date_display || "Unknown"}</p>
            <p>${galleryInfo}</p>
        </div>
        <img src="${thumbUrl}" alt="${artwork.title}" class="thumbnail">
        <details>
            <summary>View more details</summary>
            <div class="extra-info">
                <img src="${largeImageUrl}" alt="${artwork.title}" style="max-width: 100%;">
                <p><strong>Place of origin:</strong> ${artwork.place_of_origin || "Unknown"}</p>
                <p><strong>Dimensions:</strong> ${artwork.dimensions || "No dimensions available"}</p>
            </div>
        </details>
        <p><strong>Tags:</strong> ${artwork.term_titles ? artwork.term_titles.join(", ") : "None"}</p>
        <hr>
    `;

    resultsContainer.appendChild(card);
}