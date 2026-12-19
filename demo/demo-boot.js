// Circal web demo: sample events only, nothing is saved. Every reload starts again at today.
(function(){
  var EV = [{"t":"Team lunch","s":690,"e":750,"a":0,"c":"#ff9f0a"},{"t":"Dentist","s":4890,"e":4935,"a":0,"c":"#ff3b30"},{"t":"Christmas dinner","s":9660,"e":9900,"a":0,"c":"#30d158"},{"t":"Family visit","s":11520,"e":14400,"a":1,"c":"#bf5af2"},{"t":"New Year party","s":19920,"e":20220,"a":0,"c":"#ff375f"},{"t":"Ski trip","s":21600,"e":28800,"a":1,"c":"#0a84ff"},{"t":"Mia's birthday","s":38880,"e":40320,"a":1,"c":"#ff375f"},{"t":"Project kickoff","s":46680,"e":46770,"a":0,"c":"#ff9f0a"},{"t":"Book club","s":60150,"e":60240,"a":0,"c":"#40c8e0"},{"t":"Concert","s":73140,"e":73320,"a":0,"c":"#bf5af2"},{"t":"Lisbon","s":89280,"e":96480,"a":1,"c":"#0a84ff"},{"t":"Car service","s":117120,"e":117180,"a":0,"c":"#ff3b30"},{"t":"Spring break","s":145380,"e":152580,"a":1,"c":"#30d158"},{"t":"Half marathon","s":213600,"e":213780,"a":0,"c":"#ff9f0a"},{"t":"Graduation","s":242640,"e":242820,"a":0,"c":"#ffd60a"},{"t":"Summer cottage","s":283620,"e":305220,"a":1,"c":"#30d158"},{"t":"Wedding","s":334860,"e":335400,"a":0,"c":"#ff375f"},{"t":"Conference","s":388740,"e":393060,"a":1,"c":"#40c8e0"},{"t":"Halloween party","s":456120,"e":456390,"a":0,"c":"#ff9f0a"},{"t":"Book club","s":-30570,"e":-30480,"a":0,"c":"#40c8e0"},{"t":"Autumn hike","s":-99420,"e":-96540,"a":1,"c":"#30d158"},{"t":"Product launch","s":-124740,"e":-124620,"a":0,"c":"#ff9f0a"},{"t":"Winter holiday","s":-429120,"e":-421920,"a":1,"c":"#0a84ff"},{"t":"Theatre","s":-471180,"e":-471030,"a":0,"c":"#bf5af2"},{"t":"Easter at home","s":-373020,"e":-368700,"a":1,"c":"#ffd60a"},{"t":"Running club","s":-320640,"e":-320550,"a":0,"c":"#ff9f0a"},{"t":"Midsummer","s":-262140,"e":-259260,"a":1,"c":"#30d158"},{"t":"Road trip","s":-231900,"e":-221820,"a":1,"c":"#40c8e0"},{"t":"Festival","s":-181500,"e":-178620,"a":1,"c":"#ff375f"},{"t":"Dinner with Sam","s":-400620,"e":-400440,"a":0,"c":"#ff3b30"}];
  var now = new Date();
  var base = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  // Offsets are in minutes from local midnight; whole-day offsets keep all-day events on day boundaries.
  var at = function(m){ var d=new Date(base); d.setMinutes(d.getMinutes()+m); return d.toISOString(); };
  var events = EV.map(function(e,i){ return { id:'demo-'+i, title:e.t, start:at(e.s), end:at(e.e), allDay:!!e.a, color:e.c }; });
  var data = { 'circular-calendar-events-v1': JSON.stringify(events) };
  if (/[?&]view=space\b/.test(location.search)) data['calendar-options'] = JSON.stringify({ startupView: 'space' });
  var mem = {
    getItem:function(k){ return Object.prototype.hasOwnProperty.call(data,k)?data[k]:null; },
    setItem:function(k,v){ data[k]=String(v); },
    removeItem:function(k){ delete data[k]; },
    clear:function(){ data={}; },
    key:function(i){ return Object.keys(data)[i]||null; },
    get length(){ return Object.keys(data).length; }
  };
  try { Object.defineProperty(window,'localStorage',{value:mem,configurable:true}); } catch(e){}

  // Weather: a real 16-day Helsinki forecast snapshot, moved to start today.
  var snap = null;
  var snapP = fetch('forecast-snapshot.json').then(function(r){return r.json();}).then(function(j){ snap=j; return j; }).catch(function(){return null;});
  var realFetch = window.fetch.bind(window);
  window.fetch = function(u){
    var s = String(u && u.url || u);
    if (s.indexOf('api.open-meteo.com') < 0) return realFetch.apply(null, arguments);
    return snapP.then(function(j){
      if(!j) throw new Error('no forecast');
      var j2 = JSON.parse(JSON.stringify(j));
      var first = new Date(j.daily.time[0]*1000); first.setHours(0,0,0,0);
      var shift = Math.round((base - first.getTime())/86400000)*86400;
      j2.hourly.time = j.hourly.time.map(function(t){return t+shift;});
      j2.daily.time = j.daily.time.map(function(t){return t+shift;});
      return new Response(JSON.stringify(j2),{headers:{'Content-Type':'application/json'}});
    });
  };
  try {
    Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
      getCurrentPosition:function(ok){ setTimeout(function(){ ok({coords:{latitude:60.17,longitude:24.94,accuracy:50},timestamp:Date.now()}); },0); },
      watchPosition:function(){ return 0; }, clearWatch:function(){}
    }});
  } catch(e){}

  // Haptics and tick sound: the app's native-tick hook, served in the browser.
  var sw = null, ac = null, last = 0;
  function iosTap(){
    if(!sw){ var l=document.createElement('label'); l.setAttribute('aria-hidden','true'); l.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
      var i=document.createElement('input'); i.type='checkbox'; i.setAttribute('switch',''); i.tabIndex=-1; l.appendChild(i); document.body.appendChild(l); sw=l; }
    sw.click();
  }
  function click(accent, vol){
    try{
      ac = ac || new (window.AudioContext||window.webkitAudioContext)();
      if(ac.state==='suspended') ac.resume();
      var t=ac.currentTime, o=ac.createOscillator(), g=ac.createGain();
      o.frequency.value = accent?2400:1800; g.gain.setValueAtTime(0.12*(vol==null?0.6:vol),t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.025);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t+0.03);
    }catch(e){}
  }
  window.webkit = window.webkit || {};
  window.webkit.messageHandlers = window.webkit.messageHandlers || {};
  window.webkit.messageHandlers.circalHaptic = { postMessage: function(m){
    var n=performance.now(); if(n-last<30) return; last=n;
    if(m && m.h){ try{ if(navigator.vibrate) navigator.vibrate(m.a?12:6); else iosTap(); }catch(e){} }
    if(m && m.s) click(m.a, m.v);
  }};
})();
// Tell the website frame the app's top and bottom background, so the phone's status bar and home strip match it.
(function(){
  function bgAt(x,y){ var el=document.elementFromPoint(x,y); if(el && el.closest && el.closest('canvas,.calendar-3d-stage')) return 'rgb(0, 0, 0)'; while(el){ var c=getComputedStyle(el).backgroundColor; if(c && c!=='transparent' && !/,\s*0\)$/.test(c)) return c; el=el.parentElement; } return null; }
  setInterval(function(){
    if (window.parent === window || !document.body) return;
    try { window.parent.postMessage({ circalBg: { top: bgAt(innerWidth/2, 2), bot: bgAt(6, innerHeight-2) } }, '*'); } catch(e){}
  }, 400);
})();
