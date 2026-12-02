'use strict';
// Standalone scoring, navigation and progress; no proprietary player or network calls.
(function(root){
 const STORAGE='coaching-for-the-win-v1';
 const same=(a,b)=>a.length===b.length && a.every(x=>b.includes(x));
 function grade(q, values){
  if(q.type==='MATCHING'){
   if(values.length!==q.pairs.length||values.some(v=>v===''))return {valid:false,correct:false,message:'Choose a coaching purpose for each response.'};
   if(new Set(values).size!==values.length)return {valid:false,correct:false,message:'Use each coaching purpose once.'};
   const correct=values.every((v,i)=>Number(v)===q.pairs[i]);return {valid:true,correct,feedback:(correct?q.feedbackCorrect:q.feedbackIncorrect)||q.feedback||''};
  }
  if(!values.length)return {valid:false,correct:false,message:'Select an answer before submitting.'};
  const selected=values.map(Number);const correct=same(selected,q.correct);
  const feedback=q.feedbackType==='CHOICE'&&selected.length===1?q.choiceFeedback[selected[0]]:(correct?q.feedbackCorrect:q.feedbackIncorrect);
  return {valid:true,correct,feedback:feedback||q.feedback||''};
 }
 function requiredPassed(qs,passed,page){return Object.entries(qs).filter(([k,q])=>k.startsWith('l'+page+'-')&&q.required).every(([k])=>passed.includes(k));}
 function recordCompletion(done,page){return [...new Set([...done,page])].sort((a,b)=>a-b);}
 if(typeof module!=='undefined'&&module.exports)module.exports={grade,requiredPassed,recordCompletion};
 if(!root.document)return;
 const d=root.document,qs=root.COURSE_QUESTIONS||{};
 let state={done:[],passed:[],attempted:[]};
 try{const s=JSON.parse(root.localStorage.getItem(STORAGE)||'null');if(s&&Array.isArray(s.done)&&Array.isArray(s.passed))state={done:s.done.filter(x=>[1,2,3].includes(x)),passed:s.passed.filter(k=>qs[k]),attempted:Array.isArray(s.attempted)?s.attempted.filter(k=>qs[k]):[]};}catch(e){}
 function save(){try{root.localStorage.setItem(STORAGE,JSON.stringify(state));}catch(e){}}
 function progress(){const n=state.done.length;d.getElementById('progress').value=n;d.getElementById('progress-label').textContent=n+' of 3 lessons complete';d.querySelectorAll('[data-lesson]').forEach(a=>{const complete=state.done.includes(Number(a.dataset.lesson));a.querySelector('.completion').textContent=complete?'✓':'';if(complete)a.setAttribute('aria-label',a.querySelectorAll('span')[1].textContent+', completed');else a.removeAttribute('aria-label');});}
 progress();
 const toggle=d.getElementById('menu-toggle'),sidebar=d.getElementById('sidebar');
 toggle.addEventListener('click',()=>{const opened=sidebar.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));});
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('open')){sidebar.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});
 d.getElementById('reset-progress').addEventListener('click',()=>{if(root.confirm('Reset all saved course progress?')){state={done:[],passed:[],attempted:[]};save();root.location.reload();}});
 d.querySelectorAll('[data-tabs]').forEach(group=>{
  const tabs=[...group.querySelectorAll('[role=tab]')];
  function activate(i,focus){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;d.getElementById(t.getAttribute('aria-controls')).hidden=i!==j;});if(focus)tabs[i].focus();}
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(i,false));t.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();activate(next,true);});});
 });
 d.querySelectorAll('[data-quiz]').forEach(form=>{
  const key=form.dataset.quiz,q=qs[key],feedback=form.querySelector('.feedback'),retry=form.querySelector('.retry'),submit=form.querySelector('[type=submit]'),field=form.querySelector('fieldset');
  if(state.passed.includes(key)){feedback.hidden=false;feedback.textContent='Previously completed correctly. You can practice again.';}
  form.addEventListener('submit',e=>{e.preventDefault();const values=q.type==='MATCHING'?[...form.querySelectorAll('select')].map(x=>x.value):[...form.querySelectorAll('input:checked')].map(x=>x.value);const result=grade(q,values);feedback.hidden=false;feedback.className='feedback';if(!result.valid){feedback.textContent=result.message;feedback.focus();return;}
   feedback.classList.add(result.correct?'correct':'incorrect');feedback.innerHTML='<h3>'+(result.correct?'Correct':'Incorrect — review your answer')+'</h3>'+result.feedback;
   if(!state.attempted.includes(key))state.attempted.push(key);if(result.correct&&!state.passed.includes(key))state.passed.push(key);save();field.disabled=true;submit.disabled=true;retry.hidden=false;feedback.focus();
  });
  retry.addEventListener('click',()=>{form.reset();field.disabled=false;submit.disabled=false;retry.hidden=true;feedback.hidden=true;form.querySelector('input,select').focus();});
 });
 d.querySelectorAll('[data-complete]').forEach(button=>button.addEventListener('click',()=>{
  const page=Number(button.dataset.complete),message=d.getElementById('completion-message');
  if(!requiredPassed(qs,state.passed,page)){message.textContent='Complete the required knowledge check(s) correctly before marking this lesson complete.';const first=Object.keys(qs).find(k=>k.startsWith('l'+page+'-')&&qs[k].required&&!state.passed.includes(k));const target=d.getElementById(first+'-quiz');if(target)target.scrollIntoView({block:'center'});return;}
  state.done=recordCompletion(state.done,page);save();progress();
  if(page<3){root.location.href='lesson-'+(page+1)+'.html';return;}
  if(state.done.length===3){message.textContent='Course complete! All three lessons are marked complete.';button.textContent='Course completed ✓';}
  else{message.textContent='Lesson 3 complete. Return to the course menu to finish the remaining lesson(s).';}
 }));
})(globalThis);
