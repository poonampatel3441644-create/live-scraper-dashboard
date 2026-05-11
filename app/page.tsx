"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

useEffect(() => {
  fetch("http://localhost:8000/scrape")
    .then((res) => res.json())
    .then((data) => {
      setData(data);
      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
      setLoading(false);
    });
}, []);

if (loading) {
  return (
    <div className="text-white p-10">
      Loading scraper data...
    </div>
  );
}
  return (
    <div className="min-h-screen bg-surface-container-lowest flex text-on-surface">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDE BAR NAVIGATION */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen flex flex-col z-50 w-64 border-r border-[#2E3545] bg-[#0B0E14] font-['Space_Grotesk'] tracking-tight antialiased transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-[#2E3545] flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-container flex items-center justify-center rounded">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tighter text-white uppercase">SCRAPER_CORE</h1>
              <p className="text-[10px] text-slate-500 font-mono tracking-widest">v4.2.0-stable</p>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="flex-1 py-6 overflow-y-auto">
          <div className="px-3 mb-4">
            <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Operational</p>
            {/* Engine Logs is Active */}
            <a className="flex items-center gap-3 bg-[#141820] text-[#0066FF] border-l-2 border-[#0066FF] px-4 py-3 transition-all duration-150 group" href="#">
              <span className="material-symbols-outlined text-sm" data-icon="terminal">terminal</span>
              <span className="font-medium">Engine Logs</span>
            </a>
            <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-4 py-3 transition-colors duration-150 hover:bg-[#1C212B] rounded-r group" href="#">
              <span className="material-symbols-outlined text-sm" data-icon="language">language</span>
              <span>Target Sites</span>
            </a>
            <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-4 py-3 transition-colors duration-150 hover:bg-[#1C212B] rounded-r group" href="#">
              <span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span>
              <span>Task Scheduler</span>
            </a>
          </div>
          <div className="px-3 mb-4">
            <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Network</p>
            <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-4 py-3 transition-colors duration-150 hover:bg-[#1C212B] rounded-r group" href="#">
              <span className="material-symbols-outlined text-sm" data-icon="vpn_lock">vpn_lock</span>
              <span>Proxy Manager</span>
            </a>
            <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-4 py-3 transition-colors duration-150 hover:bg-[#1C212B] rounded-r group" href="#">
              <span className="material-symbols-outlined text-sm" data-icon="key">key</span>
              <span>API Keys</span>
            </a>
          </div>
        </nav>
        <div className="p-4 mt-auto">
          <button 
            className="w-full bg-[#0066FF] hover:bg-[#0054d6] text-white py-3 rounded flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest active:scale-95 transition-all"
            onClick={() => setIsDeployModalOpen(true)}
          >
            <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
            Deploy New Scraper
          </button>
        </div>
        <div className="p-4 border-t border-[#2E3545] flex flex-col gap-1">
          <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-2 py-2 text-xs transition-colors" href="#">
            <span className="material-symbols-outlined text-xs" data-icon="help_outline">help_outline</span>
            Documentation
          </a>
          <a className="flex items-center gap-3 text-slate-500 hover:text-slate-200 px-2 py-2 text-xs transition-colors" href="#">
            <span className="material-symbols-outlined text-xs" data-icon="analytics">analytics</span>
            System Status
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen">
        {/* TOP BAR NAVIGATION */}
        <header className="sticky top-0 z-30 flex justify-between items-center h-14 px-4 lg:px-6 bg-[#0B0E14]/80 backdrop-blur-xl border-b border-[#2E3545] font-['Space_Grotesk'] text-sm uppercase tracking-widest">
          <div className="flex items-center gap-3 lg:gap-6">
            <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsSidebarOpen(true)}>
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="text-base lg:text-xl font-black text-white truncate">DASHBOARD_LIVE</span>
            <div className="hidden lg:block h-4 w-[1px] bg-[#2E3545]"></div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container"></span>
              </span>
              <span className="text-secondary-container font-bold text-[10px]">SYNC_ACTIVE</span>
            </div>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="relative group hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">search</span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="bg-[#05070A] border border-[#2E3545] rounded-lg pl-9 pr-4 py-1.5 text-[10px] w-48 lg:w-64" placeholder="Search books..."/>
            </div>
            <button className="md:hidden p-2 text-slate-400 hover:bg-[#141820] hover:text-white rounded transition-all">
              <span className="material-symbols-outlined text-sm" data-icon="search">search</span>
            </button>
            <div className="flex items-center gap-1 lg:gap-2">
              <button className="p-2 text-slate-400 hover:bg-[#141820] hover:text-white rounded transition-all">
                <span className="material-symbols-outlined text-sm" data-icon="refresh">refresh</span>
              </button>
              <button className="p-2 text-slate-400 hover:bg-[#141820] hover:text-white rounded transition-all relative">
                <span className="material-symbols-outlined text-sm" data-icon="notifications">notifications</span>
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#0066FF] rounded-full"></span>
              </button>
              <button className="hidden sm:flex items-center gap-2 p-1 pl-2 hover:bg-[#141820] rounded transition-all">
                <span className="text-[10px] font-bold text-slate-300">ADMIN_USR</span>
                <span className="material-symbols-outlined text-lg" data-icon="account_circle">account_circle</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT CANVAS */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 scroll-smooth">
          <div className="mb-6 bg-black text-green-400 p-4 rounded overflow-auto">
  <pre>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
  {data.filter((book: any) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((book: any, index: number) => (
    <div
      key={index}
      className="bg-[#111827] border border-[#1f2937] p-4 rounded-xl shadow-lg"
    >
      <h2 className="text-lg font-bold text-white mb-2">
        {book.title}
      </h2>

      <p className="text-green-400 text-xl font-semibold">
        {book.price}
      </p>

      <button className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">
        View Details
      </button>
    </div>
  ))}
</div>
  </pre>
</div>
          <div className="grid grid-cols-12 gap-4 lg:gap-6 h-full lg:min-h-0">
            {/* LEFT COLUMN: SYSTEM MONITORING */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 lg:gap-6">
              {/* ACTIVE CONNECTION INDICATOR CARD */}
              <div className="bg-surface-container border border-[#2E3545] p-5 rounded-lg relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 p-4">
                  <div className="animate-pulse bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center">
                    <div className="bg-primary/40 w-8 h-8 rounded-full flex items-center justify-center">
                      <div className="bg-primary w-4 h-4 rounded-full shadow-[0_0_15px_rgba(0,102,255,0.8)]"></div>
                    </div>
                  </div>
                </div>
                <p className="font-label-caps text-slate-500 mb-2 uppercase tracking-widest">Core Connection</p>
                <h2 className="font-headline-md text-white text-xl lg:text-2xl">UPSTREAM_ACTIVE</h2>
                <div className="mt-4 flex gap-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Latency</p>
                    <p className="font-data-mono text-secondary-fixed-dim font-bold">12.4ms</p>
                  </div>
                  <div className="w-[1px] bg-[#2E3545]"></div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Packets/s</p>
                    <p className="font-data-mono text-secondary-fixed-dim font-bold">1.2k</p>
                  </div>
                </div>
              </div>

              {/* SYSTEM STATUS CARD */}
              <div className="bg-surface-container-high border border-[#2E3545] p-5 rounded-lg flex-1 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-label-caps text-white text-xs uppercase tracking-widest">System Resources</h3>
                  <span className="material-symbols-outlined text-slate-500 text-sm">settings_input_component</span>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-[10px] uppercase font-bold mb-2">
                      <span className="text-slate-400">CPU LOAD</span>
                      <span className="text-white">42%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#0B0E14] rounded-full overflow-hidden">
                      <div className="h-full bg-primary-container" style={{ width: '42%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] uppercase font-bold mb-2">
                      <span className="text-slate-400">MEMORY USAGE</span>
                      <span className="text-white">6.8GB / 16GB</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#0B0E14] rounded-full overflow-hidden">
                      <div className="h-full bg-secondary-container" style={{ width: '58%' }}></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#2E3545]">
                    <p className="font-label-caps text-slate-500 mb-4 uppercase tracking-widest">Data Metrics</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#0B0E14] p-3 rounded border border-[#1C212B]">
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Total Scraped</p>
                        <p className="text-xl lg:text-2xl font-headline-md text-white mt-1">1.48M</p>
                      </div>
                      <div className="bg-[#0B0E14] p-3 rounded border border-[#1C212B]">
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Success Rate</p>
                        <p className="text-xl lg:text-2xl font-headline-md text-secondary-fixed-dim mt-1">99.8%</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#141820] rounded p-4 border-l-2 border-primary-container">
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-primary-container" data-icon="info">info</span>
                      <div>
                        <p className="text-xs font-bold text-white mb-1 uppercase tracking-tight">Optimizer Active</p>
                        <p className="text-[11px] text-slate-400 leading-relaxed">Thread pooling is currently optimized for high-volume text ingestion. No manual tuning required.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: LIVE DATA FEED */}
            <div className="col-span-12 lg:col-span-8 flex flex-col h-[600px] lg:h-full overflow-hidden shadow-sm">
              <div className="bg-surface-container border border-[#2E3545] rounded-lg flex flex-col h-full">
                <div className="px-4 lg:px-6 py-4 border-b border-[#2E3545] flex items-center justify-between bg-surface-container-high/50">
                  <div className="flex items-center gap-2 lg:gap-3">
                    <h3 className="font-label-caps text-white text-[10px] lg:text-xs uppercase tracking-widest truncate">Real-Time Stream</h3>
                    <span className="bg-[#0066FF]/10 text-[#0066FF] text-[10px] font-bold px-2 py-0.5 rounded border border-[#0066FF]/20">LIVE</span>
                  </div>
                  <div className="flex items-center gap-2 lg:gap-4">
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-[#0B0E14] rounded border border-[#2E3545]">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Auto-Scroll</span>
                    </div>
                    <button className="text-slate-400 hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
                    </button>
                    <button className="text-slate-400 hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-sm" data-icon="download">download</span>
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-x-auto overflow-y-auto scroll-smooth">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead className="sticky top-0 bg-surface-container-highest/90 backdrop-blur-md z-10">
                      <tr>
                        <th className="px-6 py-3 font-label-caps text-slate-500 uppercase tracking-widest text-[10px]">Timestamp</th>
                        <th className="px-6 py-3 font-label-caps text-slate-500 uppercase tracking-widest text-[10px]">Author</th>
                        <th className="px-6 py-3 font-label-caps text-slate-500 uppercase tracking-widest text-[10px]">Data Snippet</th>
                        <th className="px-6 py-3 font-label-caps text-slate-500 uppercase tracking-widest text-[10px]">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1C212B]">
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:41.002</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">JD</div>
                            <span className="text-xs font-bold text-on-surface">James_Dutton</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"Information is the oil of the 21st century, and analytics is the combustion engine."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">tech_insights_api</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:40.812</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">SC</div>
                            <span className="text-xs font-bold text-on-surface">Sarah_Connor</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"The future is not set. There is no fate but what we make for ourselves."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">global_news_stream</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:40.521</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">TM</div>
                            <span className="text-xs font-bold text-on-surface">TechMuse_Bot</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"Efficiency is doing things right; effectiveness is doing the right things."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">automated_feeds</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:39.998</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">AN</div>
                            <span className="text-xs font-bold text-on-surface">Archive_Node_01</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"Without big data, you are blind and deaf and in the middle of a freeway."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">historic_db_v2</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:38.455</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">EL</div>
                            <span className="text-xs font-bold text-on-surface">Elon_L</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"Optimism, pessimism, fuck that; we're going to make it happen."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">twitter_firehose</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:37.112</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">WK</div>
                            <span className="text-xs font-bold text-on-surface">Walter_K</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"In God we trust, all others must bring data."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">stat_portal</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:36.901</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">MM</div>
                            <span className="text-xs font-bold text-on-surface">Marshall_M</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"The medium is the message."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">media_watch_stream</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#141820] transition-colors group">
                        <td className="px-6 py-4 font-data-mono text-[12px] text-slate-400">14:02:36.002</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">SC</div>
                            <span className="text-xs font-bold text-on-surface">Steve_C</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-slate-300 italic line-clamp-1 leading-relaxed">"Data is the new science. Big Data are the answers."</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-mono text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-1.5 py-0.5 rounded border border-secondary-fixed-dim/20 whitespace-nowrap">global_news_stream</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-3 lg:p-4 border-t border-[#2E3545] bg-[#0B0E14] flex flex-wrap gap-2 lg:gap-0 justify-between items-center mt-auto">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold hidden sm:inline">Node 01: Running</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold sm:hidden">N1</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold hidden sm:inline">Node 02: Running</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold sm:hidden">N2</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold hidden sm:inline">Node 03: Standby</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold sm:hidden">N3</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-[10px] font-data-mono">
                    <span className="hidden sm:inline">TOTAL_BUFFER: 512MB</span>
                    <span className="sm:hidden">512MB</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                    <span className="hidden sm:inline">CACHE_HIT: 94%</span>
                    <span className="sm:hidden">94%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* FLOATING STATUS OVERLAY (BENTO PIECE) - Hidden on mobile */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3 pointer-events-none">
        <div className="bg-[#0B0E14] border border-[#2E3545] rounded-lg p-3 shadow-2xl pointer-events-auto max-w-xs animate-in slide-in-from-right duration-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1C212B] rounded flex items-center justify-center border border-[#2E3545]">
              <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Throughput</p>
              <p className="text-lg font-headline-sm text-white">4,821 <span className="text-[10px] text-slate-400 font-normal">items/min</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* DEPLOY MODAL OVERLAY */}
      {isDeployModalOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm transition-opacity"
          onClick={() => setIsDeployModalOpen(false)}
        />
      )}

      {/* DEPLOY MODAL DRAWER */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-[#0B0E14] border-l border-[#2E3545] z-50 flex flex-col transform transition-transform duration-300 ease-in-out shadow-2xl ${isDeployModalOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-[#2E3545] flex justify-between items-center bg-[#10131a]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-container flex items-center justify-center rounded">
              <span className="material-symbols-outlined text-white text-sm">rocket_launch</span>
            </div>
            <h2 className="text-lg font-bold tracking-tighter text-white uppercase">Deploy Scraper</h2>
          </div>
          <button className="text-slate-400 hover:text-white transition-colors" onClick={() => setIsDeployModalOpen(false)}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Target URL</label>
            <input type="text" className="w-full bg-[#05070A] border border-[#2E3545] rounded-lg px-4 py-2 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="https://example.com/data" />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Extraction Strategy</label>
            <select className="w-full bg-[#05070A] border border-[#2E3545] rounded-lg px-4 py-2 text-sm text-slate-300 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none appearance-none">
              <option value="css">CSS Selectors</option>
              <option value="xpath">XPath</option>
              <option value="llm">LLM Auto-extract (Beta)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Concurrency</label>
              <input type="number" defaultValue={5} className="w-full bg-[#05070A] border border-[#2E3545] rounded-lg px-4 py-2 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Delay (ms)</label>
              <input type="number" defaultValue={1500} className="w-full bg-[#05070A] border border-[#2E3545] rounded-lg px-4 py-2 text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" />
            </div>
          </div>

          <div className="pt-4 border-t border-[#2E3545]">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input type="checkbox" className="peer sr-only" defaultChecked />
                <div className="w-10 h-5 bg-[#1C212B] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0066FF]"></div>
              </div>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">Use Residential Proxies</span>
            </label>
          </div>
          
          <div>
             <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input type="checkbox" className="peer sr-only" />
                <div className="w-10 h-5 bg-[#1C212B] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0066FF]"></div>
              </div>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">Bypass Cloudflare / CAPTCHA</span>
            </label>
          </div>
        </div>

        <div className="p-6 border-t border-[#2E3545] bg-[#10131a] flex gap-4">
          <button 
            className="flex-1 py-2.5 rounded-lg border border-[#2E3545] text-slate-300 font-bold text-xs uppercase tracking-widest hover:bg-[#1C212B] hover:text-white transition-all"
            onClick={() => setIsDeployModalOpen(false)}
          >
            Cancel
          </button>
          <button 
            className="flex-1 py-2.5 rounded-lg bg-[#0066FF] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#0054d6] active:scale-95 transition-all shadow-[0_0_15px_rgba(0,102,255,0.4)]"
            onClick={() => setIsDeployModalOpen(false)}
          >
            Launch Now
          </button>
        </div>
      </div>
    </div>
  );
}
