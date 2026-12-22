/* Frozen observational results. All interactions are local. */
(() => {
 const zh=document.documentElement.lang==='zh-CN',t=(en,cn)=>zh?cn:en;
 const data=window.studyData;
 const names={tabicl:'TabICL v2',knn:t('K-nearest neighbors','K 近邻'),tree:t('Decision tree','决策树'),linear:t('Linear regression','线性回归')};
 const classes=['Pastry','Z_Scratch','K_Scatch','Stains','Dirtiness','Bumps','Other_Faults'];
 const number=x=>x.toFixed(3);
 function scatter(values,name){
  const x=a=>45+(a-100)*8.15,y=a=>189-(a-100)*3.84;
  return `<svg class="scatter" role="img" viewBox="0 0 432 234" aria-label="${name} · ${t('Measured vs predicted for 180 test rows in dB. Dashed line indicates exact agreement.','180 条测试记录的实测值与预测值，单位为分贝。虚线表示完全一致。')}">
  ${[100,110,120,130,140].map(v=>`<path class="graph-grid" d="M45 ${y(v)}H412 M${x(v)} 16V189"/><text x="39" y="${y(v)+4}" text-anchor="end">${v}</text><text x="${x(v)}" y="206" text-anchor="middle">${v}</text>`).join('')}
  <path d="M45 16V189H412" stroke="#a7b9c2" fill="none"/>
  <path d="M45 189L412 16" stroke="#586879" stroke-width="1.5" stroke-dasharray="5 4"/>
  ${values.map(([a,b])=>`<circle cx="${x(a).toFixed(2)}" cy="${y(b).toFixed(2)}" r="3.3" fill="#136c5b" fill-opacity=".65" stroke="#0b594a" stroke-opacity=".35" stroke-width=".55"><title>${t('Measured','实测')} ${a} dB · ${t('Predicted','预测')} ${b} dB</title></circle>`).join('')}
  <text x="228" y="228" text-anchor="middle">${t('Measured','实测值')} (dB)</text><text transform="translate(12,102) rotate(-90)" text-anchor="middle">${t('Predicted','预测值')} (dB)</text></svg>`;
 }
 function matrix(matrix){
  return `<div class="matrix"><table aria-label="${t('Rows are actual classes, columns are predictions. Counts per class.','行表示实际类别，列表示预测类别。每格为样本数。')}"><thead><tr><td></td>${classes.map((c,i)=>`<th scope="col" title="${c}">${i+1}</th>`).join('')}</tr></thead>
  <tbody>${matrix.map((row,i)=>`<tr><th scope="row">${i+1} · ${classes[i]}</th>${row.map((n,j)=>{
    const v=n/row.reduce((a,b)=>a+b,0);
    return `<td title="${classes[i]} → ${classes[j]} · ${n}" style="background:rgba(19,108,91,${(.035+.965*v).toFixed(3)});color:${v>.63?'white':'#142d35'}">${n}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>`;
 }
 for(const el of document.querySelectorAll('[data-explorer]')){
  const find=s=>el.querySelector(s);
  function display(k){
   const air=k==='air',arr=Object.entries(data[k]).sort((a,b)=>(air?1:-1)*(a[1].score-b[1].score));
   const model=m=>m==='linear'&&!air?t('Logistic regression','逻辑回归'):names[m];
   el.querySelectorAll('[data-study]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.study===k)));
   if(find('[data-story]'))find('[data-story]').href='examples.html#'+k;
   find('[data-summary]').textContent=air?t('RMSE (dB) · Lower is better · 180 test rows','RMSE（dB）· 越低越好 · 180 条测试样本'):t('Macro F1 · Higher is better · 486 test rows','宏 F1 · 越高越好 · 486 条测试样本');
   const rows=find('[data-rows]');
   rows.innerHTML=arr.map(([m,o])=>`<button type="button" data-choice="${m}" aria-pressed="false"><span>${model(m)}</span><i><i style="width:${(o.score/(air?6:1)*100).toFixed(1)}%"></i></i><b>${number(o.score)}</b></button>`).join('');
   function select(m){
    const row=data[k][m];
    rows.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choice===m)));
    find('[data-caption]').textContent=air?t('Predicted vs. measured','预测值与实测值'):t('Confusion matrix','混淆矩阵');
    find('[data-description]').textContent=model(m)+' · '+(air?'MAE '+number(row.aux)+' dB · '+t('Dashed line = exact match','虚线表示预测完全准确'):t('Actual rows · Predicted columns','行是实际类别，列是预测类别')+' · '+t('Accuracy ','准确率 ')+(100*row.aux).toFixed(1)+'%');
    find('[data-drawing]').innerHTML=air?scatter(row.xy,model(m)):matrix(row.cm);
   }
   rows.querySelectorAll('button').forEach(b=>b.onclick=()=>select(b.dataset.choice));
   select(arr[0][0]);
  }
  el.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>display(b.dataset.study));
  display(el.dataset.explorer);
 }
})();
