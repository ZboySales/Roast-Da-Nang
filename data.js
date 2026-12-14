/*
  ROAST DA NANG — SITE CONTENT
  ============================
  Edit this file to update the menu, photos, links and location.
  No build step: save, refresh the page.

  Menu item status:
    "confirmed"   – shown normally
    "draft"       – shown with a small "to confirm" note (e.g. price not yet confirmed)
    "placeholder" – shown as an empty slot until the owner supplies the dish

  Photos: put files in /images and set image: "images/your-photo.jpg".
  Leave image empty ("") to show a marked photo slot instead.
  Video: in the gallery, use { type: "video", src: "video/clip.mp4", poster: "images/poster.jpg" }.

  Current photos are temporary, cropped from Roast's own Instagram and Facebook posts.
*/
window.SITE = {
  brand: "Roast Da Nang",
  tagline: "Proper British Comfort Food.",

  links: {
    grab: "https://r.grab.com/o/UjDmLaD1",
    instagram: "https://www.instagram.com/roastdanang/",
    facebook: "https://www.facebook.com/share/1BUXeiTFRU/",
    whatsapp: "",          // e.g. "https://wa.me/84XXXXXXXXX"
    whatsappDisplay: ""    // e.g. "+84 XX XXX XXXX"
  },

  hero: {
    image: "images/hunters-plate.jpg",
    imageAlt: "Hunter's Chicken with corn on the cob, garden peas and roast potatoes",
    slotLabel: "Hero photograph"
  },

  owner: {
    name: "",              // owner's name
    role: "",              // e.g. "Owner and cook"
    intro: "",             // a few sentences in the owner's own words
    photo: ""              // e.g. "images/owner.jpg" (portrait)
  },

  // Real customer review from Roast's public Facebook page. Ask the owner before launch.
  reviews: [
    {
      quote: "I had the Hunter's Chicken. It was fantastic, just like the ones served in the UK. The potatoes, peas, corn and garlic bread were excellent too. A very filling meal I struggled to finish.",
      name: "Baz Mattaz",
      source: "Facebook review, 5 stars"
    }
  ],
  reviewSummary: "100% recommend on Facebook (5 reviews)",

  location: {
    city: "Da Nang, Vietnam",
    venue: "N Pub",
    venueAddress: "6 An Thuong 39, Da Nang",
    venueNote: "Eat in at N Pub, or order for delivery.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=N+Pub+6+An+Thuong+39+Da+Nang",
    delivery: "Delivery across Da Nang from 5pm",
    hours: []              // e.g. [["Mon – Fri", "17:00 – 21:00"]] once confirmed
  },

  email: "",

  menu: [
    {
      category: "Dinners",
      items: [
        {
          name: "Hunter's Chicken",
          desc: "Chicken breast wrapped in smoked bacon, topped with melted cheddar and smoky BBQ sauce. Served with corn on the cob, peas, roast potatoes, garlic bread and a pot of gravy.",
          price: "200,000 VND",
          status: "confirmed",
          image: "images/hunters-box.jpg"
        },
        {
          name: "Vegetarian Dinner",
          desc: "Sage and red onion stuffing, roast potatoes, garlic bread, corn on the cob, peas and onion gravy.",
          price: "130,000 VND",
          status: "confirmed",
          image: "images/veg-dinner.jpg"
        }
      ]
    },
    {
      category: "Baguettes",
      items: [
        {
          name: "Honey-cured ham and mature cheddar baguette",
          desc: "Ham cured and honey-glazed in our own kitchen, with mature cheddar in a crunchy baguette. Christmas special, limited portions.",
          price: "95,000 VND",
          status: "confirmed",
          image: "images/ham-baguette.jpg"
        },
        {
          name: "Chicken, bacon and stuffing baguette",
          desc: "A banh mi with a Sunday roast twist: chicken wrapped in smoked bacon, homemade sage and red onion stuffing, finished with rich gravy.",
          price: "",
          status: "draft",
          image: "images/roast-baguette.jpg"
        }
      ]
    }
  ],

  // Large photography grid. size: "wide" | "tall" | "" (normal)
  gallery: [
    { type: "image", src: "images/hunters-cheddar.jpg", alt: "Hunter's Chicken with melted cheddar, roast potatoes, garlic bread, peas and corn on the cob", caption: "Hunter's Chicken with melted cheddar", size: "tall" },
    { type: "image", src: "images/hunters-box.jpg", alt: "Hunter's Chicken dinner box with garlic bread, corn, peas, roast potatoes and gravy", caption: "Hunter's Chicken dinner box", size: "wide" },
    { type: "image", src: "images/roast-potatoes.jpg", alt: "Golden roast potatoes", caption: "Roast potatoes", size: "wide" },
    { type: "image", src: "images/ham-baguette.jpg", alt: "Honey-cured ham and mature cheddar baguette", caption: "Ham and cheddar baguette", size: "wide" },
    { type: "image", src: "images/roast-baguette.jpg", alt: "Chicken, bacon and stuffing baguette with a pot of gravy", caption: "Chicken, bacon and stuffing baguette", size: "wide" },
    { type: "image", src: "images/veg-dinner.jpg", alt: "Vegetarian Dinner with stuffing balls, garlic bread, corn and gravy", caption: "Vegetarian Dinner", size: "tall" }
    // Video example: { type: "video", src: "video/kitchen.mp4", poster: "images/hunters-box.jpg", alt: "In the kitchen", caption: "", size: "wide" }
  ]
};
