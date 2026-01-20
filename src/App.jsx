
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import Report from './components/Report'
import Graph from './components/Graph'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024)

  // Responsive sidebar: auto-close on mobile screens (< 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="flex h-screen bg-[#F2F0F0]">
      {/* Collapsible Sidebar - Desktop: toggleable, Mobile: overlay */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          bg-[#F2F0F0]  flex flex-col
          transform transition-all duration-300 ease-in-out origin-left
          ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 lg:translate-x-0 lg:w-14'}
        `}
      >
        <div className={`flex ${sidebarOpen ? 'flex-row justify-between items-center px-4 pl-2' : 'flex-col items-center px-0 gap-4'} py-4 pb-3 flex-shrink-0 transition-all`}>
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center shrink-0">
              <span className="text-white text-xl font-bold">C</span>
            </div>
            <span className={`font-semibold whitespace-nowrap transition-opacity duration-200 ${!sidebarOpen && 'hidden lg:hidden'}`}>Codename.com</span>
          </div>

          {/* Desktop Toggle Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex text-gray-600 hover:text-gray-900 justify-center"
            title={sidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
          >
             {sidebarOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panel-left-close"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panel-left-open"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>
             )}
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-600 hover:text-gray-900"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation menu with horizontal scroll support */}
        <nav className={`p-4 flex-1 overflow-y-auto overflow-x-auto ${!sidebarOpen && 'lg:hidden'}`}>
          <div className="min-w-max space-y-2">
            <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <span>Starred</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <img className="size-3" src="/rotate-left.png" alt="rotate left icon" />
              <span>Recent</span>
            </div>
          </div>

          <div className="text-xs font-semibold mb-2">Sales list</div>
          <div className="text-xs font-semibold mb-2">Goals</div>

          <div className=''>
            <div className='flex gap-37'>
              <button className='text-xs font-semibold'>Dashboard</button>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <div className="flex flex-col border-l-[1.5px] pl-0 border-gray-300 text-xs font-semibold gap-2">
              <Link className='mt-1'><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Codename</Link>
              <div className='flex gap-26'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Shared with me</Link>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-3 cursor-pointer">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>
              <div className='flex flex-col ml-5 border-l-[1.5px] pl-0 border-gray-300 text-xs font-semibold gap-2'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Cargo2go</Link>
                <div className='flex gap-29'>
                  <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Cloudz3r</Link>
                  <p className='w-4 h-4 text-white bg-pink-500 rounded-sm flex items-center justify-center'>
                    2
                  </p>
                </div>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Idioma</Link>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Syllables</Link>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;x-0b</Link>
              </div>
            </div>
          </div>

          <div className='mb-5'>
            <div className='flex gap-41'>
              <button className='text-xs font-semibold'>Reports</button>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <div className="flex flex-col border-l-[1.5px] pl-0 border-gray-300 text-xs font-semibold gap-2">
              <div className='flex gap-28 mt-3'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Share with me</Link>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-3 cursor-pointer">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>
              <div className='flex flex-col ml-5 border-l-[1.5px] pl-0 border-gray-300 text-xs font-semibold gap-2'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Deals by user</Link>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Deal duration</Link>
              </div>
              <div className='flex gap-32 mt-3'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;My reports</Link>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-3 cursor-pointer">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </div>
              <div className='flex flex-col ml-5 border-l-[1.5px] pl-0 border-gray-300 text-xs font-semibold gap-2'>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Emails received</Link>
                <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Deal duration</Link>
                <Link className='text-pink-500'><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;New Report</Link>
                <div className='flex gap-29'>
                  <Link><span className='text-gray-300'>&mdash;</span>&nbsp;&nbsp;Analytics</Link>
                  <p className='w-4 h-4 text-white bg-pink-500 rounded-sm flex items-center justify-center'>
                    7
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='flex gap-2 text-gray-500'>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-stack-icon lucide-square-stack"><path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" /><path d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" /><rect width="8" height="8" x="14" y="14" rx="2" /></svg>
            <p className='text-xs font-semibold'>Manage folders</p> 
          </div>
          </div>

        </nav>

        {/* Icon-only navigation when sidebar is collapsed */}
        <div className={`hidden ${!sidebarOpen ? 'lg:flex' : 'hidden'} flex-col items-center gap-6 mt-4 flex-1 w-full pb-4`}>
             <div className="flex flex-col gap-6 items-center w-full">
                 <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
                 </div>

                 {/* 2. Pink Toggle */}
                 <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-pink-200 cursor-pointer hover:scale-105 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
                 </div>

                 {/* 3. Document */}
                 <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
                 </div>

                 {/* 4. Command */}
                 <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>
                 </div>

                 {/* 5. Package */}
                 <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22v-9"/></svg>
                 </div>
             </div>

             <div className="flex-1"></div>

             <div className="flex flex-col gap-6 items-center w-full">
                 <div className="relative p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                     <span className="absolute top-0 right-0 w-2 h-2 bg-pink-500 rounded-full border border-white"></span>
                 </div>

                 <div className="p-2 rounded-xl bg-white shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors text-gray-500">
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
                 </div>
             </div>
        </div>
      </aside>


      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <main className="flex-1 overflow-auto">
        <Header toggleSidebar={setSidebarOpen}/>
        <Report />
        <Graph />
      </main>
    </div>
  )
}

export default App