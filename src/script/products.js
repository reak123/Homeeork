  // Mobile menu toggle
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });

        // Fetch products from API
        async function fetchProducts() {
            try {
                const response = await fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=20');
                const products = await response.json();
                
                // Display featured products (first 4)
                const featuredContainer = document.getElementById('featured-products');
                featuredContainer.innerHTML = '';
                
                products.slice(0, 4).forEach(product => {
                    featuredContainer.innerHTML += createProductCard(product);
                });
                
                // Display all products
                const productsContainer = document.getElementById('products-container');
                productsContainer.innerHTML = '';
                
                products.forEach(product => {
                    productsContainer.innerHTML += createProductCard(product);
                });
            } catch (error) {
                console.error('Error fetching products:', error);
                document.getElementById('featured-products').innerHTML = '<p class="text-center text-gray-600">Failed to load products. Please try again later.</p>';
                document.getElementById('products-container').innerHTML = '<p class="text-center text-gray-600">Failed to load products. Please try again later.</p>';
            }
        }

        // Create product card HTML
        function createProductCard(product) {
            return `
                <div class="product-card bg-white rounded-lg shadow-md overflow-hidden">
                    <div class="relative">
                        <img src="${product.images[0] || 'https://via.placeholder.com/300'}" alt="${product.title}" class="w-full h-48 object-cover">
                        <span class="absolute top-2 right-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded">New</span>
                    </div>
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-2 truncate">${product.title}</h3>
                        <p class="text-gray-600 text-sm mb-4 line-clamp-2">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-lg">$${product.price}</span>
                            <button class="bg-primary text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">Add to Cart</button>
                        </div>
                    </div>
                </div>
            `;
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            fetchProducts();
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        document.getElementById('mobile-menu').classList.add('hidden');
                    }
                });
            });
        });