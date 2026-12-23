(() => {
  const controls = {barrow:'',onyxia:'o',hyjal:'hy-'}
  function current(){
    const raid=Object.keys(controls).find(id=>!byId(id).hidden)
    if(!raid)return ''
    const p=controls[raid]
    return '#'+new URLSearchParams({raid,boss:bossSelect.value,time:byId(p+'seek').value,speed:byId(p+'speed').value,size:byId('animation-size').value})
  }
  for(const link of document.querySelectorAll('.languages a')){
    link.addEventListener('click',()=>{
      try {localStorage.setItem(preference,link.hreflang)} catch {}
      link.hash=current()
    })
  }
  const state=new URLSearchParams(location.hash.slice(1))
  const raid=state.get('raid')
  if(!Object.hasOwn(controls,raid))return
  const prefix=controls[raid]
  if(raid==='barrow' && /^\d+$/.test(state.get('boss')) && barrowKeys[Number(state.get('boss'))]){
    bossSelect.value=Number(state.get('boss'))
    bossSelect.onchange()
  }
  chooseRaid(raid)
  const slider=byId('animation-size')
  if(state.has('size')){
    slider.value=state.get('size')
    slider.dispatchEvent(new Event('input'))
  }
  const speed=byId(prefix+'speed')
  if(['.5','1','2'].includes(state.get('speed')))speed.value=state.get('speed')
  const seek=byId(prefix+'seek')
  seek.value=Number(state.get('time'))||0
  seek.oninput()
  window.addEventListener('load',()=>byId(raid).querySelector('h2.mechanic-title').scrollIntoView(),{once:true})
  history.replaceState(null,'',location.pathname+location.search)
})()
