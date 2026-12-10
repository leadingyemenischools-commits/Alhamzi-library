(function(){
var KEY='libraryAdvancedV2';
var ADV=JSON.parse(localStorage.getItem(KEY)||'{}');
ADV.tags=ADV.tags||{};
ADV.readingMode=!!ADV.readingMode;
ADV.loginFails=ADV.loginFails||0;
ADV.lockUntil=ADV.lockUntil||0;
ADV.spamWords=ADV.spamWords||['رابط مشبوه','ربح سريع','اشترك الآن'];
ADV.libraryFont=ADV.libraryFont||'Aref Ruqaa';
ADV.headingsFont=ADV.headingsFont||'Aref Ruqaa';
ADV.libraryFontSize=ADV.libraryFontSize||31;
ADV.headingsFontSize=ADV.headingsFontSize||22;
ADV.libraryFontWeight=ADV.libraryFontWeight||700;
ADV.headingsFontWeight=ADV.headingsFontWeight||700;
function save(){localStorage.setItem(KEY,JSON.stringify(ADV));}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function cards(){return Array.prototype.slice.call(document.querySelectorAll('.card'));}
function keyOf(card){var h=card.querySelector('h3,h2,.cardTitle');return card.id||(h?h.textContent.trim():'');}
function titleOf(card){var h=card.querySelector('h3,h2,.cardTitle');return h?h.textContent.trim():keyOf(card);}
function textOf(card){return card.textContent||'';}
var fonts=['Aref Ruqaa','Amiri','Cairo','Tajawal','Scheherazade New','Reem Kufi','Lateef','Noto Naskh Arabic','Harmattan','Almarai','El Messiri','Changa','Lemonada','Mirza','Gulzar'];
function loadFonts(){
 if(document.getElementById('advFontsLink'))return;
 var link=document.createElement('link');link.id='advFontsLink';link.rel='stylesheet';
 link.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Amiri:wght@400;700&family=Cairo:wght@400;700;900&family=Tajawal:wght@400;700;900&family=Scheherazade+New:wght@400;700&family=Reem+Kufi:wght@400;700&family=Lateef:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Harmattan:wght@400;700&family=Almarai:wght@400;700;800&family=El+Messiri:wght@400;700&family=Changa:wght@400;700;800&family=Lemonada:wght@400;700&family=Mirza:wght@400;700&family=Gulzar:wght@400;700&display=swap';
 document.head.appendChild(link);
}
function setFont(el,font,size,weight){
 el.style.setProperty('font-family',"'"+font+"',serif",'important');
 if(size)el.style.setProperty('font-size',size+'px','important');
 if(weight)el.style.setProperty('font-weight',weight,'important');
 el.style.setProperty('line-height','1.8','important');
}
function applyFonts(){
 loadFonts();
 document.querySelectorAll('.logoText,.libraryName,.siteTitle,#libTitle,#libTitleBig,header h1,.hero h2').forEach(function(el){
  setFont(el,ADV.libraryFont,ADV.libraryFontSize,ADV.libraryFontWeight);
 });
 document.querySelectorAll('section h2,.card h3,.cardTitle,.formTitle,.welcome-title,#panelTitle,#settingsPanel h3,#settingsPanel h4,.hero .slogan').forEach(function(el){
  if(el.id==='libTitleBig')return;
  setFont(el,ADV.headingsFont,ADV.headingsFontSize,ADV.headingsFontWeight);
 });
}
function loadRemoteFonts(){
 fetch('settings.json?ts='+Date.now()).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(s){
  var changed=false;
  if(s.libraryFont){ADV.libraryFont=s.libraryFont;changed=true;}
  if(s.headingsFont){ADV.headingsFont=s.headingsFont;changed=true;}
  if(s.libraryFontSize){ADV.libraryFontSize=s.libraryFontSize;changed=true;}
  if(s.headingsFontSize){ADV.headingsFontSize=s.headingsFontSize;changed=true;}
  if(changed){save();applyFonts();fillFontUI();}
 }).catch(function(){});
}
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
 applyFonts();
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
function fontOptions(selected){return fonts.map(function(f){return '<option value="'+f+'"'+(f===selected?' selected':'')+'>'+f+'</option>';}).join('');}
function fillFontUI(){
 var lf=document.getElementById('advLibraryFont');if(lf)lf.value=ADV.libraryFont;
 var hf=document.getElementById('advHeadingsFont');if(hf)hf.value=ADV.headingsFont;
 var ls=document.getElementById('advLibrarySize');if(ls)ls.value=ADV.libraryFontSize;
 var hs=document.getElementById('advHeadingsSize');if(hs)hs.value=ADV.headingsFontSize;
 var lw=document.getElementById('advLibraryWeight');if(lw)lw.value=ADV.libraryFontWeight;
 var hw=document.getElementById('advHeadingsWeight');if(hw)hw.value=ADV.headingsFontWeight;
 var lp=document.getElementById('advLibraryPreview');if(lp)setFont(lp,ADV.libraryFont,ADV.libraryFontSize,ADV.libraryFontWeight);
 var hp=document.getElementById('advHeadingsPreview');if(hp)setFont(hp,ADV.headingsFont,ADV.headingsFontSize,ADV.headingsFontWeight);
}
function buildUI(){
 var panel=document.getElementById('settingsPanel');if(!panel||document.getElementById('advBox'))return;
 var box=document.createElement('div');box.id='advBox';box.className='settingsBox';
 box.innerHTML='<h3>إعدادات متقدمة إضافية</h3>'
 +'<h4>خط اسم المكتبة والعناوين</h4>'
 +'<label>خط اسم المكتبة</label><select id="advLibraryFont">'+fontOptions(ADV.libraryFont)+'</select>'
 +'<label>حجم خط اسم المكتبة</label><input type="number" id="advLibrarySize" min="18" max="60" value="'+ADV.libraryFontSize+'">'
 +'<label>سماكة خط اسم المكتبة</label><select id="advLibraryWeight"><option value="400">عادي</option><option value="700">عريض</option><option value="900">عريض جدًا</option></select>'
 +'<div id="advLibraryPreview" style="text-align:center;padding:8px">مكتبة الحمزي الإلكترونية</div>'
 +'<label>خط العناوين البارزة والعريضة</label><select id="advHeadingsFont">'+fontOptions(ADV.headingsFont)+'</select>'
 +'<label>حجم خط العناوين</label><input type="number" id="advHeadingsSize" min="14" max="42" value="'+ADV.headingsFontSize+'">'
 +'<label>سماكة خط العناوين</label><select id="advHeadingsWeight"><option value="400">عادي</option><option value="700">عريض</option><option value="900">عريض جدًا</option></select>'
 +'<div id="advHeadingsPreview" style="text-align:center;padding:8px">عنوان منشور بارز</div>'
 +'<button id="advSaveFonts">حفظ خطوط المكتبة</button>'
 +'<button id="advRuqaaFonts">استخدام خط الرقعة للاسم والعناوين</button>'
 +'<label><input type="checkbox" id="advReading"'+(ADV.readingMode?' checked':'')+'> وضع القراءة المريح</label>'
 +'<h4>الوسوم</h4><select id="advPostSelect"></select><input id="advTagsInput" placeholder="وسوم مفصولة بفواصل: أناشيد, وطنية"><button id="advSaveTags">حفظ الوسوم</button>'
 +'<h4>الأرشيف</h4><input id="advMonth" placeholder="مثال: 2026-12 أو ديسمبر"><button id="advArchive">تصفية الأرشيف</button><button id="advArchiveReset">عرض الكل</button>'
 +'<h4>فلتر الكلمات المزعجة</h4><textarea id="advSpam">'+esc(ADV.spamWords.join('\n'))+'</textarea><button id="advSaveSpam">حفظ الفلتر</button>'
 +'<h4>أدوات سريعة</h4><button id="advRefresh">تحديث أدوات المنشورات</button><button id="advStopSpeak">إيقاف القراءة الصوتية</button>';
 panel.appendChild(box);
 var sel=document.getElementById('advPostSelect');
 function fillPosts(){sel.innerHTML=cards().map(function(c){return '<option value="'+esc(keyOf(c))+'">'+esc(titleOf(c))+'</option>';}).join('');}
 fillPosts();fillFontUI();
 ['advLibraryFont','advHeadingsFont','advLibrarySize','advHeadingsSize','advLibraryWeight','advHeadingsWeight'].forEach(function(id){
  document.getElementById(id).onchange=function(){
   ADV.libraryFont=document.getElementById('advLibraryFont').value;
   ADV.headingsFont=document.getElementById('advHeadingsFont').value;
   ADV.libraryFontSize=+document.getElementById('advLibrarySize').value||31;
   ADV.headingsFontSize=+document.getElementById('advHeadingsSize').value||22;
   ADV.libraryFontWeight=+document.getElementById('advLibraryWeight').value||700;
   ADV.headingsFontWeight=+document.getElementById('advHeadingsWeight').value||700;
   fillFontUI();applyFonts();
  };
 });
 document.getElementById('advSaveFonts').onclick=function(){save();applyFonts();alert('تم حفظ خط اسم المكتبة وخط العناوين');};
 document.getElementById('advRuqaaFonts').onclick=function(){ADV.libraryFont='Aref Ruqaa';ADV.headingsFont='Aref Ruqaa';ADV.libraryFontWeight=700;ADV.headingsFontWeight=700;save();fillFontUI();applyFonts();alert('تم تطبيق خط الرقعة على اسم المكتبة والعناوين');};
 document.getElementById('advReading').onchange=function(){ADV.readingMode=this.checked;save();applyReadingMode();};
 document.getElementById('advSaveTags').onclick=function(){var key=sel.value;ADV.tags[key]=document.getElementById('advTagsInput').value.split(',').map(function(x){return x.trim();}).filter(Boolean);save();cards().forEach(function(c){delete c.dataset.advDone;var old=c.querySelector('.advTools');if(old)old.remove();});enhanceCards();alert('تم حفظ الوسوم');};
 document.getElementById('advArchive').onclick=archiveFilter;
 document.getElementById('advArchiveReset').onclick=function(){document.getElementById('advMonth').value='';archiveFilter();};
 document.getElementById('advSaveSpam').onclick=function(){ADV.spamWords=document.getElementById('advSpam').value.split('\n').map(function(x){return x.trim();}).filter(Boolean);save();alert('تم حفظ فلتر الكلمات');};
 document.getElementById('advRefresh').onclick=function(){fillPosts();enhanceCards();lazyImages();applyFonts();};
 document.getElementById('advStopSpeak').onclick=function(){if('speechSynthesis' in window)speechSynthesis.cancel();};
}
function observeChanges(){
 var timer=null;
 var obs=new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(function(){enhanceCards();applyFonts();lazyImages();},300);});
 obs.observe(document.body,{childList:true,subtree:true});
}
document.addEventListener('DOMContentLoaded',function(){
 loadFonts();seo();lazyImages();applyReadingMode();buildUI();watchLogin();installPrompt();loadRemoteFonts();
 applyFonts();
 setTimeout(function(){enhanceCards();applyFonts();lazyImages();},500);
 setTimeout(function(){enhanceCards();applyFonts();},1500);
 setTimeout(function(){enhanceCards();applyFonts();},3000);
 observeChanges();
});
window.LibraryAdvanced={spamCheck:spamCheck,speak:speak,applyFonts:applyFonts};
})();
