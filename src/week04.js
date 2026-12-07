// Image inspection only: no Swift compiler or network service is used.
for(const slide of document.querySelectorAll('.w04-talk')){
 const inspector=slide.querySelector('.profile-inspector[data-selected]');
 const status=slide.querySelector('.stack-status');
 const names={z:'ZStack: the photo and bottom strip form one composition.',h:'HStack: the bottom strip contains the text group and Spacer.',v:'VStack: the name appears above the role.',none:'Choose a stack to inspect its role.'};
 for(const button of slide.querySelectorAll('[data-stack]'))button.addEventListener('click',()=>{
  const key=button.dataset.stack;if(!inspector)return;
  inspector.dataset.selected=key;
  slide.querySelectorAll('[data-stack][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stack===key)));
  status.textContent=names[key];
 });
 const result=slide.querySelector('.overlay-result');
 if(result&&!document.body.classList.contains('reading'))result.open=false;
}
