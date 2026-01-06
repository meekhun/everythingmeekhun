
function searchProducts(event) {
  event.preventDefault(); // stop form refresh

  const query = document.getElementById("searchInput").value.trim();

  if (!query) return;

  window.location.href =
    `product.html?search=${encodeURIComponent(query)}`;
}


function searchProducts(event) {
  event.preventDefault(); // stop page reload

  const query = document.getElementById("searchInput").value.trim().toLowerCase();

  if (!query) {
    alert("Please enter a search term");
    return;
  }

  // Map keywords to section IDs
  const sectionMap = {
    "clothes": "clothes",
    "shirt": "clothes",
    "t-shirt": "clothes",
    "cloth": "clothes",
    "gown": "clothes",
    "top": "clothes",
    "jeans": "clothes",
    "skirt": "clothes",
    "bags": "bags",
    "backpack": "bags",
    "clutch": "bags",
    "bag": "bags",
    "handbag": "bags",
    "footwear": "footwears",
    "shoes": "footwears",
    "sneakers": "footwears",
    "heels": "footwears",
    "slippers": "footwears",
    "jewelry": "jewelry",
    "necklace": "jewelry",
    "bracelet": "jewelry",
    "wristwatch": "jewelry",
    "ring": "jewelry"
    
  };

  // Find the corresponding section
  const sectionId = sectionMap[query];

  if (sectionId) {
    // Redirect to the section on product.html
    window.location.href = `product.html#${sectionId}`;
  } else {
    // Show alert for not found
    alert("No matching category found!");
  }
}

//    function searchProducts(event) {
//   event.preventDefault(); // stop the form from refreshing

//   const query = document.getElementById("searchInput").value.trim().toLowerCase();

//   if (!query) {
//     alert("Please enter a search term");
//     return;
//   }

//   // Map keywords to product sections
//   const sectionMap = {
//     "clothes": "clothes",
//     "shirt": "clothes",
//     "t-shirt": "clothes",
//     "bags": "bags",
//     "backpack": "bags",
//     "handbag": "bags",
//     "footwear": "footwears",
//     "shoes": "footwears",
//     "sneakers": "footwears",
//     "jewelry": "jewelry",
//     "necklace": "jewelry",
//     "ring": "jewelry"
//   };

//   const sectionId = sectionMap[query];

//   if (sectionId) {
//     // Redirect to product.html with anchor
//     window.location.href = `product.html#${sectionId}`;
//   } else {
//     alert("No matching category found!");
//   }
// }
