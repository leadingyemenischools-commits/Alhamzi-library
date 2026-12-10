(function(){
var KEY='libraryAdvancedV1';
var ADV=JSON.parse(localStorage.getItem(KEY)||'{}');
ADV.tags=ADV.tags||{};
ADV.readingMode=!!ADV.readingMode;
ADV.loginFails=ADV.loginFails||0;
ADV.lockUntil=ADV.lockUntil||0;
ADV.spamWords=ADV.spamWords||['رابط مشبوه','ربح سريع','اشترك الآن'];
function save(){localStorage.setItem(KEY,JSON.stringify(ADV));}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function cards(){return Array.prototype.slice.call(document.querySelectorAll('.card'));}
function keyOf(card){var h=card.querySelector('h3,h2,.cardTitle');return card.id||(h?h.textContent.trim():'');}
function titleOf(card){var h=card.querySelector('h3,h2,.cardTitle');return h?h.textContent.trim():keyOf(card);}
function textOf(card){return card.textContent||'';}
function applyReadingMode(){
 document.body.style.fontSize=ADV.readingMode?'19px':'';
 document.body.style.lineHeight=ADV.readingMode?'2':'';
 cards().forEach(function(c){c.style.lineHeight=ADV.readingMode?'2':'';});
}
function lazyImages(){document.querySelectorAll('img').forEach(function(img){img.loading='lazy';});}
function seo(){
 var title=document.title||'مكتبة الشهيد العميد عبد المجيد خالد هاشم الحمزي';
 var desc='مكتبة إلكترونية للأناشيد والفيديوهات والصوتيات والصور والمستندات والعبارات.';
 function meta(name,content,prop){var m=document.querySelector((prop?'meta[property="':'meta[name="')+name+'"]');if(!m){m=document.createElement('meta');m.setAttribute(prop?'property':'name',name);document.head.appendChild(m);}m.setAttribute('content',content);}
 meta('description',desc);meta('og:title',title,true);meta('og:description',desc,true);meta('og:type','website',true);
}
function speak(text){
 if(!('speechSynthesis' in window)){alert('القراءة الصوتية غير مدعومة في هذا المتصفح');return;}
 speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=0.9;speechSynthesis.speak(u);
}
function printCard(card){
 var w=window.open('','_blank');w.document.write('<html dir="rtl"><head><meta charset="utf-8"><title>'+esc(titleOf(card))+'</title><style>body{font-family:Tahoma;line-height:1.9;padding:24px}img,video{max-width:100%}</style></head><body>'+card.innerHTML+'</body></html>');w.document.close();w.focus();setTimeout(function(){w.print();},500);
}
function relatedFor(card){
 var key=keyOf(card);var myTags=ADV.tags[key]||[];
 return cards().filter(function(c){return c!==card;}).map(function(c){
  var t=ADV.tags[keyOf(c)]||[];var score=t.filter(function(x){return myTags.indexOf(x)>-1;}).length;
  if(!score){var words=titleOf(card).split(/\s+/);score=words.filter(function(w){return w.length>3&&titleOf(c).indexOf(w)>-1;}).length;}
  return {card:c,score:score};
 }).filter(function(x){return x.score>0;}).sort(function(a,b){return b.score-a.score;}).slice(0,3);
}
function enhanceCards(){
 cards().forEach(function(card){
  if(card.dataset.advDone)return;card.dataset.advDone='1';
  var key=keyOf(card);
  var tags=(ADV.tags[key]||[]).map(function(t){return '<span style="background:#eef2ff;border-radius:999px;padding:2px 8px;margin:2px;display:inline-block">#'+esc(t)+'</span>';}).join('');
  var rel=relatedFor(card).map(function(x){return '<button data-rel="'+esc(keyOf(x.card))+'">'+esc(titleOf(x.card))+'</button>';}).join(' ');
  var box=document.createElement('div');box.className='advTools';
  box.innerHTML='<div>'+tags+'</div><button data-adv="speak">قراءة صوتية</button> <button data-adv="print">طباعة / PDF</button> <button data-adv="publisher">صفحة الناشر</button>'+(rel?'<div><b>منشورات ذات صلة:</b> '+rel+'</div>':'');
  card.appendChild(box);
  box.querySelector('[data-adv="speak"]').onclick=function(){speak(textOf(card));};
  box.querySelector('[data-adv="print"]').onclick=function(){printCard(card);};
  box.querySelector('[data-adv="publisher"]').onclick=function(){publisherPage(card);};
  box.querySelectorAll('[data-rel]').forEach(function(b){b.onclick=function(){var target=cards().filter(function(c){return keyOf(c)===b.getAttribute('data-rel');})[0];if(target)target.scrollIntoView({behavior:'smooth',block:'center'});};});
 });
}
function publisherPage(card){
 var author=(card.querySelector('.author,.publisher,[data-author]')||{}).textContent||'ناشر المكتبة';
 var mine=cards().filter(function(c){return textOf(c).indexOf(author)>-1;});
 alert('صفحة الناشر: '+author+'\nعدد المنشورات الظاهرة: '+mine.length+'\n'+mine.map(titleOf).join('\n'));
}
function archiveFilter(){
 var month=(document.getElementById('advMonth')||{}).value||'';
 cards().forEach(function(card){if(!month){card.style.display='';return;}card.style.display=textOf(card).indexOf(month)>-1?'':'none';});
}
function spamCheck(text){return ADV.spamWords.some(function(w){return text.indexOf(w)>-1;});}
function protectLogin(){
 var now=Date.now();
 if(ADV.lockUntil>now){alert('تم إيقاف تسجيل الدخول مؤقتًا. حاول بعد '+Math.ceil((ADV.lockUntil-now)/60000)+' دقيقة');return false;}
 return true;
}
function watchLogin(){
 document.addEventListener('click',function(e){
  var t=e.target;if(!t||!/دخول|تسجيل/.test(t.textContent||''))return;
  if(!protectLogin()){e.preventDefault();e.stopPropagation();return;}
  setTimeout(function(){
   var logged=false;try{logged=!!user;}catch(err){}
   if(!logged){ADV.loginFails++;if(ADV.loginFails>=5){ADV.lockUntil=Date.now()+5*60000;ADV.loginFails=0;alert('تم إيقاف الدخول 5 دقائق بسبب محاولات خاطئة');}save();}
   else{ADV.loginFails=0;save();}
  },600);
 },true);
}
function installPrompt(){
 var deferred=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var b=document.getElementById('advInstall');if(b)b.style.display='block';});
 var b=document.createElement('button');b.id='advInstall';b.textContent='تثبيت تطبيق المكتبة';b.style.cssText='display:none;position:fixed;bottom:64px;left:14px;z-index:999;padding:10px 14px;border-radius:999px;border:0;background:#065f46;color:#fff;font-weight:bold';
 b.onclick=function(){if(deferred){deferred.prompt();deferred=null;b.style.display='none';}};
 document.body.appendChild(b);
}
function buildUI(){
 var panel=document.getElementById('settingsPanel');if(!panel||document.getElementById('advBox'))return;
 var box=document.createElement('div');box.id='advBox';box.className='settingsBox';
 box.innerHTML='<h3>إعدادات متقدمة إضافية</h3>'
 +'<label><input type="checkbox" id="advReading"'+(ADV.readingMode?' checked':'')+'> وضع القراءة المريح</label>'
 +'<h4>الوسوم</h4><select id="advPostSelect"></select><input id="advTagsInput" placeholder="وسوم مفصولة بفواصل: أناشيد, وطنية"><button id="advSaveTags">حفظ الوسوم</button>'
 +'<h4>الأرشيف</h4><input id="advMonth" placeholder="مثال: 2026-12 أو ديسمبر"><button id="advArchive">تصفية الأرشيف</button><button id="advArchiveReset">عرض الكل</button>'
 +'<h4>فلتر الكلمات المزعجة</h4><textarea id="advSpam">'+esc(ADV.spamWords.join('\n'))+'</textarea><button id="advSaveSpam">حفظ الفلتر</button>'
 +'<h4>أدوات سريعة</h4><button id="advRefresh">تحديث أدوات المنشورات</button><button id="advStopSpeak">إيقاف القراءة الصوتية</button>';
 panel.appendChild(box);
 var sel=document.getElementById('advPostSelect');
 function fillPosts(){sel.innerHTML=cards().map(function(c){return '<option value="'+esc(keyOf(c))+'">'+esc(titleOf(c))+'</option>';}).join('');}
 fillPosts();
 document.getElementById('advReading').onchange=function(){ADV.readingMode=this.checked;save();applyReadingMode();};
 document.getElementById('advSaveTags').onclick=function(){var key=sel.value;ADV.tags[key]=document.getElementById('advTagsInput').value.split(',').map(function(x){return x.trim();}).filter(Boolean);save();cards().forEach(function(c){delete c.dataset.advDone;var old=c.querySelector('.advTools');if(old)old.remove();});enhanceCards();alert('تم حفظ الوسوم');};
 document.getElementById('advArchive').onclick=archiveFilter;
 document.getElementById('advArchiveReset').onclick=function(){document.getElementById('advMonth').value='';archiveFilter();};
 document.getElementById('advSaveSpam').onclick=function(){ADV.spamWords=document.getElementById('advSpam').value.split('\n').map(function(x){return x.trim();}).filter(Boolean);save();alert('تم حفظ فلتر الكلمات');};
 document.getElementById('advRefresh').onclick=function(){fillPosts();enhanceCards();lazyImages();};
 document.getElementById('advStopSpeak').onclick=function(){if('speechSynthesis' in window)speechSynthesis.cancel();};
}
document.addEventListener('DOMContentLoaded',function(){seo();lazyImages();applyReadingMode();buildUI();watchLogin();installPrompt();setTimeout(function(){enhanceCards();lazyImages();},900);});
window.LibraryAdvanced={spamCheck:spamCheck,speak:speak};
})();
