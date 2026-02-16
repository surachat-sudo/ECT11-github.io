
import React, { useState } from 'react';
import { ManagedParty, AdminSettings } from '../types';

interface AdminPanelProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  settings: AdminSettings;
  setSettings: (settings: AdminSettings) => void;
  onRefresh: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isAdmin, setIsAdmin, settings, setSettings, onRefresh }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [newParty, setNewParty] = useState<ManagedParty>({
    id: '',
    name: '',
    candidateName: '',
    image: '',
    color: '#3b82f6'
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'ECT1' && password === 'ect1231') {
      setIsAdmin(true);
      setError('');
    } else {
      setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  const addParty = () => {
    if (!newParty.name) return;
    const partyWithId = { ...newParty, id: Date.now().toString() };
    setSettings({
      ...settings,
      parties: [...settings.parties, partyWithId]
    });
    setNewParty({ id: '', name: '', candidateName: '', image: '', color: '#3b82f6' });
  };

  const removeParty = (id: string) => {
    setSettings({
      ...settings,
      parties: settings.parties.filter(p => p.id !== id)
    });
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4">
              <i className="fas fa-lock text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">เข้าสู่ระบบ Admin</h2>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">ศูนย์ข้อมูล กกต. จำลอง</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#1a237e] focus:outline-none"
                placeholder="ระบุ ECT1"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#1a237e] focus:outline-none"
                placeholder="ระบุ ect1231"
              />
            </div>
            {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
            <button
              type="submit"
              className="w-full bg-[#1a237e] text-white py-4 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-900 transition-all active:scale-95"
            >
              ยืนยันตัวตน
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* ส่วนสอนการ Sync */}
      <div className="bg-amber-50 p-8 rounded-[2rem] border-2 border-amber-200 shadow-sm">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-amber-800">
          <i className="fas fa-graduation-cap text-amber-600"></i>
          วิธีเชื่อมต่อ Google Sheet (Party List)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-amber-900">
          <div className="space-y-3">
            <p className="font-bold border-b border-amber-200 pb-2">1. เตรียมไฟล์ Google Sheet:</p>
            <ul className="list-decimal list-inside space-y-2 opacity-80">
              <li>คอลัมน์ A (แถวที่ 1): <code className="bg-amber-100 px-1 rounded">ชื่อพรรค</code></li>
              <li>คอลัมน์ B (แถวที่ 1): <code className="bg-amber-100 px-1 rounded">คะแนน</code></li>
              <li>ใส่ข้อมูลลงมาตามแถว (ชื่อพรรคต้องสะกดตรงกับที่ระบุในระบบนี้)</li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-bold border-b border-amber-200 pb-2">2. วิธีการ Publish:</p>
            <ul className="list-decimal list-inside space-y-2 opacity-80">
              <li>ไปที่เมนู <span className="font-bold">ไฟล์ (File)</span> &gt; <span className="font-bold">แชร์ (Share)</span> &gt; <span className="font-bold">เผยแพร่ไปยังเว็บ (Publish to web)</span></li>
              <li>เลือก <span className="font-bold">ค่าที่คั่นด้วยจุลภาค (.csv)</span> แทนหน้าเว็บ</li>
              <li>กดปุ่ม <span className="font-bold">เผยแพร่ (Publish)</span> แล้วคัดลอกลิงก์มาวางด้านล่าง</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold flex items-center gap-3">
            <i className="fas fa-link text-emerald-500"></i>
            ลิงก์ข้อมูลคะแนน (.csv)
          </h3>
          <button 
            onClick={onRefresh}
            className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
          >
            <i className="fas fa-sync-alt mr-1"></i> ดึงข้อมูลใหม่เดี๋ยวนี้
          </button>
        </div>
        <input
          type="text"
          value={settings.googleSheetUrl}
          onChange={(e) => setSettings({ ...settings, googleSheetUrl: e.target.value })}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          placeholder="วางลิงก์ .csv ที่นี่..."
        />
      </div>

      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <i className="fas fa-list-ol text-blue-500"></i>
          จัดการรายการพรรคการเมือง
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="p-6 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col gap-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">เพิ่มพรรคการเมือง</h4>
            <input
              type="text"
              placeholder="ชื่อพรรค (ต้องตรงกับใน Sheet)"
              value={newParty.name}
              onChange={(e) => setNewParty({ ...newParty, name: e.target.value })}
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="ชื่อผู้สมัคร/หัวหน้าพรรค"
              value={newParty.candidateName}
              onChange={(e) => setNewParty({ ...newParty, candidateName: e.target.value })}
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="URL โลโก้พรรค"
              value={newParty.image}
              onChange={(e) => setNewParty({ ...newParty, image: e.target.value })}
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm"
            />
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase">สี:</span>
              <input
                type="color"
                value={newParty.color}
                onChange={(e) => setNewParty({ ...newParty, color: e.target.value })}
                className="w-10 h-10 border-none rounded-lg cursor-pointer"
              />
            </div>
            <button
              onClick={addParty}
              className="mt-2 bg-[#1a237e] text-white py-3 rounded-xl font-bold text-xs hover:bg-blue-900 transition-all"
            >
              เพิ่มพรรคลงระบบ
            </button>
          </div>

          {settings.parties.map((party) => (
            <div key={party.id} className="relative group p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-red-200 transition-all">
              <button
                onClick={() => removeParty(party.id)}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <i className="fas fa-trash-alt text-[10px]"></i>
              </button>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  {party.image ? <img src={party.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-300"><i className="fas fa-flag"></i></div>}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 truncate">{party.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{party.candidateName}</p>
                </div>
              </div>
              <div className="mt-4 h-1.5 rounded-full" style={{ backgroundColor: party.color }}></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center bg-slate-900 p-6 rounded-[2rem] text-white">
        <button
          onClick={() => setIsAdmin(false)}
          className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
        >
          <i className="fas fa-chevron-left mr-2"></i> กลับสู่หน้าหลัก
        </button>
        <p className="text-[10px] opacity-50 font-medium italic">ข้อมูลพรรคและ URL จะถูกจำไว้ในเครื่องนี้ (Local Storage)</p>
      </div>
    </div>
  );
};

export default AdminPanel;
