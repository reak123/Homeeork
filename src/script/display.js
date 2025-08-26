// Mobile menu functionality
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        function toggleMobileMenu() {
            mobileMenu.classList.toggle('hidden');
        }
        
        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', toggleMobileMenu);
        }
        
        // Fetch products from API with CORS proxy
        async function fetchProducts() {
            try {
                // Display featured products (first 4)
                const featuredContainer = document.getElementById('featured-products');
                featuredContainer.innerHTML = '';
                
                products.slice(0, 4).forEach(product => {
                    featuredContainer.innerHTML += createProductCard(product);
                });
                
            } catch (error) {
                console.error('Error fetching products:', error);
                document.getElementById('featured-products').innerHTML = '<p class="text-center text-gray-600">Failed to load products. Please try again later.</p>';
                
                // Display sample products as fallback
                displaySampleProducts();
            }
        }
        
        // Fallback function to display sample products if API fails
        function displaySampleProducts() {
            const sampleProducts = [
                {
                    title: "Classic White T-Shirt",
                    description: "Premium quality cotton t-shirt for everyday wear.",
                    price: 29.99,
                    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
                },
                {
                    title: "Slim Fit Jeans",
                    description: "Comfortable and stylish jeans perfect for any occasion.",
                    price: 59.99,
                    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
                },
                {
                    title: "Leather Sneakers",
                    description: "High-quality leather sneakers with comfortable insoles.",
                    price: 89.99,
                    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
                },
                {
                    title: "Winter Jacket",
                    description: "Warm and waterproof jacket for cold weather conditions.",
                    price: 129.99,
                    images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"]
                }
            ];
            
            const featuredContainer = document.getElementById('featured-products');
            featuredContainer.innerHTML = '';
            
            sampleProducts.forEach(product => {
                featuredContainer.innerHTML += createProductCard(product);
            });
        }

        // Create product card HTML
        function createProductCard(product) {
            // Use a placeholder image if no image is available
            const imageUrl = product.images && product.images.length > 0 && product.images[0] !== "" 
                ? product.images[0] 
                : 'https://via.placeholder.com/300';
                
            return `
                <div class="product-card bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
                    <div class="relative">
                        <img src="${imageUrl}" alt="${product.title}" class="w-full h-48 object-cover">
                        <span class="absolute top-2 right-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">New</span>
                    </div>
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-2 truncate">${product.title}</h3>
                        <p class="text-gray-600 text-sm mb-4 line-clamp-2">${product.description || 'No description available'}</p>
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-lg">$${product.price}</span>
                            <button class="bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300">Add to Cart</button>
                        </div>
                    </div>
                </div>
            `;
        }

        // Initialize the page after DOM is ready
        document.addEventListener('DOMContentLoaded', function() {
            // Fetch products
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
                        if (mobileMenu) mobileMenu.classList.add('hidden');
                    }
                });
            });
        });
   