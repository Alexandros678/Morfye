/* Consent: Google Analytics and Microsoft Clarity load only after "Accepter". Choice can be changed any time. */
(function(){
var KEY='cookie_consent',GA='G-K07QYXSML5',CL='zgasn3yhgo',loaded=false;
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function add(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s)}
function load(){if(loaded)return;loaded=true;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA);add('https://www.googletagmanager.com/gtag/js?id='+GA);
 window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};add('https://www.clarity.ms/tag/'+CL)}
function wipe(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^(_ga|_gid|_cl)/.test(n)){['','.'+location.hostname.replace(/^www\./,'')].forEach(function(d){document.cookie=n+'=;Max-Age=0;path=/'+(d?';domain='+d:'')})}})}
window.mfTrack=function(name,data){if(loaded&&window.gtag)gtag('event',name,data||{})};
document.addEventListener('click',function(e){var a=e.target.closest('a,button');if(!a)return;
 var box=document.getElementById('ck');
 if(a.hasAttribute('data-cookies')){e.preventDefault();box.hidden=false;return}
 var v=a.getAttribute('data-ck');
 if(v){var was=loaded;set(v);box.hidden=true;if(v==='accepted'){load()}else{wipe();if(was)location.reload()}return}
 var h=a.getAttribute('href')||'';if(h.indexOf('tel:')===0)mfTrack('contact_phone');if(h.indexOf('mailto:')===0)mfTrack('contact_email')});
var c=get();if(c==='accepted')load();else if(c!=='declined')document.getElementById('ck').hidden=false;
})();
