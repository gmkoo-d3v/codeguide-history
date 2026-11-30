import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, '_site');
const scratch = fs.mkdtempSync(path.join(root, '.museum-build-'));
const museumReadmeURL = 'https://github.com/gmkoo-d3v/codeguide-history#readme';
const skillURL = 'https://github.com/gmkoo-d3v/codeguide';
const exhibitRoot = 'exhibits/codeguide-skeleton/generated';
const assetFiles = new Set();
const documentFiles = new Map();
const exampleDirectories = new Set();

function esc(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
function read(name) { return fs.readFileSync(path.join(root, name), 'utf8'); }
function write(name, data) {
  const target = path.join(scratch, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
}
function scan(folder) {
  if (folder === exhibitRoot || folder.startsWith(exhibitRoot + '/')) exampleDirectories.add(folder);
  for (const item of fs.readdirSync(path.join(root, folder), { withFileTypes: true })) {
    const name = path.posix.join(folder, item.name);
    if (item.name.startsWith('.') || item.isSymbolicLink()) continue;
    if (item.isDirectory()) scan(name);
    else if (item.isFile() && name.endsWith('.md')) documentFiles.set(name, read(name));
    else if (item.isFile() && (name.endsWith('.png') || name.endsWith('.txt'))) assetFiles.add(name);
  }
}
function pageFor(name) {
  if (name === 'README.md') return 'museum.html';
  if (name.endsWith('/README.md')) return path.posix.join(path.posix.dirname(name), 'index.html');
  return name.replace(/\.md$/, '.html');
}
function relative(page, target) {
  return path.posix.relative(path.posix.dirname(page), target);
}
function documentTitle(content) { return content.match(/^#\s+(.+)$/m)?.[1] || ''; }
function slug(title) {
  return title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, '').replace(/ /g, '-');
}
function renderMarkdown(source, page, content) {
  const taken = new Set();
  const markdown = new Marked({ gfm: true });
  markdown.use({ renderer: {
    heading({ depth, tokens }) {
      const inline = this.parser.parseInline(tokens);
      const base = slug(inline.replace(/<[^>]*>/g, ''));
      let id = base;
      for (let n=1; taken.has(id); n++) id = base + '-' + n;
      taken.add(id);
      return '<h'+depth+' id="'+esc(id)+'">'+inline+'</h'+depth+'>\n';
    }
  }});
  return markdown.parse(content).replace(/\b(href|src)="([^"]+)"/g, (original, attr, url) => {
    if (url.startsWith('#') || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) return original;
    const [name, suffix=''] = url.split(/(?=[?#])/, 2);
    const resolved = path.posix.join(path.posix.dirname(source), decodeURIComponent(name)).replace(/\/$/, '');
    let target;
    if (documentFiles.has(resolved)) target = resolved==='README.md' && !suffix ? 'index.html' : pageFor(resolved);
    else if (exampleDirectories.has(resolved)) target = resolved+'/index.html';
    else if (assetFiles.has(resolved)) target = resolved;
    else throw new Error(source+' links to an unknown local file: '+url);
    return attr+'="'+relative(page,target)+suffix+'"';
  });
}
function shell(page, title, body) {
  const link = to => relative(page, to);
  return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#faf9f6"><title>'+esc(title)+' · CodeGuide History</title><link rel="icon" href="data:,"><link rel="stylesheet" href="'+link('assets/museum.css')+'"></head><body>'+
    '<a class="skip" href="#main">본문으로</a><header class="mast"><div class="frame mast-inner"><a class="brand" aria-label="CodeGuide History 홈" href="'+link('index.html')+'"><i class="book" aria-hidden="true"></i>CodeGuide <span>History</span></a><nav aria-label="주요 메뉴"><a href="'+link('timeline/01-ai-cli-orchestration.html')+'">개발 과정</a><a href="'+link('exhibits/index.html')+'">전시 자료</a><a href="'+museumReadmeURL+'">GitHub README</a><a class="repo" href="'+skillURL+'">스킬 저장소</a></nav></div></header>'+
    '<main id="main" class="frame">'+body+'</main><footer class="frame"><a href="'+link('index.html')+'">CodeGuide History</a><a href="'+skillURL+'">CodeGuide 사용법·소스 코드</a></footer></body></html>';
}
function section(blocks, title) {
  const start=blocks.findIndex(t=>t.type==='heading' && t.depth===2 && t.text===title);
  if(start<0) throw Error('README section missing: '+title);
  const tail=blocks.slice(start+1);
  const end=tail.findIndex(t=>t.type==='heading' && t.depth<=2);
  return end<0 ? tail : tail.slice(0,end);
}
function deckData(blocks) {
  const items=[];
  for(const token of section(blocks,'현재 CodeGuide 한눈에 보기')) {
    if(token.type==='heading' && token.depth===3) items.push({title:token.text.replace(/^\d+\.\s*/, '')});
    const image=token.tokens?.find(t=>t.type==='image');
    if(image && items.length) Object.assign(items.at(-1),{image:path.posix.normalize(image.href),alt:image.text});
  }
  if(items.length!==4 || items.some(s=>!assetFiles.has(s.image))) throw Error('Expected four slide PNGs from README.');
  return items;
}
const slidePage = n => n===0?'slides/index.html':'slides/'+(n+1)+'.html';
function home(blocks, stages) {
  const title=blocks.find(t=>t.type==='heading').text.split(' — ').at(-1);
  const lead=blocks.find(t=>t.type==='paragraph' && t.tokens[0]?.type==='text').text;
  const timeline=stages.map((name,i)=>'<li><a href="'+pageFor(name)+'"><span class="stage-no">0'+(i+1)+'</span><strong>'+esc(documentTitle(documentFiles.get(name)).replace(/^\d+\.\s*/,''))+'</strong></a></li>').join('');
  const resources=[['museum.html#제-역할과-codeguide의-기능','제 역할과 CodeGuide의 기능'],['architecture/evolution.html','단계별 설계 비교'],['exhibits/index.html','발전사 참고 자료'],['sources/appendix.html','공개 변경 기록과 확인 방법']];
  const body='<section class="hero"><div class="hero-copy"><h1>'+esc(title)+'</h1><p>'+esc(lead)+'</p><div class="actions"><a class="button primary" href="'+slidePage(0)+'">슬라이드 4장 보기</a><a class="button" href="'+pageFor(stages[0])+'">개발 과정 읽기</a></div></div>'+
    '<figure class="plate"><a href="'+pageFor(stages[0])+'" aria-label="초기 AI 역할 분담 전시 읽기"><div class="plate-art"><img src="images/stage-01.png" alt="계획과 검토를 맡은 Claude가 Codex 또는 Gemini CLI에 구현을 맡기는 초기 흐름"></div></a><figcaption><span>첫 번째 변화</span>AI에게 역할 나누기</figcaption></figure></section>'+
    '<section class="home-section"><h2>네 번의 변화</h2><ol class="stages">'+timeline+'</ol></section>'+
    '<section class="home-section library"><h2>더 살펴보기</h2><div>'+resources.map(([to,label])=>'<a href="'+to+'">'+label+'</a>').join('')+'</div></section>';
  write('index.html',shell('index.html',title,body));
}
function gallery(slides, firstStage) {
  for (const [i,slide] of slides.entries()) {
    const page=slidePage(i);
    const menu=slides.map((item,n)=>'<li><a '+(n===i?'aria-current="page" ':'')+'href="'+relative(page,slidePage(n))+'"><span>0'+(n+1)+'</span>'+esc(item.title)+'</a></li>').join('');
    const navLink=(n,label)=>'<a href="'+relative(page,slidePage(n))+'">'+label+'</a>';
    const image=relative(page,slide.image);
    const body='<div class="gallery"><aside><h1>슬라이드 4장</h1><nav aria-label="슬라이드 선택"><ol>'+menu+'</ol></nav></aside><section class="slide-view"><h2>'+esc(slide.title)+'</h2><figure><a href="'+image+'" aria-label="슬라이드 원본 크기로 보기"><img src="'+image+'" width="1600" height="900" alt="'+esc(slide.alt)+'"></a></figure><nav class="pager" aria-label="슬라이드 이동">'+(i>0?navLink(i-1,'이전 장'):'<span></span>')+'<a href="'+image+'">원본 크기</a>'+(i+1<slides.length?navLink(i+1,'다음 장'):'<a href="../'+pageFor(firstStage)+'">개발 과정 읽기</a>')+'</nav></section></div>';
    write(page,shell(page,slide.title,body));
  }
}
function listing(dir) {
  const names=fs.readdirSync(path.join(root,dir)).map(n=>dir+'/'+n);
  const entries=names.flatMap(name=>{
    if(documentFiles.has(name)) return [[pageFor(name),path.posix.basename(name)]];
    if(exampleDirectories.has(name)) return [[name+'/index.html',path.posix.basename(name)+'/']];
    return [];
  });
  const page=dir+'/index.html';
  const html='<article class="reader"><p><a href="'+relative(page,'exhibits/codeguide-skeleton/EXHIBIT.html')+'">CodeGuide 문서 구조 예시</a></p><h1>'+esc(path.posix.basename(dir))+'</h1><ul>'+entries.map(([to,label])=>'<li><a href="'+relative(page,to)+'">'+esc(label)+'</a></li>').join('')+'</ul></article>';
  write(page,shell(page,path.posix.basename(dir),html));
}
try {
  documentFiles.set('README.md',read('README.md'));
  for(const dir of ['timeline','architecture','exhibits','sources','images','slides']) scan(dir);
  const stages=[...documentFiles.keys()].filter(n=>n.startsWith('timeline/')).sort();
  const blocks=new Marked().lexer(documentFiles.get('README.md'));
  home(blocks,stages);
  gallery(deckData(blocks),stages[0]);
  for(const [source,content] of documentFiles) {
    const page=pageFor(source);
    const extra = source==='exhibits/codeguide-skeleton/EXHIBIT.md'
      ? '<p><a href="generated/index.html">생성된 예시 파일 전체 보기</a></p>' : '';
    write(page,shell(page,documentTitle(content)||path.posix.basename(source),'<article class="reader">'+renderMarkdown(source,page,content)+extra+'</article>'));
  }
  for(const dir of exampleDirectories) listing(dir);
  for(const name of assetFiles) write(name,fs.readFileSync(path.join(root,name)));
  write('assets/museum.css',read('site/museum.css'));
  write('.nojekyll','');
  if(fs.existsSync(output) && !fs.existsSync(path.join(output,'.nojekyll'))) throw Error('_site exists and is not a museum build.');
  fs.rmSync(output,{recursive:true,force:true});
  fs.renameSync(scratch,output);
  console.log('Built '+documentFiles.size+' Markdown documents and four slides in _site/');
} finally {
  fs.rmSync(scratch,{recursive:true,force:true});
}
