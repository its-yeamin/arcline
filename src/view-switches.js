import {icon} from './icons.js'
const $=id=>document.getElementById(id)
function toggle(button,on,label,path){
 button.setAttribute('aria-pressed',String(on))
 button.classList.toggle('on',on)
 button.title=label
 button.dataset.i=path
 button.replaceChildren()
 icon(button)
}

export function viewSwitches(toast,drawingGuide,resetNavigation){
 const screens=[$('fullscreen'),$('libraryFullscreen')],lock=$('viewLock')
 let locked=false
 function sync(){
  const full=!!document.fullscreenElement
  for(const button of screens)toggle(button,full,full?'Exit fullscreen':'Enter fullscreen',full?'shrink':'fullscreen')
 }
 async function fullscreen(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen({navigationUI:'hide'})
  }catch{
   toast('Fullscreen unavailable here. Try opening Arcline in Chrome.',3500)
  }
  sync()
 }
 for(const button of screens)button.onclick=fullscreen
 document.addEventListener('fullscreenchange',sync)
 sync()
 function setLock(value){
  locked=value
  toggle(lock,value,value?'Unlock camera':'Lock camera',value?'locked':'unlocked')
  for(const id of ['openCamera','home','projection'])$(id).disabled=value
  $('axis').setAttribute('aria-disabled',String(value))
 }
 function toggleLock(){
  resetNavigation()
  setLock(!locked)
  toast(locked?(drawingGuide()?'Guide view locked · Keep drawing':'Camera locked · Tap the padlock to navigate'):'Camera unlocked')
 }
 // Secondary touches may never generate a click. Lock immediately so a
 // pen lift while the button is still held cannot trigger automatic orbit.
 let handled=false
 lock.onpointerdown=e=>{
  handled=e.pointerType==='touch'&&drawingGuide()
  if(handled){
   e.preventDefault()
   toggleLock()
  }
 }
 lock.onclick=e=>{
  if(!handled||!e.detail)toggleLock()
  handled=false
 }

 // One same-page step absorbs an accidental Back. Leave the next Back
 // alone until the user actually resumes drawing or navigating.
 function guard(){
  if(!window.history.state?.arclineDrawing)
   window.history.pushState({arclineDrawing:true},'')
 }
 window.addEventListener('popstate',()=>{
  if($('editor').hidden||window.history.state?.arclineDrawing)return
  $('menu').hidden=true
  toast('Drawing still open · Back again to leave',3000)
 })
 $('stage').addEventListener('pointerdown',guard)
 return {
  get locked(){return locked},
  enter(){setLock(false);guard()},
  leave(){if(window.history.state?.arclineDrawing)window.history.back()}
 }
}
