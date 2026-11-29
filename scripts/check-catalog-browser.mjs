import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {spawn} from 'node:child_process';
const require=createRequire(resolve(process.argv[2],'package.json'));
const {chromium}=require('playwright');
const axe=require('@axe-core/playwright');const AxeBuilder=axe.default??axe.AxeBuilder??axe;
const server=spawn(process.execPath,[resolve('node_modules/vite/bin/vite.js'),'preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'});
let browser;
try{
 const url='http://127.0.0.1:4173/projects';
 let ready=false;for(let i=0;i<50;i++){try{if((await fetch(url)).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200));}
 assert.ok(ready,'preview not ready');
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce',colorScheme:'dark'});
 const page=await context.newPage();
 await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4173/')?route.continue():route.abort());
 await page.goto('http://127.0.0.1:4173/');
 const home=page.locator('[data-home-catalog]');
 await home.waitFor();
 assert.equal(await home.locator('[data-home-product-id]').count(),51);
 assert.equal(await home.locator('[data-home-catalog-domain]').count(),8);
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:900});
  assert.ok(await home.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'home catalog overflow '+width);
 }
 for(const colorScheme of ['dark','light']){
  await page.emulateMedia({colorScheme});
  await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,colorScheme);
  const result=await new AxeBuilder({page}).include('[data-home-catalog]').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.equal(result.violations.length,0,'Home catalog axe '+colorScheme+' '+JSON.stringify(result.violations.map(v=>v.id)));
 }
 await home.locator('[data-home-product-id="marketplaceops"]').click();
 await page.locator('[data-catalog-detail="marketplaceops"]').waitFor();
 assert.equal(await page.getByRole('dialog').locator('a[href^="https://github.com/ops-universe/marketplaceOps"]').count(),0);
 await page.keyboard.press('Escape');
 await page.getByRole('dialog').waitFor({state:'hidden'});
 await page.setViewportSize({width:1280,height:900});
 await page.goto(url);await page.locator('[data-product-id]').first().waitFor();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===51);
 assert.equal(await page.locator('[data-catalog-domain]').count(),8);
 assert.equal(await page.locator('[data-domain-tile]').count(),8);
 await page.locator('[data-domain-tile="Security and Trust"]').click();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===8);
 assert.equal(await page.locator('[data-domain-tile="Security and Trust"]').getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'List',exact:true}).click();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id] [data-catalog-item="list"]').length===8);
 assert.ok(page.url().includes('view=list'));
 await page.reload();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id] [data-catalog-item="list"]').length===8);
 await page.locator('[data-product-id="identityops"]').getByRole('button').click();
 await page.locator('[data-product-drawer]').waitFor();
 assert.equal(await page.locator('[data-catalog-detail="identityops"]').count(),1);
 await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});
 assert.equal(await page.locator('[data-product-id="identityops"]').getByRole('button').evaluate(el=>document.activeElement===el),true);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id] [data-catalog-item="list"]').length===51);
 await page.getByRole('button',{name:'Grid',exact:true}).click();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id] [data-catalog-item="grid"]').length===51);
 const search=page.getByRole('searchbox',{name:'Search catalog'});
 await search.fill('Run agents with purpose.');
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===1);
 await page.locator('[data-product-id="agentops"]').getByRole('button').click();
 const dialog=page.getByRole('dialog');await dialog.waitFor();
 assert.ok(await dialog.getByText('Not publicly available · Scaffolded',{exact:true}).isVisible());
 assert.equal(await dialog.locator('a[href^="https://github.com/ops-universe/agentOps"]').count(),0);
 assert.ok(await dialog.getByRole('link',{name:'harnessOps',exact:true}).isVisible());
 await dialog.getByRole('link',{name:'harnessOps',exact:true}).click();
 await page.locator('[data-catalog-detail="harnessops"]').waitFor();
 await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
 await page.getByLabel('Domain',{exact:true}).selectOption('Context and Knowledge');
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===6);
 await page.getByLabel('Availability',{exact:true}).selectOption('Public source');
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===0);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await page.waitForFunction(()=>document.querySelectorAll('[data-product-id]').length===51);
 await page.locator('[data-product-id="evalops"]').getByRole('button').click();
 await page.locator('[data-catalog-detail="evalops"]').waitFor();
 assert.ok(await page.getByRole('link',{name:'Open repository',exact:true}).isVisible());
 assert.ok(await page.getByRole('link',{name:'Scope evidence',exact:true}).isVisible());
 assert.equal(await page.getByRole('dialog').getByRole('link',{name:'Product website',exact:true}).count(),0);
 await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
 for(const mode of ['Grid','List']){
  await page.getByRole('button',{name:mode,exact:true}).click();
  for(const width of [1440,1280,768,390,320]){
   await page.setViewportSize({width,height:900});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'horizontal overflow '+mode+' '+width);
  }
  await page.locator('[data-product-id="evalops"]').getByRole('button').click();
  await page.locator('[data-product-drawer]').waitFor();
  assert.ok(await page.locator('[data-product-drawer]').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'mobile drawer overflow');
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
 }
 await page.setViewportSize({width:390,height:900});
 for(const colorScheme of ['dark','light']){
  await page.emulateMedia({colorScheme});
  await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,colorScheme);
  for(const mode of ['Grid','List']){
  await page.getByRole('button',{name:mode,exact:true}).click();
  const result=await new AxeBuilder({page}).include('[data-catalog-page]').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  if(result.violations.length)console.error(JSON.stringify({colorScheme,violations:result.violations.map(v=>({id:v.id,count:v.nodes.length,examples:v.nodes.slice(0,5).map(n=>({target:n.target,summary:n.failureSummary}))}))},null,2));
  assert.equal(result.violations.length,0,'Catalog axe '+colorScheme+' '+mode);
  }
 }
 console.log('Catalog browser acceptance: search, domains, availability, detail navigation, link gating, mobile overflow and scoped axe');
}finally{if(browser)await browser.close();server.kill('SIGTERM');}
