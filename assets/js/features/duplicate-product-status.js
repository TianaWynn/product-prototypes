/* 产品流程状态由页面实时查询，不写入查重 Skill 的历史结果。
 * 正式接入时提供 window.fetchCurrentProductStates(spuCodes)，返回
 * { [spuCode]: product_state }；接口从 starpro.project_product 查询当前值。
 * 静态原型未连接数据库，下面的数据仅用于演示。 */
(function(){
  const labels={
    1:'刚进项目',2:'待核价',3:'核价通过，待运营测算',4:'超时作废',
    5:'SPU 审核阶段',6:'已推送套图，待美工',7:'套图完成，待后续',
    8:'核价驳回，重新开发',9:'套图完成',41:'超时作废',
    42:'利润测算完成',43:'利润测算通过',101:'待运营完善产品信息',
    102:'待完善产品信息至 80 分',201:'策划案生成中',
    202:'策划中，待运营确认',301:'实例生成中',305:'实例已生成'
  };
  const demoStates={
    PHK_3DMO01:5,PHK_3DMO02:3,PHK_3DMO03:8,
    PHO_12RA01:5,PHO_14VQ01:9,PHO_14VS02:8,
    PAS_31LK01:6,PSS_39HU01:5,PSS_39HX02:3
  };
  window.duplicateProductStatus={
    async load(codes){
      const unique=[...new Set(codes.filter(Boolean))];
      if(typeof window.fetchCurrentProductStates==='function'){
        return await window.fetchCurrentProductStates(unique);
      }
      return Object.fromEntries(unique.map(code=>[code,demoStates[code]??5]));
    },
    label(value){
      if(value===null||value===undefined||value==='')return '状态未获取';
      return labels[value]||`状态码 ${value}`;
    },
    refresh(container){
      const cells=[...container.querySelectorAll('[data-current-product-state]')];
      if(!cells.length)return;
      const codes=cells.map(el=>el.dataset.currentProductState);
      this.load(codes).then(states=>{
        cells.forEach(el=>{
          if(!el.isConnected)return;
          const value=states?.[el.dataset.currentProductState];
          el.textContent=this.label(value);
          el.title=value===null||value===undefined?'当前状态未获取':`当前状态码：${value}`;
        });
      }).catch(()=>cells.forEach(el=>{if(el.isConnected)el.textContent='状态获取失败';}));
    }
  };
})();
