/* 같이 편집: 주소의 #t=비밀번호 를 가진 사람만 같은 일정을 읽고 고친다. 없으면 이 기기에만 저장된다. */
{
const CFG={apiKey:"AIzaSyCJfAPfN2Z3qpHy_Yq4eG8aHpO5O-lSCOw",authDomain:"aquarium-da804.firebaseapp.com",projectId:"aquarium-da804",storageBucket:"aquarium-da804.firebasestorage.app",messagingSenderId:"30858551182",appId:"1:30858551182:web:96ae1bf7986f96b4b44edf"};
const PH=matchMedia('(max-width:860px)').matches,LB=PH?'초대':'친구 초대 링크 복사';
const st=document.getElementById('stat'),inv=document.getElementById('inv');
let id=(location.hash.match(/t=([\w-]{20,64})/)||[])[1]||'';
try{if(id)localStorage.setItem('jt-trip',id);else id=localStorage.getItem('jt-trip')||''}catch(e){}
const link=()=>location.origin+location.pathname+'#t='+id;
window.JT_DB=(async()=>{
 if(!id){st.textContent='혼자 보는 중. 고친 내용은 이 기기에만 저장돼요';return null}
 try{
  st.textContent='연결하는 중';
  const V='https://www.gstatic.com/firebasejs/10.12.2/',[A,F]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-firestore.js')]);
  const app=A.initializeApp(CFG,'trip');let fs;
  try{fs=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch(e){fs=F.getFirestore(app)}
  const on=()=>{st.textContent=navigator.onLine?PH?'같이 편집 중':'같이 편집 중. 고치면 바로 저장돼요':PH?'오프라인':'오프라인이에요. 고친 내용은 연결되면 저장돼요'};
  addEventListener('online',on);addEventListener('offline',on);
  inv.textContent=LB;inv.hidden=false;
  const P=p=>['trips',id,...p.split('/')];
  return{
   collection:c=>({onSnapshot:(ok,no)=>F.onSnapshot(F.collection(fs,...P(c)),q=>{on();ok({docs:q.docs.map(d=>({id:d.id,data:()=>d.data()})),metadata:q.metadata})},e=>{st.textContent='같이 편집에 연결하지 못했어요. 지금은 이 기기에만 저장돼요';no&&no(e)})}),
   doc:p=>({set:v=>F.setDoc(F.doc(fs,...P(p)),v),delete:()=>F.deleteDoc(F.doc(fs,...P(p)))})}
 }catch(e){st.textContent='같이 편집에 연결하지 못했어요. 지금은 이 기기에만 저장돼요';return null}
})();
inv.onclick=async()=>{const u=link();try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:document.title,url:u});return}await navigator.clipboard.writeText(u);inv.textContent='복사했어요';setTimeout(()=>inv.textContent=LB,2000)}catch(e){if(e&&e.name=='AbortError')return;history.replaceState(null,'','#t='+id);st.textContent='주소창의 주소를 복사해서 보내세요'}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
