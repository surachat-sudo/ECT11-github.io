
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CandidateComparison from './components/CandidateComparison';
import AIAnalyst from './components/AIAnalyst';
import RegionalMap from './components/RegionalMap';
import AdminPanel from './components/AdminPanel';
import VotingStation from './components/VotingStation';
import { AdminSettings, Candidate } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAdmin, setIsAdmin] = useState(false);
  const [liveVotes, setLiveVotes] = useState<Record<string, number>>({});
  
  // Persistent Settings - เริ่มต้นด้วยค่าว่าง
  const [settings, setSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem('ect_settings');
    if (saved) return JSON.parse(saved);
    return {
      googleSheetUrl: '',
      parties: [] // เริ่มต้นด้วยพรรคว่างเปล่า
    };
  });

  useEffect(() => {
    localStorage.setItem('ect_settings', JSON.stringify(settings));
  }, [settings]);

  // Enhanced Google Sheets Fetching Logic
  const fetchVotes = async () => {
    if (!settings.googleSheetUrl) return;
    try {
      const url = `${settings.googleSheetUrl}${settings.googleSheetUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;
      const response = await fetch(url);
      const csvText = await response.text();
      
      const rows = csvText.split(/\r?\n/).filter(row => row.trim().length > 0);
      const voteMap: Record<string, number> = {};
      
      rows.slice(1).forEach(row => {
        const columns = row.split(',').map(col => col.trim().replace(/^"|"$/g, ''));
        if (columns.length >= 2) {
          const partyName = columns[0];
          const voteCount = parseInt(columns[1], 10);
          if (partyName && !isNaN(voteCount)) {
            voteMap[partyName] = voteCount;
          }
        }
      });
      
      setLiveVotes(voteMap);
    } catch (err) {
      console.error("ECT Data Sync Error:", err);
    }
  };

  useEffect(() => {
    fetchVotes();
    const interval = setInterval(fetchVotes, 15000);
    return () => clearInterval(interval);
  }, [settings.googleSheetUrl]);

  // Merge Admin Parties with Live Votes
  const dynamicCandidates: Candidate[] = settings.parties.map(p => ({
    id: p.id,
    name: p.candidateName,
    party: p.name,
    votes: liveVotes[p.name] !== undefined ? liveVotes[p.name] : 0,
    color: p.color,
    image: p.image,
    description: `ผู้สมัครบัญชีรายชื่อจาก${p.name}`,
    keyPolicies: []
  }));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard candidates={dynamicCandidates} />;
      case 'voting-station':
        return <VotingStation candidates={dynamicCandidates} />;
      case 'candidates':
        return <CandidateComparison candidates={dynamicCandidates} />;
      case 'ai-analyst':
        return <AIAnalyst />;
      case 'map':
        return <RegionalMap />;
      case 'admin':
        return (
          <AdminPanel 
            isAdmin={isAdmin} 
            setIsAdmin={setIsAdmin} 
            settings={settings} 
            setSettings={setSettings} 
            onRefresh={fetchVotes}
          />
        );
      default:
        return <Dashboard candidates={dynamicCandidates} />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'แดชบอร์ดสรุปผลบัญชีรายชื่อ';
      case 'voting-station': return 'หน้าจอรายงานผลหน่วยเลือกตั้ง';
      case 'candidates': return 'ข้อมูลพรรคการเมืองและผู้สมัคร';
      case 'ai-analyst': return 'วิเคราะห์การเมืองด้วย AI อัจฉริยะ';
      case 'map': return 'สถิติคะแนนรายภูมิภาค';
      case 'admin': return 'ศูนย์ควบคุมระบบ กกต. (Admin)';
      default: return 'หน้าหลัก';
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} isAdmin={isAdmin}>
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight lg:text-5xl">{getTitle()}</h1>
          <p className="text-slate-500 mt-3 text-base font-medium max-w-2xl">
            {activeTab === 'admin' 
              ? 'จัดการพรรคและเชื่อม Google Sheet (ECT1 / ect1231)' 
              : activeTab === 'voting-station'
              ? 'มุมมองรายงานผลคะแนน Party List ขนาดใหญ่'
              : 'รายงานผลคะแนนเลือกตั้งบัญชีรายชื่อจำลอง'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-4 rounded-[1.5rem] shadow-lg border border-slate-100 flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${settings.googleSheetUrl ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Sync</span>
              <span className="text-xs font-bold text-slate-700">
                {settings.googleSheetUrl ? 'เชื่อมต่อ Sheet แล้ว' : 'ไม่มีการเชื่อมต่อ'}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
        {renderContent()}
      </div>

      <footer className="mt-24 pt-10 border-t border-slate-200 text-center pb-12">
        <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
          &copy; 2567 ECT LIVE VISION - พัฒนาโดย Admin: ECT1
        </p>
      </footer>
    </Layout>
  );
};

export default App;
