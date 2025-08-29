<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Deli-Clinico Dashboard</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts (Inter) -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        /* Custom styles to apply the Inter font and a base background color */
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f7fafc; /* A light gray background */
        }
        /* Custom styles for the circular progress chart */
        .progress-circle {
            position: relative;
            width: 180px; /* Adjusted size */
            height: 180px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            /* A conic gradient to create the multi-colored ring */
            background: conic-gradient(#3b82f6 0% 25%, #f97316 25% 50%, #facc15 50% 75%, #22c55e 75% 100%);
        }
        .progress-circle::before {
            content: '';
            position: absolute;
            background-color: white;
            width: 150px; /* Inner circle size */
            height: 150px;
            border-radius: 50%;
        }
        .progress-text {
            position: relative;
            z-index: 1;
            text-align: center;
        }
        /* A subtle scrollbar for the sidebar if content overflows */
        .sidebar-scroll::-webkit-scrollbar {
            width: 4px;
        }
        .sidebar-scroll::-webkit-scrollbar-thumb {
            background-color: #d1d5db;
            border-radius: 20px;
        }
        /* Styles for the modal */
        .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 50;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
        }
        .modal-backdrop.active {
            opacity: 1;
            pointer-events: auto;
        }
        .modal-content {
            background-color: white;
            padding: 2rem;
            border-radius: 0.75rem;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            width: 90%;
            max-width: 500px;
            transform: scale(0.95);
            transition: transform 0.3s ease;
        }
        .modal-backdrop.active .modal-content {
            transform: scale(1);
        }
        /* Simple spinner */
        .loader {
            border: 4px solid #f3f3f3;
            border-top: 4px solid #3498db;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body class="flex min-h-screen">

    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-md flex flex-col p-5 fixed h-full">
        <div class="flex-grow overflow-y-auto sidebar-scroll pr-2">
            <!-- Logo -->
            <div class="flex items-center space-x-3 mb-10">
                <img src="https://placehold.co/40x40/3B82F6/FFFFFF?text=DC" alt="Logo" class="rounded-full">
                <span class="text-xl font-bold text-gray-800">Deli-Clinico</span>
            </div>

            <!-- Main Navigation -->
            <nav>
                <ul>
                    <li class="mb-2">
                        <a href="#" class="flex items-center p-3 rounded-lg bg-blue-100 text-blue-600 font-semibold">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            <span class="ml-3">Dashboard</span>
                        </a>
                    </li>
                    <li class="mb-2">
                        <a href="#" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                            <span class="ml-3">Analytics</span>
                        </a>
                    </li>
                    <li class="mb-2">
                        <a href="#" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                            <span class="ml-3">Transactions</span>
                        </a>
                    </li>
                    <li class="mb-2">
                        <a href="#" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            <span class="ml-3">Patients</span>
                        </a>
                    </li>
                    <li class="mb-2">
                        <a href="#" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium relative">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            <span class="ml-3">Message</span>
                            <span class="absolute top-2 right-3 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full">3</span>
                        </a>
                    </li>
                    <li class="mb-2 flex items-center justify-between">
                        <a href="#" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium flex-grow">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.514C18.358 1.84 18.668 1.5 19 1.5v12.553a4.002 4.002 0 01-3.28 3.942M5 18a3 3 0 100-6" /></svg>
                            <span class="ml-3">Campaign</span>
                        </a>
                        <button id="getCampaignIdeas" class="ml-2 text-xs bg-blue-500 text-white px-2 py-1 rounded-full hover:bg-blue-600 transition">✨ Get Ideas</button>
                    </li>
                </ul>
            </nav>

            <!-- Secondary Navigation -->
            <div class="mt-10 pt-6 border-t border-gray-200">
                <nav>
                    <ul>
                        <li class="mb-2">
                            <a href="#" class="flex items-center p-3 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                <span class="ml-3">User Guide</span>
                            </a>
                        </li>
                        <li class="mb-2">
                            <a href="#" class="flex items-center p-3 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span class="ml-3">FAQ</span>
                            </a>
                        </li>
                        <li class="mb-2">
                            <a href="#" class="flex items-center p-3 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                <span class="ml-3">Help Center</span>
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>

        <!-- Sidebar Footer -->
        <div class="mt-auto flex-shrink-0">
            <!-- Premium Card -->
            <div class="bg-gradient-to-r from-blue-500 to-blue-700 p-4 rounded-lg text-white mb-4 text-center">
                <div class="text-yellow-300 text-2xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M17 3l-4.5 5.5L17 14l-5.5 4.5" /></svg>
                </div>
                <p class="font-semibold mb-1">Get Premium</p>
                <p class="text-xs mb-3">Access more features and reports.</p>
                <button class="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-blue-100 transition">Premium Plan 
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline-block ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
            </div>
            <!-- Dark Mode Toggle -->
            <div class="flex items-center justify-between p-2 rounded-lg bg-gray-100">
                <div class="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    <span class="text-gray-700 font-medium text-sm">Dark Mode</span>
                </div>
                <label for="darkModeToggle" class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="darkModeToggle" class="sr-only peer">
                    <div class="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
            </div>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 ml-64 p-6">
        <!-- Header -->
        <header class="bg-white shadow-sm rounded-xl p-4 mb-6 flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
            <div class="flex items-center space-x-6">
                <div class="relative">
                    <input type="text" placeholder="Search..." class="py-2 px-4 border border-gray-200 rounded-full pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" /></svg>
                    </div>
                </div>
                <div class="flex items-center space-x-3">
                    <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=KW" alt="User Avatar" class="w-10 h-10 rounded-full">
                    <div>
                        <div class="font-semibold text-gray-800">Kristin Watson</div>
                        <div class="text-sm text-gray-500">@kristinwatson</div>
                    </div>
                </div>
            </div>
        </header>

        <!-- Dashboard Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">

            <!-- Stat Cards -->
            <div class="bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="font-semibold text-gray-600">Total Patients</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 cursor-pointer" viewBox="0 0 20 20" fill="currentColor"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                </div>
                <p class="text-3xl font-bold text-gray-900">1,834</p>
                <p class="text-sm text-gray-500 mt-1 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd" /></svg>
                    <span class="text-green-500 font-semibold">2.9%</span>
                    <span class="ml-1">vs last month</span>
                </p>
            </div>
            <div class="bg-white p-5 rounded-xl shadow-sm flex flex-col">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="font-semibold text-gray-600">Total Report</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 cursor-pointer" viewBox="0 0 20 20" fill="currentColor"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                </div>
                <p class="text-3xl font-bold text-gray-900">683</p>
                <p class="text-sm text-gray-500 mt-1 flex-grow flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd" /></svg>
                    <span class="text-green-500 font-semibold">2.9%</span>
                    <span class="ml-1">vs last month</span>
                </p>
                <button id="summarizeReport" class="mt-4 text-sm bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition w-full">✨ Summarize Latest Report</button>
            </div>
            <div class="bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="font-semibold text-gray-600">Total Inject</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 cursor-pointer" viewBox="0 0 20 20" fill="currentColor"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                </div>
                <p class="text-3xl font-bold text-gray-900">4,426</p>
                <p class="text-sm text-gray-500 mt-1 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-red-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.707-4.293l3-3a1 1 0 00-1.414-1.414L10 10.586 8.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0z" clip-rule="evenodd" /></svg>
                    <span class="text-red-500 font-semibold">12.5%</span>
                    <span class="ml-1">vs last month</span>
                </p>
            </div>
            <div class="bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="font-semibold text-gray-600">Total Surgery</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 cursor-pointer" viewBox="0 0 20 20" fill="currentColor"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                </div>
                <p class="text-3xl font-bold text-gray-900">241</p>
                <p class="text-sm text-gray-500 mt-1 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-red-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.707-4.293l3-3a1 1 0 00-1.414-1.414L10 10.586 8.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0z" clip-rule="evenodd" /></svg>
                    <span class="text-red-500 font-semibold">12.5%</span>
                    <span class="ml-1">vs last month</span>
                </p>
            </div>

            <!-- Patient Overview -->
            <div class="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-semibold text-gray-700">Patient Overview</h3>
                    <select class="text-sm border border-gray-200 rounded-md py-1 px-2 focus:outline-none">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                    </select>
                </div>
                <div class="flex space-x-4 mb-4 text-sm font-medium">
                    <div class="flex items-center text-blue-600"><span class="w-2.5 h-2.5 rounded-full bg-blue-600 mr-2"></span>Online</div>
                    <div class="flex items-center text-orange-400"><span class="w-2.5 h-2.5 rounded-full bg-orange-400 mr-2"></span>Offline</div>
                </div>
                <!-- Chart Placeholder -->
                <div class="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                     <img src="https://placehold.co/600x200/F3F4F6/4A5568?text=Patient+Overview+Chart" alt="Chart Placeholder" class="w-full h-full object-cover rounded-lg">
                </div>
            </div>

            <!-- Expenses -->
            <div class="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-semibold text-gray-700">Expenses</h3>
                     <select class="text-sm border border-gray-200 rounded-md py-1 px-2 focus:outline-none">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                    </select>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div class="flex justify-center">
                        <div class="progress-circle">
                            <div class="progress-text">
                                <span class="text-3xl font-bold text-gray-900">$85,848</span>
                            </div>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-x-6 gap-y-4">
                        <div>
                            <div class="flex items-center text-sm text-gray-600"><span class="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2"></span>Rental Cost</div>
                            <p class="font-bold text-gray-800 mt-1">$24,374</p>
                        </div>
                        <div>
                            <div class="flex items-center text-sm text-gray-600"><span class="w-2.5 h-2.5 rounded-full bg-orange-500 mr-2"></span>Wages</div>
                            <p class="font-bold text-gray-800 mt-1">$19,500</p>
                        </div>
                        <div>
                            <div class="flex items-center text-sm text-gray-600"><span class="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-2"></span>Medical Equip.</div>
                            <p class="font-bold text-gray-800 mt-1">$12,847</p>
                        </div>
                        <div>
                            <div class="flex items-center text-sm text-gray-600"><span class="w-2.5 h-2.5 rounded-full bg-green-500 mr-2"></span>Supplies</div>
                            <p class="font-bold text-gray-800 mt-1">$16,538</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Patients Visits -->
            <div class="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm">
                 <div class="flex justify-between items-center mb-4">
                    <h3 class="font-semibold text-gray-700">Patients Visits</h3>
                    <select class="text-sm border border-gray-200 rounded-md py-1 px-2 focus:outline-none">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                    </select>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <div class="text-sm text-gray-500 mb-1">Male</div>
                        <div class="text-2xl font-bold text-gray-900">18,459</div>
                        <p class="text-sm text-gray-500 mt-1 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd" /></svg>
                            <span class="text-green-500 font-semibold">18.4%</span>
                            <span class="ml-1">vs last week</span>
                        </p>
                        <div class="w-full bg-blue-100 rounded-full h-2 mt-3">
                            <div class="bg-blue-600 h-2 rounded-full" style="width: 70%"></div>
                        </div>
                    </div>
                    <div>
                        <div class="text-sm text-gray-500 mb-1">Female</div>
                        <div class="text-2xl font-bold text-gray-900">4,643</div>
                         <p class="text-sm text-gray-500 mt-1 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-500 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd" /></svg>
                            <span class="text-green-500 font-semibold">16.8%</span>
                            <span class="ml-1">vs last week</span>
                        </p>
                        <div class="w-full bg-pink-100 rounded-full h-2 mt-3">
                            <div class="bg-pink-500 h-2 rounded-full" style="width: 30%"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Popular treatment -->
            <div class="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-semibold text-gray-700">Popular treatment</h3>
                    <select class="text-sm border border-gray-200 rounded-md py-1 px-2 focus:outline-none">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                    </select>
                </div>
                <div>
                    <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg mb-3">
                        <p class="font-medium text-gray-800">Vital Pathway Health Solutions</p>
                        <div class="flex items-center text-yellow-500 font-bold">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <span>4.5</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <p class="font-medium text-gray-800">Advanced Healing Therapy Solutions</p>
                        <div class="flex items-center text-yellow-500 font-bold">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <span>4.9</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </main>

    <!-- Modal -->
    <div id="geminiModal" class="modal-backdrop">
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h2 id="modalTitle" class="text-xl font-bold text-gray-800"></h2>
                <button id="closeModal" class="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
            </div>
            <div id="modalBody" class="text-gray-600">
                <!-- Content will be injected here -->
            </div>
        </div>
    </div>

    <script>
        // --- Gemini API Integration ---

        const API_KEY = ""; // IMPORTANT: Add your Gemini API key here
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;

        async function callGemini(prompt) {
            if (!API_KEY) {
                return "Error: API key is not set. Please add your Gemini API key in the script tag.";
            }
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                });

                if (!response.ok) {
                    const errorBody = await response.json();
                    console.error("API Error:", errorBody);
                    return `Error: ${errorBody.error.message}`;
                }

                const data = await response.json();
                return data.candidates[0].content.parts[0].text;
            } catch (error) {
                console.error("Fetch Error:", error);
                return "Error: Failed to fetch response from the API.";
            }
        }

        // --- Modal Handling ---
        const modal = document.getElementById('geminiModal');
        const closeModalBtn = document.getElementById('closeModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        function showModal(title, content) {
            modalTitle.textContent = title;
            modalBody.innerHTML = content;
            modal.classList.add('active');
        }

        function hideModal() {
            modal.classList.remove('active');
        }

        closeModalBtn.addEventListener('click', hideModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideModal();
            }
        });

        // --- Feature 1: Summarize Report ---
        const summarizeBtn = document.getElementById('summarizeReport');
        summarizeBtn.addEventListener('click', async () => {
            showModal('✨ Generating Summary...', '<div class="flex justify-center items-center h-32"><div class="loader"></div></div>');

            // This is a mock patient report. In a real app, you'd fetch this data.
            const patientReport = `
                Patient: John Doe, DOB: 1985-05-15
                Visit Date: 2024-08-15
                Chief Complaint: Persistent cough and shortness of breath for 3 weeks.
                History of Present Illness: Patient reports a dry, hacking cough that worsens at night. Experiences dyspnea upon moderate exertion, such as climbing a flight of stairs. No fever or chills reported.
                Past Medical History: Asthma, diagnosed in childhood. Hypertension, managed with Lisinopril 10mg daily.
                Physical Examination:
                - Vitals: BP 135/85, HR 88, RR 20, Temp 98.6°F, O2 Sat 96% on room air.
                - Lungs: Wheezing heard bilaterally on expiration. Decreased air entry in the lower lobes.
                - Heart: Regular rate and rhythm, no murmurs.
                Assessment: Acute exacerbation of asthma, likely triggered by environmental allergens.
                Plan:
                1.  Start Prednisone 40mg daily for 5 days.
                2.  Increase Albuterol inhaler use to every 4-6 hours as needed.
                3.  Follow up in 1 week or sooner if symptoms worsen.
                4.  Advised patient to avoid known triggers and use an air purifier at home.
            `;

            const prompt = `Summarize the following patient report for a busy doctor. Focus on the key findings, diagnosis, and treatment plan. Use bullet points. The report is: \n\n${patientReport}`;

            const summary = await callGemini(prompt);
            showModal('✨ Patient Report Summary', summary.replace(/\n/g, '<br>'));
        });

        // --- Feature 2: Campaign Ideas ---
        const campaignBtn = document.getElementById('getCampaignIdeas');
        campaignBtn.addEventListener('click', async () => {
             showModal('✨ Generating Ideas...', '<div class="flex justify-center items-center h-32"><div class="loader"></div></div>');

            const prompt = `You are a creative marketing assistant for a clinic called "Deli-Clinico". Generate 3 distinct and creative marketing campaign ideas for the upcoming season (assume it's autumn). For each idea, provide a catchy title, a brief description, and 2-3 specific marketing channels to use (e.g., social media, local newspaper, email newsletter).`;

            const ideas = await callGemini(prompt);
            showModal('✨ Autumn Campaign Ideas', ideas.replace(/\n/g, '<br>'));
        });

    </script>

</body>
</html>
