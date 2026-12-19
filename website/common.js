const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeId=v=>/^[a-zA-Z0-9_-]+$/.test(v||"");
const fmtDate=(v,long)=>{if(!v)return "Tanggal belum diatur";const d=new Date(v+"T00:00:00");return isNaN(d)?"Tanggal belum diatur":d.toLocaleDateString("id-ID",{day:"numeric",month:long?"long":"short",year:"numeric"});};
const fmtDT=v=>{if(!v)return "-";const d=new Date(v);return isNaN(d)?"-":d.toLocaleString("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});};
const getJSON=async(u,msg)=>{const r=await fetch(u);if(!r.ok)throw new Error(msg);return r.json();};
