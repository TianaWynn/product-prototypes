(function(){
  'use strict';
  const frame=document.getElementById('reviewFrame');
  const $=id=>document.getElementById(id);
  let state={products:{},requests:[]};
  let currentSpu='';
  function showReview(){
    $('reviewView').hidden=false;$('productView').hidden=true;$('tabProduct').hidden=true;$('tabReview').classList.add('active');
    $('navReview').classList.add('active');$('crumb').textContent='☰　商品管理　/　品类审核';
    history.replaceState(null,'',location.pathname);
  }
  function showProduct(spu){
    const item=spuData.find(row=>row.id===spu);
    if(!item)return;
    currentSpu=spu;
    const product=state.products[spu]||{};
    const request=state.requests.find(row=>row.spu===spu&&row.status==='pending');
    $('productTitle').textContent=product.title||item.title;
    $('productSpu').textContent='SPU：'+spu;
    $('breadcrumbSpu').textContent=spu;
    $('productImage').src=thumbs[item.img];
    $('productProject').textContent=product.project||'B20260530DEQK';
    $('productLine').textContent=product.productLine||'电器 > 空调';
    $('productCategory').textContent=product.category||'—';
    $('productReviewStatus').textContent=request?'待1级审核':'暂无在审申请';
    $('productOwner').textContent=product.owner||'—';
    $('productRegion').textContent=item.region||'—';
    $('productScore').textContent=item.score||'—';
    $('productPurchase').textContent=item.purchase?item.purchase+' 元':'—';
    $('reviewView').hidden=true;$('productView').hidden=false;$('tabProduct').hidden=false;
    $('tabReview').classList.remove('active');$('tabProduct').classList.add('active');
    $('crumb').textContent='☰　商品管理　/　品类审核　/　产品详情';
    history.replaceState(null,'',location.pathname+'#spu='+encodeURIComponent(spu));
    window.scrollTo(0,0);
  }
  window.addEventListener('message',event=>{
    if(event.source!==frame.contentWindow||!event.data)return;
    if(event.data.type==='category-review-open-product'){showProduct(event.data.spu);return;}
    if(event.data.type==='category-review-state'){
      state={products:event.data.products||{},requests:event.data.requests||[]};
      if(currentSpu&&$('productView').hidden===false)showProduct(currentSpu);
    }
  });
  frame.addEventListener('load',()=>frame.contentWindow.postMessage({type:'category-review-get-state'},'*'));
  $('backButton').addEventListener('click',showReview);
  $('tabReview').addEventListener('click',showReview);
  $('tabProduct').addEventListener('click',()=>showProduct(currentSpu));
  $('navReview').addEventListener('click',showReview);
  window.addEventListener('hashchange',()=>{if(!location.hash)showReview();});
  showReview();
})();
