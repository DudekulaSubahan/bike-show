const offers = [
  { title:"Festive Exchange", text:"Get an exchange bonus of up to ₹25,000.", image:"https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=700&q=85" },
  { title:"Ride Now, Pay Later", text:"Low EMI plans starting from ₹3,999 per month.", image:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=700&q=85" },
  { title:"Free Gear Kit", text:"Complimentary riding essentials with selected models.", image:"https://images.unsplash.com/photo-1558980394-0c7f1ae5c0b1?auto=format&fit=crop&w=700&q=85" }
];
document.querySelector("#offer-grid").innerHTML = offers.map(o =>
  `<article class="offer-card" style="--offer:url('${o.image}')"><p class="eyebrow">Limited Time</p><h3>${o.title}</h3><p>${o.text}</p><a class="text-link" href="booking.html" style="color:white;border-color:white;width:max-content">Explore Offer →</a></article>`
).join("");
