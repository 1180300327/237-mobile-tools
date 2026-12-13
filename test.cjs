// Run with Node.js 20+ from the repository directory.
'use strict'
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
const source = html.slice(html.indexOf('const Desk='), html.indexOf('function slip('))
const sandbox = {module: {exports: {}}}
vm.runInNewContext(source, sandbox, {timeout: 1000})
const D=sandbox.module.exports, A=require('node:assert/strict');
const s=D.demoShop;const f=ss=>D.compile(D.parse(ss,s),s,'M',true);
let v=f(D.sample);A.equal(v.qty,4);A.equal(v.actual,2860000);A.equal(v.billed,3200000);A.equal(v.total,12800);
A.equal(v.quotation.code,v.production.code);A.ok(!JSON.stringify(v.production).match(/rate|price|plan|amount|total|billed|subtotal|金额|元|¥|￥|计费/));
A.doesNotMatch(D.asText(v.production),/元|¥|￥|¥|收费|价格|计费|报价/);
let v2=f(D.sample.replace('80cm','90cm')); A.equal(v2.total,16800);A.equal(v2.actual,2980000);A.equal(v2.billed,4200000);A.equal(v2.production.rows[0].h,900);A.notEqual(v.code,v2.code);A.equal(v2.production.code,v2.quotation.code);
for(let txt of ['开业海报 600×800mm 2张 哑膜','开业海报 60cm * 80厘米 2张 亚膜','开业海报 0.6米×0.8m 2张 哑膜','开业海报\t600\t800\tmm\t2\t哑膜','开业海报　６０ｘ８０公分　２张　哑膜','开业海报 60*80cm 2 哑膜']){
 let x=f(txt);A.deepEqual(x.production.rows[0],v.production.rows[0]);A.equal(x.total,4000)}
A.equal(f('大米店 60×80cm 2张 亚膜').production.rows[0].name,'大米店');
for(let txt of ['开业 600×900 2张 哑膜','开业 60cm×0.9m 2张 哑膜','开业 60×0米 2张 哑膜','开业 60×90cm 0张 哑膜','开业 0.02×90cm 2张 哑膜','开业 600×900mm 2张','开业 60×80cm 2张 哑膜 包安装','开业 60×80cm -1张 亮膜','开业 60×80cm 2.5张 亮膜','整板 60×80cm 2张 亮膜','展板 60×80cm 2张 亮膜','开业50元 60×80cm 2张 亮膜','<b>123 60×80cm 2张 亮膜',D.sample+'\n'+D.sample,'套图 10001×100mm 1张 亮膜','牌 1e2×50cm 1张 哑膜','标 30×40cm 9999张 亮膜','橙 3.1×300mm 2张 亮膜','橙 30.4×300cm 2张 亮膜\n坏行','橙 6×89mm 1张 覆膜',''])A.throws(()=>D.parse(txt,s),txt);
for (let kind of ['团购 订金40 60×80cm 2张 哑膜','团购 定金40 60×80cm 2张 哑膜','展架 1,200×800mm 2张 哑膜','门口 1，2×1m 2张 哑膜','展架 1 200×800mm 2张 哑膜','门口 1. 2×1m 2张 哑膜','团购 每平40 60×80cm 2张 哑膜','项目 36元 60×80cm 1张 亮膜']) A.throws(()=>D.parse(kind,s),kind);
A.equal(f('展架 1200×800mm 2张 哑膜').total,8000);
A.equal(f('海报A1 600×800mm 2张 哑膜').production.rows[0].name,'海报A1');
for(let p of ['tier','half','real','one']){
 let conf=D.checkShop('蓝天图文','25.69','16.75',p);
 for(let [a,b] of [[500,1000],[501,1000],[499,1000],[1000,1000],[1000,1001],[250,88],[980,760],[10000,10000],[1,1],[1753,2945]]){
  for(let n of [1,4,23,999]){
   let area=a*b,bill=({tier:area<=500000?500000:area<=1000000?1000000:area,one:Math.max(area,1000000),half:Math.max(area,500000),real:area})[p];
   for(let [film,cost] of [['亮膜',1675],['哑膜',2569]]){
    const obj=D.compile([{name:'甲',w:a,h:b,unit:'mm',q:n,film}],conf,'X',false);
    A.equal(obj.billed,bill*n);A.equal(obj.total,Math.floor((bill*n*cost+500000)/1e6));A.equal(obj.actual,a*b*n)
   }
  }
 }
}
for(let r of ['','-1','20.3333','1e2','0','10000','Infinity'])A.throws(()=>D.checkShop('店',r,'40','real'));
A.throws(()=>D.checkShop('示例<script>','0.01','10','real'));
A.throws(()=>D.checkShop('门店','50','10','constructor'));
A.equal(D.compile(D.parse('测试 1000×500mm 1张 亮膜',s),D.checkShop('新店','40','10.01','real'),'x',false).total,501);
A.equal(D.area(10000000),'10');A.equal(D.area(160),'0.00016');
A.throws(()=>D.checkShop('新店','40','40',''));
A.throws(()=>D.checkShop('店138 0000 0000','40','40','tier'));
A.throws(()=>D.parse('示例138-0000-0000 60×80cm 2张 哑膜',s));
console.log('PASS: two orders, metric aliases, rejected input, 320 price combinations, rounding boundary');
