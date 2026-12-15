// Deliberate, per-prompt save. No automatic file reads, writes, sharing or sync.
const draftKey=()=>'gaeddirang.private.writing.v1.'+['keep','scene','self','duru7-2','duru7-3','duru7-4'][promptId]
const draftPrivacy=()=>l('자동 저장되지 않아요. 개인 기기에서만 저장하세요. 같은 브라우저를 쓰는 사람은 저장한 글을 열 수 있어요.','自動保存はされません。保存した文章は、このブラウザを使う人も開けます。ご自分の端末でのみ保存してください。','Nothing is saved automatically. Save only on a private device. Anyone using this browser can open saved drafts.')
const draftActions=()=>`<div class="deviceSave">
  <div class="deviceControls">
   ${go('saveHere',l('이 기기에 저장','端末に保存','Save on device'),'deviceButton saveHere')}
   ${go('readHere',l('불러오기','読み込む','Load draft'),'deviceButton')}
   ${go('forgetHere',l('저장본 삭제','保存分を削除','Delete saved copy'),'deviceButton')}
  </div>
  <output id="draftStatus" role="status"></output>
  <p class="drafthelp" id="draftnotice">${draftPrivacy()}</p></div>`
function manageDraft(act){
 const text=$ui('#sample')
 if(!text||activeView!=='try')return
 const status=$ui('#draftStatus')
 const value=text.value
 const key=draftKey()
 const noText=()=>status.textContent=l('이 질문에 저장한 글이 없어요.','この問いにはまだ保存した文章がありません。','There’s no saved draft for this prompt.')
 const proceed=(message,next)=>{
  status.replaceChildren()
  const label=document.createElement('span')
  label.textContent=message;status.append(label)
  for(const [copy,yes] of [[l('취소','キャンセル','Cancel'),false],[l('확인','確認','Confirm'),true]]){
   const button=document.createElement('button');button.type='button'
   button.textContent=copy;button.className='confirm'
   button.onclick=()=>{
    status.replaceChildren()
    if(yes)manageDraft(next)
    else text.focus()
   }
   status.append(button)
  }
  status.querySelector('button').focus()
 }
 try{
  const saved=localStorage.getItem(key)
  if(act==='saveHere'||act==='saveConfirmed'){
   if(!value.trim()){status.textContent=l('먼저 글을 써 주세요.','文章を入力してください。','Write something first.');return}
   if(saved!==null&&saved!==value&&act==='saveHere')return proceed(l('이 질문의 저장본을 지금 쓴 글로 바꿀까요?','この問いの保存分を上書きしますか？','Replace the saved draft for this prompt?'),'saveConfirmed')
   localStorage.setItem(key,value)
   if(localStorage.getItem(key)!==value)throw Error()
   status.textContent=l('이 브라우저에 저장했어요. 같은 질문에서 불러오세요.','このブラウザに保存しました。同じ問いから読み込めます。','Saved in this browser. Return to this prompt to load it.')
  }else if(act==='readHere'||act==='readConfirmed'){
   if(saved===null)return noText()
   if(value&&value!==saved&&act==='readHere')return proceed(l('지금 쓰던 글을 저장본으로 바꿀까요?','編集中の文章を保存した文章に戻しますか？','Replace what you’re writing with the saved copy?'),'readConfirmed')
   text.value=saved;samples[promptId]=saved;$ui('[data-act=export]').disabled=!saved.trim()
   status.textContent=l('저장한 글을 불러왔어요.','文章を読み込みました。','Draft loaded.')
  }else if(act==='forgetHere'||act==='forgetConfirmed'){
   if(saved===null)return noText()
   if(act==='forgetHere')return proceed(l('이 질문의 기기 저장본만 지울까요?','この問いの端末の保存分だけを削除しますか？','Delete only the saved copy for this prompt?'),'forgetConfirmed')
   localStorage.removeItem(key)
   status.textContent=l('저장본을 지웠어요. 화면에 있는 글은 그대로예요.','保存分を削除しました。編集中の文章はそのままです。','Saved copy deleted. The text on screen is unchanged.')
  }
 }catch{
  status.textContent=l('이 브라우저에서는 저장 공간을 사용할 수 없어요. 원고를 파일로 내려받으세요.','このブラウザでは端末保存が使えません。原稿をダウンロードしてください。','Device storage isn’t available here. Download your draft as a file.')
 }
}
