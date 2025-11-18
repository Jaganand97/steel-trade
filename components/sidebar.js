class CustomSidebar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .sidebar-item {
                    transition: all 0.2s;
                }
                .sidebar-item:hover {
                    background-color: #f3f4f6;
                    transform: translateX(2px);
                }
                .sidebar-item.active {
                    background-color: #e5e7eb;
                    border-left: 4px solid #3b82f6;
                }
                .sidebar-link {
                    color: #4b5563;
                }
                .sidebar-item:hover .sidebar-link {
                    color: #1f2937;
                }
                .sidebar-item.active .sidebar-link {
                    color: #111827;
                    font-weight: 500;
                }
            </style>
            <div class="hidden md:block md:col-span-3">
                <div class="bg-white rounded-xl shadow-md p-6 space-y-4">
                    <h3 class="text-lg font-semibold text-gray-800">Analysis Sections</h3>
                    <ul class="space-y-2">
                        <li class="sidebar-item active">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="home" class="w-5 h-5 mr-3"></i>
                                <span>Dashboard Overview</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="file-text" class="w-5 h-5 mr-3"></i>
                                <span>HSN Code Analysis</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="pie-chart" class="w-5 h-5 mr-3"></i>
                                <span>Category Breakdown</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="dollar-sign" class="w-5 h-5 mr-3"></i>
                                <span>Duty Structure</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="users" class="w-5 h-5 mr-3"></i>
                                <span>Supplier Analysis</span>
                            </a>
                        </li>
                        <li class="sidebar-item">
                            <a href="#" class="sidebar-link flex items-center px-3 py-2 rounded-md">
                                <i data-feather="download" class="w-5 h-5 mr-3"></i>
                                <span>Data Export</span>
                            </a>
                        </li>
                    </ul>
                    
                    <div class="pt-4 mt-4 border-t border-gray-200">
                        <h3 class="text-lg font-semibold text-gray-800 mb-3">Quick Filters</h3>
                        <div class="space-y-3">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Year Range</label>
                                <select class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    <option>2017-2025</option>
                                    <option>2020-2025</option>
                                    <option>2022-2025</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
                                <select class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    <option>All Categories</option>
                                    <option>Steel Household</option>
                                    <option>Kitware</option>
                                    <option>Containers</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}
customElements.define('custom-sidebar', CustomSidebar);