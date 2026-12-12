/* ============================================================
   library-fix.js
   النشر الفوري + النوافذ الفورية + حمزويات + تثبيت التطبيق
   ينتظر جاهزية المكتبة ثم يعمل تلقائيًا
   ============================================================ */
(function(){
'use strict';
var GH_OWNER='leadingyemenischools-commits',GH_REPO='Alhamzi-library',GH_BRANCH='main';
var API='https://api.github.com/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/';
var suppressSync=false;
var started=false;

var toast=document.createElement('div');
toast.style.cssText='position:fixed;bottom:74px;left:50%;transform:translateX(-50%);z-index:300;background:#065f46;color:#fff;border:2px solid #fbbf24;border-radius:999px;padding:9px 18px;font-size:14px;font-weight:bold;display:none;box-shadow:0 6px 20px rgba(0,0,0,.45);text-align:center;max-width:92vw';
document.body.appendChild(toast);
var toastTimer=null;
function showToast(msg,ok){
 toast.textContent=msg;
 toast.style.background=ok===false?'#7f1d1d':'#065f46';
 toast.style.display='block';
 clearTimeout(toastTimer);
 toastTimer=setTimeout(function(){toast.style.display='none';},3200);
}
function getToken(){
 var t=localStorage.getItem('libGhToken')||'';
 if(!t){
  t=prompt('أدخل رمز GitHub الدقيق مرة واحدة (Fine-grained token بصلاحية Contents: Read and write لمستودع Alhamzi-library)\nسيُحفظ في هاتفك فقط:')||'';
  t=t.trim();
  if(t)localStorage.setItem('libGhToken',t);
 }
 return t;
}
function b64EncodeUnicode(str){return btoa(unescape(encodeURIComponent(str)));}
async function ghPut(path,base64Content,message){
 var token=getToken();
 if(!token)throw new Error('لا يوجد رمز GitHub');
 var headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json'};
 var res=await fetch(API+path,{headers:headers});
 var d=await res.json().catch(function(){return {};});
 var body={message:message,content:base64Content,branch:GH_BRANCH};
 if(d&&d.sha)body.sha=d.sha;
 var put=await fetch(API+path,{method:'PUT',headers:Object.assign({},headers,{'Content-Type':'application/json'}),body:JSON.stringify(body)});
 if(!put.ok){
  var err=await put.json().catch(function(){return {};});
  if(put.status===401||put.status===403||put.status===404){localStorage.removeItem('libGhToken');}
  throw new Error('GitHub '+put.status+(err.message?': '+err.message:'')+' — أعد المحاولة وسيُطلب منك الرمز من جديد');
 }
 return true;
}

/* ---------- دمج النوافذ المكررة وإضافة حمزويات ---------- */
function norm(s){return String(s||'').replace(/[^\u0600-\u06FF]/g,'');}
function fixWindows(){
 var targets=[['stories','القصص','📖 القصص'],['novels','الروايات','📚 الروايات'],['hamzawiyat','حمزويات','✨ حمزويات']];
 targets.forEach(function(t){
  var key=t[0],word=t[1],label=t[2];
  var matches=customSections.filter(function(s){return norm(s[1]).indexOf(word)>-1;});
  if(!matches.length){
   customSections.push([key,label]);
   if(!data[key])data[key]=[];
   return;
  }
  var keep=matches[0][0];
  if(!data[keep])data[keep]=[];
  matches.slice(1).forEach(function(dup){
   (data[dup[0]]||[]).forEach(function(p){data[keep].push(p);});
   delete data[dup[0]];
   customSections=customSections.filter(function(s){return s[0]!==dup[0];});
  });
 });
 sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة'],['install','📱 تثبيت التطبيق']]);
}

/* ---------- النشر الفوري إلى posts.json ---------- */
function extFromDataUrl(u){
 var m=String(u).match(/^data:[STRIPPED]
 if(!m)return 'bin';
 var mime=m[1];
 if(mime.indexOf('image/png')>-1)return 'png';
 if(mime.indexOf('image/jpeg')>-1)return 'jpg';
 if(mime.indexOf('image/webp')>-1)return 'webp';
 if(mime.indexOf('audio/mpeg')>-1)return 'mp3';
 if(mime.indexOf('audio/')>-1)return 'm4a';
 if(mime.indexOf('video/mp4')>-1)return 'mp4';
 if(mime.indexOf('video/')>-1)return 'webm';
 if(mime.indexOf('application/pdf')>-1)return 'pdf';
 if(mime.indexOf('word')>-1)return 'docx';
 if(mime.indexOf('text/plain')>-1)return 'txt';
 return 'bin';
}
async function uploadDataUrl(dataUrl,name){
 var b64=String(dataUrl).split(',')[1];
 var path='media/'+name+'.'+extFromDataUrl(dataUrl);
 await ghPut(path,b64,'Upload media: '+path);
 return path;
}
var postsTimer=null,postsSyncing=false,postsQueued=false;
async function syncPostsNow(){
 if(postsSyncing){postsQueued=true;return;}
 postsSyncing=true;
 showToast('جارٍ النشر في المستودع... ⏳');
 try{
  var fields=['url','img','docUrl','downloadUrl'];
  for(var sec in data){
   var list=data[sec]||[];
   for(var i=0;i<list.length;i++){
    for(var f=0;f<fields.length;f++){
     var k=fields[f];
     if(list[i][k]&&String(list[i][k]).indexOf('data:')===0){
      list[i][k]=await uploadDataUrl(list[i][k],sec+'-'+i+'-'+k+'-'+Date.now());
     }
    }
   }
  }
  suppressSync=true;save();suppressSync=false;
  var payload={data:data,[STRIPPED] Date().toISOString()};
  await ghPut('posts.json',b64EncodeUnicode(JSON.stringify(payload,null,2)),'Publish library posts');
  showToast('تم النشر في المستودع ✅ يراه كل الزوار الآن');
  refresh();
 }catch(e){
  showToast('تعذر النشر في المستودع: '+e.message,false);
 }
 postsSyncing=false;
 if(postsQueued){postsQueued=false;syncPostsNow();}
}
function schedulePostsSync(){
 if(suppressSync)return;
 if(typeof canPost==='function'&&!canPost())return;
 clearTimeout(postsTimer);
 postsTimer=setTimeout(syncPostsNow,1200);
}
window.syncPostsToRepo=syncPostsNow;

/* ---------- النوافذ الفورية إلى sections.json ---------- */
async function syncWindowsNow(){
 try{
  var payload={customSections:customSections,updatedAt:new Date().toISOString()};
  await ghPut('sections.json',b64EncodeUnicode(JSON.stringify(payload,null,2)),'Update library windows');
  showToast('تم حفظ النافذة في المستودع ✅');
 }catch(e){
  showToast('تعذر حفظ النافذة في المستودع: '+e.message,false);
 }
}
window.syncWindowsToRepo=syncWindowsNow;

/* ---------- حفظ الإعدادات فوريًا ---------- */
var settingsTimer=null;
function scheduleSettingsSync(){
 clearTimeout(settingsTimer);
 settingsTimer=setTimeout(syncSettingsNow,700);
}
async function syncSettingsNow(){
 try{
  var s={
   libName:localStorage.getItem('libName')||'',
   editorPhoto:localStorage.getItem('editorPhoto')||'',
   theme:localStorage.getItem('theme')||'green',
   updatedAt:new Date().toISOString()
  };
  await ghPut('settings.json',b64EncodeUnicode(JSON.stringify(s,null,2)),'Update library settings');
  showToast('تم حفظ الإعدادات في المستودع ✅');
 }catch(e){
  showToast('تعذر حفظ الإعدادات: '+e.message,false);
 }
}
window.syncSettingsToRepo=syncSettingsNow;

/* ---------- نافذة تثبيت التطبيق للزوار ---------- */
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent);}
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
function buildInstallWindow(){
 if(document.getElementById('sec-install'))return;
 var home=document.getElementById('sec-home');
 var container=home?home.parentNode:document.body;
 var sec=document.createElement('section');
 sec.id='sec-install';
 var steps=isIOS()
  ?'<ol style="text-align:right;line-height:2">'
   +'<li>افتح المكتبة من متصفح <b>Safari</b>.</li>'
   +'<li>اضغط زر <b>المشاركة</b> ⬆️ أسفل الشاشة.</li>'
   +'<li>اختر <b>إضافة إلى الشاشة الرئيسية</b>.</li>'
   +'<li>اضغط <b>إضافة</b>، وستجد أيقونة المكتبة على شاشتك.</li></ol>'
  :'<ol style="text-align:right;line-height:2">'
   +'<li>اضغط زر <b>تثبيت التطبيق الآن</b> بالأسفل.</li>'
   +'<li>إذا لم يظهر التثبيت، اضغط النقاط الثلاث ⋮ في المتصفح.</li>'
   +'<li>اختر <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</li>'
   +'<li>ستجد أيقونة المكتبة على شاشتك كأي تطبيق.</li></ol>';
 sec.innerHTML='<h2>📱 تثبيت تطبيق المكتبة</h2>'
  +'<div class="card" style="text-align:center">'
  +'<p>ثبّت مكتبة الحمزي على هاتفك لتصل إليها بضغطة واحدة، وتعمل معك حتى عند ضعف النت.</p>'
  +(isStandalone()
    ?'<p style="font-weight:bold">✅ التطبيق مثبّت على هاتفك بالفعل، أهلًا بك في المكتبة.</p>'
    :'<button class="btn" style="font-size:18px;padding:14px 26px" onclick="installApp()">📲 تثبيت التطبيق الآن</button>')
  +'<div style="margin-top:14px">'+steps+'</div>'
  +'</div>';
 container.appendChild(sec);
}
window.addEventListener('appinstalled',function(){showToast('تم تثبيت تطبيق المكتبة بنجاح ✅');});

/* ---------- تحميل محتوى المستودع عند الزوار ---------- */
function postKey(p){return (p.title||'')+'|'+(p.date||'')+'|'+(p.author||'');}
async function loadRemote(){
 try{
  var res=await fetch('posts.json?ts='+Date.now());
  if(res.ok){
   var remote=await res.json();
   var rdata=remote.data||{};
   var rsec=remote.customSections||[];
   rsec.forEach(function(s){
    if(!customSections.some(function(x){return x[0]===s[0];}))customSections.push(s);
   });
   for(var sec in rdata){
    if(!data[sec])data[sec]=[];
    (rdata[sec]||[]).forEach(function(p){
     if(!data[sec].some(function(x){return postKey(x)===postKey(p);}))data[sec].push(p);
    });
   }
   suppressSync=true;save();suppressSync=false;
   fixWindows();buildCustomSections();buildInstallWindow();renderNav();renderSectionControls();refresh();
  }
 }catch(e){}
 try{
  var res2=await fetch('settings.json?ts='+Date.now());
  if(res2.ok){
   var s=await res2.json();
   if(s.libName){localStorage.setItem('libName',s.libName);applyName();}
   if(s.editorPhoto){localStorage.setItem('editorPhoto',s.editorPhoto);applyPhoto();}
   if(s.theme&&THEMES[s.theme])setTheme(s.theme);
  }
 }catch(e){}
}

/* أزرار يدوية في الإعدادات */
function addManualButtons(){
 var panel=document.getElementById('settingsPanel');
 if(!panel||document.getElementById('publishNowBtn'))return;
 var b1=document.createElement('button');
 b1.id='publishNowBtn';b1.className='btn';
 b1.textContent='🚀 نشر كل المحتوى في المستودع الآن';
 b1.onclick=syncPostsNow;
 panel.appendChild(b1);
 var b2=document.createElement('button');
 b2.className='btn';
 b2.textContent='💾 حفظ النوافذ والإعدادات في المستودع الآن';
 b2.onclick=function(){syncWindowsNow();syncSettingsNow();};
 panel.appendChild(b2);
 var b3=document.createElement('button');
 b3.id='resetTokenBtn';b3.className='btn';
 b3.textContent='🔑 حذف رمز GitHub وإدخال رمز جديد';
 b3.onclick=function(){
  localStorage.removeItem('libGhToken');
  alert('تم حذف الرمز القديم. انشر أو احفظ أي شيء الآن وسيُطلب منك الرمز الجديد');
 };
 panel.appendChild(b3);
}

/* ---------- ربط دوال المكتبة بعد جاهزيتها ---------- */
function hookAll(){
 if(typeof save==='function'&&!save._fixHooked){
  var _save=save;
  save=function(){_save();schedulePostsSync();};
  save._fixHooked=true;
 }
 ['addSection','deleteSection'].forEach(function(name){
  if(typeof window[name]==='function'&&!window[name]._fixHooked){
   var orig=window[name];
   window[name]=function(){
    var r=orig.apply(this,arguments);
    fixWindows();buildCustomSections();buildInstallWindow();renderNav();refresh();
    syncWindowsNow();
    return r;
   };
   window[name]._fixHooked=true;
  }
 });
 ['setTheme','saveName','savePhoto'].forEach(function(name){
  if(typeof window[name]==='function'&&!window[name]._fixHooked){
   var orig=window[name];
   window[name]=function(){
    var r=orig.apply(this,arguments);
    if(typeof isEditor==='function'&&isEditor())scheduleSettingsSync();
    return r;
   };
   window[name]._fixHooked=true;
  }
 });
 if(typeof renderNav==='function'&&!renderNav._fixHooked){
  var _renderNav=renderNav;
  renderNav=function(){
   if(!sections.some(function(s){return s[0]==='install';}))sections.push(['install','📱 تثبيت التطبيق']);
   _renderNav();
  };
  renderNav._fixHooked=true;
 }
}

/* ---------- التشغيل بعد جاهزية المكتبة ---------- */
function libraryReady(){
 return typeof data!=='undefined'
  &&typeof customSections!=='undefined'
  &&typeof baseSections!=='undefined'
  &&typeof sections!=='undefined'
  &&typeof buildCustomSections==='function'
  &&typeof renderNav==='function'
  &&typeof renderSectionControls==='function'
  &&typeof refresh==='function'
  &&typeof save==='function'
  &&document.getElementById('nav');
}
function start(){
 if(started)return;
 started=true;
 hookAll();
 fixWindows();
 buildCustomSections();
 buildInstallWindow();
 renderNav();
 renderSectionControls();
 refresh();
 addManualButtons();
 loadRemote();
 showToast('تم تفعيل النشر الفوري ونافذة حمزويات والتثبيت ✅');
}
var tries=0;
var waitTimer=setInterval(function(){
 tries++;
 if(libraryReady()){
  clearInterval(waitTimer);
  start();
 }else if(tries>60){
  clearInterval(waitTimer);
 }
},300);
})();
