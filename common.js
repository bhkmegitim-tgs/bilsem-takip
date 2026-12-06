import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut,setPersistence,browserSessionPersistence} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getFirestore,collection,doc,getDoc,getDocs,setDoc,deleteDoc,query,where,serverTimestamp,writeBatch, onSnapshot} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
export {collection,doc,getDoc,getDocs,setDoc,deleteDoc,query,where,serverTimestamp,writeBatch,onSnapshot};
const cfg={apiKey:'AIzaSyDNtbD0Tq-tABx6DmMQqlAOm5Fl-pB0wow',authDomain:'amine-1a8cd.firebaseapp.com',projectId:'amine-1a8cd',storageBucket:'amine-1a8cd.firebasestorage.app',messagingSenderId:'513178027681',appId:'1:513178027681:web:c4a61438f4cd380e82d2e0'};
export const parent='abG6i0rkSLRfyRBjYgDcab2mx0z2', original='4DhVin4M6lM75msGZe88RaTt8yT2';
const app=initializeApp(cfg,location.pathname.endsWith('admin.html')?'parent':'student');
export const auth=getAuth(app),db=getFirestore(app), $=id=>document.getElementById(id);
export const node=(tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n};
export const button=(text,fn,cls='')=>{const n=node('button',text,cls);n.type='button';n.onclick=fn;return n};
export function options(el,items){el.replaceChildren(...items.map(([v,t])=>{const o=node('option',t);o.value=v;return o}))}
export const subjects={2:['BİLSEM','Matematik','Türkçe','Hayat Bilgisi','İngilizce'],8:['Matematik','Türkçe','Fen Bilimleri','İnkılap Tarihi','Din Kültürü','İngilizce','LGS Denemesi'],9:['Matematik','Türk Dili ve Edebiyatı','Fizik','Kimya','Biyoloji','Tarih','Coğrafya','İngilizce','Arapça','Kur’an-ı Kerim','Temel Dinî Bilgiler','Sağlık Bilgisi ve Trafik Kültürü']};
export async function login(role,ready,logoutGuard=()=>true){await setPersistence(auth,browserSessionPersistence);$('login').onsubmit=async e=>{e.preventDefault();try{await signInWithEmailAndPassword(auth,$('email').value,$('pass').value);$('pass').value=''}catch(e){$('msg').textContent=e.code}};$('logout').onclick=async()=>{if(await logoutGuard())await signOut(auth)};onAuthStateChanged(auth,async u=>{$('gate').hidden=!!u;$('app').hidden=!u;if(!u)return;try{if((role==='parent')!==(u.uid===parent))throw Error('Bu hesap bu ekran için yetkili değil.');await ready(u)}catch(e){await signOut(auth);$('msg').textContent=e.message}})}
export function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
