# Art Institute of Chicago - Artwork Search Engine 🎨

A sleek, high-performance web application that allows users to explore the vast art collection of the Art Institute of Chicago. This project focuses on API efficiency, mobile optimization, and clean UI design.

## 🔗 Live Demo
Check out the live application here: [https://xxlis.github.io/art-institute-search/](https://xxlis.github.io/art-institute-search/)

## 🚀 Key Features

- **Smart Search:** Instantly find artworks by artist, title, or specific keywords.
- **Mobile-First Optimization:** - Reduced network payload by requesting only specific data fields.
  - Consolidated multiple API requests into a **single fetch call** per page.
- **Infinite Browsing:** Integrated pagination with a "Load More" feature for seamless exploration.
- **Deep Dive View:** Uses the `<details>` semantic element to reveal high-resolution images, origin data, and physical dimensions.
- **Responsive Grid:** A clean layout that adapts perfectly from smartphones to large desktop monitors.

## 🛠️ Technical Implementation

- **API Integration:** Leverages the Art Institute of Chicago's REST API.
- **Image Handling:** Implements the **IIIF (International Image Interoperability Framework)** standard to serve dynamically resized images (thumbnails vs. high-res).
- **Asynchronous JS:** Uses `async/await` and robust error handling to ensure a smooth user experience even on slow connections.
- **Performance Tuning:** Utilizes the `fields` parameter in API queries to minimize JSON overhead.

## 📖 Development Process

This project was built as an exercise in clean code and performance optimization. Key milestones included:
1. **Refactoring from Dutch to English** to meet professional industry standards.
2. **Solving Linting Challenges:** Ensuring zero trailing spaces and maintaining a maximum line length of 120 characters for better readability.
3. **State Management:** Correctly handling search terms and page tracking to prevent UI glitches during rapid searching.

## 🔧 Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/xxlis/art-institute-search.git](https://github.com/xxlis/art-institute-search.git)
