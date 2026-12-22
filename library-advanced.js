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
ADV.favs=ADV.favs||[];
ADV.theme=ADV.theme||'light';
ADV.bodyFontSize=ADV.bodyFontSize||17;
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
 applyThemeAndFont();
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
  var isFav = ADV.favs.indexOf(key)>-1;
  var tags=(ADV.tags[key]||[]).map(function(t){return '<span style="background:#eef2ff;border-radius:999px;padding:2px 8px;margin:2px;display:inline-block">#'+esc(t)+'</span>';}).join('');
  var rel=relatedFor(card).map(function(x){return '<button data-rel="'+esc(keyOf(x.card))+'">'+esc(titleOf(x.card))+'</button>';}).join(' ');
  var box=document.createElement('div');box.className='advTools';
  box.innerHTML='<div>'+tags+'</div><button data-adv="fav">'+(isFav?'❤️ محفوظ':'🤍 حفظ')+'</button> <button data-adv="speak">قراءة صوتية</button> <button data-adv="print">طباعة / PDF</button> <button data-adv="publisher">صفحة الناشر</button> <button data-adv="share">مشاركة</button>'+(rel?'<div><b>منشورات ذات صلة:</b> '+rel+'</div>':'');
  card.appendChild(box);
  box.querySelector('[data-adv="fav"]').onclick=function(){
    var idx=ADV.favs.indexOf(key);
    if(idx>-1){ADV.favs.splice(idx,1);this.textContent='🤍 حفظ';} else {ADV.favs.push(key);this.textContent='❤️ محفوظ';}
    save();updateFavCount();
  };
  box.querySelector('[data-adv="speak"]').onclick=function(){speak(textOf(card));};
  box.querySelector('[data-adv="print"]').onclick=function(){printCard(card);};
  box.querySelector('[data-adv="publisher"]').onclick=function(){publisherPage(card);};
  box.querySelector('[data-adv="share"]').onclick=function(){
    var txt=titleOf(card)+'\n'+location.href;
    if(navigator.share){navigator.share({title:'مكتبة الحمزي',text:txt,url:location.href});}
    else{navigator.clipboard.writeText(txt);alert('تم نسخ الرابط ✅');}
  };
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

/* ============ المرحلة 1: بحث ذكي + مفضلة + ليلي + خط + تقدم ============ */
function foldAr(s){
  return String(s||'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
}
function updateFavCount(){
  var el=document.getElementById('fav-count'); if(el) el.textContent=ADV.favs.length;
  var el2=document.getElementById('fav-count-2'); if(el2) el2.textContent=ADV.favs.length;
}
function applyThemeAndFont(){
  document.body.style.fontSize=ADV.bodyFontSize+'px';
  var btn=document.getElementById('theme-btn');
  if(btn) btn.textContent = ADV.theme==='dark' ? '☀️ نهاري' : '🌙 ليلي';
  if(ADV.theme==='dark'){
    document.body.style.background='#0f172a';
    document.body.style.color='#e2e8f0';
  } else {
    document.body.style.background='';
    document.body.style.color='';
  }
  var lbl=document.getElementById('font-size-lbl'); if(lbl) lbl.textContent=ADV.bodyFontSize;
}
function toggleTheme(){
  ADV.theme = ADV.theme==='dark' ? 'light' : 'dark';
  save(); applyThemeAndFont();
  // إعادة تلوين البطاقات في الوضع الليلي بدون إعادة تحميل
  if(ADV.theme==='dark'){
    cards().forEach(function(c){ c.style.backgroundColor='#1e293b'; c.style.color='#e2e8f0'; });
  } else {
    cards().forEach(function(c){ c.style.backgroundColor=''; c.style.color=''; });
  }
}
function changeBodyFont(d){
  ADV.bodyFontSize = Math.max(14, Math.min(26, ADV.bodyFontSize + d));
  save(); applyThemeAndFont();
}
function aiSearch(q){
  var query = foldAr(q);
  var all = cards();
  var info = document.getElementById('aiSearchInfo');
  if(!query){
    all.forEach(function(c){ c.style.display=''; c.style.outline=''; });
    if(info) info.textContent = 'يتم عرض كل المنشورات';
    return;
  }
  var synonyms = {
    'دعاء':['دعاء','مناجاه','ابتهال','تضرع'],
    'نشيد':['نشيد','انشوده','اغنيه','استراحه'],
    'قصه':['قصه','حكايه','روايه'],
    'كتاب':['كتاب','مؤلف','مكتبه'],
    'فرج':['فرج','هم','كرب','ضيق','حزن'],
    'ضيق':['فرج','كرب','هم','حزن'],
    'حزن':['حزن','هم','فرج','صبر'],
    'وطن':['وطن','وطنيه','يمن','حميري'],
    'صبر':['صبر','ثبات','بلاء'],
    'شفاء':['شفاء','مرض','مريض','صحه']
  };
  var words = query.split(' ').filter(Boolean);
  var found = 0;
  all.forEach(function(c){
    var hay = foldAr(textOf(c));
    var score = 0;
    if(hay.indexOf(query) > -1) score += 100;
    words.forEach(function(w){ if(w.length > 1 && hay.indexOf(w) > -1) score += 20; });
    Object.keys(synonyms).forEach(function(key){
      if(query.indexOf(key) > -1){
        synonyms[key].forEach(function(syn){ if(hay.indexOf(syn) > -1) score += 15; });
      }
    });
    if(score > 0){ c.style.display=''; c.style.outline='2px solid #059669'; c.style.borderRadius='12px'; found++; }
    else { c.style.display='none'; c.style.outline=''; }
  });
  if(info) info.textContent = found ? ('تم العثور على ' + found + ' نتيجة لـ "' + q + '"') : 'لم أجد نتيجة، جرّب كلمة أخرى مثل: فرج، حكمة، دعاء';
}
function aiReadCurrent(){
  var visible = cards().filter(function(c){ return c.style.display !== 'none' && c.offsetParent !== null; });
  if(!visible.length){ alert('لا يوجد منشور ظاهر للقراءة'); return; }
  speak(textOf(visible[0]).slice(0, 4000));
}
function aiStopReading(){ if('speechSynthesis' in window) speechSynthesis.cancel(); }
function aiVoiceCommand(raw){
  var cmd = foldAr(raw);
  if(cmd.indexOf('اوقف') > -1 || cmd.indexOf('توقف') > -1 || cmd.indexOf('اسكت') > -1){ aiStopReading(); return; }
  if(cmd.indexOf('اقرا') > -1 || cmd.indexOf('استمع') > -1){ aiReadCurrent(); return; }
  if(cmd.indexOf('اعرض الكل') > -1 || cmd.indexOf('عرض الكل') > -1){
    var input = document.getElementById('aiSearchInput'); if(input) input.value = ''; aiSearch(''); return;
  }
  if(cmd.indexOf('بحث') > -1 || cmd.indexOf('ابحث') > -1){
    var q = raw.replace(/.*عن\s*/,'').trim();
    var input2 = document.getElementById('aiSearchInput'); if(input2) input2.value = q; aiSearch(q); return;
  }
  var match = cards().filter(function(c){ return foldAr(textOf(c)).indexOf(foldAr(raw)) > -1; })[0];
  if(match){ match.style.display=''; match.scrollIntoView({behavior:'smooth', block:'center'}); }
}
function aiStartVoice(){
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ alert('الأوامر الصوتية غير مدعومة في هذا المتصفح، جرّب كروم'); return; }
  var rec = new SR(); rec.lang = 'ar-SA'; rec.interimResults = false; rec.maxAlternatives = 1;
  rec.onresult = function(e){ aiVoiceCommand(e.results[0][0].transcript); };
  rec.onerror = function(){ alert('تعذر سماعك، حاول مرة أخرى'); };
  try{ rec.start(); var info=document.getElementById('aiSearchInfo'); if(info) info.textContent='أتكلم... قل أمرك الآن 🎤'; }catch(e){ alert('الميكروفون مشغول الآن'); }
}
function buildAISearch(){
  if(document.getElementById('aiSearchWrap')) return;
  var style=document.createElement('style');
  style.textContent='#aiSearchWrap{margin:12px;padding:12px;background:#fff;border:2px solid #065f46;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.12)} #aiSearchWrap input{width:100%;padding:11px;border:1px solid #ccc;border-radius:10px;font-size:16px;box-sizing:border-box} #aiSearchWrap .aiRow{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap} #aiSearchWrap .aiRow button{flex:1;padding:10px;border:0;border-radius:10px;font-weight:bold;cursor:pointer} #aiSearchInfo{font-size:13px;color:#065f46;margin-top:6px}';
  document.head.appendChild(style);
  var wrap=document.createElement('div'); wrap.id='aiSearchWrap';
  wrap.innerHTML='<input id="aiSearchInput" placeholder="🔍 بحث ذكي: اكتب ضيق، فرج، حكمة، قصة، نشيد...">'
  +'<div class="aiRow"><button id="aiSearchBtn" style="background:#065f46;color:#fff">بحث</button><button id="aiReadBtn" style="background:#0ea5e9;color:#fff">🔊 استمع</button><button id="aiVoiceBtn" style="background:#f59e0b;color:#fff">🎤 أمر صوتي</button></div>'
  +'<div class="aiRow"><button id="theme-btn" style="background:#f1f5f9;border:1px solid #ddd">🌙 ليلي</button><button id="font-minus" style="background:#f1f5f9;border:1px solid #ddd">A-</button><span style="align-self:center">الخط: <b id="font-size-lbl">'+ADV.bodyFontSize+'</b></span><button id="font-plus" style="background:#f1f5f9;border:1px solid #ddd">A+</button><button id="show-fav" style="background:#fef2f2;border:1px solid #fecaca">❤️ مفضلتي (<span id="fav-count">0</span>)</button></div>'
  +'<div id="aiSearchInfo">يتم عرض كل المنشورات</div>';
  var anchor=document.querySelector('main, .container, #content, body');
  if(anchor && anchor.firstChild) anchor.insertBefore(wrap, anchor.firstChild);
  else document.body.prepend(wrap);
  document.getElementById('aiSearchBtn').onclick=function(){ aiSearch(document.getElementById('aiSearchInput').value); };
  document.getElementById('aiSearchInput').addEventListener('input', function(){ aiSearch(this.value); });
  document.getElementById('aiSearchInput').addEventListener('keydown', function(e){ if(e.key==='Enter') aiSearch(this.value); });
  document.getElementById('aiReadBtn').onclick=aiReadCurrent;
  document.getElementById('aiVoiceBtn').onclick=aiStartVoice;
  document.getElementById('theme-btn').onclick=toggleTheme;
  document.getElementById('font-plus').onclick=function(){ changeBodyFont(1); };
  document.getElementById('font-minus').onclick=function(){ changeBodyFont(-1); };
  document.getElementById('show-fav').onclick=function(){
    if(!ADV.favs.length){ alert('مفضلتك فارغة، اضغط 🤍 حفظ على أي منشور'); return; }
    var list=cards().filter(function(c){ return ADV.favs.indexOf(keyOf(c))>-1; });
    if(!list.length){ alert('مفضلتك: '+ADV.favs.length+' منشور'); return; }
    list.forEach(function(c){ c.style.display=''; });
    cards().forEach(function(c){ if(ADV.favs.indexOf(keyOf(c))===-1) c.style.display='none'; });
    list[0].scrollIntoView({behavior:'smooth',block:'center'});
    document.getElementById('aiSearchInfo').textContent='عرض المفضلة فقط - '+list.length+' منشور. للرجوع اضغط بحث فارغ.';
  };
}
function addProgress(){
  if(document.getElementById('read-progress')) return;
  var bar=document.createElement('div'); bar.id='read-progress';
  bar.style.cssText='position:fixed;top:0;right:0;height:4px;background:#059669;width:0;z-index:10000;transition:width .2s';
  document.body.appendChild(bar);
  window.addEventListener('scroll', function(){
    var h=document.documentElement;
    var p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;
    bar.style.width=p+'%';
  });
}

document.addEventListener('DOMContentLoaded',function(){
 loadFonts();seo();lazyImages();applyReadingMode();buildUI();watchLogin();installPrompt();loadRemoteFonts();
 applyFonts(); buildAISearch(); addProgress(); updateFavCount(); applyThemeAndFont();
 setTimeout(function(){enhanceCards();applyFonts();lazyImages();},500);
 setTimeout(function(){enhanceCards();applyFonts();},1500);
 setTimeout(function(){enhanceCards();applyFonts();},3000);
 observeChanges();
});
})();
