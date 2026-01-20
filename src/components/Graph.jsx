import React from 'react'
import { Bar, Line } from "react-chartjs-2";
import pattern from "patternomaly";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Instagram, ChevronUp, Dribbble, Chrome, ShoppingBag } from "lucide-react";


ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const GAP = 6;

const data = {
    labels: ["", "", "", "", ""],
    datasets: [
        {
            data: [70, 90, 30, 20, 60],
            backgroundColor: [
                "#f1f1f1",
                "#f1f1f1",
                "#f1f1f1",
                "#f1f1f1",
                pattern.draw("diagonal", "#9ca3af"),
            ],
            borderRadius: 12,
            borderSkipped: false,
            barThickness: 35,
            categoryPercentage: 0.1,
            barPercentage: 0.65,
        },
    ],
};

const data2 = {
    labels: ["Sep", "", "", "Oct", "", "", "Nov", "", ""],
    datasets: [
        {
            data: [70, 50, 35, 90, 65, 55, 30, 60, 75],
            backgroundColor: [
                pattern.draw("diagonal", "#d1d5db"),
                "#e5e7eb",
                "#e5e7eb",
                pattern.draw("diagonal", "#d1d5db"),
                "#e5e7eb",
                "#e5e7eb",
                pattern.draw("diagonal", "#d1d5db"),
                "#e5e7eb",
                "#e5e7eb",
            ],
            borderRadius: 12,
            borderSkipped: false,
            barThickness: 40,
        },
    ],
};

const valueLabels = [
    { value: "$6,901", index: 0 },
    { value: "$11,035", index: 3 },
    { value: "$9,288", index: 6 },
];

const profileImages = [
    "/image1.png",
    "/image3.png",
    "/image2.png",
    "/image1.png",
    "/image3.png",
    "/image2.png",
    "/image1.png",
    "/image3.png",
    "/image2.png",
];



const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
    },
    scales: {
        x: {
            display: false,
            offset: true,
        },
        y: {
            display: false,
            beginAtZero: true,
        },
    },
};

const options2 = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
    },
    scales: {
        x: {
            display: true,
            offset: true,
            grid: {
                display: false,
                offset: false,
            },
            ticks: {
                color: '#9ca3af',
                font: {
                    size: 14,
                },
            },
        },
        y: {
            display: true,
            beginAtZero: true,
            position: 'right',
            grid: {
                display: true,
                color: '#e5e7eb',
                drawBorder: false,
            },
            ticks: {
                color: '#d1d5db',
                font: {
                    size: 14,
                },
                callback: function (value) {
                    return '$' + (value * 100).toLocaleString();
                },
            },
            afterFit: (axis) => {
                axis.width = 60;
            },
        },
    },
    layout: {
        padding: 0,
    },
};


const salesData = [
    {
        id: 1,
        name: "Armin A.",
        img: "/image1.png",
        revenue: "$209,633",
        leads: { total: 118, active: 41 },
        kpi: 0.84,
        wl: { percent: "31%", win: 12, loss: 29 },
    },
    {
        id: 2,
        name: "Mikasa A.",
        img: "/image2.png",
        revenue: "$156,841",
        leads: { total: 103, active: 54 },
        kpi: 0.89,
        wl: { percent: "39%", win: 21, loss: 33 },
    },
    {
        id: 3,
        name: "Eren Y.",
        img: "/image3.png",
        revenue: "$117,115",
        leads: { total: 84, active: 22 },
        kpi: 0.79,
        wl: { percent: "32%", win: 7, loss: 15 },
    }
];

const Graph = () => {
    // Dynamic chart sizing for mobile responsiveness
    const [barWidth, setBarWidth] = React.useState(window.innerWidth < 475 ? 25 : 40);
    const [profileSize, setProfileSize] = React.useState(window.innerWidth < 475 ? 'h-5 w-5' : 'h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8');
    const [profileSpacing, setProfileSpacing] = React.useState(window.innerWidth < 475 ? '-mx-5' : '-mx-3');

    React.useEffect(() => {
        const handleResize = () => {
            const isSmallScreen = window.innerWidth < 475;
            setBarWidth(isSmallScreen ? 25 : 40);
            setProfileSize(isSmallScreen ? 'h-5 w-5' : 'h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8');
            setProfileSpacing(isSmallScreen ? '-mx-5' : '-mx-3');
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const responsiveData2 = {
        ...data2,
        datasets: data2.datasets.map(dataset => ({
            ...dataset,
            barThickness: barWidth,
        })),
    };

    return (
        <div className="p-4 mx-auto w-full bg-white">
            <div className='grid grid-cols-1 min-[1800px]:grid-cols-2 gap-6'>
                {/* Left Column: Dashboard Widgets */}
                <div className='flex flex-col gap-4 w-full max-w-7xl mx-auto min-[1800px]:max-w-none'>
                    {/* Top Row: Filters & Deals */}
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                        {/* 1. Filters Card */}
                        <div className='bg-gray-200 p-3 rounded-2xl flex flex-col gap-4'>
                            {/* Filters Header */}
                            <div className='w-full'>
                                <div className='flex justify-between items-center w-full'>
                                    <div className='flex justify-center items-center gap-2'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-text-align-start-icon lucide-text-align-start"><path d="M21 5H3" /><path d="M15 12H3" /><path d="M17 19H3" /></svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </div>
                                    <div className='h-12 cursor-pointer w-20 flex justify-center items-center gap-2 border border-gray-400 rounded-2xl'>
                                        <p className='text-sm'>Filters</p>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-filter-icon lucide-list-filter"><path d="M2 5h20" /><path d="M6 12h12" /><path d="M9 19h6" /></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Filter List */}
                            <div className='w-full'>
                                <div className='flex justify-between p-2 items-center bg-white rounded-2xl h-12 mb-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dribbble-icon lucide-dribbble text-pink-600"><circle cx="12" cy="12" r="10" /><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" /><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" /><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" /></svg>
                                    <p className='font-semibold text-gray-400'>Dribbble</p>
                                    <p className='font-semibold'>$227,459</p>
                                    <p className='h-6 w-10 bg-gray-200 rounded-2xl flex font-semibold justify-center items-center'>43%</p>
                                </div>
                                <div className='flex justify-between p-2 items-center bg-white rounded-2xl h-12 mb-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram-icon lucide-instagram text-pink-500"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                                    <p className='font-semibold text-gray-400'>Instagram</p>
                                    <p className='font-semibold'>$142,823</p>
                                    <p className='h-6 w-10 bg-gray-200 rounded-2xl flex font-semibold justify-center items-center'>27%</p>
                                </div>
                                <div className='flex justify-between p-2 items-center bg-white rounded-2xl h-12 mb-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                                        <path fill="#2196F3" d="M6,10c0-2.209,1.791-4,4-4h28c2.209,0,4,1.791,4,4v28c0,2.209-1.791,4-4,4H10c-2.209,0-4-1.791-4-4V10z"></path><path fill="#FFF" d="M27 17H34V19H27zM21.512 23.428c.585-.285 1.903-.934 1.903-2.857 0-3.617-3.952-3.57-4.683-3.57H12v14h7.025C19.61 31 24 30.835 24 26.999 24 24.524 22.39 23.714 21.512 23.428zM15 19.428h2.928c.292 0 2.195.104 2.195 1.572 0 1.467-1.463 1.714-1.902 1.714H15V19.428zM18.336 28.571h-3.367v-3.856h3.367c.731 0 2.341.237 2.341 2C20.677 28.476 18.628 28.571 18.336 28.571zM32.438 28.395c-.465.289-.929.436-1.549.436-2.326 0-2.789-1.961-2.789-2.83H36c0-.869 0-1.511-.155-2.236C35.689 23.04 34.63 20 30.734 20 25.289 20 25 24.778 25 25.5c0 .723.156 1.593.467 2.171.309.724.619 1.304 1.084 1.736.464.435 1.083.866 1.703 1.157C29.028 30.855 29.803 31 30.578 31c1.238 0 2.324-.288 3.253-.868.931-.579 1.55-1.448 2.014-2.606h-2.633C33.057 27.816 32.902 28.104 32.438 28.395zM30.734 22.027c1.518 0 2.168 1.592 2.322 2.314H28.1C28.1 24.198 28.471 22.027 30.734 22.027z"></path>
                                    </svg>
                                    <p className='font-semibold text-gray-400'>Behance</p>
                                    <p className='font-semibold'>$89,935</p>
                                    <p className='h-6 w-10 bg-gray-200 rounded-2xl flex font-semibold justify-center items-center'>11%</p>
                                </div>
                                <div className='flex justify-between p-2 items-center bg-white rounded-2xl h-12'>
                                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="28" height="28" viewBox="0 0 48 48">
                                        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                    </svg>
                                    <p className='font-semibold text-gray-400'>Google</p>
                                    <p className='font-semibold'>$37,028</p>
                                    <p className='h-6 w-10 bg-gray-200 rounded-2xl flex font-semibold justify-center items-center'>7%</p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Deals Amount Chart Card */}
                        <div className='bg-gray-200 rounded-2xl p-3 flex flex-col justify-between'>
                            <div className='flex justify-between items-center flex-wrap gap-2'>
                                <div className='flex gap-2'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-no-axes-column-decreasing-icon lucide-chart-no-axes-column-decreasing"><path d="M5 21V3" /><path d="M12 21V9" /><path d="M19 21v-6" /></svg>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </div>
                                <div className='h-12 cursor-pointer w-20 flex justify-center items-center gap-2 border border-gray-400 rounded-2xl'>
                                    <p className='text-sm'>Filters</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-filter-icon lucide-list-filter"><path d="M2 5h20" /><path d="M6 12h12" /><path d="M9 19h6" /></svg>
                                </div>
                            </div>

                            <div className="relative w-full h-[180px] sm:h-[220px] mx-auto mt-4">
                                <div className="w-full h-full relative z-0">
                                    <Bar data={data} options={options} />
                                </div>
                                {/* Icons inside bars */}
                                <div className="absolute bottom-3 left-0 right-0 grid grid-cols-5 gap-8 px-4 pointer-events-none z-10">
                                    {/* Behance - 1st bar */}
                                    <div className="flex justify-center">
                                        <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 48 48" className="text-white">
                                                <path fill="currentColor" d="M6,10c0-2.209,1.791-4,4-4h28c2.209,0,4,1.791,4,4v28c0,2.209-1.791,4-4,4H10c-2.209,0-4-1.791-4-4V10z"></path>
                                                <path fill="#FFF" d="M27 17H34V19H27zM21.512 23.428c.585-.285 1.903-.934 1.903-2.857 0-3.617-3.952-3.57-4.683-3.57H12v14h7.025C19.61 31 24 30.835 24 26.999 24 24.524 22.39 23.714 21.512 23.428zM15 19.428h2.928c.292 0 2.195.104 2.195 1.572 0 1.467-1.463 1.714-1.902 1.714H15V19.428zM18.336 28.571h-3.367v-3.856h3.367c.731 0 2.341.237 2.341 2C20.677 28.476 18.628 28.571 18.336 28.571z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Dribble - 2nd bar */}
                                    <div className="flex justify-center">
                                        <div className="h-8 w-8 bg-pink-500 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                                <circle cx="12" cy="12" r="10" />
                                                <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                                                <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                                                <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Google - 3rd bar */}
                                    <div className="flex justify-center">
                                        <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center shadow-lg shrink-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48">
                                                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                                                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                                                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Instagram - 4th bar */}
                                    <div className="flex justify-center">
                                        <div className="h-8 w-8 bg-pink-500 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                                            <Instagram className="text-white h-4 w-4" />
                                        </div>
                                    </div>

                                    {/* Shopify - 5th bar */}
                                    <div className="flex justify-center">
                                        <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                                                <path d="M15.337 2.367c-.02-.017-.04-.033-.063-.046a.538.538 0 00-.304-.052l-2.238.044s-.386-1.115-1.173-1.115c-.032 0-.067.003-.104.009-.051-.121-.123-.247-.225-.372-.346-.424-.85-.618-1.265-.618-.018 0-.035 0-.052.002-1.783.077-2.644 2.242-2.917 3.384-.756.238-1.29.407-1.358.43-.47.15-.484.164-.545.596-.047.33-1.267 9.786-1.267 9.786l10.053 1.915 4.354-1.042S15.37 2.4 15.337 2.367zm-3.138.38l-1.409.44c0-.61-.057-1.463-.29-2.185.758.115 1.367.934 1.7 1.745zm-1.845-2.284c.236.422.38 1.12.423 1.904l-1.792.563c.348-1.325.98-1.955 1.369-2.467zm-.493-.125c.11.002.212.038.306.102-.553.659-1.19 1.693-1.574 3.405l-1.31.41c.382-1.412 1.43-3.854 2.578-3.917z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='mt-4 p-2'>
                                <p className='font-semibold text-gray-500'>Deals amount</p>
                                <div className='flex gap-1 items-center'>
                                    <p className='font-semibold'>by referrer category</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: Platform Value */}
                    <div className='bg-gray-200 rounded-2xl p-4'>
                        {/* Header Row */}
                        <div className='flex flex-col sm:flex-row justify-between mb-4 gap-3 sm:gap-5'>
                            <div className='flex items-center gap-2'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dribbble-icon lucide-dribbble text-pink-500"><circle cx="12" cy="12" r="10" /><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" /><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" /><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" /></svg>
                                <div>
                                    <p className='font-semibold text-gray-400'>Platform Value</p>
                                    <div className='flex justify-start items-center'>
                                        <p className='font-semibold'>Dribbble</p>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-2 flex-wrap'>
                                <p className='bg-black text-white w-auto sm:w-20 px-3 py-2 rounded-2xl flex justify-center items-center font-semibold text-sm'>Revenue</p>
                                <p className='bg-gray-300 justify-center items-center font-semibold px-3 py-2 rounded-xl text-sm'>Leads</p>
                                <p className='bg-gray-300 justify-center items-center font-semibold px-3 py-2 rounded-xl text-sm'>W/L</p>
                            </div>
                        </div>

                        {/* Content Row */}
                        <div className="flex flex-col lg:flex-row gap-4">
                            {/* Pink Sidebar */}
                            <div className='flex justify-center items-center gap-6 bg-pink-700 p-4 sm:p-5 rounded-tr-[30px] rounded-bl-[30px] flex-grow-0 shrink-0'>
                                <p className='font-semibold text-base sm:text-lg text-gray-300 [writing-mode:vertical-lr] rotate-180 flex whitespace-nowrap self-center'>Average monthly</p>
                                <div className='flex flex-col gap-3 sm:gap-4'>
                                    <div>
                                        <p className='font-semibold text-gray-300'>Revenue</p>
                                        <p className='font-bold text-white text-lg'>$18,552</p>
                                    </div>
                                    <div>
                                        <p className='font-semibold text-gray-300'>Leads</p>
                                        <p className='font-semibold text-gray-200 text-lg'><span className='font-bold text-white'>373</span> 97/276</p>
                                    </div>
                                    <div>
                                        <p className='font-semibold text-gray-300'>Win/Lose</p>
                                        <p className='text-gray-200 text-lg font-semibold'><span className='text-white font-bold'>16%</span> 51/318</p>
                                    </div>
                                </div>
                            </div>

                            {/* Chart Container */}
                            <div className='bg-gray-100 p-3 sm:p-4 rounded-2xl flex-1 min-w-0'>
                                <div className="relative w-full h-[200px] sm:h-[250px] md:h-[280px] mx-auto">
                                    {/* Value labels */}
                                    <div className="absolute top-8 sm:top-12 md:top-16 left-0 right-0 flex justify-between px-1 sm:px-2 pointer-events-none z-10">
                                        <div className="bg-pink-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold">
                                            $6,901
                                        </div>
                                        <div className="bg-pink-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold">
                                            $11,035
                                        </div>
                                        <div className="bg-pink-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold">
                                            $9,288
                                        </div>
                                    </div>

                                    {/* Chart */}
                                    <div className="w-full h-full relative z-0">
                                        <Bar data={responsiveData2} options={options2} />
                                    </div>

                                    {/* Profile images */}
                                    <div className="absolute bottom-8 sm:bottom-10 left-0 flex justify-around pointer-events-none z-10" style={{ width: 'calc(100% - 60px)' }}>
                                        {profileImages.map((imgSrc, index) => (
                                            <div key={index} className="flex justify-center items-end">
                                                <img
                                                    src={imgSrc}
                                                    alt={`Profile ${index + 1}`}
                                                    className={`${profileSize} rounded-full object-cover border-2 border-white shadow-lg`}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Sales List Section */}
                <div className='bg-white rounded-[40px] px-2 py-4 md:p-8 shadow-sm overflow-x-auto'>
                    <div className='w-full'>
                        {/* Header Row */}
                        <div className='grid grid-cols-[2fr_1fr_1.5fr_1fr_1.5fr] gap-2 md:gap-4 mb-6 px-2 text-gray-400 font-medium text-[10px] md:text-sm'>
                            <div className="text-left pl-4">Sales</div>
                            <div className="text-left">Revenue</div>
                            <div className="text-left">Leads</div>
                            <div className="text-left">KPI</div>
                            <div className="text-left">W/L</div>
                        </div>

                        {/* Rows */}
                        <div className='flex flex-col gap-6'>
                            {salesData.map((user) => {
                                if (user.name === 'Mikasa A.') {
                                    const lineChartData = {
                                        labels: ['W 1', 'W 3', 'W 5', 'W 7', 'W 9', 'W 11'],
                                        datasets: [
                                            {
                                                label: 'Sales',
                                                data: [20, 25, 18, 28, 22, 25, 20, 26, 35, 30, 38],
                                                borderColor: '#EC4899',
                                                backgroundColor: (context) => {
                                                    const ctx = context.chart.ctx;
                                                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                                                    gradient.addColorStop(0, 'rgba(236, 72, 153, 0.1)');
                                                    gradient.addColorStop(1, 'rgba(236, 72, 153, 0)');
                                                    return gradient;
                                                },
                                                fill: true,
                                                tension: 0.4,
                                                pointRadius: 0,
                                                pointHoverRadius: 4,
                                            },
                                            {
                                                label: 'Last Week',
                                                data: [15, 30, 25, 20, 25, 22, 24, 28, 26, 22, 25],
                                                borderColor: '#E5E7EB', // Gray-200
                                                borderWidth: 1.5,
                                                backgroundColor: 'transparent',
                                                borderDash: [4, 4],
                                                fill: false,
                                                tension: 0.4,
                                                pointRadius: 0,
                                                pointHoverRadius: 4,
                                            }
                                        ],
                                    };

                                    const lineOptions = {
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            legend: { display: false },
                                            tooltip: { 
                                                mode: 'index', 
                                                intersect: false,
                                                backgroundColor: '#1F2937',
                                                titleColor: '#F3F4F6',
                                                bodyColor: '#F3F4F6',
                                                padding: 10,
                                                cornerRadius: 8,
                                                displayColors: false,
                                            },
                                        },
                                        scales: {
                                            x: {
                                                grid: { 
                                                    display: true,
                                                    drawBorder: false,
                                                    color: '#F3F4F6'
                                            },
                                            ticks: { 
                                                color: '#D1D5DB', // Gray-300
                                                font: { size: 12, weight: 'bold' } 
                                            }
                                        },
                                        y: {
                                            display: false,
                                            min: 10, // Adjust to make the wave float better
                                        },
                                    },
                                    interaction: {
                                        mode: 'nearest',
                                        axis: 'x',
                                        intersect: false
                                    }
                                };

                                return (
                                    <div key={user.id} className='bg-gradient-to-br from-orange-50 via-pink-50 to-blue-50 rounded-[40px] p-4 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-pink-100/60 transition-all duration-300'>
                                        {/* Main Row */}
                                        <div className='grid grid-cols-[2fr_1fr_1.5fr_1fr_1.5fr] gap-2 md:gap-4 items-center mb-8'>
                                            <div className='flex items-center gap-2 md:gap-3 min-w-0'>
                                                <div className='relative flex-shrink-0'>
                                                    <img className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover ring-2 ring-white" src={user.img} alt={user.name} />
                                                </div>
                                                <p className='font-semibold text-xs md:text-base whitespace-nowrap text-gray-900 truncate'>{user.name}</p>
                                            </div>
                                            <div className='font-bold text-xs md:text-base text-gray-900 text-left'>{user.revenue}</div>
                                            <div className='flex items-center gap-1 md:gap-2'>
                                                <div className='w-6 h-5 md:w-9 md:h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.leads.active}</div>
                                                <div className='w-6 h-5 md:w-10 md:h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.leads.total}</div>
                                            </div>
                                            <div className='font-bold text-xs md:text-lg text-gray-900 text-left'>{user.kpi}</div>
                                            <div className='flex items-center justify-start gap-1 md:gap-2 pt-0 border-0'>
                                                <div className='flex items-center gap-1 md:gap-2'>
                                                    <span className='font-bold text-gray-500 text-[10px] md:text-xs mr-1 md:mr-2'>{user.wl.percent}</span>
                                                    <div className='w-5 h-5 md:w-7 md:h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.wl.win}</div>
                                                    <div className='w-5 h-5 md:w-7 md:h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.wl.loss}</div>
                                                </div>
                                                
                                                <div className='hidden md:flex ml-3 w-8 h-8 rounded-full bg-pink-500 text-white items-center justify-center cursor-pointer shadow-lg shadow-pink-200 hover:bg-pink-600 transition-colors'>
                                                    <ChevronUp className="w-5 h-5" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Badges */}
                                        <div className='flex flex-wrap gap-4 mb-8 pl-2'>
                                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                                                <p className='font-bold text-gray-800 text-sm'>Top sales</p>
                                                <p className='text-lg'>💪</p>
                                            </div>
                                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                                                <p className='font-bold text-gray-800 text-sm'>Sales streak</p>
                                                <p className='text-lg'>🔥</p>
                                            </div>
                                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                                                <p className='font-bold text-gray-800 text-sm'>Top review</p>
                                                <p className='text-lg'>👍</p>
                                            </div>
                                        </div>

                                        {/* Work with platforms */}
                                        <div className='mb-8'>
                                            <div className='flex justify-between items-center mb-6'>
                                                <h3 className='font-semibold text-lg'>Work with platforms</h3>
                                                <div className='flex gap-3'>
                                                    <div className='bg-pink-500 hover:bg-pink-600 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-colors'>
                                                        <ChevronUp className="w-3 h-3" /> 3
                                                    </div>
                                                    <div className='bg-pink-500 hover:bg-pink-600 text-white px-3 py-1.5 rounded-full text-xs font-bold transition-colors'>
                                                        $156,841
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='flex flex-col xl:flex-row gap-3 md:gap-5'>
                                                {/* Dribbble */}
                                                <div className='bg-white p-5 rounded-3xl shadow-sm border border-gray-100 xl:w-[40%] flex flex-col justify-between min-h-[160px]'>
                                                    <div className='flex items-center gap-3 mb-2'>
                                                        <Dribbble className="text-pink-500 w-8 h-8" />
                                                        <span className='font-semibold text-lg'>Dribbble</span>
                                                    </div>
                                                    <div className='flex items-end gap-3'>
                                                        <span className='text-4xl font-bold'>45.3%</span>
                                                        <span className='text-xl font-bold text-gray-300 mb-1'>$71,048</span>
                                                    </div>
                                                </div>

                                                {/* Right Grid */}
                                                <div className='flex-1 flex flex-col gap-3'>
                                                    <div className='flex gap-3 flex-col sm:flex-row'>
                                                        <div className='bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex-1'>
                                                            <div className='flex items-center gap-3 mb-2'>
                                                                <Instagram className="text-pink-600 w-6 h-6" />
                                                                <span className='font-semibold text-sm'>Instagram</span>
                                                            </div>
                                                            <div className='flex flex-col'>
                                                                <span className='text-xl font-bold mb-1'>28.1%</span>
                                                                <span className='text-sm font-bold text-gray-300'>$44,072</span>
                                                            </div>
                                                        </div>
                                                        <div className='flex flex-col flex-1 rounded-3xl shadow-sm border border-gray-100 overflow-hidden bg-white'>
                                                            <div className='p-4 flex-1' style={{ backgroundImage: 'repeating-linear-gradient(-45deg, white, white 10px, #f9fafb 10px, #f9fafb 20px)' }}>
                                                                <div className='flex items-center gap-3 mb-2'>
                                                                    <div className='flex items-center justify-center w-6 h-6'>
                                                                        <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                                                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"/>
                                                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                                                        </svg>
                                                                    </div>
                                                                    <span className='font-bold text-sm text-gray-800'>Google</span>
                                                                </div>
                                                                <div className='flex items-baseline gap-2'>
                                                                     <span className='text-xl font-bold text-gray-800'>14.1%</span>
                                                                     <span className='text-sm font-bold text-gray-300'>$22,114</span>
                                                                </div>
                                                            </div>
                                                            <div className='bg-white px-4 py-3 border-t border-gray-50 flex items-center gap-3'>
                                                                <div className='flex -space-x-1'>
                                                                    <div className='w-4 h-4 rounded-full bg-black border-2 border-white z-10'></div>
                                                                    <div className='w-4 h-4 rounded-full bg-gray-300 border-2 border-white'></div>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className='text-sm font-bold text-gray-800'>5.4%</span>
                                                                    <span className='text-xs font-bold text-gray-300'>$8,469</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className='bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between'>
                                                        <div className='flex items-center gap-3'>
                                                            <ShoppingBag className="text-gray-800 w-5 h-5" />
                                                            <span className='font-semibold'>Other</span>
                                                        </div>
                                                        <div className='flex items-center gap-4'>
                                                            <span className='font-bold'>7.1%</span>
                                                            <span className='font-bold text-gray-300'>$11,135</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Sales Dynamic */}
                                        <div className='pb-2'>
                                            <div className='flex justify-between items-center mb-4'>
                                                <h3 className='font-semibold text-lg'>Sales dynamic</h3>
                                                <ChevronUp className="w-4 h-4 cursor-pointer" />
                                            </div>
                                            <div className='h-[220px] w-full relative'>
                                                <Line data={lineChartData} options={lineOptions} />
                                                
                                                {/* Custom Markers at bottom */}
                                                <div className='absolute bottom-0 w-full h-[30px] flex items-center px-4'>
                                                     {/* Marker 1 - Behance */}
                                                     <div className='absolute left-[20%] top-full -translate-y-[20px] flex flex-col items-center group'>
                                                         <div className='w-6 h-6 bg-blue-600 rounded-md text-white flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-md z-10'>Be</div>
                                                         <div className='w-24 h-1 bg-gradient-to-r from-orange-400 to-green-400 mt-1 rounded-full'></div>
                                                     </div>

                                                     {/* Marker 2 - Dribbble */}
                                                     <div className='absolute left-[50%] top-full -translate-y-[20px] flex flex-col items-center group'>
                                                         <div className='w-6 h-6 bg-pink-500 rounded-full text-white flex items-center justify-center ring-2 ring-white shadow-md z-10'>
                                                             <Dribbble className="w-3 h-3" />
                                                         </div>
                                                         <div className='w-24 h-1 bg-gradient-to-r from-red-400 to-green-400 mt-1 rounded-full'></div>
                                                     </div>

                                                     {/* Marker 3 - Profile */}
                                                     <div className='absolute left-[80%] top-full -translate-y-[20px] flex flex-col items-center group'>
                                                         <div className='flex items-center -space-x-2 z-10'>
                                                             <img src="/image3.png" className='w-6 h-6 rounded-full border-2 border-white' alt="" />
                                                             <div className='w-6 h-6 bg-pink-500 rounded-full text-white flex items-center justify-center ring-2 ring-white shadow-md'>
                                                                 <Instagram className="w-3 h-3" />
                                                             </div>
                                                         </div>
                                                         <div className='w-24 h-1 bg-gradient-to-r from-green-400 to-green-400 mt-1 rounded-full'></div>
                                                     </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <div key={user.id} className='grid grid-cols-[2fr_1fr_1.5fr_1fr_1.5fr] gap-2 md:gap-4 items-center px-2 py-3 hover:bg-gray-50 rounded-3xl transition-colors'>
                                    <div className='flex items-center gap-2 md:gap-3 min-w-0'>
                                        <div className='relative flex-shrink-0'>
                                            <img className="w-6 h-6 md:w-8 md:h-8 rounded-full object-cover ring-2 ring-white" src={user.img} alt={user.name} />
                                        </div>
                                        <p className='font-bold text-xs md:text-sm whitespace-nowrap text-gray-800 truncate'>{user.name}</p>
                                    </div>
                                    <div className='font-bold text-xs md:text-sm text-gray-800 text-left'>{user.revenue}</div>
                                    <div className='flex items-center gap-1 md:gap-2'>
                                        <div className='w-6 h-5 md:w-9 md:h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.leads.active}</div>
                                        <div className='w-6 h-5 md:w-10 md:h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.leads.total}</div>
                                    </div>
                                    <div className='font-bold text-xs md:text-base text-gray-800 text-left'>{user.kpi}</div>
                                    <div className='flex items-center justify-start gap-1 md:gap-2 pt-0 border-0'>
                                        <span className='font-bold text-gray-500 text-[10px] md:text-xs mr-1 md:mr-2'>{user.wl.percent}</span>
                                        <div className='w-5 h-5 md:w-7 md:h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.wl.win}</div>
                                        <div className='w-5 h-5 md:w-7 md:h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-[10px] md:text-xs'>{user.wl.loss}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Graph