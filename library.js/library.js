var EDITOR_PHOTO='https://raw.githack.com/leadingyemenischools-commits/Alhamzi-library/main/IMG-20261206-WA0079%281%29.jpg';
var user=JSON.parse(localStorage.getItem('user')||'null');
var publishers=JSON.parse(localStorage.getItem('publishers')||'[]');
var mails=JSON.parse(localStorage.getItem('mails')||'[]');
var data=JSON.parse(localStorage.getItem('library')||'{"home":[],"spelling":[],"anasheed":[],"videos":[],"duas":[],"articles":[]}');
['home','spelling','anasheed','videos','duas','articles'].forEach(function(k){if(!Array.isArray(data[k]))data[k]=[];});
var customSections=JSON.parse(localStorage.getItem('customSections')||'[]');
/* النوافذ الثلاث الجديدة */
[['stories','📖 القصص'],['novels','📚 الروايات'],['hamzawiyat','✨ حمزويات']].forEach(function(d){
 if(!customSections.some(function(s){return s[0]===d[0];}))customSections.push(d);
 if(!data[d[0]])data[d[0]]=[];
});
var baseSections=[['home','🏠 الرئيسية'],['spelling','🎙️ قراءة القرآن بقاعدة الهجاء اليمانية'],['anasheed','🎵 الأناشيد'],['videos','🎬 الفيديوهات'],['duas','🤲 الأدعية'],['articles','📰 المقالات']];
var sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة'],['install','📱 تثبيت التطبيق']]);
var openPlayers={};
var deferredInstall=null;
window.addEventListener('beforeinstallprompt',function(e){
 e.preventDefault();deferredInstall=e;
 var b=document.getElementById('installBtn');if(b)b.style.display='inline-block';
});
function installApp(){
 if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.then(function(){deferredInstall=null;var b=document.getElementById('installBtn');if(b)b.style.display='none';});}
 else if(isIOS())alert('على الآيفون: اضغط زر المشاركة ⬆️ في متصفح Safari ثم اختر «إضافة إلى الشاشة الرئيسية»');
 else alert('من متصفح Chrome اضغط النقاط الثلاث ⋮ ثم اختر: تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية');
}
window.addEventListener('appinstalled',function(){var b=document.getElementById('installBtn');if(b)b.style.display='none';showToast('تم تثبيت تطبيق المكتبة بنجاح ✅');});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent);}
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}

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
function v(id){var el=document.getElementById(id);return el?el.value.trim():'';}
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
 if(isEditor())scheduleSettingsSync();
}
function renderSwatches(){
 var cur=localStorage.getItem('theme')||'green';
 var el=document.getElementById('swatches');if(!el)return;
 el.innerHTML=Object.keys(THEMES).map(function(k){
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
 localStorage.setItem('libName',n);applyName();scheduleSettingsSync();alert('تم حفظ الاسم، وجارٍ حفظه في المستودع');
}
function applyName(){
 var n=localStorage.getItem('libName');if(!n)return;
 var a=document.getElementById('libTitle'),b=document.getElementById('libTitleBig');
 if(a)a.textContent=n;if(b)b.textContent=n;
 document.title=n;
}
function savePhoto(){
 if(!isEditor())return alert('للمحرر فقط');
 var u=v('setPhoto');if(!u)return;
 localStorage.setItem('editorPhoto',u);applyPhoto();scheduleSettingsSync();alert('تم حفظ الصورة، وجارٍ حفظها في المستودع');
}
function applyPhoto(){
 var saved=localStorage.getItem('editorPhoto');
 if(saved&&saved.indexOf('IMG-20261209-WA0055')>-1){localStorage.removeItem('editorPhoto');saved='';}
 var u=saved||EDITOR_PHOTO;
 var s=document.getElementById('editorPhotoSmall'),b=document.getElementById('editorPhotoBig');
 if(!s||!b)return;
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
 var el=document.getElementById('pubList');if(!el)return;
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
 var el=document.getElementById('customSections');if(!el)return;
 el.innerHTML=customSections.map(function(s){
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
 var d=document.getElementById('deleteSectionSelect'),m=document.getElementById('mType');
 if(d)d.innerHTML=deletable.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
 if(m)m.innerHTML=deletable.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>';}).join('');
}
function rebuildSections(){
 sections=baseSections.concat(customSections).concat([['mail','📬 بريد المكتبة'],['install','📱 تثبيت التطبيق']]);
}
function addSection(){
 if(!isEditor())return alert('إضافة النوافذ من صلاحيات المحرر فقط');
 var name=v('newSectionName');if(!name)return alert('اكتب اسم النافذة');
 var key='sec'+Date.now();
 customSections.push([key,name]);data[key]=[];
 rebuildSections();
 save();buildCustomSections();renderNav();renderSectionControls();refresh();showSection(key);
 syncWindowsNow();
 alert('تمت إضافة النافذة وحفظها في المستودع، ويمكنك النشر داخلها الآن');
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
 rebuildSections();
 save();renderNav();renderSectionControls();refresh();showSection('home');
 syncWindowsNow();
 alert('تم حذف النافذة من المكتبة والمستودع');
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
 var el=document.getElementById('nav');if(!el)return;
 el.innerHTML=sections.map(function(s){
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
 if(url.indexOf('data:image')===0)return'image';
 if(url.indexOf('data:video')===0)return'video';
 if(url.indexOf('suno.com')>-1)return'suno';
 if(url.indexOf('youtube.com')>-1||url.indexOf('youtu.be')>-1)return'youtube';
 if(/\.(mp4|webm|mov)(\?|$)/i.test(url))return'video';
 if(/\.(png|jpg|jpeg|gif|webp)(\?|$)/i.test(url))return'image';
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
 var ctl=(k==='audio'||k==='video')?'<div class="mediaBar"><button onclick="ctlPlayer(\''+key+'\',\'play\')">▶ تشغيل</button><button onclick="ctlPlayer(\''+key+'\',\'pause\')">⏸ إيقاف</button><button onclick="ctlPlayer(\''+key+'\',\'stop\')">⏹ إنهاء</button></div>':'';
 return '<div class="mediaBox">'+inner+ctl+'</div>';
}
function openPlayer(key){openPlayers[key]=true;refresh();
 var el=document.getElementById('pl-'+key);if(el&&el.play)el.play().catch(function(){});}
function ctlPlayer(key,act){
 var el=document.getElementById('pl-'+key);if(!el)return;
 if(act==='play')el.play();
 else if(act==='pause')el.pause();
 else if(act==='stop'){el.pause();el.currentTime=0;}
}

/* ---------- النشر وإدارة المنشورات ---------- */
function addPost(sec){
 if(!canPost())return alert(isBannedFromPosting()?'أنت موقوف عن النشر حاليًا':'سجل الدخول كمحرر أو ناشر للنشر');
 var title=v(sec+'Title');
 if(!title)return alert('اكتب العنوان');
 var fileEl=document.getElementById(sec+'File');
 var file=fileEl&&fileEl.files&&fileEl.files[0];
 readFile(file,function(fileData){
  var p={
   title:title,
   duration:v(sec+'Dur'),
   date:new Date().toISOString().slice(0,10),
   url:v(sec+'Url'),
   img:v(sec+'Img'),
   text:v(sec+'Text'),
   author:user.name,
   likes:0,
   comments:[]
  };
  if(fileData){
   var type=file.type||'';
   if(type.indexOf('image/')===0){if(!p.img)p.img=fileData;if(!p.url)p.url=fileData;}
   else if(type.indexOf('audio/')===0||type.indexOf('video/')===0){p.url=fileData;}
   else{p.docUrl=fileData;p.downloadUrl=fileData;p.docName=file.name;}
  }
  if(!data[sec])data[sec]=[];
  data[sec].unshift(p);
  save();refresh();
  [sec+'Title',sec+'Dur',sec+'Url',sec+'Img',sec+'Text'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});
  if(fileEl)fileEl.value='';
  alert('تم النشر، وجارٍ رفعه إلى المستودع فورًا');
 });
}
function editPost(sec,i){
 var p=data[sec][i];if(!p||!canManage(p))return;
 var t=prompt('العنوان:',p.title);if(t===null)return;
 var tx=prompt('النص:',p.text||'');if(tx===null)return;
 var u=prompt('رابط التشغيل (اتركه فارغًا إن لم يوجد):',p.url||'');if(u===null)return;
 p.title=t.trim()||p.title;p.text=tx;p.url=u.trim();
 save();refresh();alert('تم حفظ التعديل ونشره في المستودع');
}
function deletePost(sec,i){
 var p=data[sec][i];if(!p||!canManage(p))return;
 if(!confirm('حذف هذا المنشور؟'))return;
 data[sec].splice(i,1);
 save();refresh();alert('تم الحذف من المكتبة والمستودع');
}
function likePost(sec,i){
 var p=data[sec][i];if(!p)return;
 p.likes=(p.likes||0)+1;
 save();refresh();
}
function addComment(sec,i){
 var p=data[sec][i];if(!p)return;
 var name=user?user.name:prompt('اسمك:');if(!name)return;
 var text=prompt('تعليقك:');if(!text)return;
 if(!p.comments)p.comments=[];
 p.comments.push({name:name,text:text,date:new Date().toISOString().slice(0,10)});
 save();refresh();
}
function renderList(sec){
 var el=document.getElementById(sec+'List');if(!el)return;
 var list=data[sec]||[];
 if(!list.length){el.innerHTML='<p class="waiting">لا توجد منشورات بعد في هذه النافذة</p>';return;}
 el.innerHTML=list.map(function(p,i){
  var comments=(p.comments||[]).map(function(c){
   return '<div class="comment"><b>'+c.name+'</b> <span class="meta">'+(c.date||'')+'</span><br>'+c.text+'</div>';
  }).join('');
  var manage=canManage(p)
   ?'<button class="btn" onclick="editPost(\''+sec+'\','+i+')">✏️ تعديل</button> <button class="btn" onclick="deletePost(\''+sec+'\','+i+')">🗑️ حذف</button>'
   :'';
  return '<div class="card post">'
   +'<h3>'+p.title+'</h3>'
   +'<div class="meta">'+(p.date||'')+(p.duration?' | ⏱ '+p.duration:'')+' | ✍️ '+(p.author||'المحرر')+'</div>'
   +(p.img&&mediaKind(p.url)!=='image'?'<img src="'+p.img+'">':'')
   +playerHtml(sec,i,p)
   +(p.text?'<p>'+p.text.replace(/\n/g,'<br>')+'</p>':'')
   +'<div class="postActions"><button class="btn" onclick="likePost(\''+sec+'\','+i+')">❤️ إعجاب ('+(p.likes||0)+')</button> '
   +'<button class="btn" onclick="addComment(\''+sec+'\','+i+')">💬 تعليق ('+((p.comments||[]).length)+')</button> '+manage+'</div>'
   +comments
   +'</div>';
 }).join('');
}

/* ---------- بريد المكتبة ---------- */
function sendMail(){
 var type=v('mType'),name=v('mName'),text=v('mText');
 if(!text)return alert('اكتب نص الرسالة');
 mails.unshift({type:type,name:name||'زائر',text:text,date:new Date().toISOString().slice(0,10)});
 save();renderMail();
 var t=document.getElementById('mText');if(t)t.value='';
 alert('تم إرسال رسالتك إلى بريد المكتبة');
}
function deleteMail(i){
 if(!isEditor())return;
 if(!confirm('حذف هذه الرسالة؟'))return;
 mails.splice(i,1);save();renderMail();
}
function renderMail(){
 var el=document.getElementById('mList');if(!el)return;
 if(!mails.length){el.innerHTML='<p class="waiting">لا توجد رسائل بعد</p>';return;}
 el.innerHTML=mails.map(function(m,i){
  return '<div class="card"><b>'+(m.name||'زائر')+'</b> <span class="meta">'+(m.date||'')+'</span>'
   +'<p>'+(m.text||'')+'</p>'
   +(isEditor()?'<button class="btn" onclick="deleteMail('+i+')">🗑️ حذف</button>':'')
   +'</div>';
 }).join('');
}

/* ---------- التحديث العام ---------- */
function refresh(){
 sections.forEach(function(s){
  var form=document.getElementById(s[0]+'Form');
  if(form)form.classList.toggle('hidden',!canPost());
  renderList(s[0]);
 });
 renderMail();
 var ub=document.getElementById('userBar');
 if(ub)ub.textContent=user?('مرحباً '+user.name+(isBannedFromPosting()?' (موقوف عن النشر)':'')):'أنت تتصفح كزائر';
}

/* ============================================================
   المزامنة الفورية مع المستودع: نشر ونوافذ وإعدادات
   ============================================================ */
var GH_OWNER='leadingyemenischools',GH_REPO='Alhamzi-library',GH_BRANCH='main';
var API='https://api.github.com/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/';
var suppressSync=false;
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
  throw new Error('GitHub '+put.status+(err.message?': '+err.message:''));
 }
 return true;
}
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
 if(!canPost())return;
 clearTimeout(postsTimer);
 postsTimer=setTimeout(syncPostsNow,1200);
}
window.syncPostsToRepo=syncPostsNow;
var _save=save;
save=function(){
 _save();
 schedulePostsSync();
};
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
   rebuildSections();
   buildCustomSections();renderNav();renderSectionControls();refresh();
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

/* ============================================================
   نافذة تثبيت التطبيق للزوار: أندرويد وآيفون
   ============================================================ */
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
    :'<button class="btn" id="installNowBtn" style="font-size:18px;padding:14px 26px" onclick="installApp()">📲 تثبيت التطبيق الآن</button>')
  +'<div style="margin-top:14px">'+steps+'</div>'
  +'</div>';
 container.appendChild(sec);
}

/* أزرار نشر وحفظ يدوية في الإعدادات */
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
}

/* ---------- التشغيل ---------- */
save();
setTheme(localStorage.getItem('theme')||'green');
buildCustomSections();
buildInstallWindow();
renderNav();
renderSectionControls();
applyName();
applyPhoto();
refresh();
showSection('home');
addManualButtons();
loadRemote();
