// Explicit language links always take precedence. Only the neutral entry remembers a choice.
const langRoot = new URL(document.querySelector('link[hreflang="x-default"]').href)
const raidLanguages = ['en','de','fr']
const locale = document.documentElement.lang
const preference = 'frg.language'
if(location.pathname === langRoot.pathname){
  try {
    const saved = localStorage.getItem(preference)
    if(saved!==locale && raidLanguages.includes(saved)) location.replace(new URL(saved+'/'+location.hash,langRoot))
  } catch {}
}
const words = typeof raidTranslation === 'undefined' ? {} : raidTranslation
const translate = key => words.ui?.[key] || key
function localFight(key){
  const original=encounters.get(key)
  const rows=words.fights?.[key]
  if(!rows)return original
  const steps=original.steps.map((step,i)=>{
    const row=rows[i]
    if(!row || row.source!==step.title)return step
    return {...step,title:row.title||step.title,menu:row.title||step.menu,what:row.what||step.what,tip:row.tip||step.tip,note:row.note||step.note}
  })
  return {...original,steps}
}
