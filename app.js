const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const platforms = {windows:'Windows',mac:'macOS',linux:'Linux'};
const repo = p => 'https://github.com/qiyuanhuakai/' + p.id;
const releaseData = typeof releases === 'undefined' ? {} : releases;
const releaseLink = (p, tag) => repo(p) + '/releases' + (tag ? '/tag/' + tag : '');
const assetLink = (p, build) => repo(p) + '/releases/download/' + build.tag + '/' + build.file;
const statusBadge = p => p.status ? `<span class="product-status${p.status === '稳定版' ? ' stable' : ''}">${p.status}</span>` : '';
const find = id => products.find(p => p.id === id);
const logo = p => `<img class="logo" width="64" height="64" src="assets/${p.icon}" alt="">`;
const external = (url, text, cls='') => `<a href="${url}" class="${cls}" rel="noopener" target="_blank">${text}</a>`;
const system = navigator.userAgent;
let os = /Macintosh/.test(system) ? 'mac' : /Linux/.test(system) && !/Android/.test(system) ? 'linux' : 'windows';
let arch = os === 'mac' ? 1 : 0;
let filter = 'all';

function syncTheme(){
  const dark = document.documentElement.classList.contains('dark');
  $('#mode').setAttribute('aria-pressed',String(dark));
  $('#mode').innerHTML = icon(dark?'sun':'moon');
}
$('#mode').onclick=()=>{
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('deziro-dark',String(dark)); } catch {}
  syncTheme();
};
syncTheme();

const categories = {all:'全部',...platforms,code:'开发者'};
$('#filters').innerHTML = Object.entries(categories).map(([key,name]) =>
  `<button data-filter="${key}" aria-pressed="${key==='all'}">${key==='all'?'':icon(key)}${name}</button>`
).join('');
function card(p){
  const systems = p.downloads ? Object.keys(p.downloads).map(k=>
    `<span title="${platforms[k]}" aria-label="${platforms[k]}" role="img">${icon(k)}</span>`
  ).join('') : `${icon('code')} React / MyGo Native`;
  return `<article class="card" data-id="${p.id}">
    <div class="identity">${logo(p)}<div><h3><a href="#${p.id}">${p.name}</a></h3><div class="product-meta"><span>${p.type}</span>${statusBadge(p)}</div></div></div>
    <p>${p.description}</p>
    <div class="bottom"><span class="systems">${systems}</span><span class="more">${p.examples?'接入指南':'产品详情'}</span></div>
  </article>`;
}
$('#catalog').innerHTML = products.map(card).join('');
$('#filters').onclick = e => {
  const button = e.target.closest('button');
  if(!button) return;
  filter=button.dataset.filter;
  for(const el of $('#filters').children) el.setAttribute('aria-pressed',String(el===button));
  for(const el of $('#catalog').children){
    const p=find(el.dataset.id);
    el.hidden=filter!=='all' && !(filter==='code'?p.examples:p.downloads?.[filter]);
  }
  if(platforms[filter]) {setOS(filter); renderDownloads();}
};

function setOS(next){
  if(os!==next) {os=next;arch=os==='mac'?1:0;}
}
const options = (items,selected) => Object.entries(items).map(([k,v])=>
  `<option value="${k}" ${k===String(selected)?'selected':''}>${v}</option>`).join('');
function controls(items=platforms,architectures=[0,1]){
  const names = os==='mac'?['Intel','Apple 芯片']:['x64','ARM64'];
  const choices = Object.fromEntries(architectures.map(index => [index, names[index]]));
  return `<label><select aria-label="操作系统" data-choice="os">${options(items,os)}</select></label>
    <label><select aria-label="处理器架构" data-choice="arch" ${architectures.length===1?'disabled':''}>${options(choices,arch)}</select></label>`;
}
function available(p){return releaseData[p.id]?.builds?.[os]?.[arch];}
function pkg(p){
  const build = available(p);
  const architecture = (os === 'mac' ? ['Intel','Apple 芯片'] : ['x64','ARM64'])[arch];
  const migration = p.migrationTag ? external(releaseLink(p,p.migrationTag),'迁移说明','migration') : '';
  if (!build) {
    const tag = releaseData[p.id]?.tag;
    if (p.exactArch) {
      return `<div class="build"><div><span role="status">暂无 ${platforms[os]} ${architecture} 安装包</span>${migration}
        <small>请核对所选架构，或稍后再试。</small></div></div>`;
    }
    return `<div class="build"><div>${external(releaseLink(p,tag),tag || 'GitHub Releases','version')}<small>请在发布页查看 ${architecture} 安装包</small></div></div>`;
  }
  const rule = p.downloads[os];
  const notes = [rule.note, build.preview && '预览版', architecture].filter(Boolean).join(' · ');
  const format = {exe:'EXE',dmg:'DMG',deb:'DEB',zip:'ZIP','tar.gz':'TAR.GZ',AppImage:'AppImage'}[rule.format];
  const version = build.tag === p.migrationTag
    ? external(releaseLink(p,build.tag),build.tag+' <span class="migration">迁移说明</span>','version')
    : external(releaseLink(p,build.tag),build.tag,'version') + migration;
  return `<div class="build"><div>${version}<small>${notes}</small></div>
    <a class="btn primary compact" href="${assetLink(p,build)}" aria-label="下载 ${p.name} ${platforms[os]} ${architecture}">${icon('download')}下载 ${format}</a></div>`;
}
function renderDownloads(){
  $('#platform').innerHTML=controls();
  $('#packages').innerHTML=products.filter(p=>p.downloads?.[os] && (p.exactArch || available(p) || !releaseData[p.id]?.builds?.[os]?.some(Boolean))).map(p=>`<div class="line">
    <a class="identity" href="#${p.id}">${logo(p)}<span class="download-name"><strong>${p.name}</strong>${statusBadge(p)}</span></a>${pkg(p)}</div>`).join('') || '<p>当前系统和架构没有匹配的安装包。</p>';
}
renderDownloads();

const dialog=$('#detail');
const pane=$('#pane');
let savedPlatform;
const current=()=>find(location.hash.slice(1));
function renderInstaller(p){
  const supported = Object.fromEntries(Object.keys(p.downloads).map(k=>[k,platforms[k]]));
  if(!supported[os])setOS(Object.keys(supported)[0]);
  const builds = releaseData[p.id]?.builds?.[os];
  const matches = [0,1].filter(index => p.exactArch || builds?.[index]);
  if (matches.length && !matches.includes(arch)) arch = matches[0];
  $('#installer').innerHTML=`<div class="selects">${controls(supported,matches.length ? matches : [0,1])}</div>${pkg(p)}
    ${external(repo(p)+'/releases','查看全部版本和安装格式','minor')}`;
}
document.addEventListener('change',e=>{
  const key=e.target.dataset.choice;
  if(!key)return;
  if(key==='os')setOS(e.target.value);
  else arch=Number(e.target.value);
  const scope=e.target.closest('.selects').parentElement;
  if(dialog.open)renderInstaller(current());
  else renderDownloads();
  scope.querySelector('[data-choice="'+key+'"]').focus({preventScroll:true});
});

function renderExample(p,key){
  const sample=p.examples[key];
  const data = releaseData[p.id];
  const command = key === 'React'
    ? data?.react && 'pnpm add ' + assetLink(p,data.react)
    : data?.tag && 'go get github.com/qiyuanhuakai/deziro-ui/packages/ui-native/controls@' + data.tag;
  $('#example').innerHTML=`<div class="seg">${Object.keys(p.examples).map(k=>
    `<button data-lib="${k}" aria-pressed="${k===key}">${k}</button>`).join('')}</div>
    ${command ? `<div class="command"><code>${command}</code><button class="iconBtn" aria-label="复制安装命令">${icon('copy')}</button></div>` : ''}
    <p class="hint">${external(releaseLink(p,data?.tag),data?.tag || 'GitHub Releases','version')}</p>
    <div class="sample">${external(repo(p)+'/tree/main/examples/'+sample.path,'打开 '+key+' 示例','minor')}<span role="status"></span></div>`;
  $('#example .seg').onclick=e=>{
    if(!e.target.dataset.lib)return;
    renderExample(p,e.target.dataset.lib);
    $('#example [aria-pressed=true]').focus({preventScroll:true});
  };
  const copy = $('#example .command button');
  if (copy) copy.onclick=async()=>{
    const code=$('#example code'), status=$('#example [role=status]');
    try{await navigator.clipboard.writeText(command);status.textContent='已复制';}
    catch{window.getSelection().selectAllChildren(code);status.textContent='已选中，请手动复制';}
  };
}

function preview(p){
  const demo = releaseData[p.id]?.demo;
  if(p.shot)return `<figure><img src="assets/${p.shot}" alt="${p.caption}"><figcaption>${p.caption}</figcaption>
    ${p.video?external(repo(p)+'/'+p.video,'下载《桃花精灵》短片 · MP4','minor'):''}
    ${demo?external(assetLink(p,demo),'下载交互演示 · HTML','minor'):''}</figure>`;
  if(p.visual==='canvas')return '<div class="demo"><div><kbd>B</kbd>透明画布 / 白板</div><div><kbd>Tab</kbd>局部放大书写</div></div>';
  if(p.visual==='keys')return '<div class="demo"><div><kbd>Ctrl</kbd><kbd>Ctrl</kbd>搜索</div><div><kbd>Alt</kbd><kbd>Alt</kbd>启动台</div></div>';
  return '<div class="demo pad"><div><kbd>A</kbd>鼠标左键</div><div><kbd>B</kbd>鼠标右键</div><small>自定义映射示例</small></div>';
}
function showDetails(){
  const p=current();
  if(!p){ if(dialog.open)dismiss(); return; }
  if(!dialog.open)savedPlatform={os,arch};
  pane.innerHTML=`<div class="identity">${logo(p)}<div><h2 id="productName">${p.name}</h2><div class="product-meta"><span>${p.type}</span>${statusBadge(p)}</div></div></div>
    <div class="detailBody"><div class="preview">${preview(p)}</div>
    <div class="info">${p.features.map(([name,txt])=>`<h3>${name}</h3><p>${txt}</p>`).join('')}
    <div class="sources">${external(repo(p)+'/'+(p.doc||'#readme'),'使用说明')}${external(repo(p),icon('github')+'源代码')}</div></div></div>
    ${p.examples?'<section id="example"></section>':'<section id="installer"></section>'}`;
  if(p.examples)renderExample(p,'React');
  else renderInstaller(p);
  dialog.showModal();
  dialog.querySelector('.scroll').scrollTop=0;
}
function dismiss(){
  if(current()) history.replaceState(null,'',location.pathname+location.search+'#'+(returnTo||'products'));
  if(savedPlatform)({os,arch}=savedPlatform);
  dialog.close();
}
let returnTo;
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link||!find(link.hash.slice(1))||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  returnTo=link.closest('section')?.id;
  history.pushState(null,'',link.hash);
  showDetails();
});
dialog.querySelector('.close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss();};
dialog.onclick=e=>{if(e.target===dialog)dismiss();};
window.addEventListener('hashchange',showDetails);
showDetails();
