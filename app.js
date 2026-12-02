const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){menu?.setAttribute('aria-expanded','false');nav?.classList.remove('open')}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav?.classList.toggle('open',open)});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('.collection-card img').forEach(img=>{img.srcset=img.src.replace('960.webp','480.webp')+' 480w, '+img.src+' 960w';img.sizes='(max-width:700px) 88vw, 29vw'});
const slides={1:'Decorative dark framed conservatory with arched glazing',2:'Curved green conservatory with classical glazing details',5:'Green conservatory with a pitched glazed roof',6:'Contemporary dark framed conservatory beside a garden terrace'};
document.querySelectorAll('[data-slide]').forEach(button=>button.addEventListener('click',()=>{
 const hero=document.querySelector('.hero-image');if(!hero)return;const id=button.dataset.slide;
 hero.src=`assets/conservatory-${id.padStart(2,'0')}-1600.webp`;hero.alt=slides[id]||'Glazed conservatory';
 document.querySelectorAll('[data-slide]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
}));
document.querySelectorAll('[data-case-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-case-filter]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});
 document.querySelectorAll('.case-card').forEach(card=>{card.hidden=button.dataset.caseFilter!=='all'&&card.dataset.category!==button.dataset.caseFilter});
}));
const gallery=document.querySelector('#gallery-dialog'),images=[...document.querySelectorAll('[data-viewer]')];let current=0;
function showImage(index){if(!images.length)return;current=(index+images.length)%images.length;const item=images[current],img=gallery.querySelector('#gallery-image');img.src=item.dataset.viewer;img.alt=item.dataset.caption;gallery.querySelector('#gallery-caption').textContent=item.dataset.caption}
images.forEach((button,i)=>button.addEventListener('click',()=>{showImage(i);gallery?.showModal();document.body.classList.add('modal-open')}));
gallery?.querySelector('.gallery-prev')?.addEventListener('click',()=>showImage(current-1));
gallery?.querySelector('.gallery-next')?.addEventListener('click',()=>showImage(current+1));
gallery?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showImage(current-1);if(e.key==='ArrowRight')showImage(current+1)});
if(images.length<2)gallery?.querySelectorAll('.gallery-prev,.gallery-next').forEach(b=>b.hidden=true);
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})});
function enquiryText(form){
 const d=new FormData(form);
 return `MARLA GARDEN — PROJECT ENQUIRY\n\nName: ${d.get('name')||''}\nEmail: ${d.get('email')||''}\nLondon postcode: ${d.get('postcode')||''}\nDesign reference: ${d.get('model')||'Still exploring'}\nDesign direction: ${d.get('style')}\nApproximate dimensions: ${d.get('dimensions')||'To be discussed'}\n\nProject ideas\n${d.get('brief')||''}\n`;
}
const enquiryForm=document.querySelector('#enquiry-form');
function revealBrief(){
 const panel=document.querySelector('#brief-copy'),text=document.querySelector('#brief-text');
 if(!panel||!text||!enquiryForm)return;
 text.value=enquiryText(enquiryForm);panel.hidden=false;text.focus();text.select();
}
document.querySelector('#view-brief')?.addEventListener('click',revealBrief);
enquiryForm?.addEventListener('input',()=>{const text=document.querySelector('#brief-text');if(text&&!document.querySelector('#brief-copy').hidden)text.value=enquiryText(enquiryForm)});
const MG_FORM={endpoint:'https://formsubmit.co/ajax/info@marlalondon.co.uk',cc:'mehmetwaslan@gmail.com',cloud:'jxsoszmk',preset:'website_enquiry',maxFiles:10,maxMB:10};
const mgFiles=[];
function mgFileSize(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function mgRenderFiles(){
 const list=document.querySelector('#file-list');if(!list)return;
 list.innerHTML='';
 mgFiles.forEach(item=>{
  const row=document.createElement('div');row.className='file-row'+(item.status==='error'?' is-error':'');
  const name=document.createElement('span');name.className='file-name';name.textContent=item.name;
  const meta=document.createElement('span');meta.className='file-meta';meta.textContent=item.status==='uploading'?Math.round(item.progress*100)+'%':item.status==='error'?'Failed':mgFileSize(item.size);
  const remove=document.createElement('button');remove.type='button';remove.className='file-remove';remove.setAttribute('aria-label','Remove '+item.name);remove.textContent='×';
  remove.addEventListener('click',()=>{const i=mgFiles.indexOf(item);if(i>-1)mgFiles.splice(i,1);mgRenderFiles()});
  const bar=document.createElement('span');bar.className='file-bar';bar.style.width=(item.status==='uploading'?item.progress*100:0)+'%';
  row.append(name,meta,remove,bar);list.append(row);
 });
}
function mgUpload(file){
 const item={name:file.name,size:file.size,status:'uploading',progress:0,url:''};mgFiles.push(item);mgRenderFiles();
 const image=/^image\/(jpeg|png|webp|gif|tiff|heic|heif)$/.test(file.type)||/\.(jpe?g|png|webp|gif|tiff?|heic|heif)$/i.test(file.name);
 const fd=new FormData();fd.append('file',file);fd.append('upload_preset',MG_FORM.preset);
 const xhr=new XMLHttpRequest();xhr.open('POST',`https://api.cloudinary.com/v1_1/${MG_FORM.cloud}/${image?'image':'raw'}/upload`);
 xhr.upload.onprogress=e=>{if(e.lengthComputable){item.progress=e.loaded/e.total;mgRenderFiles()}};
 xhr.onload=()=>{try{const r=JSON.parse(xhr.responseText);if(xhr.status<300&&r.secure_url){item.status='done';item.url=r.secure_url}else item.status='error'}catch{item.status='error'}mgRenderFiles()};
 xhr.onerror=()=>{item.status='error';mgRenderFiles()};
 xhr.send(fd);
}
function mgAddFiles(list){
 const note=document.querySelector('#file-message');if(note)note.textContent='';
 [...(list||[])].forEach(file=>{
  if(mgFiles.length>=MG_FORM.maxFiles){if(note)note.textContent=`Up to ${MG_FORM.maxFiles} files. Please email any others.`;return}
  if(file.size>MG_FORM.maxMB*1048576){if(note)note.textContent=`${file.name} is over ${MG_FORM.maxMB} MB. Please email larger files.`;return}
  mgUpload(file);
 });
}
const dropZone=document.querySelector('#file-drop'),fileInput=document.querySelector('#file-input');
dropZone?.addEventListener('click',()=>fileInput?.click());
dropZone?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fileInput?.click()}});
dropZone?.addEventListener('dragover',e=>{e.preventDefault();dropZone.classList.add('is-over')});
dropZone?.addEventListener('dragleave',()=>dropZone.classList.remove('is-over'));
dropZone?.addEventListener('drop',e=>{e.preventDefault();dropZone.classList.remove('is-over');mgAddFiles(e.dataTransfer.files)});
fileInput?.addEventListener('change',()=>{mgAddFiles(fileInput.files);fileInput.value=''});
enquiryForm?.addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget;
 if(form.dataset.sending==='true'||!form.reportValidity())return;
 const status=document.querySelector('#form-status'),button=form.querySelector('[type="submit"]');
 if(mgFiles.some(f=>f.status==='uploading')){status.textContent='Please wait a moment, your files are still uploading.';return;}
 const done=mgFiles.filter(f=>f.status==='done');
 const attachments=done.map((f,i)=>`(${i+1}) ${f.name} : ${f.url} `).join(' | ');
 const payload={
  _subject:'New Marla Garden enquiry - marlagarden.co.uk',_replyto:form.elements.email.value.trim(),_cc:MG_FORM.cc,_template:'table',_captcha:'false',
  Name:form.elements.name.value.trim(),Email:form.elements.email.value.trim(),'London postcode':form.elements.postcode.value.trim(),
  'Design reference':form.elements.model.value.trim()||'Still exploring','Design direction':form.elements.style.value,
  'Approximate dimensions':form.elements.dimensions.value.trim()||'To be discussed','Plans':form.elements.brief.value.trim(),
  Attachments:attachments||'None',_honey:form.elements._honey?.value||''
 };
 form.dataset.sending='true';button.disabled=true;const label=button.innerHTML;button.textContent='Sending…';status.textContent='Sending your enquiry…';
 try{
  const response=await fetch(MG_FORM.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000)});
  const result=await response.json();
  if(!response.ok||String(result.success)!=='true')throw new Error('submission failed');
  status.textContent='Thank you. Your Marla Garden enquiry has been received. We will be in touch shortly.';
  form.reset();mgFiles.length=0;mgRenderFiles();document.querySelector('#brief-copy').hidden=true;
  updateWhatsAppBrief();
 }catch(error){
  status.textContent=error.name==='TimeoutError'?'We could not confirm delivery. Your details are still here. Please contact us by email or WhatsApp before sending again.':'Your enquiry could not be confirmed. Your details are still here. Please try again or contact us by email or WhatsApp.';
 }finally{form.dataset.sending='false';button.disabled=false;button.innerHTML=label;}
});
const sourceMenu=document.querySelector('[data-garden-menu]'),sourceNav=document.querySelector('#garden-mobile-nav');
function closeSourceMenu(){sourceMenu?.setAttribute('aria-expanded','false');if(sourceNav)sourceNav.hidden=true}
sourceMenu?.addEventListener('click',()=>{const open=sourceMenu.getAttribute('aria-expanded')!=='true';sourceMenu.setAttribute('aria-expanded',String(open));sourceNav.hidden=!open});
sourceNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeSourceMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSourceMenu()});
const modelData=document.querySelector('#model-data'),modelField=document.querySelector('#model-reference');
if(modelData&&modelField){try{
 const names=JSON.parse(modelData.textContent),selected=new URLSearchParams(location.search).get('model');
 if(selected&&Object.hasOwn(names,selected)){
  const model=names[selected];modelField.value=model.title;
  if(enquiryForm)enquiryForm.elements.style.value=model.direction;
  const whatsapp=document.querySelector('#project-whatsapp');
  if(whatsapp){whatsapp.href='https://wa.me/447423290778?text='+encodeURIComponent('Hello, I would like to discuss the '+model.title+' design direction for a Marla Garden project.');whatsapp.textContent='Discuss this design on WhatsApp ↗'}
 }
}catch{}}

// Keep the WhatsApp alternative in sync with the visitor's enquiry.
function updateWhatsAppBrief(){
 const whatsapp=document.querySelector('#project-whatsapp');
 if(!whatsapp||!enquiryForm)return;
 whatsapp.href='https://wa.me/447423290778?text='+encodeURIComponent(enquiryText(enquiryForm));
}
enquiryForm?.addEventListener('input',updateWhatsAppBrief);
enquiryForm?.addEventListener('change',updateWhatsAppBrief);
document.querySelectorAll('.nav-group-toggle').forEach(b=>b.addEventListener('click',()=>{const g=b.parentElement,o=!g.classList.contains('open');g.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))}));
document.addEventListener('click',e=>{document.querySelectorAll('.nav-group.open').forEach(g=>{if(!g.contains(e.target)){g.classList.remove('open');g.querySelector('.nav-group-toggle')?.setAttribute('aria-expanded','false')}})});
