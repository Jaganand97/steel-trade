class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #f9fafb;
                }
                .footer-link {
                    transition: color 0.2s;
                }
                .footer-link:hover {
                    color: #3b82f6;
                }
            </style>
            <footer class="border-t border-gray-200 mt-8">
                <div class="container mx-auto px-4 py-6">
                    <div class="flex flex-col md:flex-row justify-between items-center">
                        <div class="mb-4 md:mb-0">
                            <p class="text-gray-600 text-sm">
                                &copy; ${new Date().getFullYear()} Steel Trade Insights Explorer. All rights reserved.
                            </p>
                        </div>
                        <div class="flex space-x-6">
                            <a href="#" class="footer-link text-gray-500 hover:text-gray-700">
                                <i data-feather="github"></i>
                            </a>
                            <a href="#" class="footer-link text-gray-500 hover:text-gray-700">
                                <i data-feather="linkedin"></i>
                            </a>
                            <a href="#" class="footer-link text-gray-500 hover:text-gray-700">
                                <i data-feather="twitter"></i>
                            </a>
                            <a href="#" class="footer-link text-gray-500 hover:text-gray-700">
                                <i data-feather="mail"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);