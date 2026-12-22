// library-pwa.js V2.1
(function(){
  if(window.__HAMZI_PWA21) return; window.__HAMZI_PWA21=true;
  var KEY='hamzi_pwa_v21'; var S=JSON.parse(localStorage.getItem(KEY)||'{}');
  S.notif=S.notif!==false; S.lastDay=S.lastDay||'';
  function save(){localStorage.setItem(KEY,JSON.stringify(S));}
  var DUAS=['اللهم فرج همنا، ويسر أمرنا، وارزقنا من حيث لا نحتسب 🌿','ألا بذكر الله تطمئن القلوب .. افتح مكتبتك واقرأ حكمة اليوم 📖','اللهم اجعل هذا اليوم خيراً من أمسه، وارزقنا الثبات والصبر 🤲','دعاء اليوم: اللهم إني أسألك علماً نافعاً ورزقاً طيباً وعملاً متقبلاً','حكمة اليوم: الصبر مفتاح الفرج ✨','اللهم اشفِ مرضانا وارحم موتانا وانصر المظلومين'];
  function showDaily(){
    if(!S.notif) return; var today=new Date().toDateString(); if(S.lastDay===today) return;
    var d=DUAS[Math.floor(Math.random()*DUAS.length)];
    var box=document.createElement('div'); box.id='pwa-daily-box';
    box.style.cssText='position:fixed;top:70px;right:12px;left:12px;z-index:9990;background:#065f46;color:#fff;padding:14px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);direction:rtl';
    box.innerHTML='<b>🌿 دعاء اليوم من مكتبة الحمزي</b><br>'+d+'<br><button id="pwa-open" style="margin-top:8px;background:#fff;color:#065f46;border:none;padding:8px 14px;border-radius:8px;font-weight:bold;cursor:pointer">افتح المكتبة 📖</button> <button id="pwa-close" style="background:transparent;color:#fff;border:1px solid #fff;padding:8px 12px;border-radius:8px;cursor:pointer">إغلاق</button>';
    document.body.appendChild(box);
    document.getElementById('pwa-close').onclick=function(){box.remove();};
    document.getElementById('pwa-open').onclick=function(){box.remove(); window.scrollTo({top:0,behavior:'smooth'});};
    if('Notification' in window && Notification.permission==='granted'){ try{ new Notification('مكتبة الحمزي 🌿',{body:d}); }catch(e){} }
    S.lastDay=today; save();
  }
  function buildTopBar(){
    if(document.getElementById('pwa-topbar')) return;
    var bar=document.createElement('div'); bar.id='pwa-topbar';
    bar.style.cssText='position:fixed;top:58px;left:10px;z-index:9980;background:#fff;border:2px solid #065f46;border-radius:25px;padding:6px 8px;display:flex;gap:6px;align-items:center;direction:rtl;box-shadow:0 4px 15px rgba(0,0,0,.15)';
    bar.innerHTML='<span style="font-size:12px;font-weight:bold">📱 تطبيق</span><button id="pwa-install-btn2" style="background:#065f46;color:#fff;border:none;padding:7px 12px;border-radius:20px;cursor:pointer;font-size:12px">⬇️ ثبّت</button><button id="pwa-notif-btn2" style="background:#fef3c7;border:1px solid #f59e0b;padding:7px 10px;border-radius:20px;cursor:pointer;font-size:12px">🔔 '+(S.notif?'شغال':'متوقف')+'</button><button id="pwa-test2" style="background:#eff6ff;border:1px solid #bfdbfe;padding:7px 10px;border-radius:20px;cursor:pointer;font-size:12px">دعاء اليوم</button><button id="pwa-hide2" style="background:none;border:none;cursor:pointer">✕</button>';
    document.body.appendChild(bar);
    document.getElementById('pwa-hide2').onclick=function(){bar.style.display='none';};
    document.getElementById('pwa-notif-btn2').onclick=function(){ S.notif=!S.notif; save(); this.textContent='🔔 '+(S.notif?'شغال':'متوقف'); if(S.notif && 'Notification' in window && Notification.permission==='default') Notification.requestPermission(); alert(S.notif?'تم تفعيل التنبيه اليومي ✅':'تم إيقاف التنبيه'); };
    document.getElementById('pwa-test2').onclick=function(){ S.lastDay=''; save(); showDaily(); };
    var deferred=null; window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred=e; });
    document.getElementById('pwa-install-btn2').onclick=function(){ if(deferred){ deferred.prompt(); deferred=null; } else alert('للتثبيت:\nأندرويد: من كروم اضغط ⋮ ثم تثبيت التطبيق\nآيفون: زر المشاركة ثم إضافة إلى الشاشة الرئيسية'); };
  }
  function init(){ buildTopBar(); if('serviceWorker' in navigator){ navigator.serviceWorker.register('./sw.js').catch(function(){}); } setTimeout(function(){ if(S.lastDay!==new Date().toDateString()) showDaily(); }, 10000); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
