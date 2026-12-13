(function(){
/* إصلاح خطأ الترويسات العربية في fetch */
(function(){
  var origFetch = window.fetch;
  function fixValue(v){
    v = String(v == null ? '' : v);
    return /[^\x00-\xFF]/.test(v) ? encodeURIComponent(v) : v;
  }
  function fixHeaders(h){
    if(!h) return h;
    if(h instanceof Headers){
      var nh = new Headers();
      h.forEach(function(v,k){ nh.set(k, fixValue(v)); });
      return nh;
    }
    if(Array.isArray(h)){
      return h.map(function(pair){ return [pair[0], fixValue(pair[1])]; });
    }
    if(typeof h === 'object'){
      var o = {};
      Object.keys(h).forEach(function(k){ o[k] = fixValue(h[k]); });
      return o;
    }
    return h;
  }
  window.fetch = function(input, init){
    if(init && init.headers) init.headers = fixHeaders(init.headers);
    return origFetch.apply(this, arguments);
  };
})();

/* === إصلاح المالك والفرع === */
window.GH_OWNER = 'leadingyemenischools-commits';
window.GH_REPO = 'Alhamzi-library';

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

/* ============================================================
   إضافات: البحث الذكي + القراءة الصوتية + الأوامر الصوتية
   ============================================================ */
function foldAr(s){
  return String(s||'')
    .replace(/[أإآٱ]/g,'ا')
    .replace(/ة/g,'ه')
    .replace(/ى/g,'ي')
    .replace(/[ًٌٍَُِّْـ]/g,'')
    .replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g,' ')
    .replace(/\s+/g,' ')
    .trim()
    .toLowerCase();
}
function aiSearch(q){
  var query = foldAr(q);
  var all = cards();
  var info = document.getElementById('aiSearchInfo');
  if(!query){
    all.forEach(function(c){ c.style.display=''; });
    if(info) info.textContent = 'يتم عرض كل المنشورات';
    return;
  }
  var synonyms = {
    'دعاء':['دعاء','مناجاه','ابتهال','تضرع'],
    'نشيد':['نشيد','انشوده','اغنيه','استراحه'],
    'قصه':['قصه','حكايه','روايه'],
    'كتاب':['كتاب','مؤلف','مكتبه'],
    'فرج':['فرج','هم','كرب','ضيق','حزن'],
    'وطن':['وطن','وطنيه','يمن','حميري']
  };
  var words = query.split(' ').filter(Boolean);
  var found = 0;
  all.forEach(function(c){
    var hay = foldAr(textOf(c));
    var score = 0;
    if(hay.indexOf(query) > -1) score += 100;
    words.forEach(function(w){
      if(w.length > 1 && hay.indexOf(w) > -1) score += 20;
    });
    Object.keys(synonyms).forEach(function(key){
      if(query.indexOf(key) > -1){
        synonyms[key].forEach(function(syn){
          if(hay.indexOf(syn) > -1) score += 15;
        });
      }
    });
    if(score > 0){ c.style.display=''; found++; }
    else c.style.display='none';
  });
  if(info) info.textContent = found ? ('تم العثور على ' + found + ' نتيجة') : 'لم أجد نتيجة مطابقة، جرّب كلمة أخرى';
}
function aiReadCurrent(){
  var visible = cards().filter(function(c){ return c.style.display !== 'none' && c.offsetParent !== null; });
  if(!visible.length){ alert('لا يوجد منشور ظاهر للقراءة'); return; }
  speak(textOf(visible[0]).slice(0, 4000));
}
function aiStopReading(){
  if('speechSynthesis' in window) speechSynthesis.cancel();
}
function aiVoiceCommand(raw){
  var cmd = foldAr(raw);
  if(cmd.indexOf('اوقف') > -1 || cmd.indexOf('توقف') > -1 || cmd.indexOf('اسكت') > -1){
    aiStopReading(); return;
  }
  if(cmd.indexOf('اقرا') > -1 || cmd.indexOf('استمع') > -1){
    aiReadCurrent(); return;
  }
  if(cmd.indexOf('اعرض الكل') > -1 || cmd.indexOf('عرض الكل') > -1){
    var input = document.getElementById('aiSearchInput');
    if(input) input.value = '';
    aiSearch(''); return;
  }
  if(cmd.indexOf('بحث') > -1 || cmd.indexOf('ابحث') > -1){
    var q = raw.replace(/.*عن\s*/,'').trim();
    var input2 = document.getElementById('aiSearchInput');
    if(input2) input2.value = q;
    aiSearch(q); return;
  }
  var target = raw.replace(/^(افتح|اعرض|اذهب|انتقل).*/,'').trim();
  if(!target) target = raw;
  var match = cards().filter(function(c){
    return foldAr(textOf(c)).indexOf(foldAr(target)) > -1;
  })[0];
  if(match){
    match.style.display = '';
    match.scrollIntoView({behavior:'smooth', block:'center'});
  }
}
function aiStartVoice(){
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ alert('الأوامر الصوتية غير مدعومة في هذا المتصفح، جرّب متصفح كروم'); return; }
  var rec = new SR();
  rec.lang = 'ar-SA';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = function(e){ aiVoiceCommand(e.results[0][0].transcript); };
  rec.onerror = function(){ alert('تعذر سماعك، حاول مرة أخرى'); };
  try{
    rec.start();
    var info = document.getElementById('aiSearchInfo');
    if(info) info.textContent = 'أتكلم... قل أمرك الآن 🎤';
  }catch(e){ alert('الميكروفون مشغول الآن'); }
}
function buildAISearch(){
  if(document.getElementById('aiSearchWrap')) return;
  var style = document.createElement('style');
  style.textContent = '#aiSearchWrap{margin:12px;padding:12px;background:#fff;border:2px solid #065f46;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.12)}'
    + '#aiSearchWrap input{width:100%;padding:11px;border:1px solid #ccc;border-radius:10px;font-size:16px;box-sizing:border-box}'
    + '#aiSearchWrap .aiRow{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}'
    + '#aiSearchWrap button{flex:1;border:0;border-radius:10px;padding:11px 8px;font-size:15px;font-weight:bold;cursor:pointer;background:#065f46;color:#fff}'
    + '#aiSearchWrap button:nth-child(2){background:#b45309}'
    + '#aiSearchWrap button:nth-child(3){background:#7f1d1d}';
  document.head.appendChild(style);
  var wrap = document.createElement('div');
  wrap.id = 'aiSearchWrap';
  wrap.innerHTML = '<div style="font-weight:bold;font-size:17px;margin-bottom:6px">🔍 البحث الذكي في المكتبة</div>'
    + '<input id="aiSearchInput" type="search" placeholder="اكتب كلمة أو معنى... مثال: دعاء للفرج">'
    + '<div class="aiRow">'
    + '<button id="aiSearchBtn">🔍 بحث</button>'
    + '<button id="aiVoiceBtn">🎤 أمر صوتي</button>'
    + '<button id="aiReadBtn">🔊 استمع</button>'
    + '<button id="aiStopBtn">⏹ إيقاف</button>'
    + '</div>'
    + '<div id="aiSearchInfo" style="margin-top:8px;font-size:14px;color:#333"></div>';
  var anchor = document.querySelector('main') || document.body.firstChild;
  anchor.parentNode.insertBefore(wrap, anchor);
  var input = document.getElementById('aiSearchInput');
  var timer = null;
  input.addEventListener('input', function(){
    clearTimeout(timer);
    timer = setTimeout(function(){ aiSearch(input.value); }, 250);
  });
  document.getElementById('aiSearchBtn').onclick = function(){ aiSearch(input.value); };
  document.getElementById('aiVoiceBtn').onclick = aiStartVoice;
  document.getElementById('aiReadBtn').onclick = aiReadCurrent;
  document.getElementById('aiStopBtn').onclick = aiStopReading;
}
document.addEventListener('DOMContentLoaded', buildAISearch);

/* ============================================================
   الإصلاح النهائي للحفظ في المستودع - مع إصلاح 404
   ============================================================ */
function isValidToken(t){
  t = String(t||'').trim();
  return t.indexOf('ghp_') === 0 || t.indexOf('github_pat_') === 0;
}
function getGithubToken(){
  var keys = ['gh_token','githubToken','github_token','token','GH_TOKEN','ghToken'];
  for(var i=0;i<keys.length;i++){
    var t = String(localStorage.getItem(keys[i]) || '').trim();
    if(isValidToken(t)) return t;
  }
  return '';
}
function saveTokenEverywhere(t){
  t = String(t||'').trim();
  if(!isValidToken(t)) return false;
  ['gh_token','githubToken','github_token','token'].forEach(function(k){
    try{ localStorage.setItem(k, t); }catch(e){}
  });
  return true;
}
function downloadBackup(filename, content){
  try{
    var blob = new Blob([content], {type:'application/json;charset=utf-8'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }catch(e){}
}
async function getDefaultBranch(owner, repo, headers){
  try{
    var r = await fetch('https://api.github.com/repos/' + owner + '/' + repo, { headers: headers });
    if(r.ok){
      var j = await r.json();
      if(j.default_branch) return j.default_branch;
    }
  }catch(e){}
  return 'main';
}
async function saveToGithubFixed(filename, content, message){
  filename = String(filename || 'posts.json');
  content = String(content == null ? '' : content);
  try{ localStorage.setItem('local_' + filename, content); }catch(e){}
  var token = getGithubToken();
  if(!token){
    return { ok:true, where:'local', note:'تم الحفظ محليًا لأنه لا يوجد توكن' };
  }
  var owner = 'leadingyemenischools-commits';
  var repo = 'Alhamzi-library';
  var safePath = filename.split('/').map(function(p){ return encodeURIComponent(p); }).join('/');
  var url = 'https://api.github.com/repos/' + owner + '/' + repo + '/contents/' + safePath;
  var headers = {
    'Authorization': 'Bearer ' + token,
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
  var bytes = new TextEncoder().encode(content);
  var binary = '';
  bytes.forEach(function(b){ binary += String.fromCharCode(b); });
  var b64 = btoa(binary);
  var branch = await getDefaultBranch(owner, repo, headers);
  var branchesToTry = [branch, 'main', 'master'].filter(function(v,i,a){ return a.indexOf(v) === i; });
  var lastError = '';
  for(var bIdx=0; bIdx<branchesToTry.length; bIdx++){
    var curBranch = branchesToTry[bIdx];
    var sha;
    try{
      var getRes = await fetch(url + '?ref=' + encodeURIComponent(curBranch), { headers: headers });
      if(getRes.ok){
        var getJson = await getRes.json();
        sha = getJson.sha;
      }
    }catch(e){}
    var body = {
      message: message || 'تحديث المكتبة',
      content: b64,
      branch: curBranch
    };
    if(sha) body.sha = sha;
    try{
      var res = await fetch(url, {
        method: 'PUT',
        headers: headers,
        body: JSON.stringify(body)
      });
      if(res.ok) return await res.json();
      var errText = '';
      try{ errText = await res.text(); }catch(e){}
      lastError = errText;
      if(res.status === 409) continue;
      if(res.status === 404 && bIdx < branchesToTry.length - 1) continue;
      var reason = 'خطأ ' + res.status;
      if(res.status === 401) reason = 'التوكن خاطئ أو منتهي (401) - أعد إنشاء التوكن';
      if(res.status === 403) reason = 'التوكن بدون صلاحية الكتابة (403) - تأكد من تفعيل repo';
      if(res.status === 404) reason = 'لم يجد GitHub المستودع (404) - تأكد أن حسابك مصرح له لمنظمة leadingyemenischools-commits من صفحة التوكن في GitHub، وأن المالك هو leadingyemenischools-commits وليس Alhamzi';
      if(res.status === 409) reason = 'تعارض في النسخة (409) - حاول النشر مرة أخرى';
      if(res.status === 422) reason = 'بيانات غير صالحة (422)';
      downloadBackup('backup-' + filename, content);
      throw new Error(reason + ' | تم حفظ نسخة احتياطية. التفاصيل: ' + errText.slice(0,300));
    }catch(e){
      if(String(e.message||'').indexOf('409') > -1 && bIdx < branchesToTry.length - 1) continue;
      if(bIdx < branchesToTry.length - 1 && String(e.message||'').indexOf('404') > -1) continue;
      downloadBackup('backup-' + filename, content);
      throw e;
    }
  }
  downloadBackup('backup-' + filename, content);
  throw new Error('تعذر النشر بعد تجربة كل الفروع: ' + lastError.slice(0,300));
}
window.saveToGithub = saveToGithubFixed;
window.saveWithFallback = saveToGithubFixed;
window.getGithubToken = getGithubToken;
window.saveTokenEverywhere = saveTokenEverywhere;

/* ============================================================
   صندوق النشر + حقل التوكن للجوال بدون Console وبدون دخول المستودع
   ============================================================ */
function buildPublishBox(){
  if(document.getElementById('publishBox')) return;
  var panel = document.getElementById('settingsPanel');
  if(!panel) return;
  var box = document.createElement('div');
  box.id = 'publishBox';
  box.className = 'settingsBox';
  box.innerHTML = '<h3>نشر مباشر بدون دخول المستودع</h3>'
    + '<div style="font-size:13px;color:#555">المستودع: leadingyemenischools-commits / Alhamzi-library</div>'
    + '<label>التوكن (يُدخل مرة واحدة فقط)</label><input id="pubToken" type="password" placeholder="الصق التوكن هنا ghp_... أو github_pat_...">'
    + '<button id="pubSaveToken">حفظ التوكن في هاتفي</button>'
    + '<label>اسم الملف</label><input id="pubFile" value="posts.json">'
    + '<label>المحتوى</label><textarea id="pubContent" rows="6" placeholder="الصق هنا محتوى المنشور"></textarea>'
    + '<button id="pubBtn">نشر الآن</button>'
    + '<div id="pubMsg" style="margin-top:8px"></div>';
  panel.appendChild(box);
  var tokenInput = document.getElementById('pubToken');
  var existing = getGithubToken();
  if(existing) tokenInput.value = existing;
  document.getElementById('pubSaveToken').onclick = function(){
    var t = tokenInput.value.trim();
    if(!isValidToken(t)){ alert('التوكن غير صحيح، يجب أن يبدأ بـ ghp_ أو github_pat_'); return; }
    saveTokenEverywhere(t);
    alert('تم حفظ التوكن في هاتفك، لن تحتاج إدخاله مرة أخرى');
  };
  document.getElementById('pubBtn').onclick = async function(){
    var msg = document.getElementById('pubMsg');
    var file = document.getElementById('pubFile').value.trim() || 'posts.json';
    var content = document.getElementById('pubContent').value;
    if(!content){ msg.textContent = 'اكتب المحتوى أولًا'; return; }
    msg.textContent = 'جارٍ النشر...';
    try{
      await window.saveToGithub(file, content, 'نشر من داخل المكتبة');
      msg.textContent = 'تم النشر بنجاح، سيظهر للزوار بعد دقيقة';
    }catch(e){
      msg.textContent = 'تعذر النشر: ' + e.message;
    }
  };
}
document.addEventListener('DOMContentLoaded', buildPublishBox);

window.LibraryAdvanced={spamCheck:spamCheck,speak:speak,applyFonts:applyFonts,saveToGithub:saveToGithubFixed,getGithubToken:getGithubToken};
})();
