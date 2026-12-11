(function(){
var KEY='libraryRestV1';
var defaults={
 enabled:true,
 showOnEntry:true,
 autoplay:true,
 defaultIndex:0,
 volume:0.85,
 repeatAll:true,
 tracks:[
  {title:'أوبريت مكتبة الشهيد',url:'operetta.mp3'},
  {title:'عهد لا يموت',url:'operetta2.mp3'},
  {title:'نشيد المكتبة 3',url:'nasheed3.mp3'},
  {title:'نشيد المكتبة 4',url:'nasheed4.mp3'},
  {title:'نشيد المكتبة 5',url:'nasheed5.mp3'},
  {title:'نشيد المكتبة 6',url:'nasheed6.mp3'}
 ]
};
var S=JSON.parse(localStorage.getItem(KEY)||'null')||defaults;
if(!S.tracks||!S.tracks.length)S.tracks=defaults.tracks;
var current=Math.min(S.defaultIndex||0,S.tracks.length-1);
var audio=new Audio();
audio.preload='auto';audio.volume=S.volume;
function save(){localStorage.setItem(KEY,JSON.stringify(S));}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function setTrack(i,play){
 current=(i+S.tracks.length)%S.tracks.length;
 audio.src=S.tracks[current].url;
 render();
 if(play)playAudio();
}
function playAudio(){
 audio.play().then(render).catch(function(){
  var st=document.getElementById('restStatus');
  if(st)st.textContent='اضغط تشغيل لبدء الاستماع';
 });
}
function toggle(){
 if(audio.paused)playAudio();else{audio.pause();render();}
}
function render(){
 var list=document.getElementById('restList');if(!list)return;
 document.getElementById('restNow').textContent=S.tracks[current]?S.tracks[current].title:'لا توجد أناشيد';
 document.getElementById('restPlayBtn').textContent=audio.paused?'تشغيل':'إيقاف';
 document.getElementById('restStatus').textContent=audio.paused?'متوقف':'يشتغل الآن';
 list.innerHTML=S.tracks.map(function(t,i){
  return '<button data-track="'+i+'" style="display:block;width:100%;text-align:right;margin:5px 0;padding:9px;border-radius:10px;border:1px solid #ddd;background:'+(i===current?'#065f46;color:#fff':'#fff')+'">'+(i+1)+'. '+esc(t.title)+'</button>';
 }).join('');
 list.querySelectorAll('[data-track]').forEach(function(b){
  b.onclick=function(){setTrack(+b.getAttribute('data-track'),true);};
 });
}
function buildRestWindow(){
 if(document.getElementById('restWindow'))return;
 var wrap=document.createElement('div');wrap.id='restWindow';
 wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:none;align-items:center;justify-content:center;padding:14px';
 wrap.innerHTML='<div style="background:#fff;width:min(520px,100%);max-height:90vh;overflow:auto;border-radius:18px;padding:16px;box-shadow:0 10px 40px rgba(0,0,0,.3)">'
 +'<h2 style="text-align:center;margin:4px 0">استراحة المكتبة</h2>'
 +'<p style="text-align:center">أناشيد خاصة بمكتبة الشهيد عبد المجيد خالد هاشم الحمزي</p>'
 +'<div id="restNow" style="text-align:center;font-weight:bold;font-size:20px;margin:10px 0"></div>'
 +'<div id="restStatus" style="text-align:center;margin:6px 0"></div>'
 +'<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0">'
 +'<button id="restPrev">السابق</button><button id="restPlayBtn">تشغيل</button><button id="restNext">التالي</button>'
 +'</div>'
 +'<label>مستوى الصوت</label><input type="range" id="restVolume" min="0" max="100" value="'+Math.round(S.volume*100)+'" style="width:100%">'
 +'<div id="restList"></div>'
 +'<div style="display:flex;gap:6px;margin-top:12px"><button id="restClose" style="flex:1">إغلاق النافذة</button><button id="restStop" style="flex:1">إيقاف الصوت</button></div>'
 +'</div>';
 document.body.appendChild(wrap);
 var btn=document.createElement('button');btn.id='restOpenBtn';btn.textContent='استراحة المكتبة';
 btn.style.cssText='position:fixed;bottom:64px;right:14px;z-index:999;padding:10px 14px;border-radius:999px;border:0;background:#065f46;color:#fff;font-weight:bold';
 document.body.appendChild(btn);
 function open(){wrap.style.display='flex';render();}
 function close(){wrap.style.display='none';}
 btn.onclick=open;
 document.getElementById('restClose').onclick=close;
 document.getElementById('restPlayBtn').onclick=toggle;
 document.getElementById('restNext').onclick=function(){setTrack(current+1,true);};
 document.getElementById('restPrev').onclick=function(){setTrack(current-1,true);};
 document.getElementById('restStop').onclick=function(){audio.pause();audio.currentTime=0;render();};
 document.getElementById('restVolume').oninput=function(){S.volume=this.value/100;audio.volume=S.volume;save();};
 audio.onended=function(){if(S.repeatAll)setTrack(current+1,true);else render();};
 audio.onplay=render;audio.onpause=render;
 setTrack(current,false);
 if(S.enabled&&S.showOnEntry)setTimeout(open,700);
 if(S.enabled&&S.autoplay){
  setTimeout(playAudio,900);
  document.addEventListener('click',function once(){if(audio.paused)playAudio();document.removeEventListener('click',once);});
 }
}
function buildSettings(){
 var panel=document.getElementById('settingsPanel');if(!panel||document.getElementById('restSettings'))return;
 var box=document.createElement('div');box.id='restSettings';box.className='settingsBox';
 box.innerHTML='<h3>ضبط نافذة الاستراحة</h3>'
 +'<label><input type="checkbox" id="restEnabled"'+(S.enabled?' checked':'')+'> تفعيل نافذة الاستراحة</label>'
 +'<label><input type="checkbox" id="restShowEntry"'+(S.showOnEntry?' checked':'')+'> إظهار النافذة عند دخول الزائر</label>'
 +'<label><input type="checkbox" id="restAutoplay"'+(S.autoplay?' checked':'')+'> تشغيل تلقائي عند الدخول</label>'
 +'<label><input type="checkbox" id="restRepeat"'+(S.repeatAll?' checked':'')+'> تشغيل الأناشيد تباعًا وتكرار القائمة</label>'
 +'<h4>إضافة نشيد</h4><input id="restNewTitle" placeholder="اسم النشيد"><input id="restNewUrl" placeholder="رابط النشيد أو اسم الملف: operetta.mp3"><button id="restAdd">إضافة النشيد</button>'
 +'<h4>الأناشيد الحالية</h4><div id="restAdminList"></div>'
 +'<button id="restSave">حفظ ضبط الاستراحة</button><button id="restReset">استعادة الأناشيد الافتراضية</button>';
 panel.appendChild(box);
 function adminRender(){
  var list=document.getElementById('restAdminList');
  list.innerHTML=S.tracks.map(function(t,i){
   return '<div style="border:1px solid #ddd;border-radius:10px;padding:8px;margin:6px 0"><b>'+(i+1)+'. '+esc(t.title)+'</b><br><small>'+esc(t.url)+'</small><br><button data-edit="'+i+'">تعديل</button> <button data-del="'+i+'">حذف</button> <button data-def="'+i+'">جعله الافتراضي</button></div>';
  }).join('')||'لا توجد أناشيد';
  list.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){if(!confirm('حذف هذا النشيد؟'))return;S.tracks.splice(+b.getAttribute('data-del'),1);save();adminRender();setTrack(0,false);};});
  list.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){var i=+b.getAttribute('data-edit');var title=prompt('اسم النشيد',S.tracks[i].title);if(title===null)return;var url=prompt('رابط النشيد',S.tracks[i].url);if(url===null)return;S.tracks[i]={title:title.trim(),url:url.trim()};save();adminRender();setTrack(i,false);};});
  list.querySelectorAll('[data-def]').forEach(function(b){b.onclick=function(){S.defaultIndex=+b.getAttribute('data-def');save();alert('تم تعيينه نشيدًا افتراضيًا');};});
 }
 adminRender();
 document.getElementById('restAdd').onclick=function(){
  var title=document.getElementById('restNewTitle').value.trim();
  var url=document.getElementById('restNewUrl').value.trim();
  if(!title||!url){alert('اكتب اسم النشيد ورابطه');return;}
  S.tracks.push({title:title,url:url});save();adminRender();render();
  document.getElementById('restNewTitle').value='';document.getElementById('restNewUrl').value='';
  alert('تمت إضافة النشيد');
 };
 document.getElementById('restSave').onclick=function(){
  S.enabled=document.getElementById('restEnabled').checked;
  S.showOnEntry=document.getElementById('restShowEntry').checked;
  S.autoplay=document.getElementById('restAutoplay').checked;
  S.repeatAll=document.getElementById('restRepeat').checked;
  save();alert('تم حفظ ضبط نافذة الاستراحة');
 };
 document.getElementById('restReset').onclick=function(){if(!confirm('استعادة القائمة الافتراضية؟'))return;S=JSON.parse(JSON.stringify(defaults));save();adminRender();setTrack(0,false);alert('تمت الاستعادة');};
}
document.addEventListener('DOMContentLoaded',function(){buildRestWindow();buildSettings();setTimeout(buildSettings,1200);});
window.LibraryRest={play:playAudio,pause:function(){audio.pause();},next:function(){setTrack(current+1,true);},settings:function(){return S;}};
})();
