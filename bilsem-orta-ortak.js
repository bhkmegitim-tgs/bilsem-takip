import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getFirestore,collection,doc,setDoc,serverTimestamp,getDocs,query,where,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyDNtbD0Tq-tABx6DmMQqlAOm5Fl-pB0wow',authDomain:'amine-1a8cd.firebaseapp.com',projectId:'amine-1a8cd',storageBucket:'amine-1a8cd.firebasestorage.app',messagingSenderId:'513178027681',appId:'1:513178027681:web:c4a61438f4cd380e82d2e0'});
const auth=getAuth(app),db=getFirestore(app),records=collection(db,'bilsemOrtaAttempts');
const $=id=>document.getElementById(id), qs=window.BILSEM_ORTA, byId=new Map(qs.map(q=>[q.n,q]));
const adminUID='abG6i0rkSLRfyRBjYgDcab2mx0z2';
function score(r){let correct=0,wrong=0,blank=0;r.questionIds.forEach((n,i)=>{const a=r.answers[i];if(!a)blank++;else if(a===byId.get(n).answer)correct++;else wrong++});return {correct,wrong,blank};}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function loginForm(){ $('login').onsubmit=async e=>{e.preventDefault();$('authmsg').textContent='Giriş yapılıyor…';try{await signInWithEmailAndPassword(auth,$('email').value.trim(),$('pass').value);$('pass').value='';$('authmsg').textContent='';}catch(e){$('authmsg').textContent='Giriş yapılamadı: '+e.code}}; $('logout').onclick=()=>signOut(auth);}
export {auth,db,records,$,qs,byId,adminUID,score,shuffle,loginForm,signOut,onAuthStateChanged,doc,setDoc,serverTimestamp,getDocs,query,where,onSnapshot};
