const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const source=path.resolve(root,'../需求/ai检测侵权信息/对比结果(1).html');
const html=fs.readFileSync(source,'utf8');
const reports={};
for(const article of html.matchAll(/<article class="card">([\s\S]*?)<\/article>/g)){
  const content=article[1];
  const code=content.match(/<span class="code">([^<]+)<\/span>/)?.[1];
  if(!code)continue;
  const summary=content.match(/<p class="summary">([\s\S]*?)<\/p>/)?.[1]?.trim()||'';
  const analysis=(content.match(/<div class="md">([\s\S]*?)<\/div>\s*<\/details>/)?.[1]||'')
    .replace(/<p class="src">[\s\S]*?<\/p>\s*/g,'')
    .replace(/<p>根据对图像的细致排查，检测结果如下：<\/p>\s*/g,'')
    .replace(/^\s*<hr>\s*/,'')
    .trim();
  const metrics=[...content.matchAll(/<div class="metric (ok|hit)"><i><\/i><div><div class="m-label">([^<]+)<\/div><div class="m-val">([^<]+)<\/div>/g)].map(([,level,label,value])=>({level,label,value}));
  reports[code]={summary,analysis,metrics};
}
const target=path.join(root,'assets/js/data/spu-risk-report-data.js');
fs.writeFileSync(target,`/* 从需求/ai检测侵权信息/对比结果(1).html 提取，保留报告原文。 */\nwindow.spuRiskFullReports=${JSON.stringify(reports,null,2)};\n`);
console.log(`Extracted ${Object.keys(reports).length} image reports`);
