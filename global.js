/* assets/js/global.js
   Shared JS: nav toggle, smooth scroll, helpers
*/

(function(){
  // nav toggle for mobile
  function navToggleBind(){
    const toggle = document.querySelector('.nav-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function(){
      document.body.classList.toggle('nav-open');
    });
  }

  // smooth scroll for local anchors
  function bindSmoothAnchors(){
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  // basic safe escape
  function escapeHtml(s=''){ return String(s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }

  // tiny helper to fetch stores.json if present; used by store-data fallback logic
  async function fetchJson(url){
    try {
      const res = await fetch(url, {cache:'no-store'});
      if (!res.ok) throw new Error('fetch failed');
      return await res.json();
    } catch(e){
      return null;
    }
  }

  // global App namespace used by pages
  window.App = {
    navInit: function(){
      navToggleBind();
      bindSmoothAnchors();
    },
    escapeHtml,
    fetchJson
  };

  // auto init
  document.addEventListener('DOMContentLoaded', function(){
    window.App.navInit();
  });
})();
