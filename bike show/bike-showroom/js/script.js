(() => {
  const inPages = location.pathname.includes("/pages/");
  const prefix = inPages ? "../" : "";
  const page = location.pathname.split("/").pop() || "index.html";

  const header = document.querySelector("#site-header");
  if (header) {
    header.innerHTML = `
      <div class="topbar"><div class="container"><span>Mon - Sat: 9:00 AM - 7:30 PM</span><span>Hyderabad, India &nbsp; | &nbsp; +91 98765 43210</span></div></div>
      <header class="main-header ${inPages ? "inner" : ""}">
        <div class="container nav-wrap">
          <a class="brand" href="${prefix}index.html"><span class="brand-mark">RW</span><span>Royal Wheels</span></a>
          <button class="menu-toggle" aria-label="Toggle navigation">☰</button>
          <nav class="nav-links">
            <a href="${prefix}pages/bikes.html" ${page === "bikes.html" ? 'class="active"' : ""}>Motorcycles</a>
            <a href="${prefix}pages/offers.html" ${page === "offers.html" ? 'class="active"' : ""}>Offers</a>
            <a href="${prefix}pages/about.html" ${page === "about.html" ? 'class="active"' : ""}>Our Story</a>
            <a href="${prefix}pages/booking.html" ${page === "booking.html" ? 'class="active"' : ""}>Test Ride</a>
            <a href="${prefix}pages/contact.html" ${page === "contact.html" ? 'class="active"' : ""}>Contact</a>
          </nav>
        </div>
      </header>`;
  }

  const footer = document.querySelector("#site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="footer"><div class="container">
        <div class="footer-grid">
          <div><a class="brand" href="${prefix}index.html"><span class="brand-mark">RW</span><span>Royal Wheels</span></a><p style="max-width:360px;line-height:1.8;margin-top:20px">Iconic motorcycles, genuine service and a community built around the road.</p></div>
          <div><h4>Explore</h4><div class="footer-links"><a href="${prefix}pages/bikes.html">Motorcycles</a><a href="${prefix}pages/offers.html">Offers</a><a href="${prefix}pages/booking.html">Book a Test Ride</a></div></div>
          <div><h4>Visit Us</h4><div class="footer-links"><span>Jubilee Hills, Hyderabad</span><span>+91 98765 43210</span><span>hello@royalwheels.com</span></div></div>
        </div>
        <div class="footer-bottom"><span>© 2026 Royal Wheels. All rights reserved.</span><span>Privacy &nbsp; Terms</span></div>
      </div></footer>`;
  }

  document.querySelector(".menu-toggle")?.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.toggle("open");
  });
})();
