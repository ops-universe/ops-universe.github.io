import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync('src/data/catalog.generated.json','utf8')), html=readFileSync('dist/projects.html','utf8');
assert.equal(data.products.length,51);assert.equal(data.categories.length,8);
assert.equal(data.products.filter(p=>p.maturity==='Scaffolded').length,44);
assert.equal(data.products.filter(p=>p.maturity==='Verified scoped complete').length,7);
const ids=[...html.matchAll(/data-product-id="([^"]+)"/g)].map(x=>x[1]);
assert.equal(ids.length,51);assert.equal(new Set(ids).size,51);
assert.deepEqual(new Set(ids),new Set(data.products.map(p=>p.id)));
for(const p of data.products){
 assert.ok(!('restrictedScaffoldReportSha256' in p));
 if(p.availability==='Not publicly available'){
  assert.equal(p.repositoryUrl,null);assert.equal(p.documentationUrl,null);assert.equal(p.websiteUrl,null);
  assert.ok(!html.includes('href="https://github.com/ops-universe/'+p.name+'"'));
 }
}
assert.equal(data.products.filter(p=>p.repositoryUrl).length,7);
assert.equal([...html.matchAll(/data-catalog-domain="/g)].length,8);
assert.equal([...html.matchAll(/data-domain-tile="/g)].length,data.categories.length);
assert.equal([...html.matchAll(/data-catalog-collection="grid"/g)].length,data.categories.length);
const home=readFileSync('dist/index.html','utf8');
const homeIds=[...home.matchAll(/data-home-product-id="([^"]+)"/g)].map(x=>x[1]);
assert.equal(homeIds.length,data.products.length);
assert.deepEqual(new Set(homeIds),new Set(data.products.map(p=>p.id)));
assert.equal([...home.matchAll(/data-home-catalog-domain="/g)].length,data.categories.length);
for(const p of data.products)if(!p.repositoryUrl)assert.ok(!home.includes('href="https://github.com/ops-universe/'+p.name+'"'));
console.log('51 static identities on homepage and catalog, 8 domains each, no restricted links');
