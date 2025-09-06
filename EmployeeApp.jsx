/* EmployeeApp v1.0
   © 2025 Company Name
   Note: Developed by Mehmet Almaç (internal note)
*/
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, FileText, Calendar, Globe, Moon, LogOut, Check, X, PlusCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function EmployeeApp() {
  const [role, setRole] = useState('employee');
  const [language, setLanguage] = useState('tr');
  const [activeTab, setActiveTab] = useState('profile');
  const [vacationDays, setVacationDays] = useState(20);
  const [vacationRequests, setVacationRequests] = useState([]);
  const [holidays, setHolidays] = useState(['2025-01-01','2025-04-23']);
  const [profile, setProfile] = useState({
    name: 'Ahmet Yılmaz', email:'ahmet@example.com', position:'Yazılım Geliştirici', birthday:'1995-01-01', registryNo:'12345', avatar:''
  });
  const [posts, setPosts] = useState([{id:1, author:'Ahmet', text:'Merhaba ekibe hoş geldiniz!', date:'2025-09-01'}]);
  const [newPost, setNewPost] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [calendarDate, setCalendarDate] = useState(new Date());

  const notify = (message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, {id, message}]);
    setTimeout(()=> setNotifications(prev => prev.filter(n=>n.id!==id)), 4000);
  };

  const downloadPayslip = (month='Eylül') => {
    const doc = new jsPDF();
    doc.text(`Maaş Bordrosu - ${profile.name} (${month})`, 20, 20);
    doc.text(`Pozisyon: ${profile.position}`, 20, 30);
    doc.text(`Maaş: 30.000 TL`, 20, 40);
    doc.save(`payslip_${month}.pdf`);
    notify('Bordro indirildi');
  };

  const handleProfileChange = (e) => {
    const {name, value, files} = e.target;
    if(name==='avatar' && files && files[0]) {
      const reader = new FileReader();
      reader.onload = ()=> setProfile(p=>({...p, avatar: reader.result}));
      reader.readAsDataURL(files[0]);
      notify('Profil fotoğrafı güncellendi');
    } else {
      setProfile(p=>({...p, [name]: value}));
    }
  };

  const handleVacationRequest = (e) => {
    e.preventDefault();
    const form = e.target;
    const start = form.start.value; const end = form.end.value; const type = form.type.value;
    const req = {id:Date.now(), start, end, type, status:'pending'};
    setVacationRequests(prev=>[...prev, req]);
    form.reset();
    notify('İzin talebi gönderildi');
  };

  const handleDecision = (id, decision) => {
    setVacationRequests(prev => prev.map(r => r.id===id ? {...r, status: decision} : r));
    notify(`İzin ${decision}`);
    if(decision === 'approved') setVacationDays(d=>d-2);
  };

  const handleNewPost = (e) => {
    e.preventDefault();
    if(!newPost.trim()) return;
    setPosts(prev=>[{id:Date.now(), author:profile.name, text:newPost, date: new Date().toISOString().split('T')[0]}, ...prev]);
    setNewPost('');
    notify('Yeni gönderi paylaşıldı');
  };

  const navItems = [
    {key:'profile', label:'Profil', icon:<User size={18} color='#F97316'/>},
    {key:'vacation', label:'Yıllık İzin', icon:<Calendar size={18} color='#F97316'/>},
    {key:'payslip', label:'Bordro', icon:<FileText size={18} color='#F97316'/>},
    {key:'social', label:'Sosyal', icon:<Home size={18} color='#F97316'/>},
    {key:'holidays', label:'Tatiller', icon:<Globe size={18} color='#F97316'/>},
  ];

  const bgColor = darkMode ? '#0b1220' : '#fff';
  const textColor = darkMode ? '#fff' : '#111';

  return (
    <div style={{display:'flex', minHeight:'100vh', background: darkMode ? '#0b1220' : '#f7f7f7', color:textColor}}>
      <aside style={{width:260, background:'#F97316', color:'#fff', padding:20, display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
        <div style={{textAlign:'center'}}><h1 style={{margin:0,fontSize:28}}>B/S/H</h1><small>Employee App</small></div>
        <nav style={{marginTop:20}}>
          {navItems.map(i => <div key={i.key} onClick={()=>setActiveTab(i.key)} style={{padding:12, borderRadius:8, background: activeTab===i.key ? '#fff' : 'transparent', color: activeTab===i.key ? '#F97316' : '#fff', marginBottom:8, cursor:'pointer'}}>{i.icon}<span style={{marginLeft:10,fontWeight:600}}>{i.label}</span></div>)}
        </nav>
        <div style={{marginTop:20}}>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <Moon color='#fff'/> <label style={{color:'#fff'}}>Dark</label> <input type='checkbox' checked={darkMode} onChange={()=>setDarkMode(dm=>!dm)}/>
          </div>
        </div>
      </aside>
      <main style={{flex:1, padding:24}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2 style={{margin:0}}>Çalışan Self-Servis</h2>
          <div style={{display:'flex', gap:8}}>
            <button onClick={()=>downloadPayslip()} style={{background:'#F97316', color:'#fff', border:'none', padding:'8px 12px', borderRadius:8}}>Bordro PDF</button>
          </div>
        </div>

        <section style={{marginTop:20}}>
          {activeTab==='profile' && (
            <div style={{background:'#fff', padding:18, borderRadius:12, boxShadow:'0 6px 18px rgba(0,0,0,0.06)'}}>
              <h3>Profil</h3>
              <div style={{display:'flex', gap:16, alignItems:'center'}}>
                {profile.avatar ? <img src={profile.avatar} style={{width:80,height:80,borderRadius:40,objectFit:'cover'}} alt='avatar'/> : <div style={{width:80,height:80,borderRadius:40, background:'#F97316', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>{profile.name.split(' ').map(n=>n[0]).join('')}</div>}
                <div style={{flex:1}}>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                    <input name='name' value={profile.name} onChange={handleProfileChange} placeholder='Ad Soyad' style={{padding:8}}/>
                    <input name='position' value={profile.position} onChange={handleProfileChange} placeholder='Pozisyon' style={{padding:8}}/>
                    <input name='email' value={profile.email} onChange={handleProfileChange} placeholder='E-posta' style={{padding:8}}/>
                    <input name='birthday' value={profile.birthday} onChange={handleProfileChange} placeholder='Doğum' style={{padding:8}}/>
                    <input name='registryNo' value={profile.registryNo} onChange={handleProfileChange} placeholder='Sicil No' style={{padding:8}}/>
                    <input type='file' name='avatar' accept='image/*' onChange={handleProfileChange} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab==='vacation' && (
            <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:20}}>
              <div style={{background:'#fff', padding:18, borderRadius:12}}>
                <h3>İzin Talebi</h3>
                <form onSubmit={handleVacationRequest} style={{display:'grid', gap:8}}>
                  <label>İzin Türü</label>
                  <select name='type' defaultValue='annual' style={{padding:8}}><option value='annual'>Yıllık İzin</option><option value='sick'>Sağlık İzni</option></select>
                  <label>Başlangıç</label>
                  <input type='date' name='start' required />
                  <label>Bitiş</label>
                  <input type='date' name='end' required />
                  <button style={{background:'#F97316', color:'#fff', padding:8, borderRadius:8, border:'none'}}>Talep Gönder</button>
                </form>
                <div style={{marginTop:16}}>
                  <h4>Talep Listesi</h4>
                  {vacationRequests.map(r=> <div key={r.id} style={{padding:8, borderRadius:8, border:'1px solid #eee', marginBottom:8, display:'flex', justifyContent:'space-between'}}>
                    <div>{r.type} • {r.start} → {r.end}</div>
                    <div>{r.status}</div>
                  </div>)}
                </div>
              </div>
              <div style={{background:'#fff', padding:18, borderRadius:12}}>
                <h4>Takvim</h4>
                <Calendar onChange={setCalendarDate} value={calendarDate} />
              </div>
            </div>
          )}

          {activeTab==='payslip' && (
            <div style={{background:'#fff', padding:18, borderRadius:12}}>
              <h3>Bordro Arşivi</h3>
              <ul>
                <li>2025-08 - Net: 47.700 TL <button onClick={()=>downloadPayslip('Ağustos')} style={{marginLeft:8}}>İndir</button></li>
                <li>2025-07 - Net: 44.400 TL <button onClick={()=>downloadPayslip('Temmuz')} style={{marginLeft:8}}>İndir</button></li>
              </ul>
            </div>
          )}

          {activeTab==='social' && (
            <div style={{background:'#fff', padding:18, borderRadius:12}}>
              <h3>Sosyal Akış</h3>
              <form onSubmit={handleNewPost} style={{display:'flex', gap:8}}>
                <input value={newPost} onChange={e=>setNewPost(e.target.value)} placeholder='Bir şeyler paylaş...' style={{flex:1,padding:8}} />
                <button style={{background:'#F97316', color:'#fff', border:'none', padding:'8px 12px', borderRadius:8}}>Paylaş</button>
              </form>
              <div style={{marginTop:12}}>{posts.map(p=> <div key={p.id} style={{padding:12, borderRadius:8, border:'1px solid #eee', marginBottom:8}}><b>{p.author}</b> <small style={{color:'#777'}}>({p.date})</small><p>{p.text}</p></div>)}</div>
            </div>
          )}

          {activeTab==='holidays' && (
            <div style={{background:'#fff', padding:18, borderRadius:12}}>
              <h3>Tatiller</h3>
              <ul>{holidays.map((h,i)=><li key={i}>{h}</li>)}</ul>
            </div>
          )}
        </section>
      </main>

      <div style={{position:'fixed', top:16, right:16, width:320}}>
        <AnimatePresence>
          {notifications.map(n=> <motion.div key={n.id} initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} exit={{opacity:0,x:50}} style={{background:'#F97316', color:'#fff', padding:10, borderRadius:8, marginBottom:8}}>{n.message}</motion.div>)}
        </AnimatePresence>
      </div>
    </div>
  );
}
