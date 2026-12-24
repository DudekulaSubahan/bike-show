window.bikes = [
  { id:"bullet-350", name:"Bullet 350", category:"Classic", price:"₹1.74 Lakh", cc:"349 cc", power:"20.2 bhp", image:"https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=900&q=85", desc:"The unmistakable icon, with a timeless silhouette and modern engineering." },
  { id:"classic-350", name:"Classic 350", category:"Classic", price:"₹1.93 Lakh", cc:"349 cc", power:"20.2 bhp", image:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85", desc:"Vintage spirit meets refined comfort for unhurried journeys." },
  { id:"hunter-350", name:"Hunter 350", category:"Roadster", price:"₹1.50 Lakh", cc:"349 cc", power:"20.2 bhp", image:"https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85", desc:"Compact, agile and ready to own every city street." },
  { id:"meteor-350", name:"Meteor 350", category:"Cruiser", price:"₹2.06 Lakh", cc:"349 cc", power:"20.2 bhp", image:"https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85", desc:"Easy cruising with long-distance comfort and relaxed touring control." },
  { id:"himalayan-450", name:"Himalayan 450", category:"Adventure", price:"₹2.85 Lakh", cc:"452 cc", power:"40 bhp", image:"https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=85", desc:"Purpose-built for far-off places and unpredictable terrain." },
  { id:"interceptor-650", name:"Interceptor 650", category:"Roadster", price:"₹3.03 Lakh", cc:"648 cc", power:"47 bhp", image:"https://images.unsplash.com/photo-1547549082-6bc09f2049ae?auto=format&fit=crop&w=900&q=85", desc:"Twin-cylinder performance wrapped in effortlessly classic style." }
];

const card = bike => {
  const prefix = location.pathname.includes("/pages/") ? "" : "pages/";
  return `
  <article class="bike-card" data-category="${bike.category}">
    <a href="${prefix}bike-details.html?id=${bike.id}">
      <div class="bike-card-image" style="background-image:url('${bike.image}')"></div>
      <div class="bike-card-body"><h3>${bike.name}</h3>
        <div class="bike-meta"><span><strong>${bike.cc}</strong><br>Engine</span><span><strong>${bike.power}</strong><br>Power</span><span><strong>${bike.price}</strong><br>From</span></div>
      </div>
    </a>
  </article>`;
};

const featured = document.querySelector("#featured-bikes");
if (featured) featured.innerHTML = window.bikes.slice(0, 3).map(card).join("");
