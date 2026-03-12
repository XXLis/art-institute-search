# Art Institute of Chicago - Artwork Search Engine

A lightweight, responsive web application that allows users to explore the vast art collection of the Art Institute of Chicago. This project focuses on efficient API integration, data optimization, and a clean user interface.

## 🚀 Features

- **Live Search:** Search through thousands of artworks by artist, title, or keyword.
- **Optimized Data Fetching:** Uses a single, targeted API call per page to minimize data transfer—perfect for mobile users.
- **Pagination:** "Load More" functionality to browse through large sets of results seamlessly.
- **Detailed View:** Expandable sections for each artwork providing high-resolution images, origin details, and dimensions.
- **Responsive Design:** A clean, accessible layout that works on both desktop and mobile devices.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure including `<details>` and `<summary>` for native interactive elements.
- **CSS3:** Modern layout techniques (Grid/Flexbox) with a focus on readability.
- **Vanilla JavaScript (ES6+):** - Asynchronous programming with `async/await`.
  - Parallel API fetching using `Promise.all` for better performance.
  - DOM manipulation and event handling.

## 📖 What I Learned

During the development of this project, I tackled several key challenges:
- **API Field Filtering:** Learned how to use the `fields` parameter to request only the necessary data, significantly reducing the JSON payload size.
- **Handling Pagination:** Implemented state management for page numbers and search terms to provide a continuous browsing experience.
- **Image API Standards:** Integrated the IIIF (International Image Interoperability Framework) URL structure to serve images at specific resolutions.
- **Code Quality:** Adhered to strict linting rules regarding line length, variable scoping, and clean syntax.

## 🔧 Installation

No installation required! Just clone the repository and open `index.html` in your browser.

```bash
git clone [https://github.com/YOUR_USERNAME/art-institute-search.git](https://github.com/YOUR_USERNAME/art-institute-search.git)
cd art-institute-search
open index.html