(function(){
var KEY='editorSettingsV1';
var ES=JSON.parse(localStorage.getItem(KEY)||'{}');
ES.libraryName=ES.libraryName||'مكتبة الشهيد العميد عبد المجيد خالد هاشم الحمزي';
ES.libraryFont=ES.libraryFont||'Aref Ruqaa';
ES.editorPhoto=ES.editorPhoto||'';
ES.logoData=ES.logoData||'';
ES.requests=ES.requests||[];
ES.activity=ES.activity||{};
function saveES(){localStorage.setItem(KEY,JSON.stringify(ES));}
var fonts=['Aref Ruqaa','Amiri','Cairo','Tajawal','Scheherazade New','Reem Kufi','Lateef','Noto Naskh Arabic','Harmattan','Almarai'];
var link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Amiri:wght@400;700&family=Cairo:wght@400;700;900&family=Tajawal:wght@400;700;900&family=Scheherazade+New:wght@400;700&family=Reem+Kufi:wght@400;700&family=Lateef:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Harmattan:wght@400;700&family=Almarai:wght@400;700;800&display=swap';document.head.appendChild(link);
function applyBranding(){
 document.querySelectorAll('.logoText,.libraryName,.siteTitle').forEach(function(el){el.textContent=ES.libraryName;el.style.fontFamily="'"+ES.libraryFont+"',serif";});
 document.querySelectorAll('.logoImg,.libraryLogo').forEach(function(el){if(ES.logoData){el.src=ES.logoData;el.style.display='block';}});
 document.querySelectorAll('.editorAvatar,.editorPhoto').forEach(function(el){if(ES.editorPhoto){el.src=ES.editorPhoto;el.style.display='block';}});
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
function isEditor(){try{return user&&user.role==='editor';}catch(e){return false;}}
function buildUI(){
 var panel=document.getElementById('settingsPanel');if(!panel||document.getElementById('editorSettingsExtra'))return;
 var box=document.createElement('div');box.id='editorSettingsExtra';box.className='settingsBox';
 var fontOptions=fonts.map(function(f){return '<option value="'+f+'"'+(f===ES.libraryFont?' selected':'')+'>'+f+'</option>';}).join('');
 var activityRows=sectionList().map(function(id){var a=ES.activity[id]||{};return '<div class="setRow"><b>'+id+'</b><label><input type="checkbox" data-act="show" data-sec="'+id+'"'+(a.show!==false?' checked':'')+'> إظهار</label><label><input type="checkbox" data-act="comments" data-sec="'+id+'"'+(a.comments!==false?' checked':'')+'> تعليقات</label><label><input type="checkbox" data-act="likes" data-sec="'+id+'"'+(a.likes!==false?' checked':'')+'> إعجاب</label><label><input type="checkbox" data-act="download" data-sec="'+id+'"'+(a.download!==false?' checked':'')+'> تحميل</label></div>';}).join('');
 box.innerHTML='<h3>إعدادات المحرر المتقدمة</h3>'
 +'<label>اسم المكتبة</label><input id="esName" value="'+ES.libraryName+'">'
 +'<label>خط اسم المكتبة</label><select id="esFont">'+fontOptions+'</select>'
 +'<button id="esSaveName">حفظ الاسم والخط</button>'
 +'<label>صورة المحرر</label><input type="file" id="esEditorPhoto" accept="image/*">'
 +'<label>شعار المكتبة</label><input type="file" id="esLogo" accept="image/*">'
 +'<button id="esRemoveLogo">إزالة الشعار</button>'
 +'<h4>ضبط نشاط النوافذ</h4>'+activityRows
 +'<h4>طلبات انضمام الناشرين</h4><div id="esRequests"></div>'
 +'<h4>تصدير / استيراد الإعدادات</h4><button id="esExport">نسخ كود الإعدادات</button><textarea id="esImport" placeholder="الصق كود الإعدادات هنا"></textarea><button id="esImportBtn">استيراد الإعدادات</button>';
 panel.appendChild(box);
 document.getElementById('esSaveName').onclick=function(){ES.libraryName=document.getElementById('esName').value.trim()||ES.libraryName;ES.libraryFont=document.getElementById('esFont').value;saveES();applyBranding();alert('تم حفظ اسم المكتبة وخطها');};
 document.getElementById('esEditorPhoto').onchange=function(){readFile(this,function(data){ES.editorPhoto=data;saveES();applyBranding();alert('تم تغيير صورة المحرر');});};
 document.getElementById('esLogo').onchange=function(){readFile(this,function(data){ES.logoData=data;saveES();applyBranding();alert('تم تغيير شعار المكتبة');});};
 document.getElementById('esRemoveLogo').onclick=function(){ES.logoData='';saveES();applyBranding();alert('تمت إزالة الشعار');};
 box.querySelectorAll('[data-act]').forEach(function(ch){ch.onchange=function(){var sec=ch.getAttribute('data-sec');var act=ch.getAttribute('data-act');ES.activity[sec]=ES.activity[sec]||{};ES.activity[sec][act]=ch.checked;saveES();applyActivity();};});
 document.getElementById('esExport').onclick=function(){navigator.clipboard.writeText(JSON.stringify(ES,null,2));alert('تم نسخ كود الإعدادات');};
 document.getElementById('esImportBtn').onclick=function(){try{ES=JSON.parse(document.getElementById('esImport').value);saveES();applyBranding();buildUI();alert('تم استيراد الإعدادات');}catch(e){alert('الكود غير صحيح');}};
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
document.addEventListener('DOMContentLoaded',function(){applyBranding();buildUI();buildJoinButton();});
window.applyEditorSettings=applyBranding;
})();
