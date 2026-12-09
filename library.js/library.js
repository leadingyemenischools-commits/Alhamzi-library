var EDITOR_PHOTO='https://raw.githack.com/leadingyemenischools-commits/Alhamzi-library/main/IMG-20261206-WA0079%281%29.jpg';
var user=JSON.parse(localStorage.getItem('user')||'null');
var publishers=JSON.parse(localStorage.getItem('publishers')||'[]');
var mails=JSON.parse(localStorage.getItem('mails')||'[]');
var data=JSON.parse(localStorage.getItem('library')||'{"home":[],"spelling":[],"anasheed":[],"videos":[],"duas":[],"articles":[]}');
['home','spelling','anasheed','videos','duas','articles'].forEach(function(k){if(!Array.isArray(data[k]))data[k]=[];});
var customSections=JSON.parse(localStorage.getItem('customSections')||'[]');
var baseSections=[['home','🏠 الرئيسية'],['spelling','🎙️ قراءة القرآن بقاعدة الهجاء اليمانية'],['anasheed','🎵 الأناشيد'],['videos','🎬 الفيديوهات'],['duas','🤲 الأدعية'],['articles','📰 المقالات']];
var sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة']]);
var openPlayers={};
var deferredInstall=null;
window.addEventListener('beforeinstallprompt',function(e){
 e.preventDefault();deferredInstall=e;
 document.getElementById('installBtn').style.display='inline-block';
});
function installApp(){
 if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.then(function(){deferredInstall=null;document.getElementById('installBtn').style.display='none';});}
 else alert('من متصفح Chrome اضغط النقاط الثلاث ⋮ ثم اختر: تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية');
}
window.addEventListener('appinstalled',function(){document.getElementById('installBtn').style.display='none';});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}

async function hashPass(p){
 var s=p+'::AlhamziLibrary';
 if(window.crypto&&crypto.subtle){
  var buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,'0');}).join('');
 }
 var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))|0;}
 return 'fallback'+h;
}

var ARCHIVE=[
['حي في قلوبنا (1)','3:45','2026-12-01'],['حي في قلوبنا(2)','3:45','2026-12-01'],['حي في قلوبنا(3)','3:57','2026-12-01'],['حي في قلوبنا(4)','3:45','2026-12-01'],['حي عند ربه ما مات(1)','3:24','2026-12-01'],['حي عند ربه ما مات(2)','3:33','2026-12-01'],['رجال العهد(1)','2:47','2026-12-01'],['رجال العهد(2)','2:34','2026-12-01'],['رجال العهد(3)','2:21','2026-12-01'],['رجال العهد(4)','2:04','2026-12-01'],['حي في قلبيا - عبد المجيد الحمزي(1)','3:21','2026-12-01'],['حي في قلبيا - عبد المجيد الحمزي(2)','3:09','2026-12-01'],['يا أم الشهيد نامي قريرة - عبد المجيد الحمزي(1)','5:32','2026-12-01'],['يا أم الشهيد نامي قريرة - عبد المجيد الحمزي(2)','6:24','2026-12-01'],['يا يمّه ابنج حي - عبد المجيد الحمزي(2)','3:45','2026-12-01'],
['عبد المجيد ابن خالد ابن هاشم - ابن الحمزي(1)','3:55','2026-12-02'],['عبد المجيد ابن خالد ابن هاشم - ابن الحمزي(2)','3:54','2026-12-02'],['يا عشيرة الحمزي قوموا - عبد المجيد ابن خالد(1)','3:53','2026-12-02'],['يا عشيرة الحمزي قوموا - عبد المجيد ابن خالد(2)','4:20','2026-12-02'],['مهوال الحمزي - عبد المجيد ابن خالد(1)','2:53','2026-12-02'],['مهوال الحمزي - عبد المجيد ابن خالد(2)','2:36','2026-12-02'],['ما متّ يا خوي(1)','4:28','2026-12-02'],['ما متّ يا خوي(2)','4:19','2026-12-02'],
['هوسة المضيف الكاملة - عبد المجيد خالد هاشم الحمزي(1)','4:43','2026-12-03'],['هوسة المضيف الكاملة - عبد المجيد خالد هاشم الحمزي(3)','5:27','2026-12-03'],['لطمية بياتي - عبد المجيد خالد هاشم الحمزي(1)','4:27','2026-12-03'],['لطمية بياتي - عبد المجيد خالد هاشم الحمزي(2)','4:29','2026-12-03'],['لطمية الشهيد الحمزي - عبد المجيد خالد هاشم(3)','4:48','2026-12-03'],['لطمية الشهيد الحمزي - عبد المجيد خالد هاشم(4)','4:34','2026-12-03'],['زلزال الأربعينية - عبد المجيد خالد هاشم الحمزي(1)','4:18','2026-12-03'],['زلزال الأربعينية - عبد المجيد خالد هاشم الحمزي(2)','4:27','2026-12-03'],['أربعينية تهز الأرض - عبد المجيد خالد هاشم الحمزي(3)','4:36','2026-12-03'],['أربعينية تهز الأرض - عبد المجيد خالد هاشم الحمزي(4)','5:49','2026-12-03'],['أربعينية الشهيد الحمزي - زامل يمني(5)','4:22','2026-12-03'],['أربعينية الشهيد الحمزي - زامل يمني(6)','4:19','2026-12-03'],
['أربعينية الشهيد الحمزي - بياتي ورست وحجاز(7)','5:52','2026-12-04'],['أربعينية الشهيد الحمزي - بياتي ورست وحجاز(8)','5:19','2026-12-04'],['أربعينية الحمزي - كلمات جديدة(9)','4:38','2026-12-04'],['أربعينية الحمزي - كلمات جديدة(10)','5:05','2026-12-04'],['زامل الأربعينية - عبد المجيد الحمزي(11)','4:15','2026-12-04'],['زامل الأربعينية - عبد المجيد الحمزي(12)','4:47','2026-12-04'],['أربعينية الشهيد الحمزي - مصححة للنطق(13)','4:24','2026-12-04'],['أربعينية الشهيد الحمزي - مصححة للنطق(14)','3:57','2026-12-04'],
['زامل الشهيد عبد المجيد الحمزي - لحن لبناني(1)','3:17','2026-12-05'],['زامل الشهيد عبد المجيد الحمزي - لحن لبناني(2)','3:27','2026-12-05'],['ميجانا الشهيد عبد المجيد الحمزي - رثاء لبناني (1)','3:52','2026-12-05'],['ميجانا الشهيد عبد المجيد الحمزي - رثاء لبناني','3:44','2026-12-05'],['موال الشهيد عبد المجيد الحمزي(1)','4:20','2026-12-05'],['موال الشهيد عبد المجيد الحمزي(2)','4:34','2026-12-05'],['موال الشوق للشهيد عبد المجيد الحمزي(1)','4:50','2026-12-05'],['موال الشوق للشهيد عبد المجيد الحمزي(2)','4:20','2026-12-05'],['موال الأربعين للشهيد عبد المجيد الحمزي(1)','5:27','2026-12-05'],
['أوبريت اليمن - آل الحمزي صوت العز(1)','7:15','2026-12-06'],['أوبريت اليمن - آل الحمزي صوت العز(2)','6:58','2026-12-06'],['يَمَنُ العِزّ - آلُ الحَمْزِي(1)','5:34','2026-12-06'],['يَمَنُ العِزّ - آلُ الحَمْزِي(2)','5:42','2026-12-06'],['يا يمن العز(1)','6:36','2026-12-06'],['يا يمن العز(2)','6:02','2026-12-06'],['يمن الإيمان والعز - ملحمة الشهيد عبد المجيد الحمزي(1)','7:23','2026-12-06'],['يمن الإيمان والعز - ملحمة الشهيد عبد المجيد الحمزي(2)','7:31','2026-12-06'],['يمن الإيمان والعز - ملحمة الشهيد عبد المجيد الحمزي(3)','7:17','2026-12-06'],['يمن الإيمان والعز - ملحمة الشهيد عبد المجيد الحمزي(4)','7:01','2026-12-06'],['يمن العز - أوبريت الشهيد عبد المجيد الحمزي(1)','6:19','2026-12-06'],['يمن العز - أوبريت الشهيد عبد المجيد الحمزي(2)','6:27','2026-12-06']
];
ARCHIVE.forEach(function(a){
 if(!data.anasheed.some(function(p){return p.title===a[0];})){
  data.anasheed.push({title:a[0],duration:a[1],date:a[2],url:'',author:'المحرر',likes:0,comments:[],text:'من أعمال haitem777 على سونو'});
 }
});
customSections.forEach(function(s){if(!data[s[0]])data[s[0]]=[];});
save();

function save(){localStorage.setItem('library',JSON.stringify(data));localStorage.setItem('publishers',JSON.stringify(publishers));localStorage.setItem('mails',JSON.stringify(mails));localStorage.setItem('customSections',JSON.stringify(customSections));}
function isEditor(){return user&&user.role==='editor';}
function myPub(){return user?publishers.find(function(x){return x.name===user.name;}):null;}
function isBannedFromPosting(){
 if(!user||user.role==='editor')return false;
 var p=myPub();if(!p)return false;
 if(p.finalBan)return true;
 var today=new Date().toISOString().slice(0,10);
 return p.banFrom&&p.banTo&&today>=p.banFrom&&today<=p.banTo;
}
function canPost(){return user&&(user.role==='editor'||(user.role==='publisher'&&!isBannedFromPosting()));}
function canManage(p){return isEditor()||(user&&user.role==='publisher'&&!isBannedFromPosting()&&p.author===user.name);}
function v(id){return document.getElementById(id).value.trim();}
function readFile(file,cb){
 if(!file)return cb('');
 if(file.size>4000000){alert('الملف كبير على الحفظ داخل المكتبة. للفيديوهات والمستندات الكبيرة ارفعها على يوتيوب أو Google Drive وضع رابطها بدلاً من رفعها مباشرة.');return;}
 var r=new FileReader();r.onload=function(){cb(r.result);};r.readAsDataURL(file);
}

var THEMES={
 green:{label:'أخضر',bg:'#064e3b',card:'#065f46',accent:'#d97706',gold:'#fbbf24',soft:'#a7f3d0',line:'#10b981'},
 blue:{label:'أزرق',bg:'#0f2748',card:'#1e3a5f',accent:'#b45309',gold:'#fbbf24',soft:'#bfdbfe',line:'#3b82f6'},
 maroon:{label:'عنابي',bg:'#3b0f18',card:'#5b1f2a',accent:'#b45309',gold:'#fcd34d',soft:'#fecdd3',line:'#be123c'},
 black:{label:'أسود',bg:'#030712',card:'#111827',accent:'#b45309',gold:'#fbbf24',soft:'#d1d5db',line:'#92400e'},
 brown:{label:'بني',bg:'#3f2a0e',card:'#5c3d14',accent:'#92400e',gold:'#fde68a',soft:'#fde68a',line:'#b45309'},
 purple:{label:'بنفسجي',bg:'#2e1065',card:'#4c1d95',accent:'#b45309',gold:'#fcd34d',soft:'#ddd6fe',line:'#8b5cf6'},
 teal:{label:'فيروزي',bg:'#042f2e',card:'#115e59',accent:'#b45309',gold:'#fde68a',soft:'#99f6e4',line:'#14b8a6'},
 olive:{label:'زيتوني',bg:'#27310a',card:'#3f4a12',accent:'#b45309',gold:'#fde68a',soft:'#d9f99d',line:'#84cc16'},
 rose:{label:'وردي',bg:'#4c0519',card:'#881337',accent:'#b45309',gold:'#fde68a',soft:'#fecdd3',line:'#f43f5e'},
 slate:{label:'رمادي',bg:'#1e293b',card:'#334155',accent:'#b45309',gold:'#fbbf24',soft:'#cbd5e1',line:'#64748b'}
};
function setTheme(name){
 var t=THEMES[name];if(!t)return;
 var r=document.documentElement.style;
 r.setProperty('--bg',t.bg);r.setProperty('--card',t.card);r.setProperty('--accent',t.accent);r.setProperty('--gold',t.gold);r.setProperty('--soft',t.soft);r.setProperty('--line',t.line);
 localStorage.setItem('theme',name);renderSwatches();
}
function renderSwatches(){
 var cur=localStorage.getItem('theme')||'green';
 document.getElementById('swatches').innerHTML=Object.keys(THEMES).map(function(k){
  return '<button class="swatch'+(k===cur?' sel':'')+'" style="background:'+THEMES[k].card+'" onclick="setTheme(\''+k+'\')">'+THEMES[k].label+'</button>';
 }).join('');
}
function toggleSettings(force){
 var p=document.getElementById('settingsPanel');
 var show=(force===undefined)?(p.style.display!=='block'):force;
 p.style.display=show?'block':'none';
 document.getElementById('panelTitle').textContent=isEditor()?'☰ إعدادات المحرر':'⚖️ المخالفات والعقوبات';
 document.getElementById('editorOnly').style.display=isEditor()?'block':'none';
 if(show){renderPubList();renderSectionControls();}
}
function saveName(){
 if(!isEditor())return alert('للمحرر فقط');
 var n=v('setName');if(!n)return;
 localStorage.setItem('libName',n);applyName();alert('تم حفظ الاسم');
}
function applyName(){
 var n=localStorage.getItem('libName');if(!n)return;
 document.getElementById('libTitle').textContent=n;
 document.getElementById('libTitleBig').textContent=n;
 document.title=n;
}
function savePhoto(){
 if(!isEditor())return alert('للمحرر فقط');
 var u=v('setPhoto');if(!u)return;
 localStorage.setItem('editorPhoto',u);applyPhoto();alert('تم حفظ الصورة');
}
function applyPhoto(){
 var saved=localStorage.getItem('editorPhoto');
 if(saved&&saved.indexOf('IMG-20261209-WA0055')>-1){localStorage.removeItem('editorPhoto');saved='';}
 var u=saved||EDITOR_PHOTO;
 var s=document.getElementById('editorPhotoSmall'),b=document.getElementById('editorPhotoBig');
 s.src=u;b.src=u;
 s.onload=function(){s.style.display='block';document.getElementById('photoFallback').style.display='none';};
 b.onload=function(){b.style.display='block';document.getElementById('photoFallbackBig').style.display='none';};
}
async function changeEditorPassword(){
 if(!isEditor())return alert('للمحرر فقط');
 var cur=prompt('اكتب كلمة سر المحرر الحالية:');if(cur===null)return;
 var stored=localStorage.getItem('editorHash');
 if(!stored||await hashPass(cur)!==stored)return alert('كلمة السر الحالية غير صحيحة');
 var n1=prompt('اكتب كلمة سر المحرر الجديدة:');if(!n1)return;
 var n2=prompt('أعد كتابة كلمة سر المحرر الجديدة:');if(n1!==n2)return alert('كلمتا السر غير متطابقتين');
 localStorage.setItem('editorHash',await hashPass(n1));alert('تم تغيير كلمة سر المحرر');
}
async function addPublisher(){
 if(!isEditor())return alert('للمحرر فقط');
 var n=v('pubName'),p=v('pubPass');
 if(!n||!p)return alert('اكتب اسم الناشر وكلمة السر');
 if(publishers.some(function(x){return x.name===n;}))return alert('هذا الناشر موجود');
 publishers.push({name:n,passHash:await hashPass(p),sanction:'',banFrom:'',banTo:'',finalBan:false});
 save();renderPubList();alert('تمت إضافة الناشر');
}
function renderPubList(){
 var el=document.getElementById('pubList');
 if(!isEditor()){el.innerHTML='<p class="waiting">سجل الناشرين والعقوبات للمحرر فقط</p>';return;}
 if(!publishers.length){el.innerHTML='<p class="waiting">لا يوجد ناشرون مسجلون بعد</p>';return;}
 el.innerHTML=publishers.map(function(p){
  var st=p.finalBan?'محظور نهائياً':(p.banFrom&&p.banTo?('حظر من '+p.banFrom+' إلى '+p.banTo):'بدون حظر');
  return '<div class="pubCard"><div class="pname">'+p.name+'</div>'
   +'<div class="statusLine">الحالة: '+st+(p.sanction?' | العقوبة: '+p.sanction:'')+'</div>'
   +'<div class="sgroup"><div class="gtitle">العقوبة:</div><div class="sbtns">'
   +'<button class="bYellow'+(p.sanction==='تنبيه'?' on':'')+'" onclick="setSanction(\''+p.name+'\',\'تنبيه\')">تنبيه</button>'
   +'<button class="bBlack'+(p.sanction==='حذف'?' on':'')+'" onclick="setSanction(\''+p.name+'\',\'حذف\')">حذف</button>'
   +'<button class="bRed'+(p.sanction==='إيقاف'?' on':'')+'" onclick="setSanction(\''+p.name+'\',\'إيقاف\')">إيقاف</button>'
   +'</div></div>'
   +'<div class="banRow"><span>من</span><input type="date" id="bf-'+p.name+'" value="'+(p.banFrom||'')+'"><span>إلى</span><input type="date" id="bt-'+p.name+'" value="'+(p.banTo||'')+'"></div>'
   +'<button class="banApply" onclick="applyBan(\''+p.name+'\')">تطبيق الحظر المؤقت</button>'
   +'<button class="finalBan" onclick="finalBan(\''+p.name+'\')">🚫 حظر نهائي</button>'
   +'<button class="unban" onclick="unban(\''+p.name+'\')">رفع العقوبة والحظر</button></div>';
 }).join('');
}
function findPub(n){return publishers.find(function(x){return x.name===n;});}
function setSanction(n,s){if(!isEditor())return;var p=findPub(n);if(p){p.sanction=s;save();renderPubList();}}
function applyBan(n){if(!isEditor())return;var p=findPub(n);if(!p)return;p.banFrom=document.getElementById('bf-'+n).value;p.banTo=document.getElementById('bt-'+n).value;p.finalBan=false;save();renderPubList();alert('تم تطبيق الحظر المؤقت');}
function finalBan(n){if(!isEditor())return;var p=findPub(n);if(p&&confirm('حظر '+n+' نهائياً؟')){p.finalBan=true;save();renderPubList();}}
function unban(n){if(!isEditor())return;var p=findPub(n);if(p){p.sanction='';p.banFrom='';p.banTo='';p.finalBan=false;save();renderPubList();}}

function buildCustomSections(){
 document.getElementById('customSections').innerHTML=customSections.map(function(s){
  return '<section id="sec-'+s[0]+'"><h2>'+s[1]+'</h2>'
   +'<div class="card hidden" id="'+s[0]+'Form"><h3 class="formTitle">النشر داخل هذه النافذة</h3>'
   +'<input id="'+s[0]+'Title" placeholder="العنوان">'
   +'<input id="'+s[0]+'Dur" placeholder="المدة (اختياري)">'
   +'<input id="'+s[0]+'Url" placeholder="رابط صوت / فيديو / سونو / يوتيوب (اختياري)">'
   +'<label class="fileLabel">أو ارفع من هاتفك (فيديو / صوت / صورة / مستند):</label>'
   +'<input type="file" id="'+s[0]+'File" accept="video/*,audio/*,image/*,.pdf,.doc,.docx,.txt">'
   +'<input id="'+s[0]+'Img" placeholder="رابط صورة (اختياري)">'
   +'<textarea id="'+s[0]+'Text" placeholder="النص"></textarea>'
   +'<button class="btn" onclick="addPost(\''+s[0]+'\')">نشر داخل النافذة</button></div>'
   +'<div id="'+s[0]+'List"></div></section>';
 }).join('');
}
function renderSectionControls(){
 var deletable=baseSections.concat(customSections);
 document.getElementById('deleteSectionSelect').innerHTML=deletable.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
 document.getElementById('mType').innerHTML=deletable.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
}
function addSection(){
 if(!isEditor())return alert('إضافة النوافذ من صلاحيات المحرر فقط');
 var name=v('newSectionName');if(!name)return alert('اكتب اسم النافذة');
 var key='sec'+Date.now();
 customSections.push([key,name]);data[key]=[];
 sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة']]);
 save();buildCustomSections();renderNav();renderSectionControls();refresh();showSection(key);
 alert('تمت إضافة النافذة، ويمكنك النشر داخلها الآن');
}
function deleteSection(){
 if(!isEditor())return alert('حذف النوافذ من صلاحيات المحرر فقط');
 var key=document.getElementById('deleteSectionSelect').value;
 if(!key)return;
 if(!confirm('حذف هذه النافذة وكل منشوراتها؟'))return;
 customSections=customSections.filter(function(s){return s[0]!==key;});
 baseSections=baseSections.filter(function(s){return s[0]!==key;});
 delete data[key];
 var el=document.getElementById('sec-'+key);if(el)el.remove();
 sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة']]);
 save();renderNav();renderSectionControls();refresh();showSection('home');
 alert('تم حذف النافذة');
}

async function login(){
 var name=prompt('اكتب اسمك (المحرر أو اسم الناشر):');if(!name)return;
 name=name.trim();
 if(name==='المحرر'){
  var stored=localStorage.getItem('editorHash');
  if(!stored){
   var p1=prompt('أول دخول للمحرر: أنشئ كلمة سر قوية للمحرر:');if(!p1)return;
   var p2=prompt('أعد كتابة كلمة سر المحرر للتأكيد:');if(p1!==p2)return alert('كلمتا السر غير متطابقتين');
   localStorage.setItem('editorHash',await hashPass(p1));
   user={name:'المحرر',role:'editor'};
  }else{
   var pass=prompt('كلمة سر المحرر:');if(pass===null)return;
   if(await hashPass(pass)!==stored)return alert('كلمة سر المحرر غير صحيحة');
   user={name:'المحرر',role:'editor'};
  }
 }else{
  var p=publishers.find(function(x){return x.name===name;});
  if(!p)return alert('هذا الناشر غير مسجل');
  var pp=prompt('كلمة سر الناشر:');if(pp===null)return;
  var ok=false;
  if(p.passHash){ok=(await hashPass(pp)===p.passHash);}
  else if(p.pass){ok=(pp===p.pass);if(ok){p.passHash=await hashPass(pp);delete p.pass;save();}}
  if(!ok)return alert('كلمة سر الناشر غير صحيحة');
  user={name:name,role:'publisher'};
 }
 localStorage.setItem('user',JSON.stringify(user));refresh();alert('مرحباً '+user.name);
}
function logout(){user=null;localStorage.removeItem('user');refresh();alert('تم الخروج');}

function renderNav(){
 document.getElementById('nav').innerHTML=sections.map(function(s){
  return '<button id="nav-'+s[0]+'" onclick="showSection(\''+s[0]+'\')">'+s[1]+'</button>';
 }).join('');
}
function showSection(id){
 sections.forEach(function(s){
  var sec=document.getElementById('sec-'+s[0]);if(sec)sec.classList.toggle('active',s[0]===id);
  var btn=document.getElementById('nav-'+s[0]);if(btn)btn.classList.toggle('active',s[0]===id);
 });
 window.scrollTo(0,0);
}
function mediaKind(url){
 if(!url)return'';
 if(url.indexOf('data:video')===0)return'video';
 if(url.indexOf('data:image')===0)return'image';
 if(url.indexOf('suno.com')>-1)return'suno';
 if(url.indexOf('youtube.com')>-1||url.indexOf('youtu.be')>-1)return'youtube';
 if(/\.(mp4|webm|mov)(\?|$)/i.test(url))return'video';
 return'audio';
}
function sunoId(url){var m=url.match(/suno\.com\/(?:song|embed)\/([a-zA-Z0-9-]+)/);return m?m[1]:'';}
function ytId(url){var m=url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{6,})/);return m?m[1]:'';}
function playerHtml(sec,i,p){
 var key=sec+'-'+i;
 if(p.docUrl)return '<a class="docBtn" href="'+(p.downloadUrl||p.docUrl)+'" download="'+(p.docName||'مستند')+'" target="_blank">📄 فتح / تحميل المستند'+(p.docName?' ('+p.docName+')':'')+'</a>';
 if(!p.url)return '<p class="waiting">⏳ بانتظار إضافة رابط التشغيل</p>';
 if(mediaKind(p.url)==='image')return '<img src="'+p.url+'">';
 if(!openPlayers[key])return '<div class="mediaBox"><div class="mediaBar"><button class="playBtn" onclick="openPlayer(\''+key+'\')">▶ تشغيل</button></div></div>';
 var k=mediaKind(p.url),inner='';
 if(k==='suno')inner='<iframe height="240" src="https://suno.com/embed/'+sunoId(p.url)+'" allow="autoplay"></iframe>';
 else if(k==='youtube')inner='<iframe height="220" src="https://www.youtube.com/embed/'+ytId(p.url)+'" allowfullscreen></iframe>';
 else if(k==='video')inner='<video id="pl-'+key+'" controls src="'+p.url+'"></video>';
 else inner='<audio id="pl-'+key+'" controls src="'+p.url+'"></audio>';
 var ctl=(k==='audio'||k==='video')?'<button onclick="ctlPlayer(\''+key+'\',\'play\')">▶</button><button onclick="ctlPlayer(\''+key+'\',\'pause\')">⏸</button><button onclick="ctlPlayer(\''+key+'\',\'stop\')">⏹</button>':'';
 return '<div class="mediaBox">'+inner+'<div class="mediaBar">'+ctl
  +'<button onclick="dlMedia(\''+(p.downloadUrl||p.url)+'\')">⬇ تحميل</button>'
  +'<button onclick="sharePost(\''+sec+'\','+i+')">مشاركة</button>'
  +'<button onclick="copyText(\''+p.url+'\')">نسخ الرابط</button>'
  +'<button class="closeBtn" onclick="closePlayer(\''+key+'\')">إغلاق ✕</button></div></div>';
}
function openPlayer(key){openPlayers[key]=true;renderAll();}
function closePlayer(key){delete openPlayers[key];renderAll();}
function ctlPlayer(key,act){var el=document.getElementById('pl-'+key);if(!el)return;if(act==='play')el.play();else if(act==='pause')el.pause();else{el.pause();el.currentTime=0;}}
function dlMedia(url){var a=document.createElement('a');a.href=url;a.download='';a.target='_blank';a.click();}
function copyText(t){if(navigator.clipboard)navigator.clipboard.writeText(t);alert('تم النسخ');}
function sharePost(sec,i){
 var p=data[sec][i];
 var pageUrl=location.origin+location.pathname+(p.id?'?post='+encodeURIComponent(p.id):'');
 var txt=p.title+'\n'+pageUrl+(p.url?'\n'+p.url:'');
 if(navigator.share)navigator.share({title:p.title,text:txt,url:pageUrl});
 else copyText(txt);
}
function sortedList(sec){
 return (data[sec]||[]).map(function(p,i){return{p:p,i:i};})
  .filter(function(x){return isEditor()||!x.p.hidden;})
  .sort(function(a,b){return ((b.p.pinned?1:0)-(a.p.pinned?1:0))||((a.p.order||a.i)-(b.p.order||b.i));});
}
function cardHtml(sec,x){
 var p=x.p,i=x.i;
 var owner='';
 if(isEditor()){
  owner='<div class="ownerBar">'
  +'<button class="linkBtn" onclick="addLink(\''+sec+'\','+i+')">🔗 رابط التشغيل</button>'
  +'<button onclick="togglePin(\''+sec+'\','+i+')">📌 '+(p.pinned?'إلغاء التثبيت':'تثبيت')+'</button>'
  +'<button onclick="toggleHide(\''+sec+'\','+i+')">👁️ '+(p.hidden?'إظهار':'إخفاء')+'</button>'
  +'<button onclick="editPost(\''+sec+'\','+i+')">✏️ تعديل</button>'
  +'<button onclick="movePost(\''+sec+'\','+i+',-1)">⬆️</button>'
  +'<button onclick="movePost(\''+sec+'\','+i+',1)">⬇️</button>'
  +'<button onclick="deletePost(\''+sec+'\','+i+')">🗑️ حذف</button></div>';
 }else if(canManage(p)){
  owner='<div class="ownerBar">'
  +'<button onclick="editPost(\''+sec+'\','+i+')">✏️ تعديل منشوري</button>'
  +'<button onclick="deletePost(\''+sec+'\','+i+')">🗑️ حذف منشوري</button>'
  +'<button onclick="sharePost(\''+sec+'\','+i+')">مشاركة منشوري</button></div>';
 }
 return '<div class="card"'+(p.id?' id="post-'+p.id+'"':'')+'><h3 class="'+(p.titleClass||'')+'">'+p.title
  +(p.pinned?' <span class="badge">مثبت 📌</span>':'')
  +(p.hidden?' <span class="badge">مخفي 👁️</span>':'')+'</h3>'
  +'<div class="date">'+(p.date||'')+(p.duration?' | المدة: '+p.duration:'')+' | '+(p.author||'')+'</div>'
  +(p.img?'<img src="'+p.img+'">':'')
  +(p.text?'<p>'+p.text+'</p>':'')
  +playerHtml(sec,i,p)
  +'<div class="row"><button onclick="likePost(\''+sec+'\','+i+')">❤️ إعجاب ('+(p.likes||0)+')</button>'
  +'<button onclick="sharePost(\''+sec+'\','+i+')">مشاركة</button></div>'
  +owner
  +'<div>'+(p.comments||[]).map(function(c){return '<div class="comment"><b>'+c.name+':</b> '+c.text+'</div>';}).join('')+'</div>'
  +'<input id="cm-'+sec+'-'+i+'" placeholder="اكتب تعليقاً">'
  +'<button class="btn" onclick="addComment(\''+sec+'\','+i+')">تعليق</button></div>';
}
function renderList(sec){
 var el=document.getElementById(sec+'List');if(!el)return;
 var list=sortedList(sec);
 el.innerHTML=list.length?list.map(function(x){return cardHtml(sec,x);}).join(''):'<div class="empty">لا يوجد محتوى بعد</div>';
}
function renderAll(){
 baseSections.concat(customSections).forEach(function(s){renderList(s[0]);});
 renderMail();
}
function likePost(sec,i){data[sec][i].likes=(data[sec][i].likes||0)+1;save();renderAll();}
function addComment(sec,i){
 var t=v('cm-'+sec+'-'+i);if(!t)return;
 var name=prompt('اكتب اسمك:');if(!name)return;
 var p=findPub(name);
 if(p&&(p.finalBan||(p.banFrom&&p.banTo&&new Date().toISOString().slice(0,10)>=p.banFrom&&new Date().toISOString().slice(0,10)<=p.banTo)))return alert('هذا الاسم محظور من التعليق حالياً');
 data[sec][i].comments=data[sec][i].comments||[];
 data[sec][i].comments.push({name:name,text:t});save();renderAll();
}
function addLink(sec,i){if(!isEditor())return alert('رابط التشغيل من صلاحيات المحرر فقط');var u=prompt('الصق رابط التشغيل:',data[sec][i].url||'');if(u===null)return;data[sec][i].url=u.trim();save();renderAll();}
function togglePin(sec,i){if(!isEditor())return alert('التثبيت من صلاحيات المحرر فقط');data[sec][i].pinned=!data[sec][i].pinned;save();renderAll();}
function toggleHide(sec,i){if(!isEditor())return alert('الإخفاء من صلاحيات المحرر فقط');data[sec][i].hidden=!data[sec][i].hidden;save();renderAll();}
function editPost(sec,i){
 if(!canManage(data[sec][i]))return alert('لا تستطيع تعديل هذا المنشور');
 var p=data[sec][i];
 var t=prompt('العنوان:',p.title);if(t===null)return;
 var tx=prompt('النص:',p.text||'');if(tx===null)return;
 var d=prompt('المدة:',p.duration||'');if(d===null)return;
 var u=prompt('الرابط:',p.url||'');if(u===null)return;
 p.title=t;p.text=tx;p.duration=d;p.url=u;save();renderAll();
}
function movePost(sec,i,dir){
 if(!isEditor())return alert('ترتيب المنشورات من صلاحيات المحرر فقط');
 var arr=data[sec];var j=i+dir;if(j<0||j>=arr.length)return;
 var tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;save();renderAll();
}
function deletePost(sec,i){if(!canManage(data[sec][i]))return alert('لا تستطيع حذف هذا المنشور');if(confirm('حذف هذا المنشور؟')){data[sec].splice(i,1);save();renderAll();}}

function today(){return new Date().toISOString().slice(0,10);}
function addPost(sec){
 if(!canPost())return alert('النشر للمحرر والناشرين فقط');
 var p={author:user.name,date:today(),likes:0,comments:[],pinned:false,hidden:false,order:Date.now(),url:'',text:'',duration:'',img:'',docUrl:'',docName:''};
 var fileId='';
 if(sec==='home'){p.title=v('hTitle');p.img=v('hImg');p.text=v('hText');fileId='hFile';}
 else if(sec==='spelling'){p.title=v('sName');p.duration=v('sDur');p.url=v('sUrl');fileId='sFile';}
 else if(sec==='anasheed'){p.title=v('aName');p.duration=v('aDur');p.url=v('aUrl');fileId='aFile';}
 else if(sec==='videos'){p.title=v('vTitle');p.url=v('vUrl');p.text=v('vDesc');fileId='vFile';}
 else if(sec==='duas'){p.title=v('dName');p.url=v('dUrl');p.text=v('dText');fileId='dFile';}
 else if(sec==='articles'){p.title=v('arTitle');p.text=v('arText');p.docUrl=v('arDoc');fileId='arFile';}
 else{p.title=v(sec+'Title');p.duration=v(sec+'Dur');p.url=v(sec+'Url');p.img=v(sec+'Img');p.text=v(sec+'Text');fileId=sec+'File';}
 if(!p.title)return alert('اكتب العنوان أولاً');
 var fileEl=document.getElementById(fileId);
 var file=fileEl?fileEl.files[0]:null;
 function finish(){
  if(!data[sec])data[sec]=[];
  data[sec].unshift(p);save();renderAll();alert('تم النشر داخل النافذة');
 }
 if(file){
  var isDoc=/\.(pdf|doc|docx|txt|rtf)$/i.test(file.name)||file.type==='application/pdf';
  readFile(file,function(u){
   if(sec==='home')p.img=u;
   else if(isDoc){p.docUrl=u;p.docName=file.name;}
   else p.url=u;
   finish();
  });
 }else finish();
}
function sendMail(){
 var name=v('mName'),type=document.getElementById('mType').value,title=v('mTitle'),text=v('mText'),url=v('mUrl');
 if(!name||!title)return alert('اكتب اسمك وعنوان الرسالة');
 var file=document.getElementById('mFile').files[0];
 function push(u){
  mails.unshift({name:name,type:type,title:title,text:text,url:u,date:today()});
  save();renderMail();alert('تم إرسال رسالتك إلى المحرر');
 }
 if(file)readFile(file,push);
 else push(url);
}
function renderMail(){
 var el=document.getElementById('mailInbox');
 if(!isEditor()){el.innerHTML='';return;}
 el.innerHTML='<h2>📥 رسائل وصلت إلى المحرر</h2>'+(mails.length?mails.map(function(m,i){
  return '<div class="card"><h3>'+m.title+'</h3><div class="date">من: '+m.name+' | '+m.date+'</div>'
   +(m.text?'<p>'+m.text+'</p>':'')
   +(m.url?'<p>'+m.url+'</p>':'')
   +'<div class="row"><button onclick="publishMail('+i+')">نشر في نافذته</button>'
   +'<button onclick="deleteMail('+i+')">حذف الرسالة</button></div></div>';
 }).join(''):'<div class="empty">لا توجد رسائل</div>');
}
function publishMail(i){
 if(!isEditor())return;
 var m=mails[i];if(!m)return;
 if(!data[m.type])data[m.type]=[];
 data[m.type].unshift({title:m.title,text:m.text,url:m.url,img:'',duration:'',docUrl:'',docName:'',author:m.name,date:today(),likes:0,comments:[],pinned:false,hidden:false,order:Date.now()});
 mails.splice(i,1);save();renderAll();alert('تم نشر الرسالة في نافذتها');
}
function deleteMail(i){if(!isEditor())return;if(confirm('حذف هذه الرسالة؟')){mails.splice(i,1);save();renderMail();}}

function refresh(){
 document.getElementById('who').textContent=user?('مرحباً '+user.name+(user.role==='editor'?' (المحرر)':' (ناشر)')):'';
 document.getElementById('menuBtn').style.display=user?'block':'none';
 var show=canPost();
 baseSections.concat(customSections).forEach(function(s){
  var f=document.getElementById(s[0]+'Form');if(f)f.classList.toggle('hidden',!show);
 });
 renderAll();
}

/* ===== إضافة منشور إلى posts.json من الإعدادات ===== */
var GH_OWNER='leadingyemenischools-commits';
var GH_REPO='Alhamzi-library';
var GH_BRANCH='main';
function renderPostJsonControls(){
 var sel=document.getElementById('pjSection');if(!sel)return;
 var opts=baseSections.concat(customSections);
 sel.innerHTML=opts.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
 var d=document.getElementById('pjDate');if(d&&!d.value)d.value=today();
 var t=document.getElementById('ghToken');if(t)t.value=localStorage.getItem('ghToken')||'';
}
var _oldToggleSettings=toggleSettings;
toggleSettings=function(force){_oldToggleSettings(force);renderPostJsonControls();};
function buildPostFromSettings(){
 if(!isEditor()){alert('إضافة المنشورات إلى posts.json للمحرر فقط');return null;}
 var sec=document.getElementById('pjSection').value;
 var title=v('pjTitle');
 if(!title){alert('اكتب عنوان المنشور أولاً');return null;}
 var id=sec+'-'+Date.now();
 var url=v('pjUrl'),download=v('pjDownload'),img=v('pjImage'),doc=v('pjDoc');
 return {
  id:id,
  section:sec,
  type:document.getElementById('pjType').value,
  title:title,
  titleClass:'',
  text:v('pjText'),
  url:url,
  downloadUrl:download||url||doc||img,
  image:img,
  docUrl:doc,
  duration:v('pjDuration'),
  author:'المحرر',
  date:document.getElementById('pjDate').value||today(),
  pinned:document.getElementById('pjPinned').checked,
  hidden:document.getElementById('pjHidden').checked,
  order:parseInt(document.getElementById('pjOrder').value||'1',10)||1,
  allowDownload:document.getElementById('pjAllowDownload').checked
 };
}
function copyPostJson(){
 var p=buildPostFromSettings();if(!p)return;
 var code=JSON.stringify(p,null,2);
 if(navigator.clipboard)navigator.clipboard.writeText(code);
 alert('تم نسخ كود المنشور. الصقه داخل posts في posts.json');
}
function openPostsJson(){
 window.open('https://github.com/'+GH_OWNER+'/'+GH_REPO+'/edit/'+GH_BRANCH+'/posts.json','_blank');
}
function saveGhToken(){
 if(!isEditor())return alert('للمحرر فقط');
 var t=v('ghToken');if(!t)return alert('الصق الرمز أولاً');
 localStorage.setItem('ghToken',t);alert('تم حفظ الرمز في هذا الهاتف فقط');
}
function clearGhToken(){localStorage.removeItem('ghToken');document.getElementById('ghToken').value='';alert('تم حذف الرمز من هذا الهاتف');}
function b64ToUtf8(b64){return decodeURIComponent(escape(atob(b64.replace(/\n/g,''))));}
function utf8ToB64(str){return btoa(unescape(encodeURIComponent(str)));}
async function savePostToGitHub(){
 var p=buildPostFromSettings();if(!p)return;
 var token=localStorage.getItem('ghToken')||v('ghToken');
 if(!token)return alert('الصق رمز GitHub أولاً ثم اضغط حفظ الرمز، أو استخدم زر نسخ كود المنشور');
 localStorage.setItem('ghToken',token);
 var api='https://api.github.com/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/posts.json?ref='+GH_BRANCH;
 var headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 try{
  var getRes=await fetch(api,{headers:headers});
  if(!getRes.ok)throw new Error('تعذر قراءة posts.json: '+getRes.status);
  var file=await getRes.json();
  var json=JSON.parse(b64ToUtf8(file.content));
  if(!Array.isArray(json.posts))json.posts=[];
  var idx=json.posts.findIndex(function(x){return x.id===p.id;});
  if(idx>-1)json.posts[idx]=p;else json.posts.push(p);
  json.updatedAt=today();
  var putRes=await fetch('https://api.github.com/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/posts.json',{
   method:'PUT',
   headers:Object.assign({'Content-Type':'application/json'},headers),
   body:JSON.stringify({message:'Add post '+p.id,content:utf8ToB64(JSON.stringify(json,null,2)+'\n'),sha:file.sha,branch:GH_BRANCH})
  });
  if(!putRes.ok)throw new Error('تعذر حفظ posts.json: '+putRes.status);
  alert('تم حفظ المنشور في posts.json. قد يحتاج GitHub Pages دقيقة ليظهر للجميع.');
  setTimeout(loadPostsJson,3000);
 }catch(e){alert(e.message||'حدث خطأ أثناء الحفظ');}
}
/* ===== نهاية إضافة posts.json من الإعدادات ===== */

/* ===== posts.json: التعديل الأخير فقط ===== */
function postKey(p){return p.id?('id:'+p.id):('title:'+(p.title||''));}
function applyPostsSectionTitles(list){
 (list||[]).forEach(function(s){
  if(s.id!=='spelling')return;
  var btn=document.getElementById('nav-spelling');
  if(btn)btn.textContent=btn.textContent.replace(/قراءة القرآن بقاعدة الهجاء اليمانية|الهجاء اليمانية/g,s.title);
  var sec=document.getElementById('sec-spelling');
  if(sec){var h=sec.querySelector('h2');if(h)h.textContent=s.title;}
 });
}
function applyWelcomeClass(){
 document.querySelectorAll('.card h3').forEach(function(el){
  if((el.textContent||'').indexOf('مرحبًا بكم في مكتبة الشهيد')>-1)el.classList.add('welcome-title');
 });
}
function openSharedPost(){
 var q=new URLSearchParams(location.search);
 var id=q.get('post')||(location.hash.indexOf('#post-')===0?location.hash.slice(6):'');
 if(!id)return;
 Object.keys(data).forEach(function(sec){
  var p=(data[sec]||[]).find(function(x){return x.id===id;});
  if(!p)return;
  showSection(sec);
  setTimeout(function(){
   var el=document.getElementById('post-'+id);
   if(el){el.classList.add('shared-post-highlight');el.scrollIntoView({behavior:'smooth',block:'center'});}
  },500);
 });
}
async function loadPostsJson(){
 try{
  var r=await fetch('posts.json?v='+Date.now(),{cache:'no-store'});
  if(!r.ok)return;
  var j=await r.json();
  applyPostsSectionTitles(j.sections||[]);
  var by={};
  (j.posts||[]).forEach(function(p){(by[p.section]=by[p.section]||[]).push(p);});
  Object.keys(by).forEach(function(sec){
   if(!Array.isArray(data[sec]))data[sec]=[];
   var map=new Map(),titles=new Map();
   data[sec].forEach(function(p){map.set(postKey(p),p);titles.set(p.title||'',p);});
   by[sec].forEach(function(p){
    var ex=map.get('id:'+p.id)||titles.get(p.title||'')||{};
    var merged=Object.assign({},ex,{
     id:p.id,
     title:p.title||'',
     titleClass:p.titleClass||'',
     text:p.text||'',
     url:p.url||'',
     img:p.image||ex.img||'',
     docUrl:p.docUrl||ex.docUrl||'',
     docName:ex.docName||'',
     downloadUrl:p.downloadUrl||p.url||p.docUrl||p.image||'',
     duration:p.duration||'',
     author:p.author||'المحرر',
     date:p.date||'',
     pinned:!!p.pinned,
     hidden:!!p.hidden,
     order:(typeof p.order==='number'?p.order:(ex.order||0)),
     allowDownload:p.allowDownload!==false,
     type:p.type||'',
     likes:ex.likes||0,
     comments:ex.comments||[]
    });
    map.set('id:'+p.id,merged);
   });
   data[sec]=Array.from(map.values());
  });
  renderAll();
  applyWelcomeClass();
  setTimeout(applyWelcomeClass,500);
  openSharedPost();
 }catch(e){console.warn('posts.json',e);}
}
/* ===== نهاية posts.json ===== */

buildCustomSections();
setTheme(localStorage.getItem('theme')||'green');
applyName();applyPhoto();renderNav();renderSectionControls();showSection('home');refresh();
loadPostsJson();
