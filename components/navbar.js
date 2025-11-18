class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background-color: white;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                }
                .nav-link {
                    position: relative;
                    transition: color 0.2s;
                }
                .nav-link:hover {
                    color: #3b82f6;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -2px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background-color: #3b82f6;
                    transition: width 0.3s;
                }
                .nav-link:hover::after {
                    width: 100%;
                }
                @media (max-width: 768px) {
                    #mobile-menu {
                        transition: all 0.3s ease;
                    }
                }
            </style>
            <nav class="border-b border-gray-200">
                <div class="container mx-auto px-4">
                    <div class="flex justify-between items-center h-16">
                        <div class="flex items-center">
                            <a href="#" class="flex items-center">
                                <i data-feather="package" class="text-primary-500 mr-2"></i>
                                <span class="text-xl font-bold text-gray-800">SteelTradeInsights</span>
                            </a>
                        </div>
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="#" class="nav-link text-gray-600">Dashboard</a>
                            <a href="#" class="nav-link text-gray-600">HSN Analysis</a>
                            <a href="#" class="nav-link text-gray-600">Category Insights</a>
                            <a href="#" class="nav-link text-gray-600">Supplier Trends</a>
                        </div>
                        <div class="md:hidden flex items-center">
                            <button data-collapse-toggle="mobile-menu" type="button" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500" aria-controls="mobile-menu" aria-expanded="false">
                                <i data-feather="menu"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="md:hidden hidden" id="mobile-menu">
                    <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Dashboard</a>
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">HSN Analysis</a>
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Category Insights</a>
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Supplier Trends</a>
                    </div>
                </div>
            </nav>
        `;
    }
}
customElements.define('custom-navbar', CustomNavbar);