export function grouped(doc){
 if(doc.groups)return doc
 return {...doc,groups:[{id:1,name:'Group 1',hidden:false}],activeGroup:1,
  strokes:doc.strokes.map(s=>({...s,group:1}))}
}
export function shown(doc,g){
 return doc.solo!=null?doc.solo===g.id:!g.hidden
}
export function visible(doc){
 if(!doc.groups)return doc.strokes
 const ids=new Set(doc.groups.filter(g=>shown(doc,g)).map(g=>g.id))
 return ids.size===doc.groups.length?doc.strokes:doc.strokes.filter(s=>ids.has(s.group))
}
