// library-admin.js - لوحة تحكم المكتبة V3 - بدون GitHub
(function(){
  var KEY='hamzi_admin_posts';
  var PASS_KEY='hamzi_admin_pass';
  var posts=JSON.parse(localStorage.getItem(KEY)||'[]');

  function save(){ localStorage.setItem(KEY, JSON.stringify(posts)); renderMyPosts(); }

  function getPass(){ return localStorage.getItem(PASS_KEY) || '1234'; }

  function openAdmin(){
    // كلمة السر
    var p = prompt('أدخل كلمة سر لوحة التحكم (الافتراضية 1234):');
    if(p===null) return;
    if(p!==getPass()){ alert('كلمة السر خطأ ❌'); return; }
    showPanel();
  }

  function showPanel(){
    if(document.getElementById('admin-panel')){ document.getElementById('admin-panel').style.display='block'; return; }
    var css=document.createElement('style');
    css.textContent='#admin-panel{position:fixed;inset:10px;z-index:20000;background:#fff;overflow:auto;border-radius:16px;padding:16px;direction:rtl;font-family:inherit;box-shadow:0 10px 40px rgba(0,0,0,.4)} #admin-panel input,#admin-panel textarea,#admin-panel select{width:100%;padding:11px;margin:6px 0;border:1px solid #ddd;border-radius:10px;box-sizing:border-box;font-size:15px} #admin-panel button{padding:10px 14px;border:none;border-radius:10px;cursor:pointer;font-weight:bold} .admin-card{border:1px solid #eee;border-radius:12px;padding:12px;margin:8px 0;background:#f8fafc}';
    document.head.appendChild(css);

    var panel=document.createElement('div');
    panel.id='admin-panel';
    panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">⚙️ لوحة تحكم المكتبة</h2><button onclick="document.getElementById(\'admin-panel\').style.display=\'none\'" style="background:#fee2e2">✕ إغلاق</button></div>'
    +'<p style="color:#666;font-size:13px">المنشورات هنا تُحفظ في جوالك وتظهر للزوار فوراً فوق المنشورات القديمة. لنسخها لـ GitHub لاحقاً اضغط "تصدير للـ GitHub".</p>'
    +'<h3>➕ إضافة منشور جديد</h3>'
    +'<input id="a-title" placeholder="العنوان: مثال دعاء الفرج">'
    +'<select id="a-type"><option value="دعاء">دعاء</option><option value="حكمة">حكمة</option><option value="قصة">قصة</option><option value="كتاب">كتاب</option><option value="نشيد">نشيد</option><option value="مقال">مقال</option><option value="عبارة">عبارة</option></select>'
    +'<textarea id="a-text" rows="5" placeholder="اكتب نص المنشور هنا..."></textarea>'
    +'<input id="a-media" placeholder="رابط صورة / فيديو / صوت (اختياري)">'
    +'<input id="a-author" placeholder="اسم الناشر (اختياري)">'
    +'<div style="display:flex;gap:8px"><button id="a-add" style="background:#065f46;color:#fff;flex:1">✅ نشر الآن</button><button id="a-clear" style="background:#f1f5f9">مسح</button></div>'
    +'<hr><h3>📋 منشوراتي (<span id="a-count">0</span>)</h3><div id="a-list"></div>'
    +'<hr><h3>🔐 الأمان</h3><input id="a-newpass" placeholder="كلمة سر جديدة"><button id="a-savepass" style="background:#0ea5e9;color:#fff">تغيير كلمة السر</button>'
    +'<hr><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="a-export" style="background:#f59e0b;color:#fff">📤 تصدير للـ GitHub</button><button id="a-backup" style="background:#8b5cf6;color:#fff">💾 نسخة احتياطية</button><button id="a-delall" style="background:#ef4444;color:#fff">🗑️ حذف الكل</button></div>'
    +'<p id="a-msg" style="color:#065f46;font-weight:bold"></p>';
    document.body.appendChild(panel);

    document.getElementById('a-add').onclick=function(){
      var t=document.getElementById('a-title').value.trim();
      var txt=document.getElementById('a-text').value.trim();
      if(!t||!txt){ alert('اكتب العنوان والنص أولاً'); return; }
      var post={id:Date.now(), title:t, type:document.getElementById('a-type').value, text:txt, media:document.getElementById('a-media').value.trim(), author:document.getElementById('a-author').value.trim(), date:new Date().toLocaleDateString('ar-YE')};
      posts.unshift(post); save();
      document.getElementById('a-title').value=''; document.getElementById('a-text').value=''; document.getElementById('a-media').value='';
      document.getElementById('a-msg').textContent='تم النشر ✅ ظهر الآن في أعلى المكتبة';
      renderMyPosts(); showMyPostsOnPage();
    };
    document.getElementById('a-clear').onclick=function(){ document.getElementById('a-title').value=''; document.getElementById('a-text').value=''; };
    document.getElementById('a-savepass').onclick=function(){
      var np=document.getElementById('a-newpass').value.trim();
      if(np.length<4){ alert('كلمة السر لازم 4 أحرف على الأقل'); return; }
      localStorage.setItem(PASS_KEY, np); alert('تم تغيير كلمة السر ✅');
    };
    document.getElementById('a-export').onclick=function(){
      var html=posts.map(function(p){ return '<div class="card"><h3>'+p.title+'</h3><p>'+p.text.replace(/\n/g,'<br>')+'</p></div>'; }).join('\n');
      var blob=new Blob([html], {type:'text/html'});
      var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='my-posts.html'; a.click();
      alert('تم تحميل ملف my-posts.html\nارفعه في GitHub أو انسخ ما فيه والصقه في index.html');
    };
    document.getElementById('a-backup').onclick=function(){
      navigator.clipboard.writeText(JSON.stringify(posts)).then(function(){ alert('تم نسخ النسخة الاحتياطية ✅ احفظها في ملاحظاتك'); });
    };
    document.getElementById('a-delall').onclick=function(){ if(confirm('متأكد تحذف كل منشوراتك؟')){ posts=[]; save(); showMyPostsOnPage(); } };
    renderMyPosts();
  }

  function renderMyPosts(){
    var list=document.getElementById('a-list'); if(!list) return;
    document.getElementById('a-count').textContent=posts.length;
    if(!posts.length){ list.innerHTML='<p>ما عندك منشورات بعد، أضف أول منشور فوق.</p>'; return; }
    list.innerHTML=posts.map(function(p){
      return '<div class="admin-card"><b>'+p.title+'</b> <small>['+p.type+' - '+p.date+']</small><p>'+p.text.slice(0,120)+'...</p><button onclick="adminEdit('+p.id+')" style="background:#eff6ff">✏️ تعديل</button> <button onclick="adminDel('+p.id+')" style="background:#fee2e2">🗑️ حذف</button></div>';
    }).join('');
  }
  window.adminDel=function(id){
    if(!confirm('تحذف هذا المنشور؟')) return;
    posts=posts.filter(function(p){return p.id!==id;}); save(); showMyPostsOnPage();
  };
  window.adminEdit=function(id){
    var p=posts.filter(function(x){return x.id===id;})[0]; if(!p) return;
    var nt=prompt('العنوان الجديد:', p.title); if(nt===null) return;
    var ntxt=prompt('النص الجديد:', p.text); if(ntxt===null) return;
    p.title=nt; p.text=ntxt; save(); showMyPostsOnPage();
  };

  function showMyPostsOnPage(){
    var old=document.getElementById('my-posts-wrap'); if(old) old.remove();
    if(!posts.length) return;
    var wrap=document.createElement('div'); wrap.id='my-posts-wrap';
    wrap.style.cssText='margin:12px';
    wrap.innerHTML='<h2 style="text-align:center">🌿 منشورات جديدة من إدارة المكتبة</h2>';
    posts.forEach(function(p){
      var card=document.createElement('div');
      card.className='card';
      card.style.cssText='background:#fff;border:2px solid #065f46;border-radius:14px;padding:14px;margin:10px 0;direction:rtl';
      var mediaHtml='';
      if(p.media){
        if(p.media.match(/\.(mp3|wav|m4a)/i)) mediaHtml='<audio controls src="'+p.media+'" style="width:100%"></audio>';
        else if(p.media.match(/\.(mp4|webm)/i)) mediaHtml='<video controls src="'+p.media+'" style="width:100%;border-radius:10px"></video>';
        else if(p.media.match(/\.(jpg|jpeg|png|webp|gif)/i)) mediaHtml='<img src="'+p.media+'" style="width:100%;border-radius:10px" loading="lazy">';
        else mediaHtml='<a href="'+p.media+'" target="_blank">🔗 فتح الرابط</a>';
      }
      card.innerHTML='<span style="background:#ecfdf5;padding:3px 10px;border-radius:20px;font-size:12px">'+p.type+'</span> <small>'+p.date+'</small><h3>'+p.title+'</h3><p style="white-space:pre-wrap;line-height:1.9">'+p.text+'</p>'+mediaHtml+(p.author?'<p><small>✍️ '+p.author+'</small></p>':'');
      wrap.appendChild(card);
    });
    var anchor=document.querySelector('main, .container, #content, body');
    if(anchor) anchor.prepend(wrap); else document.body.prepend(wrap);
  }

  function addAdminBtn(){
    if(document.getElementById('admin-fab')) return;
    var btn=document.createElement('button');
    btn.id='admin-fab'; btn.textContent='⚙️ إدارة';
    btn.style.cssText='position:fixed;bottom:110px;left:14px;z-index:9999;background:#111827;color:#fff;border:none;padding:10px 14px;border-radius:25px;font-weight:bold;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,.3)';
    btn.onclick=openAdmin;
    document.body.appendChild(btn);
  }

  document.addEventListener('DOMContentLoaded', function(){ addAdminBtn(); showMyPostsOnPage(); });
})();
