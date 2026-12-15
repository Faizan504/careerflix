/* AEC7D: form result messages after a WordPress form redirect. */
(function(){
  var d=window.AEC7D||{};if(!d.sent&&!d.error)return;
  var msg={proposal:'Thank you. Your BIM proposal request has been received. Our Dubai team usually replies within one working day.',
    staffing:'Thank you. Your BIM resource request has been received. We will share suitable profiles shortly.',
    careers:'Thank you. Your CV has been received by our recruitment team.',
    ok:'Thank you. Your message has been received.'};
  var err={expired:'The form expired. Please refresh the page and try again.',email:'Please enter a valid email address.',
    rate:'Too many submissions. Please wait a few minutes or email info@aec7d.com.',size:'The file is larger than 20 MB. Please send a link instead.',
    file:'That file type is not accepted. Use PDF, DOC/DOCX, XLS, JPG, PNG, ZIP, DWG or RVT.'};
  var ok=!!d.sent,text=ok?(msg[d.sent]||msg.ok):(err[d.error]||'Something went wrong. Please email info@aec7d.com.');
  var box=document.createElement('div');box.className='aec-note '+(ok?'ok':'bad');box.setAttribute('role',ok?'status':'alert');
  box.innerHTML='<i class="ph '+(ok?'ph-check-circle':'ph-warning-circle')+'"></i><span></span><button type="button" aria-label="Close">&times;</button>';
  box.querySelector('span').textContent=text;box.querySelector('button').onclick=function(){box.remove()};
  var f=document.querySelector('form.fp');
  if(f&&f.parentNode){f.parentNode.insertBefore(box,f);setTimeout(function(){box.scrollIntoView({block:'center'})},300);}
  else document.body.appendChild(box),box.classList.add('float');
  if(history.replaceState){var u=new URL(location.href);u.searchParams.delete('aec_sent');u.searchParams.delete('aec_error');history.replaceState(null,'',u.pathname+u.search+u.hash);}
})();
