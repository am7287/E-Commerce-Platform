function renderHeaderFooter() {
    const headerHTML = `
        <header>
            <div class="marquee-container">
                <div class="marquee-content">
                    <i class="fas fa-tag"></i> SALE100: Get 100% off on second item! &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                    <i class="fas fa-percent"></i> SALE200: Flat $200 off on orders above $1000! &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                    <i class="fas fa-truck"></i> FREE SHIPPING on all orders!
                </div>
            </div>
            <div class="nav-container">
                <a href="index.html" class="logo"><i class="fas fa-shopping-bag"></i> LuxeCart</a>
                <ul class="nav-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="bestseller.html">Best Seller</a></li>
                    <li><a href="newarrival.html">New Arrival</a></li>
                    <li><a href="products.html">Products</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>
        </header>
    `;

    const footerHTML = `
        <footer>
            <div class="footer-top">
                <div class="footer-col">
                    <h3>Social Links</h3>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="products.html">All Products</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Contact Info</h3>
                    <ul>
                        <li><i class="fas fa-phone"></i> +1 234 567 8900</li>
                        <li><i class="fas fa-envelope"></i> info@luxecart.com</li>
                        <li><i class="fas fa-map-marker-alt"></i> 123 Commerce St, NY 10001</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                &copy; 2026, LuxeCart. All rights reserved.
            </div>
        </footer>
    `;

    const headerContainer = document.getElementById('header-container');
    const footerContainer = document.getElementById('footer-container');
    
    if(headerContainer) headerContainer.innerHTML = headerHTML;
    if(footerContainer) footerContainer.innerHTML = footerHTML;
}

let productsData = [];

async function fetchProducts() {
    try {
        const res = await fetch('https://dummyjson.com/products?limit=0');
        const data = await res.json();
        
        // Dynamically assign "Best Seller" and "New Arrival" tags based on API data
        // This preserves the required properties exactly as you outlined
        productsData = data.products.map(p => {
            let assignedCategory = p.category;
            if (p.rating >= 4.6) assignedCategory = "Best Seller";
            else if (p.id % 7 === 0) assignedCategory = "New Arrival";

            return {
                productName: p.title,
                price: p.price,
                categories: assignedCategory,
                stock: p.stock,
                image: p.thumbnail,
                rating: p.rating
            };
        });

        initPage();
    } catch (err) {
        console.error("Failed to fetch products from DummyJSON", err);
    }
}

function initPage() {
    const isHome = document.getElementById('home-bestseller-grid');
    const isProducts = document.getElementById('products-grid');
    const isBestSeller = document.getElementById('bestseller-grid');
    const isNewArrival = document.getElementById('newarrival-grid');

    if (isHome) {
        const homeBestSellers = productsData.filter(p => p.categories === "Best Seller").slice(0, 4);
        renderProducts(homeBestSellers, 'home-bestseller-grid');
        renderReviews();
    }
    
    if (isProducts) {
        renderProducts(productsData, 'products-grid');
    }

    if (isBestSeller) {
        const bestSellers = productsData.filter(p => p.categories === "Best Seller");
        renderProducts(bestSellers, 'bestseller-grid');
    }

    if (isNewArrival) {
        const newArrivals = productsData.filter(p => p.categories === "New Arrival");
        renderProducts(newArrivals, 'newarrival-grid');
    }
}

function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map(p => {
        const stockStatus = p.stock > 0 ? "Stock: " + p.stock : "<span style='color:#ef4444'>Out of Stock</span>";
        return "<div class='product-card'><img src='" + p.image + "' alt='" + p.productName.replace(/'/g, "") + "' class='product-img' loading='lazy'><div class='product-info'><div><div class='product-cat'>" + p.categories + "</div><h3 class='product-title'>" + p.productName + "</h3><div class='product-price'>$" + p.price.toFixed(2) + "</div><div class='product-stock'>" + stockStatus + "</div></div></div></div>";
    }).join('');
}

function renderReviews() {
    const reviewContainer = document.getElementById('home-reviews');
    if (!reviewContainer) return;

    const mockReviews = [
        { productName: "Premium Wireless Headphones", reviewer: "Alice Doe", comment: "Exceptional quality!", rating: 5 },
        { productName: "Mechanical Gaming Keyboard", reviewer: "Bob Smith", comment: "Feels amazing to type on.", rating: 5 },
        { productName: "Smart Fitness Watch", reviewer: "Charlie", comment: "Very useful for tracking my steps.", rating: 4 }
    ];
    
    reviewContainer.innerHTML = mockReviews.map(r => {
        let stars = "";
        for(let i=0; i<r.rating; i++) stars += "<i class='fas fa-star' style='color:#fbbf24;'></i>";
        return "<div class='review-card'><div class='stars'>" + stars + "</div><p class='review-comment'>\"" + r.comment + "\"</p><div class='review-author'>- " + r.reviewer + "</div><div class='review-product'>on " + r.productName + "</div></div>";
    }).join('');
}

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

function initForms() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email').value;
            const msg = document.getElementById('newsletter-msg');
            if (email && email.includes('@')) {
                msg.textContent = "Thank you for subscribing!";
                msg.style.color = "#10b981";
                newsletterForm.reset();
            } else {
                msg.textContent = "Please enter a valid email.";
                msg.style.color = "#ef4444";
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;
            const msg = document.getElementById('contact-msg');

            if (name.trim() && email.includes('@') && message.trim()) {
                msg.textContent = "Your message has been sent successfully!";
                msg.style.color = "#10b981";
                contactForm.reset();
            } else {
                msg.textContent = "Please fill all fields correctly.";
                msg.style.color = "#ef4444";
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderHeaderFooter();
    fetchProducts();
    initSlider();
    initForms();
});
