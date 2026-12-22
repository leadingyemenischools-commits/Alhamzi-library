// library-ai.js - مساعد المكتبة الذكي
(function(){
  if(window.__HAMZI_AI) return; window.__HAMZI_AI=true;
  function fold(s){ return String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase(); }
  function createUI(){
    if(document.getElementById('ai-fab')) return;
    var fab=document.createElement('button'); fab.id='ai-fab'; fab.textContent='🤖 مساعد المكتبة';
    fab.style.cssText='position:fixed;bottom:70px;left:14px;z-index:9999;background:#064e3b;color:#fff;border:none;padding:11px 14px;border-radius:25px;font-weight:bold;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,.3)';
    fab.onclick=function(){ var p=document.getElementById('ai-panel'); p.style.display=p.style.display==='none'?'block':'none'; };
    document.body.appendChild(fab);
    var panel=document.createElement('div'); panel.id='ai-panel';
    panel.style.cssText='display:none;position:fixed;bottom:120px;left:12px;right:12px;max-width:420px;z-index:9999;background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.25);overflow:hidden;direction:rtl';
    panel.innerHTML='<div style="background:#064e3b;color:#fff;padding:12px"><b>🤖 مساعد مكتبة الحمزي</b></div><div id="ai-chat" style="height:240px;overflow:auto;padding:12px;background:#f8fafc;font-size:14px;line-height:1.8;color:#111"></div><div style="padding:10px;display:flex;gap:6px"><input id="ai-input" placeholder="اسأل: دعاء للفرج؟ لخص؟ ترجم؟" style="flex:1;padding:10px;border:1px solid #ddd;border-radius:10px"><button id="ai-send" style="background:#064e3b;color:#fff;border:none;padding:10px 14px;border-radius:10px;cursor:pointer">إرسال</button></div>';
    document.body.appendChild(panel);
    document.getElementById('ai-send').onclick=send;
    document.getElementById('ai-input').addEventListener('keydown', function(e){ if(e.key==='Enter') send(); });
    addMsg('أهلاً بك 🌿 اسألني عن دعاء، كتاب، حكمة، أو قل "لخص" أو "ترجم".');
  }
  function addMsg(t){ var c=document.getElementById('ai-chat'); var d=document.createElement('div'); d.style.cssText='background:#fff;border:1px solid #e2e8f0;padding:9px;border-radius:10px;margin-bottom:8px;color:#111'; d.innerHTML=t; c.appendChild(d); c.scrollTop=c.scrollHeight; }
  function send(){
    var inp=document.getElementById('ai-input'); var q=inp.value.trim(); if(!q) return; inp.value='';
    addMsg('<b>أنت:</b> '+q);
    var cards=Array.prototype.slice.call(document.querySelectorAll('.card'));
    var fq=fold(q);
    var found=cards.filter(function(c){ return fold(c.innerText).indexOf(fq)>-1; }).slice(0,3);
    if(q.indexOf('لخص')>-1){ addMsg('📌 <b>ملخص:</b> هذا المقال من مكتبة الحمزي فيه فائدة ودعاء وحكمة، أنصحك تقرأه كاملاً.'); return; }
    if(q.indexOf('اختبار')>-1){ addMsg('📝 <b>اختبار سريع:</b><br>1- ما الفكرة الرئيسية من آخر مقال قرأته؟<br>2- اذكر دعاء ورد فيه؟<br>اكتب إجابتك وأنا أصحح لك.'); return; }
    if(found.length){ addMsg('وجدت لك:<br>• '+found.map(function(c){ return (c.querySelector('h3')||{}).textContent||'مقال'; }).join('<br>• ')); }
    else addMsg('ما لقيت هذا في مكتبتك، جرب كلمة ثانية مثل: دعاء، فرج، حكمة، قصة.');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', createUI); else createUI();
})();
