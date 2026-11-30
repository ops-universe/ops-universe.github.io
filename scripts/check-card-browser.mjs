import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {spawn} from 'node:child_process';
import {readFileSync,mkdirSync,writeFileSync,readdirSync,statSync} from 'node:fs';
const require=createRequire(resolve(process.argv[2],'package.json'));
const {chromium}=require('playwright');
const axe=require('@axe-core/playwright'),AxeBuilder=axe.default??axe.AxeBuilder??axe;
const baseline=resolve(process.argv[3]),evidence=resolve('card-evidence');
mkdirSync(evidence,{recursive:true});
const widths=[360,768,1024,1440,1920],palettes=['aurora','graphite','forest'],modes=['dark','light'];
const sitemapRoutes=path=>[...readFileSync(path,'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>new URL(x[1]).pathname);
const routes=[...sitemapRoutes(resolve(baseline,'public/sitemap.xml')),'/404'];
const currentRoutes=sitemapRoutes('public/sitemap.xml');
assert.equal(new Set(routes).size,routes.length);
assert.equal(new Set(currentRoutes).size,currentRoutes.length);
assert.ok(routes.filter(p=>p!=='/404').every(p=>currentRoutes.includes(p)),'Existing routes must remain');
const docsRoutes=currentRoutes.filter(p=>p==='/docs'||p.startsWith('/docs/'));
assert.ok(docsRoutes.length>0,'Documentation routes missing');
assert.ok(docsRoutes.includes('/docs/real-world-ai-applications'),'Industry applications guide missing');
const file=p=>p==='/'?'index.html':p.slice(1)+'.html';
const data=JSON.parse(readFileSync('src/data/catalog.generated.json','utf8'));
const server=(cwd,port)=>spawn(process.execPath,[resolve(cwd,'node_modules/vite/bin/vite.js'),'preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{cwd,stdio:'inherit'});
const servers=[server(process.cwd(),4173),server(baseline,4174)];
const report={baseline:'3906eaa704235d6dfa796cb3004b617fdba1a892',static:[],responsive:[],details:[],accessibility:[],screenshots:[],failures:[]};
let browser;
const check=(ok,message)=>{if(!ok)report.failures.push(message);};
const wait=async port=>{for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:'+port+'/')).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw Error('preview unavailable '+port);};
const snapshot=(html)=>{const doc=new DOMParser().parseFromString(html,'text/html'),main=doc.querySelector('#main');return {text:main?.textContent?.replace(/\s+/g,' ').trim(),headings:[...doc.querySelectorAll('h1,h2,h3,h4')].map(x=>[x.tagName,x.textContent?.replace(/\s+/g,' ').trim()]),links:[...doc.querySelectorAll('a[href]')].map(x=>[x.getAttribute('href'),x.textContent?.replace(/\s+/g,' ').trim(),x.getAttribute('aria-label')]),buttons:[...doc.querySelectorAll('button')].map(x=>[x.textContent?.replace(/\s+/g,' ').trim(),x.getAttribute('aria-label')]),seo:[...doc.querySelectorAll('title,meta[name=description],meta[name=robots],link[rel=canonical],meta[property^="og:"],meta[name^="twitter:"]')].map(x=>x.outerHTML)};};
const sig=async page=>page.evaluate(()=>{const el=document.querySelector('[data-catalog-detail]');return {text:el?.textContent?.replace(/\s+/g,' ').trim(),links:[...el?.querySelectorAll('a[href]')??[]].map(x=>[x.getAttribute('href'),x.textContent?.trim()])};});
const load=async(page,port,path)=>{await page.goto('http://127.0.0.1:'+port+path,{waitUntil:'domcontentloaded'});await page.locator('#main').waitFor();await page.waitForFunction(()=>document.documentElement.dataset.theme!==undefined);};
const reveal=async page=>{await page.evaluate(()=>{document.querySelectorAll('#main [style*="opacity: 0"]').forEach(el=>{if(!el.closest('[aria-hidden=true]'))el.style.opacity='1';});});};
const safe=p=>p==='/'?'home':p.slice(1).replaceAll('/','-');
const axeScan=async(page,selector)=>{const res=await new AxeBuilder({page}).include(selector).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();return res.violations.map(x=>({id:x.id,count:x.nodes.length,examples:x.nodes.slice(0,3).map(n=>({target:n.target,summary:n.failureSummary}))}));};
try{
 await Promise.all([wait(4173),wait(4174)]);
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',colorScheme:'dark'});
 await context.route('**/*',route=>/^http:\/\/127\.0\.0\.1:(4173|4174)\//.test(route.request().url())?route.continue():route.abort());
 const page=await context.newPage(),old=await context.newPage();
 // Compare static page output with the same pinned data, not changing live counters.
 for(const p of routes){
  const before=await page.evaluate(snapshot,readFileSync(resolve(baseline,'dist',file(p)),'utf8'));
  const after=await page.evaluate(snapshot,readFileSync(resolve('dist',file(p)),'utf8'));
  // The new navigation link is intentional; retain strict comparison of every legacy link.
  const addedLinks=after.links.filter(x=>x[0]==='/docs'&&x[1]==='Documentation');
  check(addedLinks.length>=1,'Documentation navigation missing '+p);
  after.links=after.links.filter(x=>!(x[0]==='/docs'&&x[1]==='Documentation'));
  for(const key of Object.keys(before))check(JSON.stringify(before[key])===JSON.stringify(after[key]),'Static '+key+' mismatch '+p);
  report.static.push({route:p,match:JSON.stringify(before)===JSON.stringify(after)});
 }
 for(const palette of palettes)for(const mode of modes){
  for(const tab of [page,old]){
   await tab.goto('http://127.0.0.1:'+(tab===page?4173:4174)+'/');
   await tab.evaluate(({palette,mode})=>{localStorage.setItem('ou-palette',palette);localStorage.setItem('ou-theme',mode);},{palette,mode});
  }
  for(const p of routes){
   await Promise.all([load(page,4173,p),load(old,4174,p)]);
   await page.waitForFunction(({palette,mode})=>document.documentElement.dataset.theme===mode&&document.documentElement.dataset.palette===palette,{palette,mode});
   for(const width of widths){
    await page.setViewportSize({width,height:900});
    const metrics=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,cards:document.querySelectorAll('#main .ops-card').length,cardOverflow:[...document.querySelectorAll('#main .ops-card')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible').map(e=>e.textContent?.slice(0,80))}));
    if(metrics.overflow>1){
     const offenders=await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{
       const r=e.getBoundingClientRect();
       if(r.right<=document.documentElement.clientWidth+1&&r.left>=-1)return false;
       for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){if(/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)){const b=a.getBoundingClientRect();if(b.left>=-1&&b.right<=document.documentElement.clientWidth+1)return false;}}
       return r.width>0&&r.height>0;
     }).slice(0,12).map(e=>({tag:e.tagName,classes:typeof e.className==='string'?e.className:'svg',left:Math.round(e.getBoundingClientRect().left),right:Math.round(e.getBoundingClientRect().right),text:e.textContent?.slice(0,60)})));
     console.log('Overflow diagnostics',p,palette,mode,width,JSON.stringify(offenders));
    }
    check(metrics.overflow<=1,'Page overflow '+p+' '+palette+' '+mode+' '+width+' '+metrics.overflow);
    if(p.startsWith('/blog/')&&width===360){
     const codePanels=await page.locator('figure.ops-card-technical pre').evaluateAll(nodes=>nodes.map(e=>({width:e.clientWidth,content:e.scrollWidth,overflow:getComputedStyle(e).overflowX,keyboard:e.tabIndex})));
     check(codePanels.every(x=>x.width>0&&x.width<=width&&x.overflow==='auto'&&x.keyboard===0),'Code panel not locally scrollable or keyboard reachable '+p+' '+palette+' '+mode);
    }
    check(metrics.cardOverflow.length===0,'Card overflow '+p+' '+palette+' '+mode+' '+width+' '+metrics.cardOverflow.join('|'));
    check(metrics.cards>0,'No migrated cards '+p);
    if(p==='/projects'){
     const sample=await page.locator('[data-product-id="evalops"] [data-catalog-item="grid"]').evaluate(e=>{
      const header=e.querySelector('.ops-card-header'),footer=e.querySelector('.ops-card-footer'),title=e.querySelector('.ops-card-title');
      return {accent:parseFloat(getComputedStyle(e).borderTopWidth),flow:getComputedStyle(header).flexDirection,footer:getComputedStyle(footer).display,title:parseFloat(getComputedStyle(title).fontSize),surface:getComputedStyle(e).backgroundColor,footerSurface:getComputedStyle(footer).backgroundColor};
     });
     check(sample.accent>=3&&sample.flow==='column'&&sample.footer==='grid'&&sample.title>=18&&sample.surface!==sample.footerSurface,'Catalog visual hierarchy absent '+palette+' '+mode+' '+width);
    }
    report.responsive.push({route:p,palette,mode,width,...metrics});
    if(palette==='aurora'&&mode==='dark'&&(width===360||width===1440)){
     await old.setViewportSize({width,height:900});
     await Promise.all([reveal(old),reveal(page)]);
     const name=safe(p)+'-'+width;
     await old.screenshot({path:resolve(evidence,'before-'+name+'.png'),fullPage:true,animations:'disabled'});
     await page.screenshot({path:resolve(evidence,'after-'+name+'.png'),fullPage:true,animations:'disabled'});
     report.screenshots.push(name);
    }
   }
   // Compare against inherited accessibility issues; any new or increased rule is a regression.
   await Promise.all([page.setViewportSize({width:1440,height:900}),old.setViewportSize({width:1440,height:900})]);
   await Promise.all([reveal(page),reveal(old)]);
   const before=await axeScan(old,'#main'),after=await axeScan(page,'#main');
   for(const issue of after)check(issue.count<=(before.find(x=>x.id===issue.id)?.count??0),'Accessibility regression '+p+' '+palette+' '+mode+' '+issue.id+' '+issue.count);
   report.accessibility.push({route:p,palette,mode,before,after});
   console.log('Card route matrix',p,palette,mode,'five widths; axe',before.map(x=>x.id+':'+x.count).join(','),'->',after.map(x=>x.id+':'+x.count).join(','));
  }
 }
 // New documentation pages have no historical baseline: verify their own contract.
 for(const p of docsRoutes){
  const html=readFileSync(resolve('dist',file(p)),'utf8');
  const parsed=await page.evaluate(snapshot,html);
  check(!/supplier onboarding|SKU mappings|SOP[- ]?Co[- ]?Pilot/i.test(parsed.text??''),'Retired personal example '+p);
  check(parsed.headings.filter(x=>x[0]==='H1').length===1,'Documentation heading '+p);
  check(parsed.text?.includes('Developer preview.'),'Documentation maturity notice '+p);
  check(parsed.seo.some(x=>x.includes('https://ops-universe.github.io'+p+'"')),'Documentation canonical '+p);
  check(parsed.links.some(x=>x[0]==='/docs'&&x[1]==='Documentation'),'Documentation navigation '+p);
 }
 for(const palette of palettes)for(const mode of modes){
  await page.goto('http://127.0.0.1:4173/');
  await page.evaluate(({palette,mode})=>{localStorage.setItem('ou-palette',palette);localStorage.setItem('ou-theme',mode);},{palette,mode});
  for(const p of ['/docs','/docs/products/evalops','/docs/organisations','/docs/real-world-ai-applications']){
   await load(page,4173,p);
   await page.waitForFunction(({palette,mode})=>document.documentElement.dataset.theme===mode&&document.documentElement.dataset.palette===palette,{palette,mode});
   for(const width of widths){
    await page.setViewportSize({width,height:900});
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'Documentation overflow '+p+' '+palette+' '+mode+' '+width);
   }
   await page.setViewportSize({width:1440,height:900});
   const issues=await axeScan(page,'#main');
   check(issues.length===0,'Documentation accessibility '+p+' '+palette+' '+mode+' '+JSON.stringify(issues));
  }
 }
 await page.setViewportSize({width:1440,height:900});
 await load(page,4173,'/docs');
 await page.getByRole('textbox',{name:'Search documentation'}).fill('evalOps');
 await page.getByRole('navigation',{name:'Documentation',exact:true}).getByRole('link',{name:'evalOps',exact:true}).click();
 await page.waitForURL('**/docs/products/evalops');
 await page.getByRole('heading',{name:'evalOps',exact:true}).waitFor();
 report.documentation={staticRoutes:docsRoutes.length,responsiveCases:palettes.length*modes.length*4*widths.length,search:true};
 // All canonical detail states and link gates; compare each content signature.
 await Promise.all([page.setViewportSize({width:390,height:900}),old.setViewportSize({width:390,height:900})]);
 for(const p of data.products){
  const path='/projects?open='+encodeURIComponent(p.name);
  await Promise.all([load(page,4173,path),load(old,4174,path)]);
  await Promise.all([page.locator('[data-catalog-detail="'+p.id+'"]').waitFor(),old.locator('[data-catalog-detail="'+p.id+'"]').waitFor()]);
  const [before,after]=await Promise.all([sig(old),sig(page)]);
  check(JSON.stringify(before)===JSON.stringify(after),'Detail content/links mismatch '+p.id);
  const dialog=page.getByRole('dialog');
  check(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth+2),'Detail overflow '+p.id);
  if(!p.repositoryUrl)check(await dialog.locator('a[href^="https://github.com/ops-universe/'+p.name+'"]').count()===0,'Restricted link '+p.id);
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  report.details.push(p.id);
 }
 const assets=dir=>readdirSync(dir).filter(n=>/\.(js|css)$/.test(n)).reduce((sum,n)=>sum+statSync(resolve(dir,n)).size,0);
 report.bundleBytes={before:assets(resolve(baseline,'dist/assets')),after:assets(resolve('dist/assets'))};
 check(report.bundleBytes.after<=report.bundleBytes.before+65000,'Bundle growth >65KB uncompressed (30KB legacy + 35KB documentation allowance)');
 console.log('Card coverage:',report.static.length,'routes;',report.responsive.length,'responsive combinations;',report.details.length,'product states;',report.accessibility.length,'axe comparisons;',report.screenshots.length,'before/after pairs');
 assert.equal(report.failures.length,0,report.failures.join('\n'));
}finally{
 writeFileSync(resolve(evidence,'report.json'),JSON.stringify(report,null,2));
 if(browser)await browser.close();
 for(const s of servers)s.kill('SIGTERM');
}
