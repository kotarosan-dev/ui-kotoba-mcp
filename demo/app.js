import { catalog, byId } from '../src/catalog.js';
import { describe } from '../src/spec.js';
import { lookup, intentKey } from '../src/search.js';
import { scene, animateScene } from './scenes.js';

const $ = id => document.getElementById(id);
const query = $('query');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const examples = [
  ['ぎゅっと集まる', 'アイコンがぎゅっと集まってくる'],
  ['右からスッと', '右からスッとパネルが出てくる'],
  ['黄色い下線が伸びる', 'スクロールすると黄色い下線が伸びる'],
  ['一瞬だけ通知', '画面の下に一瞬だけ通知が出る'],
];
const icons = {
  search:'M20.5 20.5 16 16M18 11a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  external:'M7 17 17 7M7 7h10v10',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  replay:'M4 5v6h6M4.4 10a8 8 0 1 1 1.1 7',
  copy:'M8 8h12v13H8z M4 16H3V3h12v1',
  close:'M6 6 18 18M6 18 18 6',
};
const icon = name => `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"><path d="${icons[name]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

let results = [], active, context = '', copyTimer;
function button(text,handler,selected) {
  const item=document.createElement('button');
  item.type='button';
  item.textContent=text;
  if(selected!==undefined) item.setAttribute('aria-pressed',String(selected));
  item.onclick=handler;
  return item;
}

function replay() {
  $('replay').hidden = reduced.matches;
  $('still').hidden = !reduced.matches;
  if (!active) return;
  $('scene').innerHTML = scene(active.id,active.options.indexOf(active.selected)===1,active.direction);
  animateScene($('scene'),reduced.matches);
}

function changeOption(choice) {
  active = describe(active.id,context,choice);
  for(const b of $('modes').children) b.setAttribute('aria-pressed',String(b.textContent===choice));
  showBrief();
  replay();
  $('status').textContent = choice + 'の依頼文に切り替えました。';
}

function showBrief() {
  clearTimeout(copyTimer);
  $('copy-label').textContent='コピー';
  $('brief').textContent=active.brief;
}

function show(id,scroll=false) {
  active=describe(id,context);
  $('no-hit').hidden = true;
  $('answer').hidden = $('related').hidden = false;
  $('category').textContent = active.group;
  $('english').textContent = active.en;
  $('term').textContent = active.ja;
  $('definition').textContent = active.definition;
  $('options').hidden = !active.options.length;
  if (active.options.length) {
    $('question').textContent = describe(id).question;
    const selected=active.selected ?? active.options[0];
    $('modes').replaceChildren(...active.options.map(c=>button(c,()=>changeOption(c),c===selected)));
  }
  showBrief();
  replay();
  const others = [...new Set([...results,...active.related])].filter(n=>n!==id).slice(0,3);
  $('others').replaceChildren(...others.map(other=>{
    const t=byId.get(other);
    const b=button('',()=>show(other,true));
    b.innerHTML=`<span class="preview" aria-hidden="true">${scene(other,false,describe(other).direction)}</span><span>${t.ja}<small>${t.en}</small></span><span class="next">${icon('arrow')}</span>`;
    b.title=t.definition;
    return b;
  }));
  $('status').textContent=active.ja+'。'+active.definition;
  if(scroll) {
    $('term').tabIndex=-1;
    $('term').focus({preventScroll:true});
    if ($('answer').getBoundingClientRect().top < 0) $('answer').scrollIntoView({block:'start'});
  }
}

function search(text) {
  query.value=text;
  query.setCustomValidity('');
  if (!text.trim()) {
    query.setCustomValidity('調べたい動きや機能を入力してください。');
    query.reportValidity();
    return;
  }
  context=intentKey(text);
  examples.forEach(([,q],i)=>$('samples').children[i].setAttribute('aria-pressed',String(q===text)));
  results=lookup(text,5).candidates.map(t=>t.id);
  if(results.length) return show(results[0]);
  active=null;
  $('no-hit').hidden=false;
  $('answer').hidden=$('related').hidden=true;
  $('status').textContent='ぴったりの用語が見つかりません。';
}

$('samples').replaceChildren(...examples.map(([title,q])=>button(title,()=>search(q))));
$('search').onsubmit=e=>{ e.preventDefault(); search(query.value); };
query.oninput=()=>query.setCustomValidity('');
$('home').onclick=e=>{e.preventDefault();search(examples[0][1]);window.scrollTo(0,0);};
$('replay').onclick=replay;
reduced.addEventListener('change',replay);

$('copy').onclick=async()=>{
  const term=active;
  try {
    await navigator.clipboard.writeText(term.ja+'（'+term.en+'）\n'+term.brief);
    if(active!==term)return;
    $('copy-label').textContent='コピーしました';
  } catch {
    if(active!==term)return;
    const range=document.createRange();
    range.selectNodeContents($('brief'));
    const selection=getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('copy-label').textContent='選択した文をコピーしてください';
  }
  $('status').textContent=$('copy-label').textContent;
  clearTimeout(copyTimer);
  copyTimer=setTimeout(()=>$('copy-label').textContent='コピー',2900);
};

const categories=['すべて', ...new Set(catalog.map(t=>t.group))];
$('count').textContent=catalog.length;
function directory(group) {
  for(const b of $('filters').children) b.setAttribute('aria-pressed',String(b.textContent===group));
  const terms=catalog.filter(t=>group==='すべて'||t.group===group);
  $('directory').replaceChildren(...terms.map(t=>{
    const b=button('',()=>{
      $('catalogue').close();
      search(t.ja);
      window.scrollTo(0,0);
    });
    b.innerHTML=`${t.ja}<small>${t.en}</small>`;
    return b;
  }));
  $('directory').scrollTop=0;
}
$('filters').replaceChildren(...categories.map(g=>button(g,()=>directory(g))));
$('browse').onclick=$('all').onclick=()=>{ directory(categories[0]); $('catalogue').showModal(); };
$('close').onclick=()=>$('catalogue').close();
$('catalogue').onclick=e=>{
  if (e.target!==$('catalogue')) return;
  const b=e.target.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) $('catalogue').close();
};
function openPreview() {
  const [id, searchParams] = location.hash.slice(1).split('?');
  const item = byId.get(id);
  if (!item) return search(examples[0][1]);
  const params = new URLSearchParams(searchParams);
  const direction = params.get('from');
  const side = new Map([['left','左から'],['right','右から'],['bottom','下から'],['top','上から']]);
  query.value = (side.get(direction) ?? '') + item.ja;
  context = intentKey(query.value);
  results = [id];
  for (const b of $('samples').children) b.setAttribute('aria-pressed','false');
  show(id);
  const option = active.options[Number(params.get('option')) - 1];
  if (option) changeOption(option);
}
window.addEventListener('hashchange',openPreview);
openPreview();
