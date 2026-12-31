/* Shared Core Library — Works on both file:// and https:// (Zero Emojis) */
(function(){
  const ICONS = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    checkSquare:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8.5 12.2l2.4 2.4 4.8-5.1"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.4 2.4 4.8-5.1"/>',
    x:'<path d="M18 6L6 18M6 6l12 12"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>',
    calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2v4M8 2v4M3 9.5h18"/>',
    table:'<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 9.5h18M9.5 9.5v11M15.5 9.5v11M3 15h18"/>',
    barChart:'<path d="M18 20V10M12 20V4M6 20v-6"/>',
    trendingUp:'<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    refresh:'<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
    mapPin:'<path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/>',
    lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1.2"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
    upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    shield:'<path d="M12 2l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5l7-3z"/><path d="M9 12l2 2 4-4"/>',
    graduation:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    send:'<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
    award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
    database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    flame:'<path d="M12 22c4 0 7-2.8 7-7 0-4.2-3.5-7.4-5-9.5-.5 2-1.5 3-2.5 3-.5-2.5-1.5-4.5-3.5-6C6 6 5 9.5 5 14c0 4.8 3 8 7 8z"/>'
  };

  function icon(name, size){
    var sz = size || 16;
    var d = ICONS[name] || ICONS.grid;
    return '<span class="ico"><svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg></span>';
  }

  function hydrateIcons(root){
    var ctx = root || document;
    ctx.querySelectorAll("[data-icon]").forEach(function(el){
      var name = el.getAttribute("data-icon");
      var size = parseInt(el.getAttribute("data-size") || "16", 10);
      el.innerHTML = '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||"")+'</svg>';
      el.classList.add("ico");
    });
  }

  var firebaseConfig = {
    apiKey: "AIzaSyAe6pP87YnnND5s0Uq-KeryhJVDTjfLY9w",
    authDomain: "attandance-af5e2.firebaseapp.com",
    projectId: "attandance-af5e2",
    storageBucket: "attandance-af5e2.firebasestorage.app",
    messagingSenderId: "817067828327",
    appId: "1:817067828327:web:1ce972885ccff464eae0c2",
    measurementId: "G-086B3JJKSY"
  };

  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var APP_START_YEAR = 2026;
  var APP_START_MONTH = 7;

  function pad(n){ return n < 10 ? "0"+n : ""+n; }
  function toDateStr(d){ return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
  function todayStr(){ return toDateStr(new Date()); }
  function addDays(ds, delta){ var d = new Date(ds+"T00:00:00"); d.setDate(d.getDate()+delta); return toDateStr(d); }
  function daysInMonth(y, m){ return new Date(y, m+1, 0).getDate(); }
  function firstWeekday(y, m){ return new Date(y, m, 1).getDay(); }
  function timeToMin(t){ var p = (t||"0:0").split(":").map(Number); return (p[0]||0)*60+(p[1]||0); }
  function esc(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function initials(s){
    return (s||"SW").trim().split(/\s+/).slice(0,2).map(function(w){ return w[0]||""; }).join("").toUpperCase();
  }
  function csvCell(v){
    var s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s;
  }

  function distM(lat1, lon1, lat2, lon2){
    var R=6371000, r=function(d){ return d*Math.PI/180; };
    var dLat=r(lat2-lat1), dLon=r(lon2-lon1);
    var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(r(lat1))*Math.cos(r(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2);
    return R*2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }
  function debounce(fn, ms){
    var t;
    return function(){
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function(){ fn.apply(self, args); }, ms || 120);
    };
  }
  function cacheGet(k){
    try{ var r=localStorage.getItem(k); return r?JSON.parse(r):null; }catch(e){ return null; }
  }
  function cacheSet(k, v){
    try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){}
  }

  async function sha256Hex(text){
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,"0"); }).join("");
  }

  function downloadFile(content, filename, mime){
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 10000);
  }

  function yearOpts(base){
    var end = Math.max(base+1, APP_START_YEAR+1), out="";
    for(var y=APP_START_YEAR; y<=end; y++) out += '<option value="'+y+'">'+y+'</option>';
    return out;
  }
  function monthOpts(y){
    var start = parseInt(y,10) === APP_START_YEAR ? APP_START_MONTH : 0, out="";
    for(var m=start; m<12; m++) out += '<option value="'+m+'">'+MONTHS[m]+'</option>';
    return out;
  }
  function clampMonth(y, m){
    var start = parseInt(y,10) === APP_START_YEAR ? APP_START_MONTH : 0;
    return Math.max(m, start);
  }
  function batchPill(b){
    if(b === "Admin") return '<span class="pill admin">Admin</span>';
    if(b === "JEE NEET") return '<span class="pill primary">JEE NEET</span>';
    if(b === "12th A") return '<span class="pill info">12th A</span>';
    if(b === "12th B") return '<span class="pill good">12th B</span>';
    return '<span class="pill">'+esc(b||"—")+'</span>';
  }
  function pctColorVar(p){ return p >= 85 ? "var(--good-ink)" : p >= 75 ? "var(--warn-ink)" : "var(--bad-ink)"; }
  function cssVar(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }

  function toast(msg, type){
    var wrap = document.getElementById("toastWrap");
    if(!wrap){ wrap=document.createElement("div"); wrap.id="toastWrap"; wrap.className="toast-wrap"; document.body.appendChild(wrap); }
    var el = document.createElement("div");
    el.className = "toast" + (type ? " "+type : "");
    var ic = type==="ok" ? "checkCircle" : "alert";
    el.innerHTML = icon(ic, 15) + "<span>"+esc(msg)+"</span>";
    wrap.appendChild(el);
    setTimeout(function(){ el.style.opacity="0"; el.style.transition="opacity .2s"; setTimeout(function(){ el.remove(); }, 220); }, 2800);
  }

  function applyTheme(t){
    document.documentElement.setAttribute("data-theme", t);
    cacheSet("sw_theme", t);
    document.querySelectorAll("[data-theme-label]").forEach(function(el){
      el.textContent = t === "dark" ? "Light Mode" : "Dark Mode";
    });
    document.querySelectorAll("[data-theme-icon]").forEach(function(el){
      el.innerHTML = icon(t === "dark" ? "sun" : "moon", parseInt(el.getAttribute("data-size")||"15", 10));
    });
  }
  function toggleTheme(){
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    return next;
  }

  function wireLogoFallbacks(){
    document.querySelectorAll(".sw-logo").forEach(function(img){
      img.addEventListener("error", function(){
        img.style.display = "none";
        var fb = img.nextElementSibling;
        if(fb && fb.classList.contains("logo-fallback")) fb.style.display = "flex";
      });
      img.addEventListener("load", function(){
        img.style.display = "block";
        var fb = img.nextElementSibling;
        if(fb && fb.classList.contains("logo-fallback")) fb.style.display = "none";
      });
    });
  }

  function applyBranding(cfg){
    var nm = (cfg && cfg.instituteName) || "Science World";
    var lg = (cfg && cfg.logoUrl) || "logo.png";
    document.querySelectorAll(".sw-title").forEach(function(el){ el.textContent = nm; });
    document.querySelectorAll(".sw-logo").forEach(function(img){
      if(img.getAttribute("src") !== lg) img.setAttribute("src", lg);
    });
    document.querySelectorAll(".logo-fallback").forEach(function(el){ el.textContent = initials(nm); });
    var fav = document.querySelector('link[rel="icon"]');
    if(fav) fav.href = lg;
  }

  function buildCalHtml(y, m, statusMap){
    var dim = daysInMonth(y, m), off = firstWeekday(y, m), td = todayStr();
    var html = '<div class="cal-wd">'+DAYS.map(function(d){ return '<div>'+d+'</div>'; }).join("")+'</div><div class="cal-grid">';
    for(var i=0; i<off; i++) html += '<div class="cal-cell blank"></div>';
    for(var d=1; d<=dim; d++){
      var ds = y+"-"+pad(m+1)+"-"+pad(d);
      var st = statusMap[ds];
      var cls="", sub="";
      if(ds <= td){
        if(st === "present"){ cls="present"; sub="P"; }
        else if(st === "absent"){ cls="absent"; sub="A"; }
        else { cls="closed"; sub="C"; }
      }
      if(ds === td) cls += " today";
      html += '<div class="cal-cell '+cls+'" data-cal-date="'+ds+'" title="'+ds+'"><span>'+d+'</span>'+(sub?'<span class="cs">'+sub+'</span>':'')+'</div>';
    }
    return html + '</div>';
  }

  function setupCanvas(canvas){
    var rect = canvas.parentElement.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(240, rect.width || 400), h = Math.max(170, rect.height || 220);
    canvas.width = w * dpr; canvas.height = h * dpr;
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function formatClockTime(d){
    if(!d) return "";
    var h = d.getHours(), m = d.getMinutes();
    var am = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h+":"+pad(m)+" "+am;
  }

  function startClock(el){
    if(!el) return;
    function tick(){
      var now = new Date();
      el.textContent = DAYS[now.getDay()]+"  "+pad(now.getDate())+" "+MONTHS[now.getMonth()].slice(0,3)+"  "+pad(now.getHours())+":"+pad(now.getMinutes());
    }
    tick(); setInterval(tick, 30000);
  }

  function initTheme(){ applyTheme(cacheGet("sw_theme") || "light"); }

  window.SW = {
    firebaseConfig: firebaseConfig, icon: icon, hydrateIcons: hydrateIcons,
    MONTHS: MONTHS, DAYS: DAYS, APP_START_YEAR: APP_START_YEAR, APP_START_MONTH: APP_START_MONTH,
    pad: pad, toDateStr: toDateStr, todayStr: todayStr, addDays: addDays,
    daysInMonth: daysInMonth, firstWeekday: firstWeekday, timeToMin: timeToMin,
    esc: esc, initials: initials, csvCell: csvCell, distM: distM, debounce: debounce,
    cacheGet: cacheGet, cacheSet: cacheSet, sha256Hex: sha256Hex,
    downloadFile: downloadFile, yearOpts: yearOpts, monthOpts: monthOpts, clampMonth: clampMonth,
    batchPill: batchPill, pctColorVar: pctColorVar, cssVar: cssVar,
    toast: toast, applyTheme: applyTheme, toggleTheme: toggleTheme, initTheme: initTheme,
    wireLogoFallbacks: wireLogoFallbacks, applyBranding: applyBranding,
    buildCalHtml: buildCalHtml, setupCanvas: setupCanvas, formatClockTime: formatClockTime,
    startClock: startClock
  };
})();