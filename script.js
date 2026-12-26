const T = {
 en:{setuptitle:"Welcome to Sahm",setuptext:"What is your store called? It will appear in your messages to customers.",start:"Continue",qty:"Quantity",fee:"Delivery fee (EGP)",notes:"Notes (not sent to the customer)",shopname:"Shop name",saveshop:"Save name",delivery_fee:"Delivery",from:" from {shop}",wa:"WhatsApp",call:"Call",msg:"Hello {name}, your order{from} is confirmed ✅\nItem: {item} × {qty}\nDelivery: {fee} EGP\nTotal: {total} EGP\n{pay}\nThank you!",msgpaid:"Payment received.",msgcod:"Payment is cash on delivery.",msgwaiting:"Payment is still pending.",manualhint:"Open the browser menu ⋮, then tap Add to Home screen or Install app",installtitle:"Install Sahm",install:"Install",installhint:"Add to your home screen for one-tap access",ioshint:"Tap Share, then Add to Home Screen",dashboard:"Dashboard",theme:"Theme",themename:"Charcoal, Forest and Crimson",themenote:"The app's theme",welcome:"Track your shop's orders, payments and deliveries.",toship:"To ship",signin:"Sign in with Google",signout:"Sign out",refresh:"Refresh",opensheet:"Open my Google Sheet",loading:"Loading…",saving:"Saving…",saved:"Saved",expired:"Sign-in failed or ended. Please try again.",scope:"Please sign in again and allow access to Google Drive files.",header:"The sheet's column titles were changed. Restore them, then press Refresh.",gone:"This order is no longer in the sheet. Press Refresh.",neterr:"Not saved or loaded. ",title:"Sahm",today:"Today's sales",owed:"Still unpaid",add:"+ New order",search:"Search name, phone or item",all:"All",unpaid:"Unpaid",customer:"Customer",phone:"Phone",address:"Address",item:"Item",price:"Price per item (EGP)",payment:"Payment",delivery:"Delivery",save:"Save",cancel:"Cancel",edit:"Edit",del:"Delete",confirm:"Delete this order?",empty:"No orders to show",fail:"Not saved. Browser storage is blocked or full.",bad:"Could not read saved orders. Saving is off to protect them.",waiting:"Waiting",cod:"Cash on delivery",paid:"Paid",preparing:"Preparing",shipped:"Shipped",delivered:"Delivered",hold:"On hold",cancelled:"Cancelled",other:"العربية"},
 ar:{setuptitle:"أهلاً بك في سهم",setuptext:"ما اسم متجرك؟ سيظهر في رسائلك للعملاء.",start:"متابعة",qty:"الكمية",fee:"مصاريف التوصيل (جنيه)",notes:"ملاحظات (لا تُرسل للعميل)",shopname:"اسم المتجر",saveshop:"حفظ الاسم",delivery_fee:"التوصيل",from:" من {shop}",wa:"واتساب",call:"اتصال",msg:"أهلاً {name}، تم تأكيد طلبك{from} ✅\nالمنتج: {item} × {qty}\nالتوصيل: {fee} جنيه\nالإجمالي: {total} جنيه\n{pay}\nشكراً لك!",msgpaid:"تم استلام الدفع.",msgcod:"الدفع عند الاستلام.",msgwaiting:"في انتظار الدفع.",manualhint:"افتح قائمة المتصفح ⋮ ثم اختر إضافة إلى الشاشة الرئيسية أو تثبيت التطبيق",installtitle:"ثبّت تطبيق سهم",install:"تثبيت",installhint:"أضفه للشاشة الرئيسية وافتحه بضغطة",ioshint:"اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية",dashboard:"لوحة التحكم",theme:"المظهر",themename:"فحمي وأخضر وقرمزي",themenote:"مظهر التطبيق",welcome:"تابع طلبات متجرك والمدفوعات والتوصيل.",toship:"بانتظار الشحن",signin:"تسجيل الدخول بجوجل",signout:"تسجيل الخروج",refresh:"تحديث",opensheet:"افتح ملف جوجل شيت",loading:"جارٍ التحميل…",saving:"جارٍ الحفظ…",saved:"تم الحفظ",expired:"فشل تسجيل الدخول أو انتهت الجلسة. حاول مرة أخرى.",scope:"سجّل الدخول مرة أخرى واسمح بالوصول إلى ملفات Drive.",header:"تم تغيير عناوين الأعمدة في الملف. أعدها ثم اضغط تحديث.",gone:"هذا الطلب لم يعد في الملف. اضغط تحديث.",neterr:"لم يتم الحفظ أو التحميل. ",title:"سهم",today:"مبيعات اليوم",owed:"لم يُدفع بعد",add:"+ طلب جديد",search:"ابحث بالاسم أو الهاتف أو المنتج",all:"الكل",unpaid:"غير مدفوع",customer:"العميل",phone:"الهاتف",address:"العنوان",item:"المنتج",price:"سعر القطعة (جنيه)",payment:"الدفع",delivery:"التوصيل",save:"حفظ",cancel:"إلغاء",edit:"تعديل",del:"حذف",confirm:"حذف هذا الطلب؟",empty:"لا توجد طلبات",fail:"لم يتم الحفظ. تخزين المتصفح ممتلئ أو محظور.",bad:"تعذرت قراءة الطلبات المحفوظة. أُوقف الحفظ لحمايتها.",waiting:"في الانتظار",cod:"الدفع عند الاستلام",paid:"مدفوع",preparing:"قيد التجهيز",shipped:"تم الشحن",delivered:"تم التسليم",hold:"معلق",cancelled:"ملغي",other:"English"}
};
const PAY=["waiting","cod","paid"], SHIP=["preparing","shipped","delivered","hold","cancelled"];
const $=id=>document.getElementById(id), form=$("form");
let lang="en", orders=[], editing=null, newId=null, busy=false, filter="all";
const CLIENT_ID="861080125604-mschtcrasv3ff6a1qs952hir8k49gj9n.apps.googleusercontent.com";
const SCOPE="https://www.googleapis.com/auth/drive.file";
const HEAD=["ID","Date","Customer","Phone","Address","Item","Price","Payment","Delivery","Quantity","Delivery fee","Notes","Total"];
const KEYS=["id","date","customer","phone","address","item","price","payment","delivery","qty","fee","notes"];
const SHEETS="https://sheets.googleapis.com/v4/spreadsheets/";
let token=null, expires=0, tokenClient, waiting, sheet=null, shop="";
const total=o=>Math.round((o.price*o.qty+o.fee)*100)/100;

function remember(){try{localStorage.setItem("session",JSON.stringify({token,expires}))}catch{}}
function forget(){token=null;try{localStorage.removeItem("session")}catch{}}
const fail=key=>Object.assign(new Error(key),{key});
// Must be called directly from a click, so the browser allows the Google window.
function ensureToken(prompt){
  if(token && Date.now()<expires && prompt===undefined) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    waiting={resolve,reject};
    tokenClient.requestAccessToken({prompt:prompt||""});
  });
}
function initGoogle(){
  tokenClient=google.accounts.oauth2.initTokenClient({
    client_id:CLIENT_ID, scope:SCOPE,
    callback:r=>{
      if(r.error) return waiting.reject(fail("expired"));
      if(!google.accounts.oauth2.hasGrantedAllScopes(r,SCOPE)) return waiting.reject(fail("scope"));
      token=r.access_token; expires=Date.now()+(r.expires_in-60)*1000; remember(); waiting.resolve();
    },
    error_callback:()=>waiting.reject(fail("expired"))
  });
  $("signin").disabled=false;
}
async function api(url,method="GET",body){
  const r=await fetch(url,{method,headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:body&&JSON.stringify(body)});
  if(r.status===401){forget(); throw fail("expired")}
  const data=await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(data.error?.message||"HTTP "+r.status);
  return data;
}
const range=a=>encodeURIComponent("'"+sheet.tab.replace(/'/g,"''")+"'!"+a);
const values=a=>SHEETS+sheet.id+"/values/"+range(a);
const writeRow=(n,row)=>api(values("A"+n+":M"+n)+"?valueInputOption=RAW","PUT",{values:[row]});

// Finds the sheet this app made earlier, or creates it on first sign-in.
async function connect(){
  const q=encodeURIComponent("appProperties has { key='shopOrders' and value='1' } and trashed=false");
  const found=await api("https://www.googleapis.com/drive/v3/files?q="+q+"&orderBy=createdTime&fields=files(id,appProperties)");
  shop=found.files[0]?.appProperties?.shopName||""; $("shopname").value=shop;
  const id=found.files[0]?.id || (await api("https://www.googleapis.com/drive/v3/files","POST",{name:"Sahm Orders",mimeType:"application/vnd.google-apps.spreadsheet",appProperties:{shopOrders:"1"}})).id;
  const meta=await api(SHEETS+id+"?fields=sheets.properties(sheetId,title)");
  const p=meta.sheets[0].properties;
  sheet={id,tab:p.title,tabId:p.sheetId};
  $("sheetlink").href="https://docs.google.com/spreadsheets/d/"+id;
}
async function readRows(){
  const rows=(await api(values("A:M")+"?valueRenderOption=UNFORMATTED_VALUE")).values||[];
  if(!rows.length){await writeRow(1,HEAD); return [HEAD]}
  // Sheets made before quantity, fee and notes existed get the new titles added.
  if(HEAD.some((h,i)=>rows[0][i]!==h && (i<9 || rows[0][i]))) throw fail("header");
  if(HEAD.some((h,i)=>rows[0][i]!==h)) await writeRow(1,HEAD);
  return rows;
}
// The sheet holds readable English words; the app uses short codes.
const code=(v,list)=>list.find(k=>T.en[k].toLowerCase()===String(v??"").trim().toLowerCase())||String(v??"");
function toRow(o){return KEYS.map(k=>k==="payment"||k==="delivery"?T.en[o[k]]||o[k]:o[k]??"").concat(total(o))}
function toOrder(r){
  const o=Object.fromEntries(KEYS.map((k,i)=>[k,String(r[i]??"")]));
  o.price=Number(r[6])||0; o.qty=Number(r[9])||1; o.fee=Number(r[10])||0; o.payment=code(o.payment,PAY); o.delivery=code(o.delivery,SHIP);
  return o;
}
async function reload(){
  const rows=await readRows();
  orders=rows.slice(1).filter(r=>r[0]).map(toOrder).reverse();
  render();
}
const rowNumber=(rows,id)=>rows.findIndex((r,i)=>i>0 && String(r[0])===id)+1;
async function saveOrder(o,isNew){
  const n=rowNumber(await readRows(),o.id);
  if(n) await writeRow(n,toRow(o));
  else if(isNew) await api(values("A:M")+":append?valueInputOption=RAW&insertDataOption=INSERT_ROWS","POST",{values:[toRow(o)]});
  else throw fail("gone");
}
async function removeOrder(id){
  const n=rowNumber(await readRows(),id);
  if(n) await api(SHEETS+sheet.id+":batchUpdate","POST",{requests:[{deleteDimension:{range:{sheetId:sheet.tabId,dimension:"ROWS",startIndex:n-1,endIndex:n}}}]});
}
// Runs one Google action at a time and shows whether it worked.
async function run(label,job,prompt){
  if(busy) return false;
  busy=true; $("error").textContent=$("formerror").textContent="";
  const auth=ensureToken(prompt);
  $("status").textContent=T[lang][label];
  try{
    await auth; await job();
    $("status").textContent=label==="saving"?T[lang].saved:"";
    return true;
  }catch(e){
    $("status").textContent="";
    $("error").textContent=$("formerror").textContent=e.key?T[lang][e.key]:T[lang].neterr+e.message;
    return false;
  }finally{busy=false}
}

function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
function options(select,keys){const v=select.value;select.replaceChildren(...keys.map(k=>new Option(T[lang][k],k)));if(keys.includes(v))select.value=v}
const money=n=>n.toLocaleString("en-EG")+" EGP";

// Turns a typed Egyptian number into the international form WhatsApp needs.
function intlPhone(raw){
  let n=String(raw||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const plus=n.trim().startsWith("+");
  n=n.replace(/\D/g,"");
  if(n.startsWith("00")) return n.slice(2);
  if(plus) return n;
  if(/^0\d{9,10}$/.test(n)) return "20"+n.slice(1);
  if(/^1\d{9}$/.test(n)) return "20"+n;
  return n;
}
function contactRow(o){
  const t=T[lang], phone=intlPhone(o.phone);
  if(phone.length<8) return "";
  const row=el("div",undefined,"contact");
  const wa=el("a",t.wa,"wa"), call=el("a",t.call,"call");
  const values={name:o.customer,item:o.item,qty:o.qty,fee:o.fee.toLocaleString("en-EG"),total:total(o).toLocaleString("en-EG"),from:shop?t.from.replace("{shop}",()=>shop):"",pay:t["msg"+o.payment]||""};
  // A cancelled order opens an empty chat instead of a confirmation.
  const text=o.delivery==="cancelled"?"":t.msg.replace(/\{(\w+)\}/g,(m,k)=>values[k]);
  wa.href="https://wa.me/"+phone+(text?"?text="+encodeURIComponent(text):"");
  wa.target="_blank"; wa.rel="noopener";
  call.href="tel:+"+phone;
  row.append(wa,call);
  return row;
}
function render(){
  const t=T[lang], q=$("search").value.trim().toLowerCase();
  const live=orders.filter(o=>o.delivery!=="cancelled"), day=new Date().toDateString();
  $("today").textContent=money(live.filter(o=>new Date(o.date).toDateString()===day).reduce((s,o)=>s+total(o),0));
  $("owed").textContent=money(live.filter(o=>o.payment!=="paid").reduce((s,o)=>s+total(o),0));
  $("toship").textContent=orders.filter(o=>o.delivery==="preparing").length;
  const tests={all:()=>true,unpaid:o=>o.payment!=="paid" && o.delivery!=="cancelled",preparing:o=>o.delivery==="preparing",shipped:o=>o.delivery==="shipped"};
  // Each button shows how many orders it holds.
  document.querySelectorAll("[data-f]").forEach(b=>{
    b.textContent=t[b.dataset.f]+" ("+orders.filter(tests[b.dataset.f]).length+")";
    b.setAttribute("aria-pressed",b.dataset.f===filter);
  });
  const shown=orders.filter(o=>tests[filter](o) && [o.customer,o.phone,o.item].join(" ").toLowerCase().includes(q));
  $("list").replaceChildren(...shown.map(o=>{
    const card=el("div",undefined,"card"), actions=el("div",undefined,"actions");
    const edit=el("button",t.edit), del=el("button",t.del,"danger");
    edit.onclick=()=>openForm(o);
    del.onclick=()=>{if(confirm(t.confirm)) run("saving",async()=>{await removeOrder(o.id);await reload()})};
    actions.append(edit,del);
    const top=el("div",undefined,"top");
    top.append(el("span",o.customer),el("span",money(total(o))));
    card.append(top,el("div",o.item+" × "+o.qty),el("div",o.fee?t.delivery_fee+": "+money(o.fee):"","muted"),el("div",o.notes,"muted"),el("div",[o.phone,o.address].filter(Boolean).join(" · "),"muted"),
      el("span",t[o.payment]||o.payment,"badge "+o.payment),el("span",t[o.delivery]||o.delivery,"badge "+o.delivery),
      el("div",new Date(o.date).toLocaleDateString("en-GB"),"muted"),contactRow(o),actions);
    return card;
  }));
  if(!shown.length) $("list").append(el("p",t.empty));
}
function openForm(o){
  editing=o; newId=Date.now().toString(36)+Math.random().toString(36).slice(2,6); form.reset(); $("formerror").textContent="";
  if(o) for(const k of ["customer","phone","address","item","price","payment","delivery","qty","fee","notes"]) form.elements.namedItem(k).value=o[k];
  $("dialog").showModal();
}
function setLang(){
  const t=T[lang];
  document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll(".lang").forEach(b=>b.textContent=t.other); $("search").placeholder=t.search;
  options(form.elements.payment,PAY); options(form.elements.delivery,SHIP);
  $("error").textContent="";
  installText();
  render();
}
form.onsubmit=async e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form)); d.price=Number(d.price); d.qty=Number(d.qty); d.fee=Number(d.fee)||0;
  const o=editing?{...editing,...d}:{id:newId,date:new Date().toISOString(),...d};
  if(await run("saving",async()=>{await saveOrder(o,!editing);$("dialog").close();await reload()})) return;
};
// The picture and name are extras, so a failure here never blocks sign-in.
async function showProfile(){
  try{
    const u=(await api("https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress,photoLink)")).user;
    $("username").textContent=u.displayName||"";
    $("email").textContent=u.emailAddress||"";
    $("initial").textContent=(u.displayName||u.emailAddress||"?").charAt(0).toUpperCase();
    if(u.photoLink){
      $("photo").onload=()=>{$("photo").hidden=false;$("initial").hidden=true};
      $("photo").src=u.photoLink;
    }
  }catch{}
}
document.addEventListener("click",e=>{if(!$("profile").contains(e.target)) $("profile").open=false});
document.addEventListener("keydown",e=>{if(e.key==="Escape") $("profile").open=false});
async function enter(){
  await connect(); await reload(); await showProfile();
  $("login").hidden=true;
  if(shop) openApp();
  else $("setup").hidden=false;
}
function openApp(){showTab("dash"); $("setup").hidden=true; $("app").hidden=false}
// The shop name is stored on the owner's sheet file, so it follows them to any device.
async function saveShop(name){
  await api("https://www.googleapis.com/drive/v3/files/"+sheet.id,"PATCH",{appProperties:{shopName:name||null}});
  shop=name; $("shopname").value=name; render();
}
$("setupform").onsubmit=e=>{
  e.preventDefault();
  const name=$("setupname").value.trim();
  if(name) run("saving",async()=>{await saveShop(name);openApp()});
};
$("saveshop").onclick=()=>run("saving",()=>saveShop($("shopname").value.trim()));
$("signin").onclick=()=>run("loading",enter,"select_account");
$("refresh").onclick=()=>run("loading",reload);
$("signout").onclick=$("setupout").onclick=()=>{forget();location.reload()};
function showTab(id){
  document.querySelectorAll("[data-tab]").forEach(b=>{const on=b.dataset.tab===id;b.setAttribute("aria-selected",on);$(b.dataset.tab).hidden=!on});
}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
$("add").onclick=()=>openForm(null);
$("cancel").onclick=()=>$("dialog").close();
$("search").oninput=render;
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;render()});
document.querySelectorAll(".lang").forEach(b=>b.onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("lang",lang)}catch{}setLang()});
try{if(localStorage.getItem("lang")==="ar") lang="ar"}catch{}
setLang();
async function restore(){
  try{const s=JSON.parse(localStorage.getItem("session"));if(s&&Date.now()<s.expires){token=s.token;expires=s.expires}}catch{}
  if(!token) return;
  $("signin").hidden=true;
  if(!await run("loading",enter)) $("signin").hidden=false;
}
restore();

// Install banner
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
let installPrompt=null;
function isIOS(){return /iPhone|iPad|iPod/.test(navigator.userAgent)}
function installText(){$("installtext").textContent=T[lang][isIOS()?"ioshint":"installhint"]}
function showInstall(on){
  let dismissed=false;
  try{dismissed=!!localStorage.getItem("noinstall")}catch{}
  const show=on && !dismissed && !window.matchMedia?.("(display-mode: standalone)").matches && !navigator.standalone;
  $("install").hidden=!show; document.body.classList.toggle("installing",show);
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;showInstall(true)});
window.addEventListener("appinstalled",()=>showInstall(false));
$("installbtn").onclick=async()=>{
  if(!installPrompt){$("installtext").textContent=T[lang].manualhint;return}
  installPrompt.prompt(); await installPrompt.userChoice;
  installPrompt=null; showInstall(false);
};
$("installclose").onclick=()=>{try{localStorage.setItem("noinstall","1")}catch{}showInstall(false)};
installText();
// iPhones have no install button, so show the steps instead.
if(isIOS()) $("installbtn").hidden=true;
// Show the banner even if the browser never offers one-tap install.
showInstall(true);
