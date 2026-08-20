(function(){
  function addBanner(force){
    const existing=document.querySelector('.cookie-banner');
    if(existing){
      if(force){ existing.classList.add('show'); existing.style.display='block'; existing.style.zIndex='99999'; existing.scrollIntoView({block:'nearest'}); }
      return;
    }
    const b=document.createElement('section');
    b.className='cookie-banner show';
    b.setAttribute('role','dialog');
    b.setAttribute('aria-modal','true');
    b.setAttribute('aria-labelledby','cookie-title');
    b.setAttribute('aria-describedby','cookie-text');
    b.innerHTML='<h2 id="cookie-title">Your privacy matters</h2><p id="cookie-text">LEO uses essential browser storage for site functions such as your cart. Optional analytics or advertising cookies are not enabled unless you choose to allow them. Read our <a href="cookie-policy.html" style="color:#e4c27f">Cookie Policy</a>.</p><div class="cookie-actions"><button class="accept" type="button" data-cookie="accept">Allow optional cookies</button><button class="reject" type="button" data-cookie="reject">Use essential only</button><a href="privacy.html">Privacy Policy</a></div>';
    document.body.appendChild(b);
    b.querySelectorAll('[data-cookie]').forEach(btn=>btn.addEventListener('click',()=>{
      try{document.cookie='leo_cookie_consent_v1='+btn.dataset.cookie+'; Max-Age=31536000; Path=/; SameSite=Lax'}catch(e){}
      b.remove();
    }));
  }
  window.showCookieConsent = function(force){ addBanner(!!force); };
  // Do not suppress the consent UI based on a previous choice.
  // It is shown again whenever the account/login flow is opened.
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){ addBanner(false); }); else addBanner(false);
})();
