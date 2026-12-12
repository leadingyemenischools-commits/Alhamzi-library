(function(){
var KEY='editorSettingsV1';
var ES=JSON.parse(localStorage.getItem(KEY)||'{}');
ES.libraryName=ES.libraryName||'مكتبة الشهيد العميد عبد المجيد خالد هاشم الحمزي';
ES.libraryFont=ES.libraryFont||'Aref Ruqaa';
ES.editorPhoto=ES.editorPhoto||'';
ES.logoData=ES.logoData||'';
ES.requests=ES.requests||[];
ES.activity=ES.activity||{};

/* ============================================================
   نظام المزامنة الفورية مع المستودع
   كل حفظ من الإعدادات يُرفع فورًا إلى settings.json
   ============================================================ */
var GH_OWNER='leadingyemenischools-commits',GH_REPO='Alhamzi-library',GH_BRANCH='main';
var API='https://api.github.com/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/';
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
  t=prompt('أدخل رمز GitHub الدقيق مرة واحدة (Fine-grained token بصلاحية Contents: Read and write لمستودع Alhamzi-library)\nسيُحفظ في هاتفك فقط ولن يراه الزوار:')||'';
  t=t.trim();
  if(t)localStorage.setItem('libGhToken',t);
 }
 return t;
}
function b64EncodeUnicode(str){return btoa(unescape(encodeURIComponent(str)));}
function b64DecodeUnicode(str){return decodeURIComponent(escape(atob(str.replace(/\n/g,''))));}
async function ghPut(path,base64Content,message){
 var token=getToken();
 if(!token)throw new Error('لا يوجد رمز GitHub');
 var headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json'};
 var res=await fetch(API+path,{headers:headers});
 var data=await res.json().catch(function(){return {};});
 var body={message:message,content:base64Content,branch:GH_BRANCH};
 if(data&&data.sha)body.sha=data.sha;
 var put=await fetch(API+path,{method:'PUT',headers:Object.assign({},headers,{'Content-Type':'application/json'}),body:JSON.stringify(body)});
 if(!put.ok){
  var err=await put.json().catch(function(){return {};});
  if(put.status===401||put.status===403){localStorage.removeItem('libGhToken');}
  throw new Error('GitHub '+put.status+(err.message?': '+err.message:'')+' — أعد المحاولة وسيُطلب منك الرمز من جديد');
 }
 return true;
}
function collectSettings(){
 var s={};
 s.editorSettings={libraryName:ES.libraryName,libraryFont:ES.libraryFont,editorPhoto:ES.editorPhoto,logoData:ES.logoData,activity:ES.activity};
 s.libTheme=localStorage.getItem('libTheme')||'أخضر زمردي';
 s.libName=localStorage.getItem('libName')||'مكتبة الحمزي الإلكترونية';
 s.libLogo=localStorage.getItem('libLogo')||'logo-transparent.png';
 s.libEditorPhoto=localStorage.getItem('libEditorPhoto')||'';
 s.editorPhoto=localStorage.getItem('editorPhoto')||ES.editorPhoto||'';
 s.advLogoPhoto=JSON.parse(localStorage.getItem('libAdvLogoPhoto')||'{}');
 s.advBg=JSON.parse(localStorage.getItem('libAdvBg')||'{}');
 s.windowActivity=JSON.parse(localStorage.getItem('libWindowActivity')||'{}');
 s.customSections=JSON.parse(localStorage.getItem('libCustomSections')||'[]');
 s.rest=JSON.parse(localStorage.getItem('libraryRestV1')||'null');
 s.updatedAt=new Date().toISOString();
 return s;
}
var syncTimer=null,syncing=false,syncQueued=false;
async function syncNow(){
 if(syncing){syncQueued=true;return;}
 syncing=true;
 showToast('جارٍ الحفظ في المستودع... ⏳');
 try{
  await ghPut('settings.json',b64EncodeUnicode(JSON.stringify(collectSettings(),null,2)),'Update library settings from settings panel');
  showToast('تم الحفظ في المستودع ✅');
 }catch(e){
  showToast('تعذر الحفظ في المستودع: '+e.message,false);
 }
 syncing=false;
 if(syncQueued){syncQueued=false;syncNow();}
}
function scheduleSync(){
 clearTimeout(syncTimer);
 syncTimer=setTimeout(syncNow,700);
}
window.syncSettingsToRepo=syncNow;

/* الحفظ المحلي + مزامنة فورية مع المستودع */
function saveES(){localStorage.setItem(KEY,JSON.stringify(ES));scheduleSync();}

var fonts=['Aref Ruqaa','Amiri','Cairo','Tajawal','Scheherazade New','Reem Kufi','Lateef','Noto Naskh Arabic','Harmattan','Almarai'];
var link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Amiri:wght@400;700&family=Cairo:wght@400;700;900&family=Tajawal:wght@400;700;900&family=Scheherazade+New:wght@400;700&family=Reem+Kufi:wght@400;700&family=Lateef:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Harmattan:wght@400;700&family=Almarai:wght@400;700;800&display=swap';document.head.appendChild(link);
function applyBranding(){
 document.querySelectorAll('.logoText,.libraryName,.siteTitle').forEach(function(el){el.textContent=ES.libraryName;el.style.fontFamily="'"+ES.libraryFont+"',serif";});
 document.querySelectorAll('.logoImg,.libraryLogo').forEach(function(el){if(ES.logoData){el.src=ES.logoData;el.style.display='block';}});
 document.querySelectorAll('.editorAvatar,.editorPhoto').forEach(function(el){if(ES.editorPhoto){el.src=ES.editorPhoto;el.style.display='block';}});
 /* ربط صورة المحرر والشعار بعناصر المكتبة الأساسية */
 if(ES.editorPhoto){
  localStorage.setItem('libEditorPhoto',ES.editorPhoto);
  localStorage.setItem('editorPhoto',ES.editorPhoto);
  if(typeof applyPhoto==='function')applyPhoto();
 }
 if(ES.logoData){
  localStorage.setItem('libLogo',ES.logoData);
  if(typeof applyLogo==='function')applyLogo();
 }
 applyActivity();
}
function sectionList(){try{return SECTIONS.map(function(s){return s.id;});}catch(e){return ['home','events','anasheed','videos','audio','images','docs','quotes','announcements'];}}
function applyActivity(){
 sectionList().forEach(function(id){var a=ES.activity[id]||{};var show=a.show!==false;
  document.querySelectorAll('[data-section="'+id+'"]').forEach(function(el){el.style.display=show?'':'none';});
  document.querySelectorAll('#'+id+'Section').forEach(function(el){el.style.display=show?'':'none';});
 });
}
function readFile(input,cb){var f=input.files&&input.files[0];if(!f)return;var r=new FileReader();r.onload=function(){cb(r.result);};r.readAsDataURL(f);}

/* رفع صورة إلى المستودع وإرجاع اسم ملفها */
async function uploadImageToRepo(file,repoPath){
 showToast('جارٍ رفع الصورة إلى المستودع... ⏳');
 var b64=await new Promise(function(resolve,reject){
  var r=new FileReader();
  r.onload=function(){resolve(String(r.result).split(',')[1]);};
  r.onerror=reject;
  r.readAsDataURL(file);
 });
 await ghPut(repoPath,b64,'Upload image: '+repoPath);
 showToast('تم رفع الصورة إلى المستودع ✅');
 return repoPath;
}

function isEditor(){try{return user&&user.role==='editor';}catch(e){return false;}}
function buildUI(){
 var panel=document.getElementById('settingsPanel');if(!panel||document.getElementById('editorSettingsExtra'))return;
 var box=document.createElement('div');box.id='editorSettingsExtra';box.className='settingsBox';
 var fontOptions=fonts.map(function(f){return '<option value="'+f+'"'+(f===ES.libraryFont?' selected':'')+'>'+f+'</option>';}).join('');
 var activityRows=sectionList().map(function(id){var a=ES.activity[id]||{};return '<div class="setRow"><b>'+id+'</b><label><input type="checkbox" data-act="show" data-sec="'+id+'"'+(a.show!==false?' checked':'')+'> إظهار</label><label><input type="checkbox" data-act="comments" data-sec="'+id+'"'+(a.comments!==false?' checked':'')+'> تعليقات</label><label><input type="checkbox" data-act="likes" data-sec="'+id+'"'+(a.likes!==false?' checked':'')+'> إعجاب</label><label><input type="checkbox" data-act="download" data-sec="'+id+'"'+(a.download!==false?' checked':'')+'> تحميل</label></div>';}).join('');
 box.innerHTML='<h3>إعدادات المحرر المتقدمة</h3>'
 +'<button id="esSyncNow" class="btn">💾 حفظ كل الإعدادات في المستودع الآن</button>'
 +'<label>اسم المكتبة</label><input id="esName" value="'+ES.libraryName+'">'
 +'<label>خط اسم المكتبة</label><select id="esFont">'+fontOptions+'</select>'
 +'<button id="esSaveName">حفظ الاسم والخط</button>'
 +'<label>صورة المحرر (تُرفع إلى المستودع فورًا)</label><input type="file" id="esEditorPhoto" accept="image/*">'
 +'<label>شعار المكتبة (يُرفع إلى المستودع فورًا)</label><input type="file" id="esLogo" accept="image/*">'
 +'<button id="esRemoveLogo">إزالة الشعار</button>'
 +'<h4>ضبط نشاط النوافذ</h4>'+activityRows
 +'<h4>طلبات انضمام الناشرين</h4><div id="esRequests"></div>'
 +'<h4>تصدير / استيراد الإعدادات</h4><button id="esExport">نسخ كود الإعدادات</button><textarea id="esImport" placeholder="الصق كود الإعدادات هنا"></textarea><button id="esImportBtn">استيراد الإعدادات</button>';
 panel.appendChild(box);
 document.getElementById('esSyncNow').onclick=syncNow;
 document.getElementById('esSaveName').onclick=function(){ES.libraryName=document.getElementById('esName').value.trim()||ES.libraryName;ES.libraryFont=document.getElementById('esFont').value;saveES();applyBranding();alert('تم حفظ اسم المكتبة وخطها، وجارٍ حفظهما في المستودع');};
 document.getElementById('esEditorPhoto').onchange=async function(){
  var f=this.files&&this.files[0];if(!f)return;
  try{
   ES.editorPhoto=await uploadImageToRepo(f,'editor-logo.png');
  }catch(e){
   /* عند غياب الرمز: حفظ محلي مؤقت كما كان سابقًا */
   await new Promise(function(res){readFile({files:[f]},function(data){ES.editorPhoto=data;res();});});
   showToast('حُفظت الصورة محليًا فقط: '+e.message,false);
  }
  saveES();applyBranding();alert('تم تغيير صورة المحرر');
 };
 document.getElementById('esLogo').onchange=async function(){
  var f=this.files&&this.files[0];if(!f)return;
  try{
   ES.logoData=await uploadImageToRepo(f,'lib-logo.png');
  }catch(e){
   await new Promise(function(res){readFile({files:[f]},function(data){ES.logoData=data;res();});});
   showToast('حُفظ الشعار محليًا فقط: '+e.message,false);
  }
  saveES();applyBranding();alert('تم تغيير شعار المكتبة');
 };
 document.getElementById('esRemoveLogo').onclick=function(){ES.logoData='';saveES();applyBranding();alert('تمت إزالة الشعار');};
 box.querySelectorAll('[data-act]').forEach(function(ch){ch.onchange=function(){var sec=ch.getAttribute('data-sec');var act=ch.getAttribute('data-act');ES.activity[sec]=ES.activity[sec]||{};ES.activity[sec][act]=ch.checked;saveES();applyActivity();};});
 document.getElementById('esExport').onclick=function(){navigator.clipboard.writeText(JSON.stringify(ES,null,2));alert('تم نسخ كود الإعدادات');};
 document.getElementById('esImportBtn').onclick=function(){try{ES=JSON.parse(document.getElementById('esImport').value);saveES();applyBranding();buildUI();alert('تم استيراد الإعدادات وحفظها في المستودع');}catch(e){alert('الكود غير صحيح');}};
 renderRequests();
}
function renderRequests(){
 var el=document.getElementById('esRequests');if(!el)return;
 if(!ES.requests.length){el.innerHTML='<p>لا توجد طلبات بعد.</p>';return;}
 el.innerHTML=ES.requests.map(function(r,i){return '<div class="reqRow"><b>'+r.name+'</b> - '+r.contact+'<br>'+r.about+'<br><button data-accept="'+i+'">قبول كناشر</button> <button data-reject="'+i+'">رفض</button></div>';}).join('');
 el.querySelectorAll('[data-accept]').forEach(function(b){b.onclick=function(){var r=ES.requests[+b.getAttribute('data-accept')];try{var pubs=JSON.parse(localStorage.getItem('publishers')||'[]');pubs.push({name:r.name,password:'1234',banned:false,banFrom:'',banTo:''});localStorage.setItem('publishers',JSON.stringify(pubs));}catch(e){} ES.requests.splice(+b.getAttribute('data-accept'),1);saveES();renderRequests();alert('تم قبول الناشر. كلمة السر المؤقتة: 1234');};});
 el.querySelectorAll('[data-reject]').forEach(function(b){b.onclick=function(){ES.requests.splice(+b.getAttribute('data-reject'),1);saveES();renderRequests();};});
}
function buildJoinButton(){
 if(document.getElementById('joinPublisherBtn'))return;
 var btn=document.createElement('button');btn.id='joinPublisherBtn';btn.textContent='طلب الانضمام كناشر';
 btn.style.cssText='position:fixed;bottom:14px;left:14px;z-index:999;padding:10px 14px;border-radius:999px;border:0;background:#111827;color:#fff;font-weight:bold';
 btn.onclick=function(){
  var name=prompt('اسمك الكامل:');if(!name)return;
  var contact=prompt('وسيلة التواصل (هاتف أو بريد):');if(!contact)return;
  var about=prompt('ماذا ستنشر في المكتبة؟');if(about===null)return;
  var ok=confirm('أتعهد بالالتزام بقواعد النشر: احترام المحتوى، عدم نشر ما يخالف أهداف المكتبة، وعدم إساءة الاستخدام. هل توافق؟');if(!ok){alert('لا يمكن إرسال الطلب دون التعهد');return;}
  ES.requests.push({name:name,contact:contact,about:about,date:new Date().toISOString()});saveES();renderRequests();alert('تم إرسال طلب الانضمام. سيتواصل معك المحرر بعد المراجعة.');
 };
 document.body.appendChild(btn);
}

/* ربط إعدادات المكتبة الأساسية بالمزامنة الفورية */
function hook(name){
 if(typeof window[name]!=='function')return;
 var orig=window[name];
 window[name]=function(){
  var r=orig.apply(this,arguments);
  scheduleSync();
  return r;
 };
}
['applyTheme','saveName','saveLogo','resetLogo','savePhoto','resetPhoto',
 'advSet','advAnim','advLogoPos','advPhotoPos','advPhotoShape','advReset',
 'bgSet','bgTextMode','bgPreset','bgReset',
 'toggleWindowFeature','windowActivityAll','addSection','deleteSection',
 'restSaveSettings','restAddTrack','restDeleteTrack','restEditTrack','restSetDefault','restResetDefaults',
 'addPost','deletePost','addEvent','deleteEvent','addAd','deleteAd'
].forEach(hook);

/* تحميل إعدادات المستودع وتطبيقها على كل الزوار */
async function loadRemoteSettings(){
 try{
  var res=await fetch('settings.json?ts='+Date.now());
  if(!res.ok)return;
  var s=await res.json();
  if(!s||typeof s!=='object')return;
  if(s.editorSettings){
   var r=s.editorSettings;
   if(r.libraryName)ES.libraryName=r.libraryName;
   if(r.libraryFont)ES.libraryFont=r.libraryFont;
   if(r.editorPhoto)ES.editorPhoto=r.editorPhoto;
   if(r.logoData)ES.logoData=r.logoData;
   if(r.activity)ES.activity=r.activity;
   localStorage.setItem(KEY,JSON.stringify(ES));
   applyBranding();
  }
  if(s.libTheme){localStorage.setItem('libTheme',s.libTheme);if(typeof applyTheme==='function')applyTheme(s.libTheme);}
  if(s.libName){localStorage.setItem('libName',s.libName);if(typeof applyName==='function')applyName();}
  if(s.libLogo){localStorage.setItem('libLogo',s.libLogo);if(typeof applyLogo==='function')applyLogo();}
  if(s.libEditorPhoto||s.editorPhoto){var ep=s.editorPhoto||s.libEditorPhoto;localStorage.setItem('libEditorPhoto',ep);localStorage.setItem('editorPhoto',ep);if(typeof applyPhoto==='function')applyPhoto();}
  if(s.advLogoPhoto&&typeof advS!=='undefined'){advS=Object.assign({},advS,s.advLogoPhoto);localStorage.setItem('libAdvLogoPhoto',JSON.stringify(advS));if(typeof advApply==='function')advApply();}
  if(s.advBg&&typeof bgS!=='undefined'){bgS=Object.assign({},bgS,s.advBg);localStorage.setItem('libAdvBg',JSON.stringify(bgS));if(typeof bgApply==='function')bgApply();}
  if(s.windowActivity){localStorage.setItem('libWindowActivity',JSON.stringify(s.windowActivity));if(typeof buildNav==='function')buildNav();if(typeof renderWindowActivity==='function')renderWindowActivity();}
  if(s.customSections){
   var old=localStorage.getItem('libCustomSections')||'[]';
   var neu=JSON.stringify(s.customSections);
   if(old!==neu){localStorage.setItem('libCustomSections',neu);if(typeof customSections!=='undefined')customSections=s.customSections;if(typeof buildCustomSections==='function')buildCustomSections();if(typeof buildNav==='function')buildNav();}
  }
  if(s.rest&&typeof restS!=='undefined'){restS=s.rest;localStorage.setItem('libraryRestV1',JSON.stringify(restS));if(typeof restInitSettings==='function')restInitSettings();if(typeof restAdminRender==='function')restAdminRender();if(typeof restRender==='function')restRender();}
  if(typeof renderAll==='function')renderAll();
 }catch(e){}
}

document.addEventListener('DOMContentLoaded',function(){applyBranding();buildUI();buildJoinButton();loadRemoteSettings();});
window.applyEditorSettings=applyBranding;
})();

/* تحميل ملف التعديلات تلقائيًا دون لمس index.html */
var _fixScript=document.createElement('script');_fixScript.src='library-fix.js?v='+Date.now();document.body.appendChild(_fixScript);
