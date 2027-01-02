// The interactive course map, used by overview.qmd.
//
// To change the map, edit NODES (the boxes), XEDGES (the dashed links),
// WEEKS and SESS (lectures and labs) below.
(()=>{
const root=document.getElementById('course-map');
if(!root)return;
const NOTES=window.COURSE_MAP_NOTES||{};

const GROUPS={
 core:{label:'The big question',c:'var(--cm-core)'},
 open:{label:'How we talk',c:'var(--cm-yellow)'},
 lens:{label:'Who is affected',c:'var(--cm-green)'},
 tool:{label:'The toolbox',c:'var(--cm-blue)'},
 frame:{label:'Frameworks',c:'var(--cm-purple)'},
 career:{label:'MDS careers',c:'var(--cm-orange)'}
};
const NODES=[
 {id:'core',g:'core',x:500,y:315,w:270,label:'Is AI an extractive industry?',sub:'Does it keep its social license only if it',sub2:'respects the values of those it affects?',
  desc:'AI is built from data, human work and natural resources. A social license means society accepts what an industry does, and society can take it back. Does AI need this too? Who benefits from AI, and what would make AI better?',
  s:['L1','L2','L8','Lab4']},
 {id:'open',g:'open',x:500,y:52,w:290,label:'Many truths through many lenses',sub:'land acknowledgement · class contract',
  desc:'We start with a land acknowledgement, and with Indigenous perspectives from a free CIFAR course. Then we agree on how we talk to each other. Different views are welcome. Share the ideas, but not who said them. Often there is no single right answer, and I will not tell you what to think.',
  s:['L1','L5']},
 {id:'people',g:'lens',x:170,y:160,w:150,label:'People',
  desc:'Who gets something good out of AI, and who gets hurt?',
  items:[['Who benefits from AI, and why do people like it?','L2'],
   ['When AI may be done well: Māori language AI, face analysis after an audit, a model that respects "no", breast screening','L2','L4','L5','L7'],
   ['Artists and writers whose work was used for training without their consent','L2','L5'],
   ['The workers who label data, and what it does to their mental health. In Kenya, TIME reported take-home pay of about $1.32 to $2 an hour. The contractor said $1.46 to $3.74','L2'],
   ['Would you train the AI that takes your job?','L2'],
   ['The workers who take apart our old electronics','L2'],
   ['What you agreed to when you signed up for an AI tool','L5'],
   ['What UBC knows about you, and what it should do with it','L5'],
   ['Sexual deepfakes made without consent','L5'],
   ['Whose breakfast, whose buildings and whose English does AI treat as normal?','Lab1','L4'],
   ['Can AI read your feelings from your face?','L4'],
   ['Things we disagree on, such as diet and religion','L4'],
   ['Fake images, deepfakes, and real stories that people call fake','L4'],
   ['Why your feed shows you what it shows you','L4'],
   ['AI trained on AI, and an internet full of AI slop','L4'],
   ['If AI does it for you, do you forget how to do it?','L7'],
   ['Chatbots that always agree with you','L7'],
   ['Having an AI friend instead of a human one','L7'],
   ['Trusting AI too much, and getting a wrong or late diagnosis','L7'],
   ['A few companies holding most of the power, such as OpenAI, Google and Anthropic','L8'],
   ['Countries fighting over chips and banning each other\'s models','L8']],
  s:['L1','L2','Lab1','L4','L5','L7','L8']},
 {id:'animals',g:'lens',x:130,y:315,w:170,label:'Non-human animals',
  desc:'Animals are often left out when we talk about AI. We start from Sky\'s 2025 ACM FAccT paper: ask AI to draw a farm, and intensive livestock farming goes missing.',
  items:[['What AI gets wrong about farms, and where our food comes from','L4'],
   ['Direct and indirect harm to animals (David Fraser\'s framework)','L2'],
   ['How AI\'s energy use, habitat loss and climate change reach animals far away','L2'],
   ['Who counts? Animals? AI itself?','L8']],
  s:['L1','L2','L4','L8']},
 {id:'env',g:'lens',x:170,y:470,w:150,label:'Environment',
  desc:'AI needs energy, water and minerals. Where do they come from?',
  items:[['The energy it takes to train a model','L2'],
   ['The energy used every time you send a prompt','L2'],
   ['Lithium for batteries, and what mining may mean for flamingos in the Atacama','L2'],
   ['Checking the impact on the environment before we build','L8']],
  s:['L1','L2','L8']},
 {id:'fair',g:'tool',x:800,y:120,w:130,label:'Fairness',sub:'bias · values',desc:'Does the system treat people differently? How would you measure it, and who decides what counts as fair?',s:['Lab1','L3','L4','Lab2']},
 {id:'acct',g:'tool',x:868,y:205,w:150,label:'Accountability',desc:'When AI hurts someone, who has to answer for it? The company that built it, the person who used it, or the government? You will also write a recommendation for a law.',s:['L3','L6','L8','Lab4']},
 {id:'trans',g:'tool',x:885,y:300,w:150,label:'Transparency',desc:'Can we see how an AI system works, and why it gave this answer? We try model cards, SHAP and chain of thought. What a model says about its reasons may not be its real reasons.',s:['L3','Lab2','L6']},
 {id:'priv',g:'tool',x:868,y:395,w:150,label:'Privacy & security',desc:'Did you say yes to your data being used? What can a model remember about you? We look at how data leaks, how to protect it, and how Indigenous communities govern their own data (OCAP®, CARE).',s:['L5','Lab3','L7']},
 {id:'safe',g:'tool',x:800,y:480,w:130,label:'AI safety',sub:'safe for whom?',desc:'Everyone wants AI to be safe. Safe from what, and for whom? We try to break a chatbot, look at how AI can cheat to get a high score, and hear from altruists and their critics.',s:['Lab3','L7']},
 {id:'ethics',g:'tool',x:745,y:52,w:110,label:'Ethics',desc:'How do you decide if something is right? You could follow a rule, add up the good and harm, look at the real situation, care for relationships, or ask what brings a community closer. These don\'t always agree.',s:['L1','Lab1','L4','L7']},
 {id:'mit',g:'frame',x:225,y:590,w:190,label:'MIT AI Risk Repository',sub:'7 domains of AI risk',desc:'A free, public database of AI risks from MIT, sorted into 7 domains. What is missing from it?',s:['L7']},
 {id:'fraser',g:'frame',x:445,y:590,w:232,label:'Fraser: direct & indirect harm',desc:'David Fraser studies animal welfare at UBC. His framework separates the harm we do directly from the harm we cause without meaning to, or without seeing it. We use it for people, animals and the environment.',s:['L2','Lab1']},
 {id:'awl',g:'frame',x:683,y:590,w:228,label:'Lessons from animal welfare',sub:'3Rs · harm and benefit · One Welfare',desc:'People have argued for a long time about how to treat animals in research and farming. What can AI borrow from the rules they made? Take the 3Rs. Replace: do we need AI here at all? Reduce: can a smaller model do it? Refine: can we do less harm each time we use it?',s:['L8']},
 {id:'rock',g:'frame',x:890,y:560,w:170,label:'Role-play & PESTLEe',sub:'from Geoffrey Rockwell',desc:'Geoffrey Rockwell (University of Alberta) made the role-play game we play in Lab 4. You take a side and argue for it, even if you disagree with it.',s:['L8','Lab4']},
 {id:'career',g:'career',x:225,y:52,w:200,label:'MDS careers',sub:'AI evaluation · safety · agents',desc:'Companies need people who can test AI. Which of these jobs would you want?',
  items:[['Testing AI for fairness, privacy and safety','Lab2','L6','Lab3','L8'],
   ['Using an AI to judge another AI, building benchmarks, and reading a model\'s chain of thought','L3','Lab2','L6'],
   ['Checking if an AI really works after launch, and who should pay for the check','L8'],
   ['AI safety jobs','L7'],
   ['Building AI agents at work, and keeping them secure','L7'],
   ['Changing only the name on a résumé to see if the score changes','L3','Lab2'],
   ['Writing a résumé with AI, for a company that reads it with AI','L6']],
  s:['L3','Lab2','L6','Lab3','L7','L8']}
];
const XEDGES=[['fraser','animals'],['fraser','env'],['fraser','people'],['awl','animals'],['awl','env'],['mit','safe'],['career','fair'],['career','trans'],['career','safe'],['career','priv'],['open','ethics'],['open','people'],['rock','acct']];
const WEEKS=[
 {n:'Week 1',theme:'Many lenses, and how AI is made',s:['L1','L2','Lab1']},
 {n:'Week 2',theme:'Fairness and whose values',s:['L3','L4','Lab2']},
 {n:'Week 3',theme:'Privacy, transparency, accountability',s:['L5','L6','Lab3']},
 {n:'Week 4',theme:'Safety, people, and the social license',s:['L7','L8','Lab4']}
];
const SESS={
 L1:{t:'Many truths through many lenses',d:'Can there be more than one truth? You fill in a blank about breakfast, and we use your answers to see how a large language model works. Then we bring back the Sorting Hat from Hogwarts. Should our university use it to decide who gets in, and which major you study?'},
 L2:{t:'Is AI an extractive industry?',d:'Who is really doing the work? We open up a chess machine from 1770, then ask if you would train the AI that replaces you. We follow the workers, the words, the electricity, the water and the minerals behind AI. Who benefits, and who pays for it? We also visit a Māori community that built its own language AI.'},
 Lab1:{t:'Whose world does AI see?',d:'With a partner, you write your own AI policy, talk through a real case and draw a map of it by hand. You ask two AI models the same question. Which ethics do they use? Then you look at AI images. What is missing? Last, you trace where one of those images came from.'},
 L3:{t:'Measuring fairness',d:'Should an AI system see your gender or race? We look at COMPAS, a tool used in US courts, and at three ways to measure fairness. They usually can\'t all be true at once. Is fair the same as 50:50? Can strangers on the internet guess as well as COMPAS? You also meet the AI judge you will test in Lab 2.'},
 L4:{t:'The coded gaze',d:'You draw a farm, and we compare it with what AI draws. Bias can enter an AI system in six places. Can you find them? Whose English and whose culture does AI know best? And how do you tell if an image is real?'},
 Lab2:{t:'Can you trust an AI judge?',d:'You score six made-up résumés. Then an AI judge scores them too, and we change only the name. Does it agree with you? Does it agree with itself? Does a stronger résumé help everyone?'},
 L5:{t:'Privacy, security and data governance',d:'Did anyone ask you before using your data? We look at what models remember, how a chatbot\'s hidden instructions can leak, how a coin flip can keep your secret, what UBC knows about you, and Indigenous data sovereignty (OCAP®, CARE). Content note: we talk about sexual deepfakes in this lecture.'},
 L6:{t:'Transparency and accountability',d:'Can you trust what an AI says about itself? We meet a horse and a hospital AI that got the right answer for the wrong reason. Then we look at model cards, chain of thought, benchmarks and AI judges, and where each one falls short. When something goes wrong, who is accountable? We look at what Canada is doing.'},
 Lab3:{t:'Can your chatbot keep a secret?',d:'One of you hides a fake secret in a chatbot. Your partner tries to get it out. Then you fix the chatbot and try the same attacks again. This lab is shorter, because it\'s quiz week.'},
 L7:{t:'What is "safety", and safe for whom?',d:'What does "safe" mean, and who gets to decide? We look at AI that cheats to get a high score, chatbots that always agree with you, chatbots that are too careful, and attacks on AI agents. We hear from altruists, then from their critics. We also look at how AI was tested for breast screening.'},
 L8:{t:'Keeping the social license',d:'Cars used to be much more dangerous. How did they become safer, and can AI do the same? How much should a government do? We look at who holds the power, AI rules in Europe, what animal welfare can teach us, and jobs in AI evaluation. Can we also choose not to build it?'},
 Lab4:{t:'The AI ethics role-play',d:'You play a company, a safety researcher, a regulator, a community group or a journalist, and AI keeps changing every round. Then you write to a Canadian Member of Parliament and recommend a law.'}
};
const KIND=id=>id.startsWith('Lab')?'Lab':'Lecture';
const SCOL=id=>id.startsWith('Lab')?'var(--cm-orange)':'var(--cm-blue)';
const byId=Object.fromEntries(NODES.map(n=>[n.id,n]));
root.innerHTML=`<div class="cm-layout">
<div class="cm-map"><div class="cm-mapbox"><svg viewBox="0 0 1000 640" role="group" aria-label="Concept map of the course"></svg></div><div class="cm-legend"></div></div>
<div class="cm-panel" aria-live="polite"></div>
<div class="cm-weeks"></div>
</div>`;
const svg=root.querySelector('svg'),panel=root.querySelector('.cm-panel'),NS='http://www.w3.org/2000/svg';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// group captions
[['Who is affected',40,92],['The toolbox',820,26],['Frameworks',130,556],['How we talk',440,18]].forEach(([t,x,y])=>{el('text',{x,y,class:'grp'}).textContent=t});
// edges
const edges=[];
NODES.forEach(n=>{if(n.id!=='core'){edges.push({a:'core',b:n.id,e:el('line',{x1:500,y1:315,x2:n.x,y2:n.y,class:'edge'})})}});
XEDGES.forEach(([a,b])=>{const A=byId[a],B=byId[b];edges.push({a,b,e:el('line',{x1:A.x,y1:A.y,x2:B.x,y2:B.y,class:'edge x'})})});
// nodes
NODES.forEach(n=>{
  const g=el('g',{class:`node g-${n.g}`,tabindex:0,role:'button','aria-label':n.label,style:`--c:${GROUPS[n.g].c}`});
  const lines=[n.sub,n.sub2].filter(Boolean),h=n.id==='core'?84:(lines.length?48:34);
  // an opaque layer under the tinted box, so the lines don't show through
  ['base','box'].forEach(c=>el('rect',{class:c,x:n.x-n.w/2,y:n.y-h/2,width:n.w,height:h,rx:n.id==='core'?14:9},g));
  const t=el('text',{x:n.x,y:n.y-(lines.length?(n.id==='core'?18:5):-5),'text-anchor':'middle'},g);t.textContent=n.label;
  if(n.id==='core')t.setAttribute('class','core');
  lines.forEach((s,i)=>{const st=el('text',{x:n.x,y:n.y+(n.id==='core'?6+i*16:12),'text-anchor':'middle',class:'sub'},g);st.textContent=s});
  g.addEventListener('click',()=>select('n',n.id));
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select('n',n.id)}});
  n.g_el=g;
});
// legend
root.querySelector('.cm-legend').innerHTML=Object.values(GROUPS).map(g=>`<span><i style="--c:${g.c}"></i>${g.label}</span>`).join('');
// weeks
root.querySelector('.cm-weeks').innerHTML=WEEKS.map(w=>`<div class="wkcol"><div class="tag">${w.n}</div><div class="theme">${w.theme}</div>${w.s.map(id=>`<button class="sess" data-s="${id}" style="--c:${SCOL(id)}"><b>${id.replace('L','Lecture ').replace('Lecture ab','Lab ')}</b><span>${esc(SESS[id].t)}</span></button>`).join('')}</div>`).join('');
root.querySelectorAll('.sess').forEach(b=>b.addEventListener('click',()=>select('s',b.dataset.s)));

let cur=null;
const nice=id=>id.startsWith('Lab')?id.replace('Lab','Lab '):id.replace('L','Lecture ');
const note=id=>NOTES[id]?`<p class="tag">Note</p><p>${esc(NOTES[id])}</p>`:'';
function sessBtns(list){return `<div class="cm-links">${list.map(s=>`<button class="sbtn" data-go="${s}">${nice(s)}</button>`).join('')}</div>`}
function overview(){
  return `<span class="tag">The big question</span><h2>Is AI an extractive industry?</h2><p>Does it keep its social license to operate only if it respects the values of the society it affects?</p><p>We come back to this question every week. Your answer may change along the way.</p>`;
}
function select(kind,id){
  if(cur&&cur.kind===kind&&cur.id===id){cur=null;render();return}
  cur={kind,id};render();
}
function render(){
  let liveNodes=null,liveSess=null;
  if(!cur){panel.innerHTML=overview()}
  else if(cur.kind==='n'){
    const n=byId[cur.id];liveNodes=new Set([n.id]);liveSess=new Set(n.s);
    edges.forEach(e=>{if(e.a===n.id)liveNodes.add(e.b);if(e.b===n.id)liveNodes.add(e.a)});
    panel.innerHTML=`<span class="tag">${GROUPS[n.g].label}</span><h2>${esc(n.label)}</h2><p>${esc(n.desc)}</p>`+
      (n.items?`<ul>${n.items.map(([t,...ss])=>`<li>${esc(t)} <span class="tag">${ss.map(nice).join(', ')}</span></li>`).join('')}</ul>`:'')+
      `<p class="tag">Where we cover it</p>${sessBtns(n.s)}${note(n.id)}<button class="reset" data-reset>Show everything</button>`;
  } else {
    const S=SESS[cur.id];liveSess=new Set([cur.id]);liveNodes=new Set(NODES.filter(n=>n.s.includes(cur.id)).map(n=>n.id));
    const wk=WEEKS.find(w=>w.s.includes(cur.id));
    panel.innerHTML=`<span class="tag">${wk.n} · ${KIND(cur.id)}</span><h2>${nice(cur.id)}: ${esc(S.t)}</h2><p>${esc(S.d)}</p><p class="tag">Ideas we use</p><div class="cm-links">${[...liveNodes].map(i=>`<button class="sbtn" data-node="${i}">${esc(byId[i].label)}</button>`).join('')}</div>${note(cur.id)}<button class="reset" data-reset>Show everything</button>`;
  }
  NODES.forEach(n=>{n.g_el.classList.toggle('dim',!!liveNodes&&!liveNodes.has(n.id));n.g_el.classList.toggle('sel',!!cur&&cur.kind==='n'&&cur.id===n.id)});
  edges.forEach(e=>e.e.classList.toggle('dim',!!liveNodes&&!(liveNodes.has(e.a)&&liveNodes.has(e.b))));
  root.querySelectorAll('.sess').forEach(b=>{b.classList.toggle('dim',!!liveSess&&!liveSess.has(b.dataset.s));b.classList.toggle('sel',!!cur&&cur.kind==='s'&&cur.id===b.dataset.s)});
  panel.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>select('s',b.dataset.go));
  panel.querySelectorAll('[data-node]').forEach(b=>b.onclick=()=>select('n',b.dataset.node));
  panel.querySelectorAll('[data-reset]').forEach(b=>b.onclick=()=>{cur=null;render()});
}
render();
})();
