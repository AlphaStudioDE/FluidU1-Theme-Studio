"use strict";
const $=id=>document.getElementById(id), node=(tag,parent,text,cls)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;parent.append(n);return n};
const studioProfile=FluidThemes.profile();
const pages={},specs={},radii={};
for(const [pageName,controls] of Object.entries(studioProfile.layout)){
 pages[pageName]=Object.keys(controls);
 for(const [id,[,,x,y,w,h,r]] of Object.entries(controls)){
  specs[id]=[x,y,w,h,...studioProfile.labels[id]];radii[id]=r
 }
}
const symbols=Array.from({length:5},(_,i)=>specs["nav"+i][4]);
const colors=[["#242e35","#ffab4a","#35424c"],["#10252f","#56dfd2","#1d414d"],["#2b1d22","#ff9265","#503139"]];
function layer(id){let [x,y,w,h]=specs[id];return {id,x,y,w,h,fill:colors[0][2],radius:radii[id],size:16,ink:"#ffffff",caption:"",opacity:100}}
const fresh=()=>({format:1,name:"Graphite",bg:colors[0][0],accent:colors[0][1],pages:Object.fromEntries(Object.entries(pages).map(([k,v])=>[k,v.map(layer)]))});
const selected=new Set([0]);
// Session-only labels. Never shift tool IDs, action indices or exported data.
let numberBase=0;
function toolTag(i,base=numberBase){return "T"+(base+Number(i))}
const sampleSpools=["#ff8947","#f7f7f5","#252530","#8abff5"];
function sampleMaterials(multi,gap=" "){
 return multi?[toolTag(0)+" PLA",toolTag(1)+" PLA",toolTag(2)+" PETG"].join(gap):toolTag(3)+" PLA Support"
}
function single(i){selected.clear();selected.add(i);index=i}
function toggle(i){
 if(selected.has(i)&&selected.size>1)selected.delete(i);else selected.add(i);
 index=selected.has(i)?i:selected.values().next().value;
 render();
}
for(const [id,mode] of [["singleHome","left"],["splitHome","split"],["topHome","top"],["bottomHome","bottom"],["toolsLeftHome","toolsLeft"],["toolsRightHome","toolsRight"],["stackHome","stack"]]){
 $(id).onclick=()=>{
  if(sim||drag||page!=="Home")return;
  try{
   const next=FluidThemes.homeLayout(doc,mode,true);
   if(JSON.stringify(next)===json())return;
   remember();doc=next;render()
  }catch(err){message(err.message.split("\n")[0],true)}
 }
}
function dock(side,only){
 if(sim||drag)return message("Switch to Design first",true);
 try{
  const next=FluidThemes.dock(doc,side,only);
  if(JSON.stringify(next)===json())return;
  remember();doc=next;render()
 }catch(err){message(err.message.split("\n")[0],true)}
}
$("side").onclick=()=>dock(items().find(a=>a.id==="nav0")?.x>=240?"left":"right",page);
let railDraft;
function previewRail(){
 const panel=$("railPreview");
 panel.replaceChildren();railDraft=null;
 try{
  const args=["railW","railH","railGap"].map(id=>$(id).valueAsNumber);
  const next=FluidThemes.rail(doc,page,...args,$("railAnchor").value);
  const rows=next.pages[page].filter(a=>a.id.startsWith("nav"));
  panel.style.background=doc.bg;
  for(const a of rows){
   const el=node("div",panel,symbols[Number(a.id.slice(-1))]);
   Object.assign(el.style,{top:a.y+"px",left:(a.x>=424?56-a.w:0)+"px",width:a.w+"px",height:a.h+"px",borderRadius:a.radius+"px",background:FluidThemes.mix(a.fill,doc.bg,a.opacity),color:FluidThemes.accent(a.ink)})
  }
  $("railInfo").textContent=(5*args[1]+4*args[2])+" of 320 px used";
  railDraft=next
 }catch(err){$("railInfo").textContent=err.message.split("\n")[0]}
 $("railApply").disabled=!railDraft
}
$("railOpen").onclick=()=>{
 if(sim||drag)return message("Switch to Design first",true);
 const buttons=items().filter(a=>a.id.startsWith("nav")).sort((a,b)=>a.y-b.y);
 if(buttons.length!==5)return message("Restore all five navigation buttons",true);
 const a=buttons[0];
 $("railW").value=a.w;$("railH").value=a.h;$("railGap").value=Math.max(0,buttons[1].y-a.y-a.h);
 $("railAnchor").value=a.y===0?"top":buttons[4].y+buttons[4].h===320?"bottom":"middle";
 previewRail();$("rail").showModal()
};
$("rail").oninput=previewRail;
$("railCancel").onclick=()=>$("rail").close();
$("railApply").onclick=()=>{
 previewRail();if(!railDraft)return;
 if(JSON.stringify(railDraft)!==json()){remember();doc=railDraft}
 $("rail").close();render()
};
$("allLeft").onclick=()=>dock("left");
$("allRight").onclick=()=>dock("right");
$("multi").onchange=()=>{if(!$("multi").checked){single(index);render()}};
function selection(){
 const rows=[...selected].map(i=>({i,...items()[i]}));
 const x=Math.min(...rows.map(a=>a.x)),y=Math.min(...rows.map(a=>a.y));
 return {rows,x,y,w:Math.max(...rows.map(a=>a.x+a.w))-x,h:Math.max(...rows.map(a=>a.y+a.h))-y}
}
function moveBlock(start,key,value){
 for(const a of start.rows)items()[a.i][key]=a[key]+value-start[key]
}
function matchDimensions(dims){
 const next=structuredClone(doc);
 for(const i of selected)for(const d of dims)next.pages[page][i][d]=cur()[d];
 const error=FluidThemes.validate(next)[0];
 if(error)return message("Size unchanged · "+error,true);
 if(JSON.stringify(next)===json())return;
 remember();doc=next;render()
}
function setGap(axis,input){
 const gap=input.valueAsNumber;
 if(!Number.isInteger(gap)||gap<0||gap>480)return message("Enter a whole gap from 0 to 480 px.",true);
 const g=selection(),dim=axis==="x"?"w":"h",next=structuredClone(doc);
 let pos=g[axis];
 for(const r of g.rows.sort((a,b)=>a[axis]-b[axis]||a.i-b.i)){
  next.pages[page][r.i][axis]=pos;
  pos+=r[dim]+gap
 }
 const error=FluidThemes.validate(next)[0];
 if(error)return message("Gap unchanged · "+error,true);
 if(JSON.stringify(next)===json())return;
 remember();doc=next;render()
}
function arrange(key,mode,anchor){
 const g=selection(),dim=key==="x"?"w":"h";
 const rows=g.rows.sort((a,b)=>a[key]-b[key]);
 const gap=(g[dim]-rows.reduce((n,r)=>n+r[dim],0))/(rows.length-1);
 if(mode==="space"&&gap<0)return message("Spread the selection farther apart first",true);
 const ref=anchor?cur():g,next=structuredClone(doc);
 let pos=g[key];
 for(const r of rows){
  next.pages[page][r.i][key]=Math.round(mode==="space"?pos:ref[key]+mode*(ref[dim]-r[dim]));
  pos+=r[dim]+gap
 }
 const error=FluidThemes.validate(next)[0];
 if(error)return message("Alignment unchanged · "+error,true);
 if(JSON.stringify(next)===json())return;
 remember();doc=next;render()
}
let doc=fresh(),page="Home",index=0,zoom=1,scale=1,sim=false,tool=0,tick=0,drag=null,undo=[],redo=[];
const items=()=>doc.pages[page],cur=()=>items()[index],json=()=>JSON.stringify(doc),clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),color=v=>typeof v==="string"&&/^#[a-f0-9]{6}$/i.test(v);
function check(d){
 if(!d||d.format!==1||typeof d.name!=="string"||d.name.length>48||!color(d.bg)||!color(d.accent)||!d.pages)throw Error("Invalid project");
 if(Object.keys(d).some(k=>!["format","name","bg","accent","pages","art"].includes(k))||
    Object.keys(d.pages).some(k=>!Object.hasOwn(pages,k)))throw Error("Unknown project field or screen");
 let copy=fresh();Object.assign(copy,{name:d.name,bg:d.bg,accent:d.accent});
 if(Object.hasOwn(d,"art")){
  const issues=FluidThemes.art.validate(d.art);
  if(issues.length)throw Error(issues[0]);copy.art=structuredClone(d.art)
 }
 for(let k in pages){
 let list=d.pages[k];if(!Array.isArray(list)||list.length>32)throw Error("Invalid layer list");
 copy.pages[k]=list.map(a=>{
 if(typeof a.id!=="string"||!Object.hasOwn(specs,a.id)||!color(a.ink)||!color(a.fill)||typeof a.caption!=="string"||a.caption.length>48)throw Error("Invalid component");
 for(let [key,[lo,hi]] of Object.entries({x:[0,479],y:[0,319],w:[16,480],h:[16,320],radius:[0,80],size:[8,48],opacity:[0,100]}))if(!Number.isInteger(a[key])||a[key]<lo||a[key]>hi)throw Error("Invalid "+key);
 if(a.x+a.w>480||a.y+a.h>320)throw Error("Outside screen");
 const entry=Object.fromEntries(Object.keys(layer(a.id)).map(f=>[f,a[f]]));
 if(Object.hasOwn(a,"headingUnits")){
  if(k!=="Home"||!["nozzle","temperature","filament"].includes(a.id)||!Number.isInteger(a.headingUnits)||a.headingUnits<12||a.headingUnits>16)throw Error("Invalid heading scale");
  entry.headingUnits=a.headingUnits
 }
 if(k==="Settings"&&a.id==="settings"&&Object.hasOwn(a,"pluginOrder")){
  if(!FluidThemes.validPluginOrder(a.pluginOrder))throw Error("Invalid Plugins order");
  entry.pluginOrder=[...a.pluginOrder]
 }
 if(k==="Settings"&&a.id==="settings"&&Object.hasOwn(a,"labsOrder")){
  if(!FluidThemes.validLabsOrder(a.labsOrder))throw Error("Invalid Labs order");
  entry.labsOrder=[...a.labsOrder]
 }
 if(k==="Settings"&&a.id==="settings"&&Object.hasOwn(a,"order")){
  if(!FluidThemes.validOrder(a.order))throw Error("Invalid settings order");
  entry.order=[...a.order]
 }
 if(Object.keys(a).some(key=>!Object.hasOwn(entry,key)))throw Error("Unsupported field on "+a.id);
 return entry
 })}
 return copy
}
function remember(before=json()){undo.push(before);while(undo.length>1&&(undo.length>60||undo.reduce((s,v)=>s+v.length,0)>12582912))undo.shift();redo=[]}
function restore(from,to){if(!from.length)return;mcpBridge.restoring(from.at(-1));to.push(json());doc=JSON.parse(from.pop());single(0);render()}
function fit(){scale=zoom*Math.min(($("space").clientWidth-56)/480,($("space").clientHeight-56)/320);scale=Math.max(.6,scale);$("outer").style.cssText="width:"+480*scale+"px;height:"+320*scale+"px";$("screen").style.transform="scale("+scale+")";$("zoom").textContent=Math.round(scale*100)+"%"}
// Preview only. Coordinates are stored in tenths of a millimetre.
const stepUnits={step01:1,step1:10,step10:100};
const demoAxes={X:1200,Y:350,Z:85};
let axes={...demoAxes}, selectedStep="step1";
function slideStep(previous){
 if(!doc.art?.design?.springControls||previous===selectedStep||page!=="Motion"||
    !["Ready","Completed"].includes($("scenario").value)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const parts=doc.pages.Motion.filter(p=>Object.hasOwn(stepUnits,p.id));
 const from=parts.find(p=>p.id===previous),to=parts.find(p=>p.id===selectedStep);
 if(!from||!to||parts.some(p=>p.y!==from.y||p.h!==from.h))return;
 for(const part of parts){
  const button=$("screen").querySelector('.block[data-id="'+part.id+'"]');
  if(!button)continue;
  const frame=slot=>({
   backgroundColor:part.fill,
   backgroundImage:"linear-gradient("+doc.accent+","+doc.accent+")",
   backgroundRepeat:"no-repeat",
   backgroundPosition:(slot.x-part.x)+"px 0px",
   backgroundSize:slot.w+"px 100%",
   color:slot===part?Art.readable("#111113",doc.accent):Art.readable(part.ink,part.fill)
  });
  button.animate([frame(from),frame(to)],{duration:400,easing:"cubic-bezier(.34,1.56,.64,1)"})
 }
}
function simulateMotion(id){
 const previous=selectedStep;
 const jog=/^(plus|minus)([XYZ])$/.exec(id);
 if(Object.hasOwn(stepUnits,id))selectedStep=id;
 else if(!jog&&id!=="homeXY"&&id!=="homeXYZ")return false;
 else if($("scenario").value!=="Ready"){
  message(["Choose Ready to simulate movement","Wybierz Ready, aby symulować ruch","Zum Bewegen Ready wählen"][$("lang").selectedIndex]);
  return true;
 }else if(jog){
  const axis=jog[2],delta=stepUnits[selectedStep]*(jog[1]==="plus"?1:-1);
  axes[axis]=Math.min(2700,Math.max(0,axes[axis]+delta));
 }else{
  axes.X=axes.Y=0;
  if(id==="homeXYZ")axes.Z=0;
 }
 draw();
 slideStep(previous);
 message(["Simulation only · disconnected","Symulacja · bez połączenia","Simulation · offline"][$("lang").selectedIndex]);
 return true;
}
let simulatedActive=0,simulatedHot=false;
function setToolFixture(value){
 if(value==="unknown"){simulatedActive=-2;simulatedHot=false}
 else if(value==="parked"){if(simulatedActive===tool||simulatedActive===-2){simulatedActive=-1;simulatedHot=false}}
 else{simulatedActive=tool;simulatedHot=value==="hot"}
 $("toolFixture").value=value;
 draw()
}
function simHead(){
 if(!sim)return "parked";
 if(!["Ready","Completed"].includes($("scenario").value))return "busy";
 return simulatedActive===-2?"unknown":simulatedActive!==tool?"parked":simulatedHot?"hot":"active"
}
function simToolButton(el){
 const state=simHead(),parked=state==="parked",unknown=state==="unknown",busy=state==="busy";
 const lang=$("lang").selectedIndex;
 const title=(unknown?["No data","Brak danych","Keine Daten"]:parked?["Parked","Zaparkowana","Geparkt"]:["Active","Aktywna","Aktiv"])[lang];
 const action=unknown?"—":(parked?["Pick up","Zamontuj","Aufnehmen"]:["Park","Parkuj","Parken"])[lang];
 el.setAttribute("aria-disabled",String(unknown||busy));
 Object.assign(el.style,{flexDirection:"column",gap:"0",padding:"3px 6px 4px"});
 const status=node("div",el,"● "+title,"toolStatus"),button=node("div",el,action,"toolAction");
 for(const part of [status,button])Object.assign(part.style,{width:"100%",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",textAlign:"center",fontSize:"16px",lineHeight:"23px"});
 Object.assign(status.style,{position:"absolute",top:"3px",left:"11px",width:"calc(100% - 19px)",textAlign:"left",color:parked||unknown?"#bcc9d0":"#93dfbe"});
 Object.assign(button.style,{position:"absolute",left:"6px",right:"6px",top:"26px",bottom:"4px",width:"auto",lineHeight:"normal",display:"grid",alignItems:"center",gridTemplateColumns:"minmax(0,1fr)",background:unknown||busy?"#303b42":"#35434a",borderRadius:"9px",color:unknown||busy?"#98a7b0":"#f2f5f7"})
}
function simPercent(state){
 return state==="Completed"?100:["Printing","Paused","Runout"].includes(state)?Math.min(99,62+tick):0
}
function withSlotReadings(samples){
 for(let i=0;i<4;i++){
  samples[10+i]=i===tool?samples[0]:"25°";
  samples[14+i]=i===tool?samples[8]:"0°";
  samples[18+i]=i===3?"PLA":"PETG"
 }
 return samples
}
function simSignals(){
 const state=$("scenario").value,pct=simPercent(state),running=["Printing","Paused","Runout"].includes(state);
 const heated=running||state==="Heating",job=heated||state==="Completed",mins=Math.ceil(135*(100-pct)/100);
 return [info({id:"temperature"})[1],info({id:"bed"})[1],pct+"%",job?String(3*pct):"--",
  job?Math.floor(mins/60)+":"+String(mins%60).padStart(2,"0"):"--",info({id:"filament"})[1],
  job?"FluidU1.gcode":"--",state==="Runout"?"Paused":state==="Ready"?"Idle":state,heated||simHead()==="hot"?"235°":"0°",heated?"75°":"0°"]
}
function info(a){
 if(/^axis[XYZ]$/.test(a.id))return [a.id.slice(-1),((sim?axes:demoAxes)[a.id.slice(-1)]/10).toFixed(2)];
 let title=specs[a.id][4+$("lang").selectedIndex],state=$("scenario").value,hot=state==="Heating",printing=["Printing","Paused","Runout"].includes(state),temp=hot?Math.min(235,25+tick*4):printing||simHead()==="hot"?235:25;
 if(page==="Print"){
 const lang=$("lang").selectedIndex;
 if(a.id==="actions")return [[state==="Ready"?["Choose print file","Wybierz plik","Datei auswählen"]:state==="Completed"?["File    /    Print again","Plik    /    Drukuj ponownie","Datei    /    Erneut drucken"]:state==="Paused"?["Resume    /    Stop","Wznów    /    Zatrzymaj","Fortsetzen    /    Stopp"]:["Pause    /    Stop","Pauza    /    Zatrzymaj","Pause    /    Stopp"]][0][lang],""];
 if(a.id==="jobTitle")return [state==="Ready"?title:"FluidU1.gcode",""];
 if(a.id==="progress")return [title,(state==="Completed"?100:printing?tick%101:0)+"%"];
 if(a.id==="temperatures")return [title,[0,1,2,3].map(i=>toolTag(i)+"  "+(i===tool?temp:25)+"°").join("     ")];
 }
 let data={motionTitle:"X   Y   Z",temperature:temp+"°",nozzle:"0.4 mm",filament:["PETG","PETG","PETG","PLA"][tool],bed:(printing?75:hot?Math.min(75,25+tick):24)+"°",progress:printing?(tick%101)+"%":"0%",elapsed:"00:34",remaining:"00:52",text:a.caption,files:"Drop.gcode\nCube.gcode",settings:"Display   /   Audio   /   Labs",move:"X    Y    Z",camera:"◉"};
 return [a.id==="text"?"":title,data[a.id]||""]
}
function issues(){return FluidThemes.validate(doc)[0]||""}
function message(s,bad=false){$("status").textContent=s;$("status").className=bad?"warning":""}
const settingLabels=Object.fromEntries(Object.entries(studioProfile.menus).map(([lang,m])=>[lang,m.Settings]));
const preferences=settingLabels.EN.slice(0,-1);
const settingGroups={
 EN:["Personalization","Network and account","Printer","Information","System"],
 PL:["Personalizacja","Sieć i konto","Drukarka","Informacje","System"],
 DE:["Personalisierung","Netzwerk und Konto","Drucker","Informationen","System"]
};
const preferenceOrder=a=>a.order||preferences.map((_,i)=>i);
let preference=0;
let fileGrid=false,fileSource=0,previewFtp=false;
function showFileOptions(a,tint){
 const shade=node("div",$("screen"));
 Object.assign(shade.style,{position:"absolute",inset:"0",background:"#10151966",zIndex:12});
 const menu=node("div",shade);
 menu.id="fileOptions";
 menu.setAttribute("role","group");
 const labels={
  EN:["List","Grid","Print queue","History","Export to USB","Export to FTP","Delete"],
  PL:["Lista","Siatka","Kolejka druku","Historia","Eksport na USB","Eksport na FTP","Usuń"],
  DE:["Liste","Raster","Druckwarteschlange","Verlauf","Auf USB exportieren","Auf FTP exportieren","Löschen"]
 }[$("lang").value];
 const actions=fileSource?[2,3,5,6]:[2,3,4,5,6];
 const pitch=fileSource?48:42,h=62+actions.length*pitch;
 const x=clamp(Math.floor(a.x+a.w/2)-121,4,234);
 const y=clamp(a.y+(a.h-1)/2>=160?a.y-h-2:a.y+a.h+2,4,316-h);
 Object.assign(menu.style,{position:"absolute",left:x+"px",top:y+"px",width:"242px",height:h+"px",borderRadius:"12px",boxShadow:"inset 0 0 0 1px #52636d",background:FluidThemes.mix(a.fill,doc.bg,a.opacity)});
 const close=()=>shade.remove();
 shade.onclick=e=>{if(e.target===shade)close()};
 shade.onkeydown=e=>{if(e.key==="Escape")close()};
 for(const id of [0,1,...actions]){
  const view=id<2,active=view&&Number(fileGrid)===id;
  const btn=node("button",menu,labels[id]);
  btn.dataset.choice=id;
  Object.assign(btn.style,{position:"absolute",left:(view?6+116*id:6)+"px",top:(view?6:62+actions.indexOf(id)*pitch)+"px",width:view?"114px":"230px",height:(view?44:pitch-2)+"px",padding:"0 10px",textAlign:view?"center":"left",fontSize:"17px",fontWeight:"400",background:active?tint:view?"#263239":"transparent",color:active?"#14191c":id===6?"#ff9696":"#e8f0f4",border:"none",borderRadius:"7px"});
  btn.onclick=()=>{close();if(view){fileGrid=id===1;draw()}
  else if((id===2||id===3)&&$("scenario").value==="Ready"&&!issues()){
   detailScroll=$("screen").querySelector("[data-view]").scrollTop;
   fileSection=id===2?"queue":"history";draw()
  }else message("Simulation · "+labels[id])};
  if(active)btn.focus({preventScroll:true})
 }
}
let detailIndex=null,detailScroll=0,fileSection=null;
function sampleNames(lang){
 return [
 ["Enclosure bracket","Tool organizer","Long model name for testing","Screw box","Fan cover","Filament sample"],
 ["Uchwyt obudowy","Organizer narzędzi","Długa nazwa modelu do testów","Pojemnik na śruby","Pokrywa wentylatora","Próbka filamentu"],
 ["Gehäusehalter","Werkzeughalter","Sehr langer Modellname zum Testen","Schraubenbox","Lüfterdeckel","Filamentprobe"]
 ][lang]||[];
}
function recoverySample(parent,accent){
 const panel=node("details",parent,null,"recoverySample");
 node("summary",panel,"Recovery dialogs");
 node("small",panel,"Read-only samples. A cold start uses system colours. Firmware controls the warnings and actions.");
 const mode=node("select",panel);
 mode.setAttribute("aria-label","Recovery situation");
 const examples=[
  ["Filament runout","Insert filament for this toolhead. Check the feed path before resuming.","Waiting for filament.",["Help","Filament","Resume"]],
  ["Filament jam","Check the spool, the PTFE tube and the nozzle before resuming.","No sensor confirmation.",["Help","Filament","Resume"]],
  ["Recover print","Layer 123 / 456 · Check that the part is still attached to the bed and the path is clear.","",["Close","Resume","Discard save"]],
  ["File changed","The G-code file has changed. Restore the original file to continue.","Resume unavailable",["Close","Resume","Discard save"]],
  ["Discard save","This permanently deletes the saved recovery point. Continue?","",["Back","Discard save"]],
  ["Stop printing?","Stopping cancels this print. You cannot resume it afterwards.","",["Back","Stop"]],
  ["Chamber temperature high","High chamber temperature can clog the nozzle. Continue printing?","",["Back","Resume"]]
 ];
 for(const item of examples)node("option",mode,item[0]);
 const box=node("div",panel);
 Object.assign(box.style,{background:"#1a1a1f",border:"2px solid #ffbf6a",borderRadius:"22px",color:"#edf1f4",padding:"12px",margin:"8px 0"});
 function paint(){
  box.replaceChildren();
  const [title,text,warning,buttons]=examples[mode.selectedIndex];
  node("strong",box,title).style.color=mode.selectedIndex<2?"#ffca88":"#edf1f4";
  node("p",box,text);
  if(warning)node("div",box,warning).style.color="#ffca88";
  const row=node("div",box);
  Object.assign(row.style,{display:"flex",gap:"6px",flexWrap:"wrap",marginTop:"12px"});
  for(const name of buttons){
   const b=node("button",row,name),go=name==="Resume",discard=name==="Discard save";
   b.type="button";b.disabled=true;
   const bg=name==="Stop"?"#922f40":go&&mode.selectedIndex===6?"#ffbf6a":discard?"#50343a":go&&mode.selectedIndex!==3?accent:"#344149";
   Object.assign(b.style,{flex:discard&&buttons.length===3?"1 0 100%":"1",background:bg,color:sourceTabInk(bg),border:"none",borderRadius:"22px",opacity:go&&warning?".4":"1",padding:"8px 4px",height:"auto"})
  }
 }
 mode.onchange=paint;paint()
}
function filamentSample(parent,design,accent,base){
 const panel=node("details",parent,null,"filamentSample");
 node("summary",panel,"Filament preview");
 node("small",panel,"Sample spools only. Load and Unload cannot send commands.");
 const body=node("div",panel);
 Object.assign(body.style,{background:"#171c22",padding:"8px",borderRadius:"16px",color:"#edf1f4"});
 const row=()=>{const r=node("div",body);Object.assign(r.style,{display:"flex",gap:"4px",margin:"5px 0"});return r};
 const tabs=row(),cards=row(),actions=row();
 const toggle=node("label",body),lock=node("input",toggle);
 lock.type="checkbox";lock.style.width="auto";node("span",toggle," Printer busy");
 const tools=["PETG","PLA","ABS","TPU"],colours=["#ff7926","#f5f0e2","#151515","#9c80ea"];
 const sky=design.tiles?.[3]||"#7cc4fa",pink=design.tiles?.[2]||"#f45b9a";
 let current=4,mask=0;
 function btn(parent,text,bg){
  const b=node("button",parent,text);b.type="button";
  Object.assign(b.style,{flex:"1",minWidth:"0",whiteSpace:"normal",height:"auto",padding:"7px 2px",fontSize:"11px",border:"0",borderRadius:design.pillTabs?"24px":"8px",background:bg,color:sourceTabInk(bg)});
  return b
 }
 function paint(){
  tabs.replaceChildren();cards.replaceChildren();actions.replaceChildren();
  for(let i=0;i<5;i++){
   const name=i===4?"All":(design.nozzleNames?["Nozzle ","Dysza ","Düse "][$("lang").selectedIndex]:"T")+(base+i);
   const tab=btn(tabs,name,current===i?accent:"#38464e");
   tab.style.overflowWrap="anywhere";
   tab.setAttribute("aria-pressed",String(i===current));
   tab.onclick=()=>{if(current===i&&i===4)return;current=i;mask=i===4?0:1<<i;paint()}
  }
  for(let i=0;i<4;i++){
   if(current!==4&&current!==i)continue;
   const card=btn(cards,"T"+(base+i),"#1e2b34");
   Object.assign(card.style,{borderRadius:"15px",background:"color-mix(in srgb,"+sky+" 8%,#171c22)",border:"2px solid "+(mask&(1<<i)?accent:"#38464e")});
   const swatch=node("span",card);
   Object.assign(swatch.style,{display:"block",background:colours[i],border:"2px solid #9faeb5",width:"27px",height:"27px",borderRadius:"50%",margin:"6px auto"});
   node("strong",card,tools[i]);
   node("span",card,current===4?"Ready":"Generic · Loaded").style.display="block";
   card.setAttribute("aria-pressed",String(Boolean(mask&(1<<i))));
   if(current===4)card.onclick=()=>{mask^=1<<i;paint()};
   else card.disabled=true
  }
  for(const [name,bg] of [["Load",accent],["Unload",design.pillTabs?pink:"#35434a"]]){
   const b=btn(actions,name,lock.checked?"#39474f":bg);
   b.disabled=true;b.style.opacity="1";
   if(lock.checked)b.style.color="#b8c6cf"
  }
 }
 lock.onchange=paint;
 panel.addEventListener("numbering",e=>{base=e.detail;paint()});
 paint()
}
function displaySample(parent,design,accent){
 const panel=node("details",parent,null,"displaySample");
 node("summary",panel,"Display preview");
 node("small",panel,"Sample controls only. Brightness and timers on the printer stay unchanged.");
 const sky=design.tiles?.[3]||"#7cc4fa",body=node("div",panel);
 Object.assign(body.style,{background:"#171c22",padding:"12px",borderRadius:"16px",color:"#edf1f4",accentColor:accent});
 function field(name,tag){
  const row=node("label",body);
  Object.assign(row.style,{display:"grid",gridTemplateColumns:"minmax(0, 1fr) minmax(0, 1.3fr)",alignItems:"center",gap:"8px",margin:"5px 0"});
  node("span",row,name);
  const el=node(tag,row);el.setAttribute("aria-label",name);
  if(tag==="select")Object.assign(el.style,{background:"color-mix(in srgb,"+sky+" 13%,#171c22)",borderRadius:"14px",color:"#edf1f4",minWidth:"0",width:"100%"});
  return el
 }
 const bright=field("Brightness","input"),out=node("span",bright.previousElementSibling,null,"brightnessValue");
 bright.type="range";bright.min="20";bright.max="100";bright.value="78";
 bright.style.width="100%";out.style.color=sky;
 bright.oninput=()=>out.textContent=" "+bright.value+"%";bright.oninput();
 const modes=["None","Digital Clock","Analog Clock","Flip Clock","Retro LCD","Ribbons","Wave Clock","Print","Glass","Retro Pipes","U1 Underwear","3D Tips","Snow","Stars","Cuckoo Clock","Carousel Clock","Tic-Tac-Toe","Chess 3D","Luma Drop","ShredEx"],minutes=[1,5,15,30,60,0];
 function pick(name,values,index){
  const el=field(name,"select");
  for(const label of values)node("option",el,label);
  el.selectedIndex=index;return el
 }
 const durations=minutes.map(n=>n?n+" min":"None");
 const mode=pick("Screensaver",modes,0),idle=pick("Saver after",durations,5),off=pick("Screen off after",durations,2);
 for(const name of ["Light off too","During printing"]){
  const el=field(name,"input");el.type="checkbox";el.checked=name==="During printing";el.style.width="20px"
 }
 function refresh(){
  idle.disabled=mode.selectedIndex===0;
  if(idle.disabled)idle.selectedIndex=minutes.length-1;
  const start=minutes[idle.selectedIndex],end=minutes[off.selectedIndex];
  if(start&&end&&end<=start)off.selectedIndex=minutes.findIndex(n=>!n||n>start)
 }
 mode.onchange=idle.onchange=off.onchange=refresh;refresh()
}
function appearanceSample(parent,design,accent){
 const panel=node("details",parent,null,"appearanceSample");
 node("summary",panel,"Appearance preview");
 node("small",panel,"Try a selection here. Your printer and project stay unchanged.");
 const lilac=design.tiles?.[1]||"#b77bff",sky=design.tiles?.[3]||"#7cc4fa";
 const body=node("div",panel);
 Object.assign(body.style,{background:"#171c22",padding:"12px",borderRadius:"16px",color:"#edf1f4"});
 node("strong",body,"Interface style").style.color="color-mix(in srgb,"+lilac+" 57%,white)";
 const rows=["FluidU1","Classic"].map((name,i)=>{
  const row=node("button",body);
  row.type="button";row.setAttribute("aria-label",name);
  Object.assign(row.style,{width:"100%",display:"flex",gap:"10px",alignItems:"center",padding:"10px",margin:"5px 0",textAlign:"left",color:"#edf1f4",borderRadius:"16px",height:"auto"});
  const dot=node("span",row);Object.assign(dot.style,{width:"16px",height:"16px",borderRadius:"50%",flexShrink:"0"});
  const label=node("span",row);
  node("strong",label,name);
  const desc=node("small",label,i?"Original Snapmaker":"Modern interface");
  Object.assign(desc.style,{display:"block",color:"color-mix(in srgb,"+lilac+" 29%,#edf1f4)"});
  row.onclick=()=>choose(i);
  return {row,dot}
 });
 function choose(index){
  rows.forEach(({row,dot},i)=>{
   const on=i===index;
   row.setAttribute("aria-pressed",String(on));
   row.style.border=on?"2px solid "+accent:"2px solid #465159";
   row.style.background="color-mix(in srgb,"+(on?accent:lilac)+" 7.5%,#171c22)";
   dot.style.border="2px solid "+(on?accent:"#65747b");dot.style.background=on?accent:"transparent"
  })
 }
 const night=node("div",body,"Night mode");
 Object.assign(night.style,{background:"color-mix(in srgb,"+sky+" 14%,#171c22)",padding:"8px",textAlign:"center",borderRadius:"14px"});
 const footer=node("div",body);Object.assign(footer.style,{display:"flex",gap:"8px",marginTop:"6px"});
 for(const name of ["Cancel","Apply"]){
  const btn=node("button",footer,name);btn.type="button";
  Object.assign(btn.style,{flex:"1",border:"none",borderRadius:"24px",background:name==="Apply"?accent:"#303b42",color:name==="Apply"?sourceTabInk(accent):"#fff"});
  if(name==="Cancel")btn.onclick=()=>choose(0);else btn.disabled=true
 }
 choose(0)
}
function updateSample(parent,accent){
 const panel=node("details",parent,null,"updateSample");
 node("summary",panel,"Update preview");
 node("small",panel,"Sample only. No download or installation.");
 const stage=node("select",panel);
 stage.setAttribute("aria-label","Sample update stage");
 for(const name of ["Available","Downloading","Verified","Installing","Failed"])node("option",stage,name);
 const card=node("div",panel);
 Object.assign(card.style,{borderRadius:"16px",padding:"12px",margin:"8px 0",background:"#24282c",color:"#edf1f4"});
 node("strong",card,"FluidU1");
 const message=node("div",card),bar=node("progress",card),action=node("button",panel);
 bar.max=100;bar.style.width="100%";bar.style.accentColor=accent;
 action.type="button";action.disabled=true;
 Object.assign(action.style,{background:accent,color:sourceTabInk(accent),width:"100%",borderRadius:"20px",border:"none"});
 function refresh(){
  const n=stage.selectedIndex;
  message.textContent=["Update available","Downloading 63%","Download verified. Install when the printer is idle.","Installing 47%. The system may restart. Do not power off!","Could not verify the update file."][n];
  bar.hidden=n!==1&&n!==3;bar.value=n===3?47:63;
  action.textContent=n===2||n===3?"Install and restart":"Download now";
  action.style.opacity=n===1||n===3?".4":"1"
 }
 stage.onchange=refresh;refresh()
}
function systemSample(parent,design){
 const panel=node("details",parent,null,"systemSample");
 node("summary",panel,"About & system status");
 const tint=(a,b,t)=>"rgb("+a.substring(1).match(/../g).map((part,i)=>Math.round(parseInt(part,16)*t+parseInt(b.slice(1+i*2,3+i*2),16)*(1-t))).join(",")+")";
 const sky=design.tiles?.[3]||"#7cc4fa",pink=design.tiles?.[2]||"#f45b9a";
 node("small",panel,"Sample device · no printer connection");
 for(const [name,value] of [["Device name","Workshop"],["Device model","U1"],["Serial number","••••••••••••"],["Firmware version","Example build"]]){
  const row=node("div",panel);
  Object.assign(row.style,{margin:"4px 0",background:tint(sky,"#171c22",14/255),padding:"6px 12px",borderRadius:"12px",color:"#e9f0f3"});
  node("small",row,name).style.color=tint(sky,"#e9f0f3",65/255);
  node("div",row,value)
 }
 const grid=node("div",panel);
 Object.assign(grid.style,{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(90px,1fr))",gap:"5px"});
 const states=[["Klipper","Ready","#65c792"],["Moonraker","Online","#65c792"],["GUI","Running","#65c792"],["Mali GPU","Detected","#69b7e9"],["SSH","Stopped","#f0b66a"],["TUN","Offline","#6b7880"]];
 const toggle=node("button",panel,"Show unavailable");
 toggle.type="button";
 let unavailable=false;
 function draw(){
  grid.replaceChildren();
  for(const [name,status,dot] of states){
   const card=node("div",grid);
   Object.assign(card.style,{padding:"7px",fontSize:"12px",borderRadius:"12px",background:tint(pink,"#161b22",20/255),color:tint(pink,"#ffffff",65/255)});
   node("span",card,"● ").style.color=unavailable?"#6b7880":dot;
   node("span",card,name);
   node("div",card,unavailable?"Unavailable":status).style.color="#aec0ca"
  }
  toggle.textContent=unavailable?"Show sample status":"Show unavailable"
 }
 toggle.onclick=()=>{unavailable=!unavailable;draw()};draw()
}
function wifiSample(parent,design,accent){
 const panel=node("details",parent,null,"wifiSample");
 node("summary",panel,"Wi-Fi preview");
 const header=node("div",panel),chip=node("span",header,"Wi-Fi"),scan=node("button",header,"Scan");
 const fill=design.tiles?.[3]||"#7cc4fa";
 Object.assign(header.style,{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 0"});
 Object.assign(chip.style,{background:fill,color:sourceTabInk(fill),padding:"6px 9px",borderRadius:"9px"});
 scan.type="button";
 Object.assign(scan.style,{background:accent,color:sourceTabInk(accent),borderRadius:"18px",border:"0"});
 const list=node("div",panel);
 const networks=["Workshop","Guest","Print room upstairs"];
 function show(count){
  list.replaceChildren();
  networks.slice(0,count).forEach((name,i)=>{
   const row=node("div",list,name);
   Object.assign(row.style,{borderRadius:"12px",padding:"9px 12px",margin:"5px 0",background:"#29373f",color:"#eaf1f4"});
   if(!i){
    row.style.boxShadow="inset 0 0 0 2px "+accent;
    Object.assign(node("small",row,"IP 192.0.2.24").style,{display:"block",color:"#c4d2da"})
   }
  })
 }
 scan.onclick=()=>show(3);show(2);
 node("small",panel,"Sample networks only. No connection is made.")
}
function timezoneSample(parent,design,accent){
 const panel=node("details",parent,null,"timezoneSample");
 node("summary",panel,"Time zone preview");
 const fill=design.tiles?.[4]||"#ff9f43";
 const display=node("p",panel),field=node("input",panel),list=node("div",panel);
 Object.assign(display.style,{padding:"6px 12px",textAlign:"center",background:fill,color:sourceTabInk(fill),borderRadius:"12px"});
 field.type="search";field.placeholder="Search cities";field.setAttribute("aria-label","Sample city");
 Object.assign(field.style,{width:"100%",border:"1px solid "+accent});
 Object.assign(list.style,{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:"5px",marginTop:"6px"});
 const cities=[["Dhaka","+6","dacca bangladesh ঢাকা"],["Kathmandu","+5:45","nepal"],["Kolkata","+5:30","india"],["Buenos Aires","−3","argentina"],["Eucla","+8:45","australia"],["Bangkok","+7","thailand"]];
 let picked=0;
 function paint(){
  list.replaceChildren();
  display.textContent=cities[picked][0]+"  UTC"+cities[picked][1];
  cities.forEach(([city,offset,aliases],i)=>{
   if(!(city+" "+aliases).toLowerCase().includes(field.value.trim().toLowerCase()))return;
   const cell=node("button",list,city),active=i===picked,bg=active?accent:"#29353d";
   cell.type="button";cell.setAttribute("aria-pressed",String(active));
   Object.assign(cell.style,{background:bg,color:sourceTabInk(bg),whiteSpace:"normal",height:"auto",padding:"7px 3px",borderRadius:"16px",fontSize:"12px"});
   node("span",cell,"UTC"+offset).style.display="block";
   cell.onclick=()=>{picked=i;paint()}
  });
  if(!list.childElementCount)node("span",list,"No sample matches")
 }
 field.oninput=paint;paint()
}
function viewerSample(parent,design,accent,base,preview=null){
 if(preview){
  viewerControls(parent,design,accent,base,preview);
  return
 }
 const details=node("details",parent,null,"viewerSample materialCheckSample");
 node("summary",details,"3D & layers preview");
 viewerControls(details,design,accent,base,null)
}
function viewerControls(details,design,accent,base,preview){
 const surface=design.surfaces?.[6]||"#29353d",rail=design.surfaces?.[7]||"#17292f";
 const colours=sampleSpools;
 const mode=node("div",details),canvas=node("canvas",details),track=node("div",details),tools=node("div",details);
 canvas.width=440;canvas.height=240;
 Object.assign(canvas.style,{width:"100%",display:"block",margin:"5px 0",borderRadius:"10px"});
 for(const row of [mode,track,tools])Object.assign(row.style,{display:"flex",gap:"4px",alignItems:"center",marginTop:"5px"});
 Object.assign(track.style,{padding:"6px 9px",borderRadius:"12px",background:rail,color:sourceTabInk(rail)});
 const value=node("span",track),slider=node("input",track);
 Object.assign(slider,{type:"range",min:"1",max:"4",value:"4"});
 slider.setAttribute("aria-label","Sample layer");
 Object.assign(slider.style,{minWidth:"0",flex:"1",accentColor:accent});
 const visible=[true,true,true,true];
 let flat=preview?.flat||false,angle=-.43,zoom=1;
 function choice(row,text,fn){
  const button=node("button",row,text);
  button.type="button";button.onclick=fn;
  Object.assign(button.style,{flex:"1",minWidth:"0",border:"none",borderRadius:"10px",padding:"7px 0"});
  return button
 }
 function paint(button,on,fill){
  button.setAttribute("aria-pressed",String(on));
  Object.assign(button.style,{background:fill,color:sourceTabInk(fill)})
 }
 const model=choice(mode,"3D",()=>{flat=false;draw()}),layer=choice(mode,"Layer",()=>{flat=true;draw()});
 const buttons=colours.map((_,i)=>{
  const item=choice(tools,toolTag(i,base),()=>{visible[i]=!visible[i];draw()});
  item.dataset.slot=i;return item
 });
 function draw(){
  paint(model,!flat,flat?surface:accent);paint(layer,flat,flat?accent:surface);
  value.textContent="L "+slider.value+"/4";
  const c=canvas.getContext("2d");
  c.fillStyle="#192329";c.fillRect(0,0,440,240);
  c.save();c.translate(220,flat?120:151);c.scale(zoom,zoom);
  if(!flat){c.scale(1,.57);c.rotate(angle)}
  c.lineWidth=1;c.strokeStyle="#344149";
  for(let i=-100;i<=100;i+=25){c.beginPath();c.moveTo(i,-100);c.lineTo(i,100);c.moveTo(-100,i);c.lineTo(100,i);c.stroke()}
  c.lineWidth=4;
  colours.forEach((fill,i)=>{
   paint(buttons[i],visible[i],visible[i]?fill:"#29353d");
   if(!visible[i]||i>=+slider.value||(flat&&i!==+slider.value-1))return;
   const side=184-32*i;
   c.strokeStyle=fill;c.strokeRect(-side/2,-side/2-(flat?0:32*i),side,side)
  });
  c.restore()
 }
 if(preview){
  const {tr,close}=preview;
  Object.assign(canvas.style,{width:"330px",height:"180px",margin:"0 auto",touchAction:"none",cursor:"grab"});
  for(const row of [mode,track,tools])Object.assign(row.style,{margin:"0",height:"44px",boxSizing:"border-box"});
  const step=delta=>{slider.value=String(+slider.value+delta);draw()};
  const prev=choice(track,"‹",()=>step(-1)),next=choice(track,"›",()=>step(1));
  track.insertBefore(prev,slider);
  for(const btn of [prev,next])btn.style.flex="0 0 46px";
  choice(mode,"−",()=>{zoom=Math.max(.5,zoom-.25);draw()});
  choice(mode,"+",()=>{zoom=Math.min(3,zoom+.25);draw()});
  choice(mode,tr("Fit","Dopasuj","Einpassen"),()=>{angle=-.43;zoom=1;draw()});
  const exit=choice(mode,"×",close);
  exit.id="closeModel";
  exit.setAttribute("aria-label",tr("Back to details","Wróć do szczegółów","Zurück zu Details"));
  for(const b of details.querySelectorAll("button"))Object.assign(b.style,{height:"42px",fontSize:"16px",background:surface,color:sourceTabInk(surface)});
  let drag=null;
  canvas.onpointerdown=e=>{
   if(flat||drag)return;
   canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,angle}
  };
  canvas.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   angle=drag.angle+(e.clientX-drag.x)*Math.PI*2/canvas.getBoundingClientRect().width;
   draw()
  };
  canvas.onlostpointercapture=()=>{drag=null}
 }
 slider.oninput=draw;draw()
}
function detailGeometry(view){
 const {flip=false,x=0,y=0,radius=10}=view||{};
 return {x:(flip?278:18)+x,y:78+y,materials:flip?12:165,radius}
}
function materialCards(panel,x,y,entries,base=numberBase,available=177){
 const list=node("div",panel,null,"detailMaterials");
 Object.assign(list.style,{position:"absolute",left:x+"px",top:y+"px",width:"247px",height:available+"px",overflowY:"auto",scrollbarWidth:"thin"});
 entries.forEach(([tool,material,weight],i)=>{
  const row=node("div",list);
  Object.assign(row.style,{display:"flex",alignItems:"center",gap:"9px",padding:"0 7px",boxSizing:"border-box",height:"54px",marginTop:(i?7:Math.max(0,Math.floor((available-entries.length*61+7)/2)))+"px",background:"#2b373e",boxShadow:"inset 0 0 0 1px #3c4d56",borderRadius:"10px"});
  const fill=sampleSpools[tool];
  const badge=node("div",row,"T"+(tool+base));
  Object.assign(badge.style,{background:fill,color:sourceTabInk(fill),width:"50px",textAlign:"center",lineHeight:"38px",borderRadius:"9px",boxShadow:"inset 0 0 0 1px #81909a"});
  const text=node("div",row,material);
  Object.assign(text.style,{fontSize:"17px",lineHeight:"24px",color:"#f2f6f9"});
  if(weight)node("div",text,weight).style.color="#b5c5cc"
 })
}
function previewMapping(panel,entries,design,accent,tr){
 const map=node("div",panel);
 map.id="previewMapping";
 map.onclick=e=>e.stopPropagation();
 const surface=design.surfaces?.[6]||"#29353d",bg=design.surfaces?.[7]||"#17292f";
 Object.assign(map.style,{position:"absolute",inset:"0",background:bg,color:sourceTabInk(bg),padding:"8px 12px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:"6px"});
 const loaded=["PLA","PLA","PETG","PLA Support"];
 const assigned=entries.map(e=>e[0]);
 function button(parent,label,fn,fill=surface){
  const b=node("button",parent,label);
  b.type="button";b.onclick=fn;
  Object.assign(b.style,{display:"flex",alignItems:"center",justifyContent:"center",background:fill,color:sourceTabInk(fill),height:"44px",padding:"0 10px",fontSize:"16px",fontWeight:"600",gap:"10px",border:"none",borderRadius:"12px",minWidth:"44px"});
  return b
 }
 function header(title,back){
  map.replaceChildren();
  const bar=node("div",map);
  Object.assign(bar.style,{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:"20px",fontWeight:"bold"});
  node("span",bar,title);
  button(bar,"×",back).setAttribute("aria-label",tr("Back","Wróć","Zurück"))
 }
 function badge(row,slot){
  const fill=sampleSpools[slot];
  const tag=node("span",row,toolTag(slot));
  Object.assign(tag.style,{background:fill,color:sourceTabInk(fill),borderRadius:"8px",padding:"3px 7px"})
 }
 function choose(k){
  const name=entries[k][1];
  header(tr("Select nozzle","Wybierz głowicę","Düse wählen")+" · "+name,()=>show());
  loaded.forEach((material,i)=>{
   const same=material===name;
   const row=button(map,"",()=>{assigned[k]=i;show()},assigned[k]===i?accent:surface);
   row.disabled=!same;
   row.dataset.option=i;
   row.setAttribute("aria-pressed",String(assigned[k]===i));
   if(!same)row.style.opacity=".5";
   badge(row,i);
   node("span",row,material).style.marginRight="auto";
   node("span",row,assigned[k]===i?"✓":same?"":"—")
  })
 }
 function show(review=false){
  header(review?tr("Check materials","Sprawdź materiały","Material prüfen"):tr("Filaments","Filamenty","Filamente"),review?()=>show():()=>map.remove());
  entries.forEach((entry,k)=>{
   const slot=assigned[k],row=button(map,"",()=>choose(k));
   row.dataset.mapping=k;
   const swatch=node("span",row);
   Object.assign(swatch.style,{background:sampleSpools[entry[0]],width:"22px",height:"22px",borderRadius:"6px",boxShadow:"0 0 0 1px #81909a"});
   node("span",row,entry[1]).style.marginRight="auto";
   node("span",row,"→");badge(row,slot);
   node("span",row,loaded[slot]);
   if(review&&(loaded[slot]!==entry[1]||sampleSpools[slot]!==sampleSpools[entry[0]])){
    row.style.boxShadow="inset 0 0 0 2px #ff6161";
    node("span",row,"⚠")
   }
  });
  const note=node("div",map,tr("Simulation only · No print will start","Symulacja · Wydruk nie zostanie uruchomiony","Simulation · Kein Druckstart"));
  if(review&&assigned.some((slot,k)=>loaded[slot]!==entries[k][1]))
   note.textContent=tr("Material mismatch · Simulation only","Inny materiał niż w pliku · Symulacja","Material weicht ab · Simulation");
  else if(review&&assigned.some((slot,k)=>sampleSpools[slot]!==sampleSpools[entries[k][0]]))
   note.textContent=tr("Colour mismatch · Simulation only","Inny kolor niż w pliku · Symulacja","Farbe weicht ab · Simulation");
  Object.assign(note.style,{marginTop:"auto",fontSize:"14px",textAlign:"center"});
  const next=button(map,review?tr("Finish preview","Zakończ podgląd","Vorschau beenden"):tr("Next","Dalej","Weiter"),review?()=>map.remove():()=>show(true),accent);
  next.dataset.review=String(review)
 }
 show()
}
function detailView(screen,tint,left){
 const lang=$("lang").selectedIndex;
 const tr=(en,pl,de)=>[en,pl,de][lang];
 const panel=node("div",screen);
 panel.id="detailView";
 Object.assign(panel.style,{position:"absolute",left:left+"px",top:"0",width:"424px",height:"320px",color:"#edf3f6"});
 function area(label,x,y,w,h,fill="",size=16){
  const n=node("div",panel,label);
  Object.assign(n.style,{position:"absolute",left:x+"px",top:y+"px",width:w+"px",height:h+"px",background:fill,fontSize:size+"px",lineHeight:h+"px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",textAlign:fill?"center":"left",borderRadius:"9px"});
  return n
 }
 const back=()=>{
  detailIndex=null;fileSection=null;draw();
  screen.querySelector("[data-view]").scrollTop=detailScroll
 };
 if(fileSection){
  const history=fileSection==="history",names=sampleNames(lang);
  panel.id="fileSection";panel.dataset.section=fileSection;
  const title=history?tr("History","Historia","Verlauf"):tr("Print queue","Kolejka druku","Druckwarteschlange");
  area(title,18,8,316,32,"",21).style.fontWeight="bold";
  const close=node("button",panel,"×");
  close.id="backToFiles";
  close.setAttribute("aria-label",tr("Back to files","Powrót do plików","Zurück zu Dateien"));
  Object.assign(close.style,{position:"absolute",left:"370px",top:"1px",width:"46px",height:"44px",padding:"0",fontSize:"26px"});
  close.onclick=back;
  const body=area("",0,49,424,271,"#222b30");
  body.style.borderRadius="0";
  area(history?tr("Sample data","Dane przykładowe","Beispieldaten"):tr("Total","Łącznie","Gesamt")+"  5 h 27 min · 80.2 g",10,50,402,22);
  const statuses=history?[tr("Completed","Zakończono","Abgeschlossen"),tr("Cancelled","Anulowano","Abgebrochen"),tr("Error","Błąd","Fehler"),tr("Interrupted","Przerwano","Unterbrochen")]:
   ["1 h 18 min · PEI","1 h 49 min · PEI",tr("File changed","Plik zmieniono","Datei geändert")];
  const pitch=history?49:64;
  statuses.forEach((status,i)=>{
   const y=73+i*pitch;
   area("",5,y,410,pitch-2,"#2b363d");
   area(names[[1,3,0,5][i]]+".gcode",14,y+2,360,22);
   area(status,14,y+(history?23:30),250,22).style.color=history?["#85d5da","#b7c7d0","#ff9999","#ffc277"][i]:i===2?"#ffc277":"#b7c7d0";
   if(history)area(["2h 12m","48m","30m","1h 23m"][i],318,y+23,90,22);
   else area(String(i+1),381,y+9,24,36)
  });
  if(history)area(tr("Page 1","Strona 1","Seite 1"),0,274,424,42).style.textAlign="center";
  else{
   const action=area(tr("Print first file","Drukuj pierwszy plik","Erste Datei drucken"),12,274,400,44,tint,20);
   action.style.color="#14191c";action.style.fontWeight="bold";
   action.onclick=()=>message("Simulation only · no print started")
  }
  return
 }
 const name=sampleNames(lang)[detailIndex];
 area(name,18,8,340,34,"",22).style.fontWeight="bold";
 area(fileSource?"USB":tr("Local","Lokalne","Lokal"),18,46,200,24).style.opacity=".74";
 area("2h 15m",341,46,80,24);
 const close=node("button",panel,"×");
 close.id="closeDetails";
 close.setAttribute("aria-label",tr("Back to files","Powrót do plików","Zurück zu Dateien"));
 Object.assign(close.style,{position:"absolute",left:"373px",top:"3px",width:"42px",height:"42px",padding:"0",fontSize:"26px",textAlign:"center"});
 close.onclick=back;
 const style=doc.art?.views?.Details;
 const {x,y,materials,radius}=detailGeometry(style);
 const thumb=area("",x,y,128,128,style?.edge||"#77838b");
 thumb.className="detailThumb";thumb.style.borderRadius=radius+"px";
 const shape=area("",x+29,y+28,70,70,"#ed9340");
 shape.style.clipPath=detailIndex%2?"polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)":"polygon(10% 0,40% 0,40% 68%,100% 68%,100% 100%,10% 100%)";
 const badge=area("3D",x+84,y+96,38,24,"#283740");
 badge.style.boxShadow="inset 0 0 0 1px "+tint;
 const entries=detailIndex%2?[[0,"PLA","12.40 g"],[1,"PLA","3.20 g"],[2,"PETG","2.80 g"]]:[[3,"PLA Support","7.20 g"]];
 if(doc.art?.design?.files===4)materialCards(panel,materials,83,entries,numberBase,125);
 else area(sampleMaterials(detailIndex%2," · "),materials,118,247,54,"#2b363d",15);
 const layers=area(tr("Layers","Warstwy","Schichten"),x,y+135,128,42,style?.surface||"#34434d");
 layers.className="detailLayers";layers.style.borderRadius=(style?radius:9)+"px";
 if(style)layers.style.boxShadow="inset 0 0 0 1px "+style.edge;
 area("Textured PEI · 55 °C",materials,213,247,42,"#34434d").className="detailPlate";
 if(!fileSource)area(tr("Add to queue","Dodaj do kolejki","Zur Warteschlange"),12,274,194,44,"#34434b");
 const next=area(tr("Next","Dalej","Weiter"),fileSource?12:216,274,fileSource?400:196,44,tint,19);
 next.id="previewNext";next.style.color=sourceTabInk(tint);next.style.cursor="pointer";
 next.onclick=e=>{e.stopPropagation();previewMapping(panel,entries,doc.art?.design||{},tint,tr)};
 function openModel(flat){
  if(screen.querySelector("#detailModel"))return;
  const overlay=node("div",screen);
  overlay.id="detailModel";
  Object.assign(overlay.style,{position:"absolute",inset:"0",padding:"4px",background:"#192329",zIndex:"9999",boxSizing:"border-box"});
  viewerSample(overlay,doc.art?.design||{},tint,numberBase,{flat,tr,close:()=>overlay.remove()})
 }
 shape.style.pointerEvents=badge.style.pointerEvents="none";
 for(const target of [thumb,layers]){
  target.style.cursor="pointer";
  target.onclick=e=>{e.stopPropagation();openModel(target===layers)}
 }
 panel.onclick=e=>{if(e.target!==close)message("Simulation only · disconnected")}
}
function sampleFtp(tint,lang){
 const x=items().find(a=>a.id==="files")?.x;
 const left=x===0||x===56?x:56;
 const panel=node("div",$("screen"));panel.id="ftpSample";
 const [folder,choose,offline,close]=[
  ["Folder","Select a sample","Offline preview","Close"],
  ["Folder","Wybierz przykład","Podgląd offline","Zamknij"],
  ["Ordner","Beispiel wählen","Offline-Vorschau","Schließen"]
 ][lang];
 const place=(el,x,y,w,h)=>Object.assign(el.style,{position:"absolute",left:x+"px",top:y+"px",width:w+"px",height:h+"px",margin:"0",boxSizing:"border-box"});
 place(panel,left,0,424,320);
 Object.assign(panel.style,{zIndex:12,background:"#222b30",color:"#eef4fa",overflow:"hidden",fontSize:"18px"});
 const show=(nested)=>{
  panel.replaceChildren();
  place(node("strong",panel,"FTP · "+offline),14,14,340,30);
  const exit=node("button",panel,"×");exit.id="ftpClose";exit.setAttribute("aria-label",close);place(exit,376,4,44,42);
  exit.onclick=()=>draw();
  place(node("span",panel,nested?"/Models":"/"),14,53,300,26);
  place(node("span",panel,"1/1"),365,53,55,26);
  const rows=node("div",panel,null,"sampleRows");place(rows,0,82,424,159);
  Object.assign(rows.style,{overflowY:"auto",touchAction:"pan-y"});
  const info=node("div",panel,choose);place(info,66,262,345,48);
  Object.assign(info.style,{color:tint,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"});
  const up=node("button",panel,"↑");up.id="ftpUp";place(up,8,255,48,48);up.disabled=!nested;
  up.onclick=()=>show(false);
  for(const [i,name] of sampleNames(lang).entries()){
   const dir=!nested&&i===0,title=dir?"Models":name+".gcode";
   const row=node("button",rows);
   Object.assign(row.style,{display:"block",width:"96%",height:"61px",margin:"1px auto",fontSize:"17px",textAlign:"left",background:"#28343b",borderRadius:"0"});
   const text=node("div",row,title);
   Object.assign(text.style,{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"});
   node("small",row,dir?folder:(i+2)+" MB").style.color="#b5c6ce";
   row.onclick=()=>{if(dir)return show(true);info.textContent=title;message("FTP · "+offline+" · "+title)}
  }
  message("FTP · "+offline)
 };
 show(false)
}
function filesPanel(el,a,tint){
 const lang=["EN","PL","DE"].indexOf($("lang").value);
 const names=sampleNames(lang);
 const count=fileSource?4:6;
 if(a.id==="sources"){
  const ftp=sim&&previewFtp;
  const tabs=[["Local","Lokalne","Lokal"][lang],"USB"];
  if(ftp)tabs.push("FTP");
  for(const [i,title] of tabs.entries()){
   const tab=node("div",el,title+(fileSource===i?" ("+count+")":""));
   const x=ftp?[0,170,278][i]:186*i,w=ftp?[170,108,94][i]:186;
   Object.assign(tab.style,{position:"absolute",left:x+"px",top:"0",width:w+"px",height:"46px",lineHeight:"46px",textAlign:"center",fontWeight:"bold",fontSize:"21px",overflow:"hidden",whiteSpace:"nowrap"});
   tab.dataset.selected=String(fileSource===i);
   const edge=node("span",tab);
   Object.assign(edge.style,{position:"absolute",inset:"4px",pointerEvents:"none",borderRadius:"10px",boxShadow:"inset 0 0 0 1px "+(fileSource===i?tint:"#ffffff30")});
   if(fileSource===i)tab.style.color=tint;
   if(sim)tab.onclick=()=>{
    if(i===2)return sampleFtp(tint,lang);
    fileSource=i;draw()
   }
  }
  return
 }
 const list=node("div",el);
 list.dataset.view=fileGrid?"grid":"list";
 Object.assign(list.style,{width:"100%",height:"100%",overflowY:sim?"auto":"hidden",touchAction:"pan-y",display:"grid",gridTemplateColumns:fileGrid?"repeat(3,minmax(0,1fr))":"minmax(0,1fr)",gridAutoRows:fileGrid?"116px":"74px",gap:fileGrid?"4px":"0",padding:"3px",boxSizing:"border-box",alignContent:"start"});
 for(let i=0;i<count;i++){
  const name=(fileSource?"USB - ":"")+names[i]+".gcode";
  const row=node("div",list);
  Object.assign(row.style,{display:"grid",gridTemplateColumns:fileGrid?"100%":"66px minmax(0,1fr)",alignItems:"center",textAlign:"left",background:fileGrid?"#ffffff0a":"transparent",borderBottom:"1px solid #ffffff24",padding:"0 6px",overflow:"hidden"});
  const icon=node("div",row);
  Object.assign(icon.style,{background:i%2?"#ed9340":"#ffa94e",width:"46px",height:"46px",justifySelf:"center",clipPath:i%2?"polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)":"polygon(10% 0,40% 0,40% 68%,100% 68%,100% 100%,10% 100%)"});
  const text=node("div",row);
  text.style.minWidth="0";
  const line=(value,size,alpha)=>Object.assign(node("div",text,value).style,{fontSize:size+"px",opacity:alpha,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"});
  line(name,fileGrid?17:21,1);
  line("2h 15m · "+((i+1)*1.5).toFixed(1)+" MB",16,.74);
  if(!fileGrid)line(sampleMaterials(i%2,"   "),16,.86);
  if(sim)row.onclick=()=>{
   if($("scenario").value==="Ready"&&!issues()){detailIndex=i;detailScroll=list.scrollTop;draw();return}
   for(const r of list.children)r.style.boxShadow="";row.style.boxShadow="inset 0 0 0 2px "+tint;message("Simulation · "+name)}
 }
}
let labChoice=0;
const menuNames=()=>studioProfile.menus[$("lang").value];
const pluginLabels=()=>menuNames().Plugins;
const labsLabels=()=>menuNames().Labs;
const pluginOrder=a=>a.pluginOrder||pluginLabels().map((_,i)=>i);
const labsOrder=a=>a.labsOrder||labsLabels().map((_,i)=>i);
const optionalLabs=[2,3,8,11,12,13,18,19,21],hiddenPreview=new Set();
let previewRecovery=false;
function settingsOptions(container){
 node("h3",container,"Available in preview");
 node("p",container,"Toggle optional rows to preview a different printer. This only changes the simulation.","device-note");
 const names=labsLabels();
 for(const id of [...optionalLabs,"audio","recovery"]){
  const title=id==="audio"?"Snapphonic in Plugins":id==="recovery"?"Plugin recovery":names[id];
  const label=node("label",container,title),box=node("input",label);
  box.type="checkbox";box.id="available-"+id;box.style.width="18px";box.style.height="18px";
  box.checked=id==="recovery"?previewRecovery:!hiddenPreview.has(id);
  box.onchange=()=>{
   if(id==="recovery")previewRecovery=box.checked;
   else if(box.checked)hiddenPreview.delete(id);else hiddenPreview.add(id);
   settingsOffsets[1]=settingsOffsets[2]=0;draw()
  }
 }
 const reset=node("button",container,"Reset preview options");
 reset.onclick=()=>{hiddenPreview.clear();previewRecovery=false;settingsOffsets[1]=settingsOffsets[2]=0;render()}
}
let themeSection=-1,settingsDepth=0,settingsOffsets=[0,0,0];
function resetSettingsPreview(){themeSection=-1;settingsDepth=0;settingsOffsets=[0,0,0]}
function labsButton(btn,id,design){
 const tones=[1,5,0,2,3,4,3,0,5,2,1,3,0,4,2,5,3,4,2,1,0,5,3,1,4,2,5,0];
 if(id<0||id>=tones.length){Object.assign(btn.style,{gridColumn:"1/-1",background:"#2a363d",borderRadius:"12px"});return}
 const bg=(design.tiles||["#d4ff33","#b77bff","#f45b9a","#7cc4fa","#ff9f43","#f7f7f5"])[tones[id]];
 const text=btn.textContent;
 btn.replaceChildren();
 const symbols=["◈","☷","◎","◇","▤","♢","⇅","▣","▯","?","♫","✳","⌘","☁","◉","▦","⬡","⊘","▷","▭","●","◉","◷","≈","⌁","≡","▤","✚"];
 const glyph=node("span",btn,symbols[id]);glyph.setAttribute("aria-hidden","true");
 Object.assign(glyph.style,{display:"block",fontSize:"22px",lineHeight:"27px"});
 Object.assign(node("span",btn,text).style,{display:"block",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"});
 Object.assign(btn.style,{width:"130px",height:"64px",padding:"1px 10px 4px",background:bg,color:tileInk(bg),border:"0",borderRadius:corners(design.tileCorners,14)});
 btn.title=text
}
// Display-only labels, outside the reorderable theme roles.
const nativePreviewLabels={"EN":["IPv4 / mDNS","XY calibration","Adaptive PA","Home Assistant","BIQU PopStatus","Spool dryer"],"PL":["IPv4 / mDNS","Kalibracja XY","Adaptive PA","Home Assistant","BIQU PopStatus","Suszarka szpul"],"DE":["IPv4 / mDNS","XY-Kalibrierung","Adaptive PA","Home Assistant","BIQU PopStatus","Spulentrockner"]};
function nativeMenuRows(lang){
 const [network,xy,pa,...labs]=nativePreviewLabels[lang]||nativePreviewLabels.EN;
 return {settings:[[network,1,8],[xy,2,12],[pa,2,12]],labs}
}
function settingsExample(el,a){
 const plugins=settingsDepth===2,lang=$("lang").selectedIndex;
 const ids=plugins?pluginOrder(a).filter(id=>id!==6&&(id!==5||!hiddenPreview.has("audio"))):
  labsOrder(a).filter(id=>!hiddenPreview.has(id));
 if(previewRecovery){if(plugins)ids.push(-1);else ids.unshift(-1)}
 const names=plugins?pluginLabels():labsLabels();
 const grid=!plugins&&doc.art?.design?.settings===4;
 const labels=ids.map(id=>id<0?["Start without plugins","Uruchom bez wtyczek","Ohne Plugins starten"][lang]:names[id]);
 const title=plugins?["Plugins","Wtyczki","Plugins"][lang]:"FluidU1 Labs";
 const panel=node("div",el);
 panel.dataset.panel=plugins?"plugins":"labs";
 Object.assign(panel.style,{position:"absolute",inset:"0",background:doc.bg,color:"#e9f0f3",textAlign:"left"});
 const header=node("div",panel,title);
 Object.assign(header.style,{background:"#222b30",height:"48px",lineHeight:"48px",paddingLeft:"18px",fontSize:"20px"});
 const close=node("button",header,"×");
 close.setAttribute("aria-label",["Back","Wróć","Zurück"][lang]);
 Object.assign(close.style,{position:"absolute",right:"8px",top:"2px",width:"48px",height:"44px",padding:"0",margin:"0",fontSize:"22px",textAlign:"center"});
 close.onclick=()=>{settingsDepth--;draw()};
 const list=node("div",panel);
 Object.assign(list.style,{height:"272px",overflowY:"auto",scrollbarWidth:"none",padding:"8px 16px 12px 12px",touchAction:"pan-y"});
 const card=node("div",list);
 Object.assign(card.style,{borderRadius:"16px",overflow:"hidden",background:FluidThemes.mix(a.fill,doc.bg,a.opacity)});

 const normal=a.ink.toLowerCase()==="#ffffff"?"#e9f0f3":[1,3,5].every(i=>parseInt(a.ink.slice(i,i+2),16)>=192)?a.ink:"#ffffff";
 labels.forEach((text,i)=>{
  const btn=node("button",card,text);btn.dataset.previewRole=ids[i];
  Object.assign(btn.style,{display:"block",width:"100%",height:plugins?"44px":"50px",textAlign:"left",background:"transparent",color:normal,padding:"0 20px",border:"0",borderBottom:"1px solid #ffffff24",margin:"0",fontSize:"16px"});
  if(grid){
   Object.assign(card.style,{display:"grid",gridTemplateColumns:"repeat(3,130px)",gap:"7px",background:"transparent",borderRadius:"0"});
   Object.assign(list.style,{padding:"7px 9px 12px"});
   labsButton(btn,ids[i],doc.art.design);
  }
  btn.onclick=()=>{
   if(!plugins&&ids[i]===0){settingsOffsets[1]=list.scrollTop;settingsDepth=2;draw()}
   else message("Simulation · "+text)
  }
 });
 if(!plugins)for(const text of nativeMenuRows($("lang").value).labs){
  const row=node("div",card,text);
  row.dataset.nativeRow="";
  Object.assign(row.style,{gridColumn:"1 / -1",position:"relative",boxSizing:"border-box",height:"50px",lineHeight:"50px",
   borderRadius:grid?"12px":"0",background:"#2a363d",color:"#e9f0f3",paddingLeft:"58px",cursor:"pointer"});
  settingGlyph(row,text==="Home Assistant"||text==="BIQU PopStatus"?8:10);
  row.onclick=()=>message("Simulation · "+text)
 }
 list.scrollTop=settingsOffsets[settingsDepth]
}
function settingGlyph(row,id){
 const paths=[
  "M12 2a10 10 0 1 0 0 20c4 0 1-5 4-6s6 0 6-5a10 10 0 0 0-10-9M6 12h1m1-5h1m4-1h1m3 4h1",
  "M8 3h8m-6 0v7L4 20h16l-6-10V3M8 14h8",
  "M2 4h20v13H2zM12 17v4m-5 0h10",
  "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  "M2 6h12M8 3v3m3 0c-1 6-4 9-9 12M5 10l6 6m1 5 5-13 5 13m-8-4h6",
  "M12 2a10 10 0 1 0 .01 0M12 6v6l4 2",
  "M12 3a4 4 0 1 0 .01 0M4 21a8 7 0 0 1 16 0",
  "M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-3 8 0m-4 4h.1",
  "M3 4h18v13h-6v3H9v-3H3zM7 8v3m3-3v3m4-3v3m3-3v3",
  "M8 3h8v6H8zM2 16h7v5H2zm13 0h7v5h-7zM12 9v4m-7 3v-3h14v3",
  "M10 2a10 10 0 1 0 12 12A10 10 0 0 1 10 2Z",
  "M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-6 2v4",
  "M12 4a8 8 0 1 0 .01 0M12 1v6m0 10v6M1 12h6m10 0h6",
  "M20 3l-5 5 2 2 5-5a6 6 0 0 1-8 8L6 21l-3-3 8-8a6 6 0 0 1 9-7Z",
  "M3 5h12v14H3zM15 10l6-4v12l-6-4z",
  "M4 14a8 8 0 1 0 2-8L3 9m0-5v5h5m4 8V8m-3 3 3-3 3 3",
  "M12 2a10 10 0 1 0 .01 0M12 11v6m0-10v.4",
  "M2 12h5l3-8 4 16 3-8h5",
  "M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4",
  "M4 10a9 9 0 1 1 1 7M4 4v6h6"
 ];
 const icon=$("rowGlyph").content.firstElementChild.cloneNode(true),line=icon.firstElementChild;
 Object.assign(icon.style,{position:"absolute",left:"14px",top:"11px",width:"28px",height:"28px",fill:"none",stroke:id===19?"#ff8985":"#c1ced5",strokeWidth:"1.45",strokeLinejoin:"round",strokeLinecap:"round",pointerEvents:"none"});
 line.setAttribute("d",paths[id]);icon.append(line);row.append(icon)
}
function previewSearch(el,lang,tiles){
 const caption={EN:"Search",PL:"Szukaj",DE:"Suchen"}[lang];
 const active=sim&&el.parentElement===$("screen");
 const launch=node(active?"button":"div",el,caption,"settingSearch");
 Object.assign(launch.style,{position:"absolute",left:"280px",top:"3px",width:"136px",height:"40px",margin:"0",padding:"0",border:"0",
  borderRadius:"10px",background:"#34434b",color:"#e9f0f3",lineHeight:"40px",textAlign:"center",fontSize:"16px"});
 if(!active)return;
 launch.onclick=()=>{
  const shell=node("div",el,null,"settingFinder");
  Object.assign(shell.style,{position:"absolute",inset:"0",zIndex:40,background:"#222b30",textAlign:"left",padding:"3px 8px"});
  const query=node("input",shell);
  query.type="search";query.maxLength=48;query.placeholder=caption;query.setAttribute("aria-label",caption);
  Object.assign(query.style,{width:"352px",height:"44px",fontSize:"17px",margin:0});
  const exit=node("button",shell,"×");
  Object.assign(exit.style,{position:"absolute",right:"8px",top:"3px",width:"50px",height:"44px",margin:0,padding:0,textAlign:"center",fontSize:"22px"});
  exit.onclick=()=>{shell.remove();launch.focus()};
  const results=node("div",shell);
  Object.assign(results.style,{height:"270px",overflowY:"auto",scrollbarWidth:"none",touchAction:"pan-y"});
  const keyboard=node("div",shell,null,"searchKeys");
  Object.assign(keyboard.style,{position:"absolute",inset:"153px 0 0",background:"#202a30",padding:"5px",fontSize:"16px"});
  function showKeys(on){
   keyboard.hidden=!on;results.style.height=on?"100px":"270px"
  }
  let numbers=false,upper=false;
  function keys(){
   keyboard.replaceChildren();
   const lines=numbers?["1234567890","+-*/=()!?","@#%&:;,"]:["qwertyuiop","asdfghjkl","zxcvbnm"];
   for(const chars of [["1#",...lines[0],"⌫"],["ABC",...lines[1],"↵"],["_","-",...lines[2],".",",","?"],["×"," ","‹","›","✓"]]){
    const row=node("div",keyboard);
    Object.assign(row.style,{display:"flex",gap:"4px",height:"40px"});
    for(const c of chars){
     const key=node("button",row,upper?c.toUpperCase():c);
     Object.assign(key.style,{height:"36px",border:"0",padding:0,margin:0,minWidth:0,flex:c===" "?5:c.length>1?1.6:1,fontSize:"16px",textAlign:"center",color:"#fff",background:"#394b55"});
     key.onpointerdown=e=>e.preventDefault();
     key.onclick=()=>{
      if(c==="×")return exit.click();
      if(c==="✓"||c==="↵")return showKeys(false);
      if(c==="1#"||c==="ABC"){numbers=c==="1#"?!numbers:false;upper=c==="ABC"&&!upper;keys();return}
      query.focus();
      const start=query.selectionStart,end=query.selectionEnd;
      if(c==="‹"||c==="›"){
       const pos=c==="‹"?Math.max(0,start-1):end+1;
       query.setSelectionRange(pos,pos);return
      }
      if(c==="⌫")query.setRangeText("",start===end?Math.max(0,start-1):start,end,"end");
      else if(query.value.length-(end-start)<48)query.setRangeText(key.textContent,start,end,"end");
      query.oninput()
     }
    }
   }
  }
  keys();showKeys(true);query.onclick=()=>showKeys(true);
  const fixed=nativeMenuRows(lang),fallback=nativeMenuRows("EN"),choices=[];
  const synonyms={2:"brightness screen saver jasnosc wygaszacz",10:"fan wentylator "+({EN:"Fan speed",PL:"Prędkość wentylatora",DE:"Lüftergeschwindigkeit"}[lang]),12:"vibration drgania kalibracja"};
  settingLabels[lang].slice(0,-1).forEach((text,id)=>choices.push({text,id,group:id<6?0:id<10?1:id<15?2:3,alt:[settingLabels.EN[id],synonyms[id]||""]}));
  fixed.settings.forEach(([text,group],i)=>choices.push({text,group,alt:[fallback.settings[i][0]]}));
  labsLabels().forEach((text,id)=>{
   if(!hiddenPreview.has(id))choices.push({text,id,lab:true,alt:[studioProfile.menus.EN.Labs[id],
     id===1?({EN:"Toolhead numbers",PL:"Numeracja głowic",DE:"Werkzeugkopf-Nummern"}[lang]+" toolhead numbers tool numbering numeracja glowic T0-T3 T1-T4 T0–T3 T1–T4 T0 - T3 T1 - T4 T0 T1 T2 T3 T4"):""]})
  });
  fixed.labs.forEach((text,i)=>choices.push({text,lab:true,alt:[fallback.labs[i]]}));
  function reveal({lab,id,group,text}){
   const hub=!lab&&id===1;
   settingsDepth=lab||hub?1:0;themeSection=tiles&&!settingsDepth?group:-1;
   settingsOffsets[settingsDepth]=0;draw();
   if(hub)return;
   const panel=$("screen").querySelector('[data-id="settings"]');
   const row=id===undefined?[...panel.querySelectorAll("[data-native-row]")].find(r=>r.textContent===text):
    panel.querySelector(lab?'[data-preview-role="'+id+'"]':'[data-setting="'+id+'"]');
   if(!row)return;
   const list=lab?row.parentElement.parentElement:panel.querySelector("[data-settings-list]");
   const scale=list.getBoundingClientRect().height/list.offsetHeight;
   list.scrollTop+=(row.getBoundingClientRect().top-list.getBoundingClientRect().top)/scale-88;
   settingsOffsets[settingsDepth]=list.scrollTop;
   row.dataset.found="";row.style.outline="2px solid "+FluidThemes.accent(doc.accent);row.style.outlineOffset="-3px"
  }
  query.oninput=()=>{
   results.replaceChildren();results.scrollTop=0;
   const q=query.value.toLowerCase();
   for(const c of choices){
    if(![c.text,...c.alt].some(t=>t.toLowerCase().includes(q)))continue;
    const result=node("button",results,c.text);
    Object.assign(result.style,{display:"block",height:"44px",width:"100%",padding:"0 12px",margin:"4px 0",fontSize:"16px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"});
    result.onclick=()=>reveal(c)
   }
   if(!results.childElementCount)results.textContent="—"
  };
  shell.onkeydown=e=>{
   e.stopPropagation();
   if(e.key==="Escape"){e.preventDefault();exit.click()}
   else if(e.key==="Enter"&&e.target===query&&!e.isComposing)results.querySelector("button")?.click()
  };
  query.oninput();query.focus()
 }
}
function settingsPanel(el,a){
 if(sim&&settingsDepth)return settingsExample(el,a);
 const lang=$("lang").value,fill=FluidThemes.mix(a.fill,doc.bg,a.opacity);
 const tiles=doc.art?.design?.settings>=3;
 const section=sim&&el.parentElement===$("screen")?themeSection:-1;
 if(tiles&&section===-1){
  const title=node("div",el,{EN:"Settings",PL:"Ustawienia",DE:"Einstellungen"}[lang]);
  Object.assign(title.style,{position:"absolute",left:"14px",top:"10px",fontSize:"22px"});
  const opt=doc.art.design,colors=opt.tiles||["#c19cff","#83c5ff","#dafb55","#ffac68","#ff86ac","#e0ebf4"];
  previewSearch(el,lang,tiles);
  if(opt.tileStyle)el.style.background=doc.bg;
  [...settingGroups[lang],settingLabels[lang][1]].forEach((name,n)=>{
   const slot=opt.tileOrder?opt.tileOrder.indexOf(n):n;
   const tile=node("div",el,null,"sectionTile");
   tile.dataset.category=n;
   if(opt.tileStyle)tile.style.boxShadow="inset 0 0 0 1px "+a.ink+"28";
   Object.assign(tile.style,{position:"absolute",left:8+(slot%3)*137+"px",top:52+Math.floor(slot/3)*132+"px",width:"131px",height:"125px",borderRadius:corners(opt.tileCorners,16),background:opt.tileStyle?a.fill:colors[n],color:opt.tileStyle?a.ink:opt.tiles?tileInk(colors[n]):"#18202a",textAlign:"left"});
   settingGlyph(tile,[0,7,11,16,19,1][n]);
   if(opt.tileStyle&&tile.firstElementChild)tile.firstElementChild.style.stroke=opt.tileStyle===1?colors[n]:doc.accent;
   const t=node("span",tile,name);
   Object.assign(t.style,{position:"absolute",bottom:"18px",left:"9px",width:"113px",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"});
   if(opt.tiles){
    t.style.bottom="43px";
    const hints={EN:["Appearance","Wi-Fi","Quiet mode","Updates","Restore","Plugins"],
     PL:["Wygląd","Wi-Fi","Tryb cichy","Aktualizacje","Przywróć","Wtyczki"],
     DE:["Aussehen","WLAN","Leiser Modus","Updates","Wiederherstellen","Plugins"]};
    Object.assign(node("span",tile,(hints[lang]||hints.EN)[n]).style,{position:"absolute",bottom:"18px",left:"9px",width:"113px",
     fontSize:"13px",opacity:.81,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"})
   }
   if(sim)tile.onclick=()=>{if(n===5)settingsDepth=1;else themeSection=n;settingsOffsets[0]=0;draw()}
  });
  return
 }
 const ink=a.ink.toLowerCase()==="#ffffff"?"#e9f0f3":FluidThemes.accent(a.ink);
 const header=node("div",el,{EN:"Settings",PL:"Ustawienia",DE:"Einstellungen"}[lang]);
 Object.assign(header.style,{position:"absolute",inset:"0 0 auto",height:"48px",lineHeight:"48px",fontSize:"22px",fontWeight:"650",textAlign:"left",paddingLeft:"18px",color:ink,borderBottom:"1px solid #35434a"});
 if(tiles){
  header.textContent="‹ "+settingGroups[lang][section];
  header.onclick=()=>{themeSection=-1;draw()}
 }else previewSearch(el,lang,tiles);
 const list=node("div",el);
 list.dataset.settingsList="";
 Object.assign(list.style,{position:"absolute",inset:"48px 0 0",overflowY:sim?"auto":"hidden",overflowX:"hidden",scrollbarWidth:"none",background:doc.bg,padding:"8px 0 12px 12px",textAlign:"left",fontSize:"16px",touchAction:"pan-y"});
 let target,last=-1,card;
 if(tiles){card=node("div",list);Object.assign(card.style,{width:"396px",borderRadius:"16px",overflow:"hidden",background:section===4?"#2a363d":fill})}
 const entries=preferenceOrder(a).map(id=>({id,group:id<6?0:id<10?1:id<15?2:3}));
 for(const [text,group,glyph] of nativeMenuRows(lang).settings)entries.push({text,group,glyph});
 entries.push({id:19,group:4});
 if(!tiles&&!a.order)entries.sort((a,b)=>a.group-b.group);
 for(const {id,group,text,glyph} of entries){
  if(tiles&&(id===1||group!==section))continue;
  if(!tiles&&group!==last){
   const heading=node("div",list,settingGroups[lang][group]);
   Object.assign(heading.style,{height:"31px",lineHeight:"24px",marginTop:last<0?"0":"18px",paddingLeft:"8px",color:"#a3b4bd"});
   card=node("div",list);
   Object.assign(card.style,{width:"396px",borderRadius:"16px",overflow:"hidden",background:id===19?"#2a363d":fill});
   last=group
  }
  const row=node("div",card,text||settingLabels[lang][id]);
  if(text)row.dataset.nativeRow="";else row.dataset.setting=id;
  const height=tiles?"52px":"50px";
  Object.assign(row.style,{position:"relative",height,lineHeight:height,paddingLeft:"58px",paddingRight:"36px",whiteSpace:"nowrap",color:id===19?"#ff8985":ink});
  if(text)Object.assign(row.style,{background:"#2a363d",color:"#e9f0f3"});
  settingGlyph(row,glyph??id);
  if(tiles&&doc.art.design.tiles&&id<19){
   const bg=doc.art.design.tiles[id%6];
   Object.assign(row.style,{height:"52px",lineHeight:"52px"});
   Object.assign(row.querySelector("svg").style,{boxSizing:"border-box",padding:"4px",top:"8px",left:"10px",width:"36px",height:"36px",background:bg,borderRadius:"9px",stroke:tileInk(bg)})
  }
  const mark=$("rowGlyph").content.firstElementChild.cloneNode(true);
  mark.classList.add("chevron");mark.setAttribute("aria-hidden","true");
  mark.firstElementChild.setAttribute("d","M7 2l10 10-10 10");
  Object.assign(mark.style,{position:"absolute",right:"11px",top:"13px",width:"24px",height:"24px",stroke:"#91a5af",strokeWidth:"1.5",fill:"none"});
  row.append(mark);
  if(row.previousElementSibling){
   const edge=node("div",row);
   Object.assign(edge.style,{position:"absolute",top:"0",left:"58px",right:"12px",height:"1px",background:"#ffffff20"})
  }
  if(sim)row.onclick=()=>{
   if(id===1&&$("scenario").value==="Ready"&&!issues()){
    settingsOffsets[0]=list.scrollTop;settingsDepth=1;draw();return
   }
   for(const other of list.querySelectorAll("[data-setting]"))other.style.background="";
   if(!text)row.style.background="#ffffff18";
   message("Simulation · "+row.textContent)
  };
  if(!text&&!sim&&id===preference){target=row;row.style.background="#ffffff18"}
 }
 if(target)list.scrollTop=Math.max(0,target.offsetTop-112);
 if(sim)list.scrollTop=settingsOffsets[0]
}

function arrangeRows(a,key,labels,source){
 const labs=key==="labsOrder",items=[...source];
 const modal=node("dialog",document.body,null,"rowEditor");
 const plugins=key==="pluginOrder";
 const title=plugins?"Arrange Plugins":labs?"Arrange FluidU1 Labs":"Arrange Settings";
 modal.setAttribute("aria-label",title);
 node("h2",modal,title);
 node("p",modal,"Drag a tile to its new position or focus it and use Alt + arrow keys. "+
  (plugins?"Bespok3D is a legacy slot for older printers. New builds skip it. Recovery stays last.":labs?"Safe start stays first. Unavailable entries are skipped.":"Factory reset stays last."));
 const board=node("div",modal,null,"sortBoard");
 const cols=labs?3:2;
 board.style.gridTemplateColumns="repeat("+cols+", minmax(0, 1fr))";
 let move=null;
 function shift(from,to){
  if(from===to||to<0||to>=items.length)return;
  items.splice(to,0,items.splice(from,1)[0]);
  paint();board.children[to].focus()
 }
 function hit(e){
  const tile=document.elementFromPoint(e.clientX,e.clientY)?.closest(".sortBoard button");
  return Array.from(board.children).indexOf(tile)
 }
 function paint(){
  board.replaceChildren();
  items.forEach((id,i)=>{
   const tile=node("button",board);
   node("span",tile,String(i+1));node("strong",tile,labels[id]);
   tile.title=labels[id];
   tile.onkeydown=e=>{
    const step={ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1}[e.key];
    if(step&&e.altKey&&!move){e.preventDefault();shift(i,i+step)}
   };
   tile.onpointerdown=e=>{
    if(move||e.button!==0||!e.isPrimary)return;
    tile.setPointerCapture(e.pointerId);move=e.pointerId;tile.classList.add("moving")
   };
   tile.onpointermove=e=>{
    if(move!==e.pointerId)return;
    const at=hit(e);
    Array.from(board.children).forEach((el,j)=>el.classList.toggle("destination",j===at&&j!==i))
   };
   const end=e=>{
    if(move!==e.pointerId)return;
    move=null;
    for(const el of board.children)el.classList.remove("moving","destination");
    if(e.type==="pointerup")shift(i,hit(e))
   };
   tile.onpointerup=tile.onlostpointercapture=tile.onpointercancel=end
  })
 }
 paint();
 const actions=node("div",modal,null,"row");
 node("button",actions,"Default order").onclick=()=>{items.sort((a,b)=>a-b);paint()};
 node("button",actions,"Cancel").onclick=()=>modal.close();
 node("button",actions,"Apply order").onclick=()=>{
  modal.close();
  if(items.every((v,i)=>source[i]===v))return;
  remember();
  if(items.every((v,i)=>v===i))delete a[key];else a[key]=items;
  render()
 };
 modal.onclose=()=>modal.remove();
 modal.showModal()
}
function orderControls(a,p){
 node("button",p,"Arrange Settings").onclick=()=>arrangeRows(a,"order",settingLabels[$("lang").value],preferenceOrder(a));
 const label=node("label",p,"Settings order");
 const select=node("select",label);select.id="orderItem";select.style.width="100%";
 const order=preferenceOrder(a);
 for(const id of order)node("option",select,settingLabels[$("lang").value][id]).value=id;
 select.value=preference;
 select.onchange=()=>{preference=Number(select.value);draw();inspector()};
 const pos=order.indexOf(preference);
 const pair=node("div",p,null,"pair");
 for(const [text,to] of [["Move up",pos-1],["Move down",pos+1],["First",0],["Last",18]]){
  const btn=node("button",pair,text);
  btn.disabled=to<0||to>18||pos===to;
  btn.onclick=()=>{
   const before=json(),next=[...order];next.splice(pos,1);next.splice(to,0,preference);
   if(next.every((id,n)=>id===n))delete a.order;else a.order=next;
   remember(before);render()
  }
 }
 node("p",p,"Factory reset stays last.");
 node("button",p,"Arrange Plugins").onclick=()=>arrangeRows(a,"pluginOrder",pluginLabels(),pluginOrder(a));
 node("button",p,"Arrange FluidU1 Labs").onclick=()=>arrangeRows(a,"labsOrder",labsLabels(),labsOrder(a));
 const chooser=node("select",node("label",p,"Labs order"));
 chooser.id="labsItem";chooser.style.width="100%";
 const labs=labsOrder(a),names=labsLabels(),at=labs.indexOf(labChoice);
 for(const id of labs)node("option",chooser,(labs.indexOf(id)+1)+". "+names[id]).value=id;
 chooser.value=labChoice;
 chooser.onchange=()=>{labChoice=Number(chooser.value);inspector()};
 const buttons=node("div",p,null,"pair");
 for(const [text,to] of [["Labs ↑",at-1],["Labs ↓",at+1],["Labs first",0],["Labs last",27]]){
  const button=node("button",buttons,text);
  button.disabled=to<0||to>27||to===at;
  button.onclick=()=>{
   remember();const next=[...labs];next.splice(at,1);next.splice(to,0,labChoice);
   if(next.every((id,i)=>i===id))delete a.labsOrder;else a.labsOrder=next;
   render()
  }
 }
 node("p",p,"Play → FluidU1 Labs to preview. Unavailable features are hidden on the printer.")
}
let previewQueue=false;
function printPreview(el,a,tint){
 const state=$("scenario").value,done=state==="Completed",hot=state==="Heating";
 const running=["Printing","Paused","Runout"].includes(state);
 const pct=simPercent(state);
 const tr=(...labels)=>labels[$("lang").selectedIndex];
 el.style.gap="0";
 el.style.padding="0 10px";
 el.style.fontSize="16px";
 if(a.id==="temperatures"){
  el.style.display="grid";
  el.style.gridTemplateColumns="1fr 1fr";
  el.style.textAlign="left";
  const temp=info({id:"temperature"})[1];
  for(let n=0;n<4;n++){
   const active=n===tool;
   const field=node("span",el,toolTag(n)+"  "+(active?temp:"25°")+" / "+(active&&(running||hot)?"235°":"0°"));
   if(active)field.style.color=tint
  }
  node("span",el,tr("Bed","Stół","Bett")+"  "+info({id:"bed"})[1]+" / "+(running||hot?"75°":"0°"));
  node("span",el,tr("Chamber","Komora","Kammer")+"  "+(running?"34°":"24°"));
 }else if(a.id==="progress"){
  el.style.alignItems="stretch";
  el.style.justifyContent="space-evenly";
  el.style.textAlign="left";
  const name=done?tr("Completed","Zakończono","Abgeschlossen"):
   state==="Printing"?tr("Printing","Drukowanie","Druck läuft"):
   running?tr("Paused","Wstrzymano","Pausiert"):hot?tr("Heating","Nagrzewanie","Aufheizen"):tr("Ready","Gotowa","Bereit");
  const status=node("span",el);
  Object.assign(status.style,{display:"flex",alignItems:"center",gap:"4px",margin:"0"});
  const caption=node("span",status,name);
  Object.assign(caption.style,{margin:"0",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"});
  if(state==="Printing"){
   const speed=node("span",status,"184 mm/s","printSpeed");
   Object.assign(speed.style,{margin:"0",flex:"none",textAlign:"right"})
  }
  node("span",el,done?"—":running?Math.floor(pct*1.35/60)+" h "+Math.floor(pct*1.35%60)+" min":"0 min").style.margin="0";
  const line=node("div",el);
  Object.assign(line.style,{display:"flex",alignItems:"center",justifyContent:"space-between"});
  Object.assign(node("strong",line,pct+"%").style,{color:tint,fontSize:"23px"});
  node("span",line,tr("Layer","Warstwa","Schicht")+" "+pct*3+" / 300").style.flex="none";
  for(const field of el.children)field.style.flex="none";
  const track=node("div",el);
  Object.assign(track.style,{background:"#ffffff22",borderRadius:"4px",height:"6px"});
  Object.assign(node("div",track).style,{background:tint,width:pct+"%",height:"100%",borderRadius:"4px"});
 }else if(a.id==="thumbnail"){
  const sample=node("div",el);
  Object.assign(sample.style,{width:"66px",height:"76px",clipPath:"polygon(50% 0,100% 24%,100% 76%,50% 100%,0 76%,0 24%)",background:"conic-gradient(from 64deg,#e77725 0 116deg,#b84c18 116deg 232deg,#ffbe76 232deg)"});
  Object.assign(node("span",el,"3D").style,{position:"absolute",bottom:"3px",right:"5px"});
 }else if(a.id==="actions"){
  const labels=[tr("G-code file","Plik G-code","G-Code-Datei"),previewQueue?
    tr("Print queue (3)","Kolejka (3)","Warteschlange (3)"):info(a)[0].split("/")[1]];
  const split=previewQueue?188:216;
  for(const [i,label] of labels.entries()){
   const face=node("span",el,label.trim());
   face.dataset.result=i?(previewQueue?"queue":"again"):"file";
   Object.assign(face.style,{position:"absolute",margin:"0",left:Math.floor((a.w-424)/2)+(i?split:12)+"px",top:Math.floor((a.h-42)/2)+2+"px",width:(i?412-split:previewQueue?168:194)+"px",lineHeight:"36px",borderRadius:"8px",background:i?tint:"#34434a",color:i?"#14191c":"white"});
   face.onpointerdown=e=>{e.stopPropagation();message("Simulation · "+label.trim())}
  }
 }
}
function tapBurst(screen,x,y){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 screen.querySelector(".tapBurst")?.remove();
 const star=node("div",screen,null,"tapBurst");
 const outline=[];
 for(let i=0;i<12;i++){
  for(const [delta,radius] of [[-7,8],[0,i%2?36:50],[7,8]]){
   const angle=(30*i+delta)*Math.PI/180;
   outline.push((50+radius*Math.cos(angle))+"% "+(50+radius*Math.sin(angle))+"%")
  }
 }
 Object.assign(star.style,{position:"absolute",left:x-55+"px",top:y-55+"px",width:"110px",height:"110px",background:"#f7f7f5",pointerEvents:"none",zIndex:30,clipPath:"polygon("+outline.join(",")+")"});
 const anim=star.animate([{transform:"scale(.3) rotate(-12deg)",opacity:0},{offset:.12,opacity:1},{transform:"scale(1.25) rotate(8deg)",opacity:0}],{duration:480,easing:"cubic-bezier(.2,.7,.3,1)"});
 anim.onfinish=anim.oncancel=()=>star.remove()
}
function burstAt(e){
 const screen=$("screen"),r=screen.getBoundingClientRect();
 if(doc.art?.design?.tapBurst&&r.width&&r.height)tapBurst(screen,(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*320/r.height)
}
function printControls(el,a,tint){
 const paused=$("scenario").value==="Paused";
 const half=Math.floor(a.w/2);
 const labels=info(a)[0].split("/").map(s=>s.trim());
 for(let i=0;i<2;i++){
  const face=node("div",el,labels[i],"printFace");
  face.dataset.control=i?"stop":paused?"resume":"pause";
  Object.assign(face.style,{position:"absolute",display:"grid",placeItems:"center",
    left:(8+i*half)+"px",top:"2px",width:((i?a.w-half:half)-16)+"px",
    height:(a.h-6)+"px",color:i?"#ffb3af":tint,background:i?"#50343a":"#263d42",
    borderRadius:"10px",boxShadow:"inset 0 0 0 1px currentColor"});
  if(sim)face.onpointerdown=e=>{
   e.stopPropagation();
   if(i){
    message(["Stop selected · simulation only","Wybrano Stop · symulacja","Stopp gewählt · Simulation"][$("lang").selectedIndex]);
    return;
   }
   $("scenario").value=paused?"Printing":"Paused";
   draw();burstAt(e);
  };
 }
}
function spoolFill(num){
 const color=["#ff862b","#eeeae2","#202427","#e23838"][num];
 return "radial-gradient(circle,#172024 0 12%,#a7b3b9 13% 17%,#172024 18% 24%,"+color+" 25% 48%,#172024 49% 58%,#83959e 59% 63%,#172024 64%)"
}
function toolPreview(el,a,num){
 const narrow=a.w<97,short=a.h<58,offset=narrow?Math.floor((a.w-68)/2):0;
 const temp=num===tool?info({id:"temperature"})[1]:sim&&simHead()!=="busy"&&simulatedHot&&num===simulatedActive?"235°":"25°";
 const part=(name,text,x,y,w,h,px)=>{
  const child=node("div",el,text,name);
  Object.assign(child.style,{position:"absolute",left:x+"px",top:y+"px",width:w+"px",height:h+"px",fontSize:px+"px",lineHeight:h+"px",fontWeight:"600",textAlign:"center",whiteSpace:"nowrap",pointerEvents:"none"});
  return child
 };
 const d=narrow?26:36;
 const spool=part("toolSpool","",narrow?offset+3:6,narrow?4:6,d,d,0);
 Object.assign(spool.style,{borderRadius:"50%",background:spoolFill(num)});
 part("toolNumber",toolTag(num),narrow?offset+32:48,short?0:3,34,25,21);
 const heat=part("toolDegrees",temp,narrow?0:48,short?24:31,narrow?a.w:46,22,17);
 heat.style.textAlign=narrow?"center":"left";
 const active=num===tool,mw=active?32:14;
 const mark=part("toolMark","",(narrow?Math.floor(a.w/2):24)-mw/2,(narrow?58:short?43:45)+(active?0:2),mw,active?6:3,0);
 Object.assign(mark.style,{background:active?"#56efa2":"#81939f",borderRadius:"3px",boxShadow:active?"inset 0 0 0 1px #163a2b":"none"})
}
function corners(n,fallback){return (n?(n-1)*10:fallback)+"px"}
function homePreview(el,a){
 const [title,value]=info(a),nozzle=a.id==="nozzle",heat=a.id==="temperature";
 const dx=Math.floor((a.w-(nozzle?124:heat?132:136))/2),dy=Math.floor((a.h-128)/2);
 const lang=$("lang").selectedIndex;
 const line=(text,x,y,w,h,px,weight=400)=>{
  if(a.h<128){y=(y<32?1:y>=76?a.h-26:27)-dy;h=Math.min(h,a.h-53)}
  const div=node("div",el,text);
  Object.assign(div.style,{position:"absolute",left:dx+x+"px",top:dy+y+"px",width:w+"px",height:h+"px",lineHeight:h+"px",fontSize:px+"px",fontWeight:weight,whiteSpace:"nowrap",textAlign:"left",overflow:"hidden",textOverflow:"ellipsis",pointerEvents:"none"});
  return div
 };
 const label=line(title,heat?6:12,heat||nozzle?10:8,heat?120:nozzle?106:112,25,sim?16:a.size);
 label.classList.add("cardHeading");
 label.style.transformOrigin="left center";
 label.style.transform="scale("+((a.headingUnits||16)/16)+")";
 if(heat){
  line(value,8,36,118,60,44,700).classList.add("liveHeat");
  const target=simHead()==="hot"||["Heating","Printing","Paused","Runout"].includes($("scenario").value)?235:0;
  line(["Set","Cel","Soll"][lang]+" "+target+"°",8,98,116,26,16).classList.add("targetReading")
 }else if(nozzle){
  line(value,12,44,106,34,21,600).classList.add("cardValue");
  line(["Standard","Standardowa","Standard"][lang],12,98,106,24,16)
 }else{
  const spool=line("",9,39,38,38,0);
  spool.style.borderRadius="50%";
  spool.style.background=spoolFill(tool);
  line(value,51,40,78,32,21,600).classList.add("cardValue");
  const empty=sim&&$("scenario").value==="Runout";
  if(empty){
   spool.style.background="#48545c";
   el.querySelector(".cardValue").textContent="—";
  }
  line((empty?["No Filament","Brak filamentu","Kein Filament"]:["Loaded","Załadowany","Geladen"])[lang],10,84,116,24,16).style.color=empty?"#b7bfc6":"#9bd4b8"
 }
}
const fixedPanel=a=>a.id==="settings"||a.id==="files";
function draw(screen=$("screen"),proof=false){
 if(sim&&page==="Home"&&screen===$("screen")&&simHead()!=="busy")$("toolFixture").value=simHead();
 const tint=FluidThemes.accent(doc.accent);screen.replaceChildren();screen.style.background=doc.bg;
 if(!sim||page!=="Files"||$("scenario").value!=="Ready"){detailIndex=null;fileSection=null}
 const details=detailIndex!==null||fileSection!==null;
 const left=details?items().find(a=>a.id==="files")?.x:0;
 const fallback=details&&(left===undefined||items().some(a=>a.id.startsWith("nav")&&a.x<left+424&&a.x+a.w>left));
 if(fallback)screen.style.background="#222b30";
 if(details)detailView(screen,fallback?"#ff9b37":tint,fallback?56:left);
 items().forEach((a,i)=>{
 if(details&&!a.id.startsWith("nav"))return;
 if(fallback)a={...a,x:0,y:Number(a.id.slice(-1))*64,w:56,h:64,radius:0,fill:"#20282d",opacity:100,ink:"#ffffff"};
 let el=node("div",screen,null,"block"+(!sim&&selected.has(i)?" selected":""));el.dataset.id=a.id;
 Object.assign(el.style,{left:a.x+"px",top:a.y+"px",width:a.w+"px",height:a.h+"px",background:FluidThemes.mix(a.fill,doc.bg,a.opacity),color:a.id==="actions"?"#ffffff":FluidThemes.accent(a.ink),borderRadius:a.radius+"px",fontSize:(sim||a.id==="actions"?16:a.size)+"px",cursor:sim?"pointer":"move",flexDirection:a.h<60?"row":"column",gap:"5px"});
 const nav=a.id.startsWith("nav"),head=a.id.startsWith("head"),num=Number(a.id.slice(-1));
 if(nav){el.style.fontSize="26px";if(num===Object.keys(pages).indexOf(page))el.style.color=fallback?"#ff9b37":tint}
 if((head&&num===tool)||(page==="Motion"&&a.id===(sim?selectedStep:"step1"))){el.style.background=tint;el.style.color="#14191c"}
 if(head)toolPreview(el,a,num);
 else if(a.id==="motionTitle"){
  const title=info(a)[0],i=title.lastIndexOf(" "),split=[3,5].includes(doc.art?.design?.heading)&&i>0;
  Object.assign(el.style,{justifyContent:"flex-start",alignItems:"flex-start",gap:"0",padding:"7px 0 0",textAlign:"left"});
  const heading=node("div",el,split?title.slice(0,i+1):title);
  Object.assign(heading.style,{fontSize:"22px",lineHeight:"30px",fontWeight:"bold"});
  if(split)Object.assign(node("i",heading,title.slice(i+1)).style,{color:tint});
  const ready=$("scenario").value==="Ready";
  const hint=node("div",el,(ready?["Axes homed · movement available","Osie zbazowane · ruch dostępny","Achsen referenziert · Bewegung möglich"]:["Movement unavailable","Ruch niedostępny","Bewegung nicht verfügbar"])[$("lang").selectedIndex]);
  Object.assign(hint.style,{fontSize:"16px",lineHeight:"23px",color:"#aebec6"})
 }
 else if(/^axis[XYZ]$/.test(a.id)){
  const [name,value]=info(a);
  Object.assign(el.style,{justifyContent:"space-between",padding:"0 10px"});
  node("span",el,name);Object.assign(node("strong",el,value).style,{fontSize:"22px"})
 }
 else if(["temperature","filament","nozzle"].includes(a.id))homePreview(el,a);
 else if(a.id==="tool")simToolButton(el);
 else if(a.id==="feed"&&sim&&simHead()!=="hot"){
  const title=["Load / Unload","Załaduj / Wycofaj","Laden / Entladen"][$("lang").selectedIndex];
  el.setAttribute("aria-disabled",String(simHead()==="busy"));
  const caption=node("div",el,title,"feedCombined");
  if(doc.art&&simHead()==="parked"&&a.w>=252&&a.h>=88){
   const fill=FluidThemes.mix(a.fill,doc.bg,a.opacity);
   Object.assign(el.style,{display:"grid",gridTemplateColumns:"1fr 1fr",gridTemplateRows:"1fr 42px",gap:"4px",padding:"0",background:"transparent"});
   const cell={display:"grid",placeItems:"center",width:"100%",height:"100%",background:fill,borderRadius:a.radius+"px"};
   Object.assign(caption.style,cell,{gridColumn:"1 / 3"});
   for(const name of [["Retract","Extrude"],["Wycofaj","Wytłaczaj"],["Zurückziehen","Extrudieren"]][$("lang").selectedIndex]){
    const part=node("div",el,name,"parkedFeed");
    Object.assign(part.style,cell,{color:"#83939e",overflow:"hidden"});
    part.setAttribute("aria-disabled","true");
    for(const type of ["click","pointerdown"])part.addEventListener(type,e=>e.stopPropagation())
   }
  }
  Object.assign(caption.style,{maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:simHead()==="busy"?"#83939e":"inherit"})
 }
 else if(a.id==="feed"){
  const vertical=a.w<252;
  const labels=[["Retract","Extrude"],["Wycofaj","Wytłaczaj"],["Zurückziehen","Extrudieren"]][$("lang").selectedIndex];
  Object.assign(el.style,{flexDirection:vertical?"column":"row",gap:"4px",padding:"0",background:"transparent"});
  for(const label of labels){
   const part=node("div",el,label,"feedPart");
   Object.assign(part.style,{display:"grid",placeItems:"center",flex:"1",width:vertical?"100%":"auto",height:vertical?"auto":"100%",background:FluidThemes.mix(a.fill,doc.bg,a.opacity),borderRadius:a.radius+"px",overflow:"hidden"})
  }
 }else if(a.id==="actions"&&["Printing","Paused"].includes($("scenario").value))printControls(el,a,tint);
 else if(sim&&page==="Print"&&(["thumbnail","progress","temperatures"].includes(a.id)||(a.id==="actions"&&$("scenario").value==="Completed")))printPreview(el,a,tint);
 else if(a.id==="files"||a.id==="sources")filesPanel(el,a,tint);else if(a.id==="settings")settingsPanel(el,a);else{let [title,value]=info(a);if(title)node("div",el,title);if(value)node("em",el,value)}
 if(!sim&&selected.size===1&&index===i&&!fixedPanel(a))node("div",el,null,"handle");
 if(sim&&a.id==="fileMenu")el.onclick=()=>showFileOptions(a,tint);
 el.onpointerdown=e=>{if(sim){if(a.id==="files"||a.id==="sources"||a.id==="settings")return;if(a.id==="fileMenu")return;if(a.id==="actions"&&el.querySelector(".printFace"))return;if(nav)return go(Object.keys(pages)[num]);if(a.id==="tool"&&el.getAttribute("aria-disabled")==="false"){setToolFixture(simHead()==="parked"?"active":"parked");return}if(head){tool=num;draw();return}if(page==="Motion"&&simulateMotion(a.id))return;message("Simulation only · "+a.id);return}e.preventDefault();
 if(drag||e.button!==0)return;
 if(e.shiftKey||($("multi").checked&&!selected.has(i))){toggle(i);return}
 if(!selected.has(i))single(i);
 index=i;
 drag={i,pointer:e.pointerId,px:e.clientX,py:e.clientY,a:selection(),resize:selected.size===1&&e.target.className==="handle",prior:json()};screen.setPointerCapture(e.pointerId);render()};
 });
 screen.classList.toggle("artActive",!!doc.art);
 if(screen===$("screen"))runArt=null;
 if(doc.art){
  const fn=artApply(screen,doc,details?"Details":page);
  if(screen===$("screen"))runArt=fn
 }
 if(sim&&["Runout","Error"].includes($("scenario").value))node("div",screen,$("scenario").value==="Runout"?"Filament runout · "+toolTag(tool)+"\n\nPrint paused":"Printer error\n\nCheck the printer before continuing.","alert");
 if(proof)return;
 updateChecks();
 if(fallback)return message("Standard navigation · keep the entire Files rail on one side for details.");
 let err=issues();message(err||(tint!==doc.accent.toLowerCase()?"Accent adjusted to "+tint+" for visibility":"")|| (sim?"Simulation only · disconnected":Object.keys(pages).includes(page)?page+" layout valid · review required":"Concept screen · not active in firmware"),!!err)
}
function go(p){resetSettingsPreview();detailIndex=null;fileSection=null;page=p;single(0);$("multi").checked=false;render()}
function guide(axis,v){let line=node("div",$("screen"),null,"guide");Object.assign(line.style,axis==="x"?{left:v+"px",top:0,height:"320px",width:"1px"}:{top:v+"px",left:0,width:"480px",height:"1px"})}
function spacing(box,key,len){
 const [cross,size]=key==="x"?["y","h"]:["x","w"];
 let left=-Infinity,right=Infinity;
 for(const [i,b] of items().entries()){
  if(selected.has(i)||b[cross]>=box[cross]+box[size]||b[cross]+b[size]<=box[cross])continue;
  if(b[key]+b[len]/2<box[key]+box[len]/2)left=Math.max(left,b[key]+b[len]);
  else right=Math.min(right,b[key])
 }
 const gap=(right-left-box[len])/2;
 if(gap>0&&Number.isInteger(gap))return {pos:left+gap,gap,left,right}
}
function showSpacing(key,len,box,s){
 const horizontal=key==="x",mid=horizontal?box.y+box.h/2:box.x+box.w/2;
 for(const at of [s.left,box[key]+box[len]]){
  const line=node("div",$("screen"),null,"guide spacing");
  Object.assign(line.style,{left:(horizontal?at:mid)+"px",top:(horizontal?mid:at)+"px",width:(horizontal?s.gap:2)+"px",height:(horizontal?2:s.gap)+"px"})
 }
 const label=node("div",$("screen"),s.gap+" px","guide");
 Object.assign(label.style,{left:box.x+box.w/2+"px",top:box.y+box.h/2+"px",transform:"translate(-50%,"+(horizontal?"-100%":"0")+")",padding:"2px 5px",color:"#141521",font:"bold 11px sans-serif"})
}
$("screen").onpointermove=e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 const start=drag.a,a={...start},g=[];
 for(const [key,len,max,diff] of [["x","w",480,e.clientX-drag.px],["y","h",320,e.clientY-drag.py]]){
 let p=drag.resize?len:key,val=start[p]+Math.round(diff/scale),best=5,offset=0,hit;
 if(!e.altKey&&val!==start[p])for(let [i,b] of items().entries())if(!selected.has(i)){
 let anchors=drag.resize?[start[key]]:[0,start[len]/2,start[len]];
 for(let target of [b[key],b[key]+b[len]/2,b[key]+b[len]])for(let q of anchors){let dist=target-val-q;if(Math.abs(dist)<best){best=Math.abs(dist);offset=dist;hit=target}}
 if(drag.resize&&Math.abs(val-b[len])<best){best=Math.abs(val-b[len]);offset=b[len]-val;hit=start[key]+b[len]}
 }
 a[p]=clamp(Math.round(val+offset),drag.resize?16:0,max-start[drag.resize?key:len]);if(drag.resize)cur()[p]=a[p];else moveBlock(start,key,a[p]);if(hit!==undefined&&a[p]===Math.round(val+offset))g.push([key,hit])
 }
 const marks=[];
 if(!e.altKey&&!drag.resize){
  for(const [key,len,diff] of [["x","w",e.clientX-drag.px],["y","h",e.clientY-drag.py]]){
   const delta=Math.round(diff/scale),s=spacing(a,key,len);
   if(!delta||!s||Math.abs(s.pos-start[key]-delta)>4)continue;
   a[key]=s.pos;moveBlock(start,key,s.pos);marks.push([key,len,s])
  }
 }
 draw();inspector();
 g.filter(([k])=>!marks.some(([axis])=>k===axis)).forEach(v=>guide(...v));
 for(const [key,len,s] of marks)showSpacing(key,len,a,s)
};
function end(e){if(!drag||e.pointerId!==drag.pointer)return;if(drag.prior!==json()){remember(drag.prior)}drag=null;render()}
$("screen").onpointerup=end;$("screen").onpointercancel=e=>{if(drag&&drag.pointer===e.pointerId){doc=JSON.parse(drag.prior);drag=null;render()}};
$("screen").onlostpointercapture=end;
let paletteFrom,paletteNext;
const palettePage=()=>$("paletteScope").value==="all"?undefined:page;
function previewColor(){
 const key=$("paletteType").value,to=$("paletteColor").value,result=$("paletteResult");
 paletteNext=null;$("paletteApply").disabled=true;
 try{
  const {project,count}=FluidThemes.replaceColor(doc,key,paletteFrom,to,palettePage());
  const shown=key==="ink"?FluidThemes.accent(to):to;
  result.textContent=count+" matching layers · "+(shown===to?"Colour ":"Adjusted for legibility ")+shown+" ";
  node("i",result).style.background=shown;
  if(count){paletteNext=project;$("paletteApply").disabled=false}
 }catch(e){result.textContent=e.message}
}
function paletteList(){
 const key=$("paletteType").value,list=$("paletteList"),counts=new Map();
 list.replaceChildren();
 for(const a of palettePage()?items():Object.values(doc.pages).flat()){
  if(key==="ink"&&a.id==="actions")continue;
  const c=a[key].toLowerCase();counts.set(c,(counts.get(c)||0)+1)
 }
 for(const [color,count] of counts){
  const btn=node("button",list);
  node("i",btn).style.background=color;btn.append(color+" ×"+count);
  btn.onclick=()=>{
   for(const b of list.children)b.setAttribute("aria-pressed",String(b===btn));
   paletteFrom=color;$("paletteColor").value=color;previewColor()
  }
 }
 list.firstElementChild?.click()
}
$("paletteOpen").onclick=()=>{
 if(drag||sim)return message("Switch to Design first",true);
 if(issues())return message(issues(),true);
 $("paletteScope").value="page";$("paletteType").value="fill";paletteList();$("palette").showModal()
};
$("paletteType").onchange=$("paletteScope").onchange=paletteList;
$("paletteColor").oninput=previewColor;
$("paletteCancel").onclick=()=>$("palette").close();
$("paletteApply").onclick=()=>{
 previewColor();if(!paletteNext)return;
 remember();doc=paletteNext;paletteNext=null;$("palette").close();render()
};
function slotControls(a,p){
 if(sim||drag||issues())return;
 const nav=/^nav[0-4]$/.test(a.id);
 const options=items().filter(b=>{
  if(a===b||nav!==/^nav[0-4]$/.test(b.id))return false;
  try{FluidThemes.swapSlots(doc,page,a.id,b.id);return true}catch{return false}
 }).sort((a,b)=>a.y-b.y||a.x-b.x);
 if(!options.length)return;
 const row=node("label",p,"Swap with"),pick=node("select",row);
 pick.id="swapTarget";
 for(const b of options){
  const name=nav?Object.keys(pages)[Number(b.id.slice(-1))]:specs[b.id][4+$("lang").selectedIndex];
  node("option",pick,name).value=b.id;
 }
 const apply=all=>{
  if(sim||drag||cur()!==a)return;
  try{
   const next=FluidThemes.swapSlots(doc,page,a.id,pick.value,all);
   remember();doc=next;render()
  }catch(err){message(err.message.split("\n")[0],true)}
 };
 const here=node("button",p,nav?"Swap on this screen":"Swap positions");
 here.id="swapHere";here.onclick=()=>apply(false);
 if(nav){
  const every=node("button",p,"Swap on all screens");
  every.id="swapEvery";every.onclick=()=>apply(true)
 }
}
function inspector(){
 if(sim){
  $("title").textContent="Simulation";
  $("props").replaceChildren();
  node("p",$("props"),"Try the controls or switch screens. Your project stays unchanged.","device-note");
  if(page==="Print"&&$("scenario").value==="Completed"){
   const toggle=node("button",$("props"),previewQueue?"Show reprint":"Show print queue");
   toggle.id="previewQueue";
   toggle.onclick=()=>{previewQueue=!previewQueue;render()}
  }
  if(page==="Settings")settingsOptions($("props"));
  if(page==="Files"){
   const toggle=node("button",$("props"),previewFtp?"Hide FTP tab":"Show FTP tab");
   toggle.id="previewFtp";
   toggle.onclick=()=>{previewFtp=!previewFtp;render()};
   node("p",$("props"),"Simulate a configured server. No connection is made.","device-note")
  }
  return
 }
 let a=cur(),p=$("props");p.replaceChildren();$("title").textContent=a?specs[a.id][4]:"No selection";if(!a)return;
 if(selected.size>1){
  $("title").textContent=selected.size+" layers selected";
  const g=selection();
  node("p",p,g.w+" × "+g.h+" px   ·   "+g.x+", "+g.y);
  const anchorLabel=node("label",p),anchor=node("input",anchorLabel);
  anchor.type="checkbox";anchor.id="alignAnchor";
  anchorLabel.append(" Align to "+specs[a.id][4]);
  for(const [axis,labels] of [["x",["Left","Centre X","Right","Space X"]],["y",["Top","Centre Y","Bottom","Space Y"]]]){
   const grid=node("div",p,null,"pair");
   for(const [n,mode] of [0,.5,1,"space"].entries()){
    const btn=node("button",grid,labels[n]);btn.disabled=mode==="space"&&selected.size<3;
    btn.onclick=()=>arrange(axis,mode,anchor.checked)
   }
  }
  node("p",p,"Exact gaps · keep the first item fixed");
  for(const [axis,label] of [["x","Gap X"],["y","Gap Y"]]){
   const row=node("div",p,null,"pair"),input=node("input",row);
   const sorted=[...g.rows].sort((a,b)=>a[axis]-b[axis]);
   const distances=sorted.slice(1).map((r,i)=>r[axis]-sorted[i][axis]-sorted[i][axis==="x"?"w":"h"]);
   Object.assign(input,{type:"number",min:"0",max:"480",step:"1",placeholder:"px",id:"gap-"+axis});
   input.setAttribute("aria-label",label+" in pixels");
   if(distances[0]>=0&&distances.every(v=>v===distances[0]))input.value=distances[0];
   node("button",row,label).onclick=()=>setGap(axis,input);
   input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();setGap(axis,input)}}
  }
  node("p",p,"Match "+specs[a.id][4]+" · "+a.w+" × "+a.h+" px");
  const sizes=node("div",p,null,"pair");
  for(const [label,dims] of [["Match width","w"],["Match height","h"],["Match both","wh"]]){
   node("button",sizes,label).onclick=()=>matchDimensions(dims)
  }
  const done=node("button",p,"Clear group");done.onclick=()=>{single(index);$("multi").checked=false;render()};
  node("p",p,"Drag the selection or use arrow keys. Press Esc to clear.");
  return
 }
 if(["nozzle","temperature","filament"].includes(a.id)){
  node("button",p,"Compact · 98 px").onclick=()=>{remember();a.h=98;render()};
  node("p",p,"Compact filament cards hide the secondary material detail.");
 }
 const note=a.id==="actions"?"FluidU1 controls action labels and colours in every print state.":
 a.id.startsWith("nav")?"The active page uses the accent colour. Icon size follows the printer.":
 a.id.startsWith("head")?"The selected tool keeps automatic contrast. Editor px affects Studio only.":
 "Editor px affects Studio only. FluidU1 fits text to the printer display.";
 node("p",p,note,"device-note");
 if(/^nav[0-4]$/.test(a.id)){
  node("p",p,"Copy all five navigation buttons from "+page+" to every other screen. Each strip stays on its side.");
  for(const [mode,label] of [["style","Copy navigation style"],["all","Copy layout and style"]]){
   const btn=node("button",p,label);
   btn.onclick=()=>{
    try{
     const next=FluidThemes.copyNavigation(doc,page,mode);
     if(JSON.stringify(next)===json())return message("Navigation already matches");
     remember();doc=next;render();message("Navigation copied · Undo to revert")
    }catch(err){message(err.message.split("\n")[0],true)}
   }
  }
 }
 if(page==="Print"&&!a.id.startsWith("nav")){
  const pair=node("div",p,null,"pair");
  const controls=[["up","Row ↑"],["down","Row ↓"]];
  for(const [dir,text] of controls){
   const b=node("button",dir==="flip"?p:pair,text);
   b.id="print-"+dir;
   try{FluidThemes.arrangePrint(doc,a.id,dir)}
   catch(err){b.disabled=true;b.title=err.message.split("\n")[0]}
   b.onclick=()=>{
    const next=FluidThemes.arrangePrint(doc,a.id,dir);
    remember();doc=next;render()
   }
  }
 }
 slotControls(a,p);
 if(a.id==="settings")orderControls(a,p);
 if(page==="Home"&&["nozzle","temperature","filament"].includes(a.id)){
  const row=node("label",p,"Printer heading"),f=node("select",row);
  f.id="prop-heading";
  for(let n=16;n>=12;n--){const o=node("option",f,(n*100/16)+"%");o.value=n;o.selected=n===(a.headingUnits||16)}
  f.onchange=()=>{remember();if(f.value==="16")delete a.headingUnits;else a.headingUnits=Number(f.value);render()}
 }
 for(let [key,label] of Object.entries({x:"X",y:"Y",w:"Width",h:"Height",fill:"Surface",ink:"Text",radius:"Radius",size:"Editor px",opacity:"Surface %",...(a.id==="text"?{caption:"Caption"}:{})})){
 if((key==="ink"&&a.id==="actions")||(key==="size"&&/^(nav[0-4]|actions)$/.test(a.id)))continue;
 let row=node("label",p,label),f=node("input",row);f.type=["fill","ink"].includes(key)?"color":key==="caption"?"text":"number";f.value=a[key];f.id="prop-"+key;
 if(fixedPanel(a)&&["w","h","radius"].includes(key)){f.disabled=true;f.title="Fixed printer viewport"}
 f.onchange=()=>{
  if(f.disabled||a!==cur()||sim||drag)return;
  const before=json();
  if(f.type==="number"&&f.value===""){f.value=a[key];return}
  a[key]=f.type==="number"?Number(f.value):f.value;
  if(key==="fill"&&a.fill.slice(1).match(/../g).some(c=>parseInt(c,16)>90))doc.art??=Art.create();
  if(before===json())return;
  try{doc=check(doc);remember(before);render()}catch(err){doc=JSON.parse(before);render();message(err.message,true)}
 }
 }
 if(page==="Motion"&&!sim){
 for(const [key,label] of [["wideZ","Wide Z · motion layout"],["pad","Swap XY and Z controls"],["step","Swap coordinates and step"]]){
 const swap=node("button",p,label);
 swap.id="motion-"+key;
 swap.onclick=()=>{
 try{const next=FluidThemes.arrangeMotion(doc,key);remember();doc=next;render()}
 catch(err){message(err.message.split(String.fromCharCode(10))[0],true)}
 }
 }
 }
 if(page==="Print"&&!sim){
 const flip=node("button",p,"Swap preview and progress");
 flip.id="print-flip";
 flip.onclick=()=>{
 try{const next=FluidThemes.arrangePrint(doc,"thumbnail","flip");remember();doc=next;render()}
 catch(err){message(err.message.split("\n")[0],true)}
 }
 }
 if(page==="Files"&&!sim){
 const source=items().find(i=>i.id==="sources"),menu=items().find(i=>i.id==="fileMenu");
 if(source&&menu){
  const shift=node("button",p,"Move menu "+(menu.x>source.x?"left":"right"));
  shift.id="moveFileMenu";
  shift.onclick=()=>{
   if(issues())return message(issues(),true);
   const before=json(),left=Math.min(menu.x,source.x),right=Math.max(menu.x+menu.w,source.x+source.w);
   if(menu.x>source.x){menu.x=left;source.x=right-source.w}
   else{source.x=left;menu.x=right-menu.w}
   if(issues()){doc=JSON.parse(before);render();return message("Check the toolbar spacing first",true)}
   remember(before);render()
  }
 }
 let swap=node("button",p,"Move toolbar "+(items().find(i=>i.id==="files")?.y?"down":"up"));
 swap.onclick=()=>{
 if(issues())return message(issues(),true);
 let old=json(),bottom=items().find(i=>i.id==="files").y===0;
 for(let c of items()){
 if(c.id==="files")c.y=bottom?49:0;
 if(c.id==="sources")c.y=bottom?0:271;
 if(c.id==="fileMenu")c.y=bottom?3:274;
 }
 if(issues()||items().some(c=>c.y+c.h>320)){doc=JSON.parse(old);render();return message("Move the toolbar manually in this layout",true)}
 remember(old);render()
 }
 }
 if(page==="Home"&&["temperature","filament","nozzle"].includes(a.id)&&items().filter(b=>["temperature","filament","nozzle"].includes(b.id)).length===3){
 for(let side of [-1,1]){
 let swap=node("button",p,side<0?"← Shift card left":"Shift card right →");
 swap.onclick=()=>{
 let cards=items().filter(b=>["temperature","filament","nozzle"].includes(b.id)).sort((a,b)=>a.x-b.x);
 if(cards.some(c=>c.y!==a.y)||cards.reduce((v,c)=>v+c.w,0)>408)return message("Align the three cards before swapping",true);
 remember();let i=cards.indexOf(a),j=(i+3+side)%3;[cards[i],cards[j]]=[cards[j],cards[i]];
 let x=Math.min(...cards.map(c=>c.x));for(let card of cards){card.x=x;x+=card.w+8}render()
 }
 }
 }
 for(let [title,delta] of [["Move forward",1],["Move back",-1],["Remove",0]]){
 if(!delta&&pages[page].includes(a.id)&&items().filter(item=>item.id===a.id).length===1)continue;
 let b=node("button",p,title);b.onclick=()=>{remember();items().splice(index,1);index=clamp(index+delta,0,items().length);if(delta)items().splice(index,0,a);else index=0;single(index);render()}
 }
}
const draftKey="fluid.studio.draft.v1";
let latest=json(),stored=null,localOK=true;
const draftButton=document.createElement("button");
draftButton.hidden=true;
$("add").after(draftButton);
function draftUnavailable(){
 localOK=false;
 if(draftButton.onclick){
  node("p",draftButton.parentElement,"Auto-save off · Save project","device-note");
 }else{
  draftButton.dataset.unavailable="yes";draftButton.disabled=true;
  draftButton.hidden=false;
  draftButton.textContent="Auto-save off · Save project"
 }
}
const historyKey=draftKey+".history";
const maxHistory=4*1024*1024;
let historyRaw=null,archive=[],backupPending=false;
const past=node("select",draftButton.parentElement);
past.id="draftHistory";past.hidden=true;
past.setAttribute("aria-label","Earlier drafts");
draftButton.after(past);
function recover(raw){
 const prior=check(FluidThemes.upgradeLayout(JSON.parse(raw)).project);
 mcpBridge.changed();remember();doc=structuredClone(prior);go("Home")
}
function showArchive(){
 past.replaceChildren();
 node("option",past,"Earlier drafts…");
 archive.forEach((entry,i)=>{
  const prior=check(FluidThemes.upgradeLayout(JSON.parse(entry.data)).project);
  node("option",past,(i+1)+" · "+prior.name)
 });
 past.hidden=!archive.length;
 past.onchange=()=>{
  const entry=archive[past.selectedIndex-1];
  past.selectedIndex=0;
  if(entry&&!sim&&!drag)recover(entry.data)
 }
}
try{
 stored=localStorage.getItem(draftKey);
 if(stored!==null){
   if(stored.length>3145728)throw Error("Oversize draft");
   const prior=check(FluidThemes.upgradeLayout(JSON.parse(stored)).project),snapshot=stored;
   backupPending=true;
   draftButton.hidden=false;
   draftButton.textContent="Restore previous draft";
   draftButton.title=prior.name;
   draftButton.onclick=()=>{draftButton.hidden=true;recover(snapshot)};
 }
 historyRaw=localStorage.getItem(historyKey);
 if(historyRaw!==null){
  if(historyRaw.length>maxHistory)throw Error("Oversize history");
  const parsed=JSON.parse(historyRaw);
  if(!Array.isArray(parsed)||parsed.length>5)throw Error("Invalid history");
  archive=parsed.map(entry=>{
   if(typeof entry?.data!=="string"||entry.data.length>3145728)throw Error("Invalid draft");
   check(FluidThemes.upgradeLayout(JSON.parse(entry.data)).project);
   return {data:entry.data}
  });
  showArchive()
 }
}catch{draftUnavailable()}
function saveDraft(){
 if(!localOK||drag)return;
 const next=json();
 if(latest===next)return;
 try{
   if(localStorage.getItem(draftKey)!==stored||localStorage.getItem(historyKey)!==historyRaw)return draftUnavailable();
   check(doc);
   if(next.length>3145728)throw Error("Oversize draft");
   if(backupPending&&stored!==next){
    const entries=[{data:stored},...archive.filter(e=>e.data!==stored)].slice(0,5);
    let raw=JSON.stringify(entries);
    // Keep at least the previous draft intact, including large embedded graphics.
    // If even one won't fit, leave the original in place and offer manual save.
    while(raw.length>maxHistory&&entries.length>1){
     entries.pop();raw=JSON.stringify(entries)
    }
    if(raw.length>maxHistory)return draftUnavailable();
    localStorage.setItem(historyKey,raw);
    archive=entries;historyRaw=raw;backupPending=false;
    showArchive()
   }
   localStorage.setItem(draftKey,next);
   latest=stored=next
 }catch{draftUnavailable()}
}
function render(){
 mcpBridge.refresh();
 saveDraft();
 $("add").hidden=!missingControls().length;
 $("savedState").textContent=localOK?(stored===json()?"Draft saved":stored?"Draft available":""):"Save manually";
 $("savedState").title="Drafts stay in this browser. Download your project to keep a portable copy.";
 for(const id of ["looks","versions","checkLayout","artOpen"])$(id).disabled=sim;
 if(starters.nextElementSibling!==draftButton)starters.after(draftButton,past);

 $("homeLayouts").hidden=page!=="Home"||sim;
 $("homeSimulation").hidden=page!=="Home"||!sim;
 $("toolFixture").disabled=simHead()==="busy";
 $("page").value=page;$("name").value=doc.name;$("bg").value=doc.bg;$("accent").value=doc.accent;
 $("layers").replaceChildren();items().forEach((a,i)=>{let b=node("button",$("layers"),specs[a.id][4],selected.has(i)?"active":"");b.onclick=e=>{if(e.shiftKey||$("multi").checked)toggle(i);else{single(i);render()}}});
 $("hint").textContent="LAB · All five main layouts. Typography and sample data are previews. No printer connection.";
 for(const id of ["starters","shareOpen","scopeOpen","importScreen","open","file","side","name","allLeft","allRight","railOpen","multi","add","paletteOpen","contrastOpen","preset","bg","accent"])$(id).disabled=sim;
 for(const button of $("layers").children)button.disabled=sim;
 past.disabled=sim;
 draftButton.disabled=sim||draftButton.dataset.unavailable==="yes";
 $("undo").disabled=sim||!undo.length;$("redo").disabled=sim||!redo.length;
 if(sim)$("hint").textContent="Preview only. Choose Design to return to your selection.";
 inspector();draw();fit()
}
const reportButton=node("button",$("page").parentElement,"Printer layout report…");
reportButton.id="scopeOpen";
$("page").after(reportButton);
$("scopeClose").onclick=()=>$("scope").close();
reportButton.onclick=()=>{
 if(sim||drag)return;
 const list=$("scopeRows"),baseline=fresh(),problem=issues();
 list.replaceChildren();
 $("scopeStatus").textContent=problem||"All five layouts pass the Studio checks. "+compatibilityText();
 const {mix,accent}=FluidThemes;
 if(!problem){
  const global=[];
  if(doc.bg.toLowerCase()!==baseline.bg.toLowerCase())global.push("Background "+doc.bg);
  if(accent(doc.accent)!==accent(baseline.accent)||accent(doc.accent)!==doc.accent.toLowerCase())global.push("Accent "+doc.accent+" → "+accent(doc.accent));
  if(global.length)$("scopeStatus").textContent+=" "+global.join(" · ")
 }
 const scope={
  Home:"Six groups and four tools. Card heading scale carries over.",
  Print:"Five groups. Pause and Stop stay together.",
  Motion:"Each movement button keeps its action.",
  Files:"The list stays 424 × 271. Move the toolbar and menu.",
  Settings:"The panel stays 424 × 320. Reorder rows inside it."
 };
 for(const [name,base] of Object.entries(baseline.pages)){
  const rows=doc.pages[name],preview=[],styles=[],adjusted=[];
  let changed=0;
  for(const a of rows){
   const b=base.find(v=>v.id===a.id);
   if(!b)continue;
   if(["x","y","w","h"].some(k=>a[k]!==b[k]))changed++;
   if(!problem){
    const canInk=a.id!=="actions",label=specs[a.id][4];
    if(mix(a.fill,doc.bg,a.opacity)!==mix(b.fill,baseline.bg,b.opacity)||a.radius!==b.radius||
       (a.headingUnits??16)!==(b.headingUnits??16)||(canInk&&accent(a.ink)!==accent(b.ink)))styles.push(label);
    if(canInk&&accent(a.ink)!==a.ink.toLowerCase())adjusted.push(label+" "+a.ink+" → "+accent(a.ink))
   }
   if(a.caption||a.size!==b.size)preview.push(specs[a.id][4])
  }
  const line=node("div",list);
  node("button",line,name+" · "+changed+" / "+base.length+" moved or resized").onclick=()=>{
   $("scope").close();go(name)
  };
  const reorders=[];
  if(name==="Settings"){
   const panel=rows.find(a=>a.id==="settings");
   for(const [key,label] of [["order","Settings"],["labsOrder","Labs"],["pluginOrder","Plugins"]])
    if(panel?.[key]?.some((v,i)=>v!==i))reorders.push(label);
  }
  node("span",line,scope[name]+(reorders.length?" Custom order · "+reorders.join(", "):""));
  if(styles.length)node("span",line,"Style changes · "+styles.join(", "));
  if(adjusted.length)node("small",line,"Adjusted text · "+adjusted.join(", "));
  if(preview.length)node("small",line,"Studio only · caption or text size on "+preview.join(", "))
 }
 $("scope").showModal()
};
$("contrastOpen").onclick=()=>{
 if(sim||drag)return;
 if(issues())return message(issues(),true);
 const {project,changes,automatic}=FluidThemes.contrastPlan(doc);
 const list=$("contrastRows");list.replaceChildren();list.scrollTop=0;
 const editable=Object.values(doc.pages).flat().filter(a=>a.id!=="actions").length-automatic.length;
 const result=changes.length?changes.length+" below 4.5 ∶ 1 · current and suggested colours":editable?"Explicit normal colours meet the estimated 4.5 ∶ 1 target.":"No explicit colours to check.";
 $("contrastInfo").textContent=result+(automatic.length?" "+automatic.length+" white entries may use printer defaults. Check them on the display.":"");
 for(const c of changes){
  const row=node("div",list);
  node("strong",row,c.page+" · "+specs[c.id][4]);
  for(const [ink,value] of [[c.before,c.from],[c.after,c.to]]){
   const sample=node("span",row,(Math.floor(value*100)/100).toFixed(2)+" ∶ 1");
   sample.title=ink+" on "+c.surface;
   Object.assign(sample.style,{color:ink,background:c.surface})
  }
 }
 $("contrastApply").disabled=!changes.length;
 $("contrastApply").onclick=()=>{
  if(!changes.length)return;
  remember();doc=project;$("contrast").close();render()
 };
 $("contrast").showModal()
};
$("contrastCancel").onclick=()=>$("contrast").close();
const importButton=node("button",reportButton.parentElement,"Import this screen…");
importButton.id="importScreen";
$("page").after(importButton);
const importFile=node("input",document.body);
importFile.type="file";importFile.accept=".json";importFile.hidden=true;importFile.id="importScreenFile";
const importDialog=node("dialog",document.body);
importDialog.setAttribute("aria-label","Import screen");
importButton.onclick=()=>importFile.click();
importFile.onchange=async()=>{
 const file=importFile.files[0],target=page,before=json();
 importFile.value="";
 if(!file||sim||drag)return;
 try{
  if(file.size>3145728)throw Error("Max 3 MiB");
  const source=FluidThemes.migrate(await file.arrayBuffer()).project;
  const stale=()=>sim||drag||target!==page||before!==json();
  if(stale())throw Error("Select the screen again");
  importDialog.replaceChildren();
  node("h2",importDialog,"Import "+target+" from "+source.name+"?");
  node("p",importDialog,"Includes navigation. Other screens, background and accent stay unchanged.");
  for(const [mode,label] of [["layout","Layout only"],["full","Full screen"]]){
   const btn=node("button",importDialog,label);
   btn.id="import-"+mode;
   try{
    const next=FluidThemes.importScreen(doc,source,target,mode);
    btn.onclick=()=>{
     importDialog.close();
     if(stale())return message("Project changed. Import again.",true);
     remember();doc=next;go(target);message(target+" imported · Undo to restore")
    };
    node("p",importDialog,mode==="layout"?"Copy positions and sizes.":"Also copy styles, preview settings and menu order.")
   }catch(error){btn.disabled=true;node("p",importDialog,error.message.split(String.fromCharCode(10))[0])}
  }
  const cancel=node("button",importDialog,"Cancel");cancel.id="import-cancel";
  cancel.onclick=()=>importDialog.close();
  importDialog.showModal()
 }catch(error){message("Cannot import · "+error.message.split(String.fromCharCode(10))[0],true)}
};
const shareButton=node("button",reportButton.parentElement,"Prepare for GitHub…");
reportButton.after(shareButton);
let shareName;
function compatibilityText(){
 const {minimum,reasons}=FluidThemes.compatibility(doc);
 return minimum?"Theme renderer "+minimum+" or later · "+reasons.map(([level,why])=>why+" ("+level+")").join(", "):"Standard theme layout";
}
function updateSubmission(){
 const id=$("shareId").value,v=$("shareVersion").value;
 const error=issues()||(!/^[a-z0-9][a-z0-9_-]{0,47}$/.test(id)||/^(con|aux|prn|nul|com[0-9]|lpt[0-9])$/.test(id)
  ?"Choose a non-reserved ID starting with a lowercase letter or digit. Use a–z, 0–9, _ or -.":
  !/^[0-9]{1,5}\.[0-9]{1,5}\.[0-9]{1,5}$/.test(v)?"Use three version numbers such as 1.0.1.":"");
 const body=error?"":FluidThemes.serialize(doc);
 $("sharePath").value=error?"":"projects/"+id+"/"+v+".review.json";
 $("shareBody").value=body;
 for(const name of ["copyPath","copyBody","shareSave"])$(name).disabled=!!error;
 $("shareStatus").textContent=error||new Blob([body]).size+" bytes · Ready to copy · "+compatibilityText()
}
shareButton.id="shareOpen";
shareButton.onclick=()=>{
 if(sim||drag)return;
 if(shareName!==doc.name){
  shareName=doc.name;
  $("shareId").value=doc.name.toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^[-_]+|[-_]+$/g,"").slice(0,48);
  $("shareVersion").value="1.0.0"
 }
 updateSubmission();$("share").showModal()
};
$("shareId").oninput=$("shareVersion").oninput=updateSubmission;
$("shareClose").onclick=()=>$("share").close();
$("shareSave").onclick=()=>save(true,$("shareVersion").value+".review.json");
for(const key of ["Path","Body"])$("copy"+key).onclick=async()=>{
 const field=$("share"+key),text=field.value;
 if(!text)return;
 field.focus();field.select();
 try{
  await navigator.clipboard.writeText(text);
  if(field.value===text)$("shareStatus").textContent=key==="Path"?"Path copied":"Project copied"
 }catch{
  $("shareStatus").textContent="Text selected. Press Ctrl+C or Command+C to copy."
 }
};
$("releaseInfo").textContent="v"+studioProfile.firmware+" · SDK";
function atMost138(version){
 const [major,minor,patch]=version.split(".").map(Number);
 return major<1||major===1&&(minor<3||minor===3&&patch<=8)
}
function comparePrinterVersion(){
 const version=$("printerVersion").value.trim().replace(/^v(?=\d)/i,"");
 const hint=$("matchHint"),target=studioProfile.firmware;
 const valid=/^(?:0|[1-9]\d{0,4})\.(?:0|[1-9]\d{0,4})\.(?:0|[1-9]\d{0,4})$/.test(version);
 hint.dataset.match=valid?(version===target?"yes":"no"):"";
 let minimum;
 try{minimum=FluidThemes.compatibility(doc).minimum}catch{hint.dataset.match="no";hint.textContent="Check the project before comparing versions.";return}
 if(valid&&minimum>=28&&atMost138(version)){
  hint.dataset.match="no";
  hint.textContent="This project needs renderer "+minimum+" or later. Check your printer build before previewing. The firmware number alone cannot confirm support.";
  return;
 }
 if(version==="1.0.19"&&minimum>26){
  hint.dataset.match="no";
  hint.textContent="The original 1.0.19 release supports renderer 26. This project needs a newer printer build.";
  return;
 }
 if(!version)hint.textContent="Find this in About FluidU1. Studio checks the number locally.";
 else if(!valid)hint.textContent="Enter three numbers separated by dots, for example "+target+".";
 else if(version===target)hint.textContent="Version matches this Studio and SDK. Check the project’s renderer requirement above.";
 else hint.textContent="This Studio targets "+target+". Use the Creator Kit for FluidU1 "+version+" if available. Keep your original JSON until you can check the new layout.";
}
$("printerVersion").oninput=comparePrinterVersion;
$("releaseInfo").onclick=()=>{
 const {firmware,renderer,layout,previews}=studioProfile;
 const controls=Object.values(layout).reduce((n,list)=>n+Object.keys(list).length,0);
 $("releaseSummary").textContent="FluidU1 "+firmware+"  /  480 × 320  /  "+controls+" controls  /  "+previews.length+" panel examples";
 const state=new URLSearchParams(location.hash.slice(1)).get("update");
 $("releaseStatus").textContent=new Map([
  ["latest","Signed updates enabled. This version is current."],
  ["new","Studio and SDK updated together. Signature verified."],
  ["unavailable","Update unavailable. Using the last verified version."],
  ["offline","Offline mode. Automatic checks are disabled for this launch."]
 ]).get(state)||"Offline edition. No update service configured.";
 try{
  const min=FluidThemes.compatibility(doc).minimum;
  $("projectStatus").textContent=(min&&min>renderer?"Requires a newer renderer":"Compatible with Studio")+" · Renderer "+renderer+(min?" · Minimum "+min:"")
 }catch(e){$("projectStatus").textContent="Project needs review · "+e.message}
 const localFolder=document.scripts[0].src&&location.protocol==="file:";
 $("getSdk").hidden=!!localFolder;
 $("sdkIncluded").hidden=!localFolder;
 comparePrinterVersion();
 $("printerVersion").placeholder="e.g. "+firmware;
 $("release").showModal();
 $("release").scrollTop=0
};
$("closeRelease").onclick=()=>$("release").close();
function savePublic(name,content){
 const link=document.createElement("a");
 link.href=URL.createObjectURL(new Blob([content],{type:"application/octet-stream"}));
 link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
$("getProfile").onclick=()=>savePublic("FluidU1-"+studioProfile.firmware+".json",JSON.stringify(studioProfile,null,2));
$("getSdk").onclick=()=>{
 const script=document.scripts[0];
 if(script.src){const a=document.createElement("a");a.href=script.src;a.download="sdk.js";a.click()}
 else savePublic("sdk.js",script.textContent)
};
function save(review,filename){
 if(review&&issues())return message(issues(),true);
 let url=URL.createObjectURL(new Blob([review?FluidThemes.serialize(doc):JSON.stringify(doc,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download=filename||(doc.name.replace(/[^\w-]/g,"_")||"FluidU1")+(review?".review.json":".json");a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
const starters=node("button",$("name").parentElement,"Start from a template…");
$("name").after(starters);
starters.id="starters";
starters.onclick=()=>{
 if(sim||drag)return;
 const dlg=node("dialog",document.body,null,"rowEditor templates");
 dlg.setAttribute("aria-label","Starter themes");
 node("h2",dlg,"Starter themes");
 node("p",dlg,"Choose a layout for all five screens. Undo restores your current design.");
 const cards=node("div",dlg,null,"starterCards");
 const options=[
  ["Pulse","stack","#101922","#223449","#31495a","#77d5fe","Stacked feed controls"],
  ["Ember","toolsRight","#201a1a","#382b29","#513a31","#ffad75","Toolheads on the right"],
  ["Iris","top","#191727","#2e2942","#413856","#c6afff","Navigation across the top"]
 ];
 for(const [name,mode,bg,fill,card,accent,summary] of options){
  const project=FluidThemes.homeLayout(FluidThemes.dock(FluidThemes.create(name),"right"),mode);
  Object.assign(project,{bg,accent});
  for(const rows of Object.values(project.pages))for(const item of rows){
   item.fill=item.id.startsWith("nav")?bg:fill;
   if(["temperature","progress","sources","homeXYZ"].includes(item.id))item.fill=card;
   if(["nozzle","temperature","filament"].includes(item.id))item.headingUnits=14;
  }
  const panel=project.pages.Settings.find(a=>a.id==="settings");
  panel.order=[1,0,...Array.from({length:17},(_,i)=>i+2)];
  panel.labsOrder=[11,0,...Array.from({length:27},(_,i)=>i+1).filter(i=>i!==11)];
  const level=FluidThemes.compatibility(project).minimum;
  const button=node("button",cards);
  const mini=node("div",button,null,"starterMini");
  mini.style.background=bg;
  mini.setAttribute("aria-hidden","true");
  for(const item of project.pages.Home){
   const block=node("div",mini);
   Object.assign(block.style,{left:item.x/4.8+"%",top:item.y/3.2+"%",width:item.w/4.8+"%",height:item.h/3.2+"%",
    background:item.id==="head0"||item.id==="nav0"?accent:item.fill,borderRadius:item.radius/2+"px"});
   if(!item.id.startsWith("nav"))block.textContent=item.id.startsWith("head")?toolTag(item.id.slice(-1)):item.id;
  }
  node("strong",button,name);
  node("span",button,summary);
  node("small",button,"Renderer "+level+" · Right menu on other screens");
  button.onclick=()=>{mcpBridge.changed();remember();doc=project;dlg.close();go("Home")}
 }
 node("button",dlg,"Cancel").onclick=()=>dlg.close();
 dlg.onclose=()=>dlg.remove();
 dlg.showModal()
};
for(let p in pages)node("option",$("page"),p);
$("page").onchange=e=>go(e.target.value);
$("preset").onchange=e=>{const palette=colors[e.target.selectedIndex-1];if(!palette)return;e.target.selectedIndex=0;remember();let [bg,accent,fill]=palette;doc.bg=bg;doc.accent=accent;for(let list of Object.values(doc.pages))list.forEach(a=>a.fill=fill);render()};
for(let k of ["name","bg","accent"])$(k).onchange=e=>{remember();doc[k]=e.target.value;if(k==="bg"&&doc.bg.slice(1).match(/../g).some(c=>parseInt(c,16)>90))doc.art??=Art.create();render()};
$("undo").onclick=()=>restore(undo,redo);$("redo").onclick=()=>restore(redo,undo);
let openGeneration=0;
$("open").onclick=()=>$("file").click();
$("file").onchange=async e=>{
 const f=e.target.files[0],ticket=++openGeneration,prior=json();
 e.target.value="";
 if(!f)return;
 try{
  if(f.size>3145728)throw Error("Max 3 MiB");
  const result=FluidThemes.upgradeLayout(FluidThemes.readJSON(await f.arrayBuffer()));
  const d=check(result.project);
  if(ticket!==openGeneration)return;
  if(sim||drag||document.querySelector("dialog[open]")||prior!==json())return message("Project changed. Open the file again.",true);
  mcpBridge.changed();remember();doc=d;go("Home");
  if(result.changes.length)message("Updated "+result.changes.join(", ")+". Save a copy to keep the original.")
 }catch(err){if(ticket===openGeneration)message("Could not open project · "+err.message,true)}
};
let previewExport=0;
function recoveryGuide(){
 const dlg=node("dialog",document.body);
 dlg.setAttribute("aria-label","Create Recovery USB");
 Object.assign(dlg.style,{width:"min(490px,90vw)",maxHeight:"85vh",overflow:"auto",lineHeight:"1.45"});
 dlg.onclose=()=>dlg.remove();
 node("h2",dlg,"Create Recovery USB");
 node("p",dlg,"Requires FluidU1 firmware with Theme Recovery. Use a USB drive the printer can read. No formatting is needed.");
 node("p",dlg,"Save the empty file FluidU1.safe at the top level of the drive. Keep the exact name, without .txt or a number.");
 node("p",dlg,"Insert the drive while the printer is idle. After the default appearance returns, remove the drive. Restart the idle printer without it to use themes again. Your saved designs stay on the printer.");
 const status=node("p",dlg,"");
 status.setAttribute("role","status");
 if(typeof window.showDirectoryPicker==="function"){
  const pick=node("button",dlg,"Choose USB drive","primary");
  pick.onclick=async()=>{
   pick.disabled=true;
   try{
    const dir=await window.showDirectoryPicker({mode:"readwrite"});
    let file;
    try{file=await dir.getFileHandle("FluidU1.safe")}
    catch(e){if(e.name!=="NotFoundError")throw e}
    const existing=!!file;
    if(!file)file=await dir.getFileHandle("FluidU1.safe",{create:true});
    const result=await file.getFile();
    status.textContent=result.size!==0||result.name!=="FluidU1.safe"?"A different file already exists. Nothing was overwritten. Choose another drive.":(existing?"Already present":"Created")+" in "+dir.name+" · FluidU1.safe · 0 bytes. Check that you selected the drive root.";
   }catch(e){status.textContent=e.name==="AbortError"?"Cancelled.":"Could not prepare this folder. Download the file and copy it manually."}
   finally{pick.disabled=false}
  };
 }
 node("button",dlg,"Download FluidU1.safe").onclick=()=>{
  savePublic("FluidU1.safe",new Uint8Array(0));
  status.textContent="Check your downloads and copy FluidU1.safe to the USB drive if needed.";
 };
 node("button",dlg,"Close").onclick=()=>dlg.close();
 dlg.showModal()
}
const recoveryUSB=node("button",document.body,"Create Recovery USB");
recoveryUSB.id="createRecoveryUSB";
recoveryUSB.onclick=recoveryGuide;
$("projectStatus").after(recoveryUSB);
function previewGuide(){
 const dlg=node("dialog",document.body);
 dlg.setAttribute("aria-label","Private theme preview");
 Object.assign(dlg.style,{width:"min(540px,90vw)",maxHeight:"85vh",overflow:"auto",lineHeight:"1.32"});
 dlg.onclose=()=>dlg.remove();
 node("h2",dlg,"Try a theme on your printer");
 const id=$("usbPreview").dataset.lastExport;
 const receipt=node("code",dlg,id?"Last export · FluidU1.preview · "+id:"");
 receipt.id="previewReceipt";receipt.hidden=!id;
 node("p",dlg,"Save your editable project. Select USB / Deck to export FluidU1.preview.");
 node("h3",dlg,"USB");
 node("p",dlg,"Copy FluidU1.preview to the root of your USB drive. On the idle printer choose Themes → Installed → USB.");
 node("h3",dlg,"Local network");
 node("p",dlg,"In FluidU1 Deck, sign in and open Appearance → FluidU1 Theme Studio. Select the file and Send preview. Within two minutes, tap Themes → Installed → Reload on the idle printer. Tap Deck only if the 12-character ID matches the receipt.");
 node("h3",dlg,"Keep or undo");
 node("p",dlg,"Open Home to see your design. Return to Themes and select Keep during the two-minute trial. Undo or timeout restores the previous look. Older firmware may only offer a temporary preview.");
 node("p",dlg,"To restore a private theme after a gallery theme, choose Installed → Try beside its ID, then Home → Themes → Keep. Keeping another private theme replaces it. Default clears it.");
 for(const part of dlg.querySelectorAll("h2,h3,p"))part.style.margin="10px 0";
 node("button",dlg,"Create Recovery USB").onclick=recoveryGuide;
 node("button",dlg,"Close","primary").onclick=()=>dlg.close();
 dlg.showModal();
 dlg.scrollTop=0
}
const transferHelp=node("button",document.body,"How to preview");
transferHelp.hidden=true;
transferHelp.onclick=previewGuide;
$("status").after(transferHelp);
const transferInfo=node("button",document.body,"How to preview and keep a private theme");
transferInfo.onclick=previewGuide;
$("projectStatus").after(transferInfo);
$("usbPreview").onclick=async()=>{
 const ticket=++previewExport;
 try{
  if(issues())return message(issues(),true);
  const bytes=FluidThemes.usbPreview(doc);
  savePublic("FluidU1.preview",bytes);
  transferHelp.hidden=false;
  const hint="FluidU1.preview · USB or FluidU1 Deck → Appearance";
  message(hint);
  const button=$("usbPreview");
  button.title="Export FluidU1.preview for USB or FluidU1 Deck";
  delete button.dataset.lastExport;
  if(!globalThis.crypto?.subtle)return;
  try{
   const hash=await crypto.subtle.digest("SHA-256",bytes);
   if(ticket!==previewExport)return;
   const id=Array.from(new Uint8Array(hash,0,6),n=>n.toString(16).padStart(2,"0")).join("");
   button.dataset.lastExport=id;
   const receipt=$("previewReceipt");
   if(receipt){receipt.textContent="Last export · FluidU1.preview · "+id;receipt.hidden=false}
   button.title="Last export · FluidU1.preview · "+id;
   if($("status").textContent===hint)message("ID "+id+" · "+hint)
  }catch{/* Offline export remains available without browser hashing. */}
 }catch(e){message(e.message,true)}
};
$("save").onclick=()=>save(false);$("export").onclick=()=>save(true);
function missingControls(){
 return pages[page].filter(id=>!items().some(a=>a.id===id))
}
$("add").onclick=()=>{
 if(drag||sim)return;
 const list=$("choices");list.replaceChildren();
 for(const id of missingControls()){
  const b=node("button",list,componentName(id));
  b.onclick=()=>{
   if(items().length>=32)return message("Restore screen geometry first",true);
   remember();single(items().push(layer(id))-1);$("library").close();render()
  }
 }
 $("library").showModal()
};
$("close").onclick=()=>$("library").close();
function componentName(id){
 return /^nav[0-4]$/.test(id)?Object.keys(pages)[Number(id.slice(-1))]+" menu":specs[id]?.[4]||id
}
function layoutFeedback(){
 const result=[];
 for(const text of FluidThemes.validate(doc)){
  const name=text.split(" ",1)[0];
  if(!Object.hasOwn(pages,name)){result.push({text});continue}
  const keys=text.match(/^\w+ \/ (\w+)(?: overlaps (\w+))?/);
  if(!keys){
   const rows=doc.pages[name],ids=rows.map(a=>a.id);
   const missing=pages[name].filter(k=>!ids.includes(k));
   const extras=ids.filter((k,i)=>!pages[name].includes(k)||ids.indexOf(k)!==i);
   const desc=[missing.length?"Missing "+missing.map(componentName).join(", "):"",extras.length?"Extra "+extras.map(componentName).join(", "):""].filter(Boolean).join(" · ");
   result.push({name,text:desc||text,ids:extras});
  }else result.push({name,ids:keys.slice(1).filter(Boolean),text:keys[2]?componentName(keys[1])+" overlaps "+componentName(keys[2]):text.slice(name.length+3)})
 }
 return result
}
function updateChecks(){
 const problems=layoutFeedback(),b=$("checkLayout");
 b.textContent=problems.length?problems.length+" to fix":"Check";
 b.classList.toggle("attention",!!problems.length);
 b.title=problems.length?"Show all layout issues":"Review all five screens";
 if(sim)return;
 const ids=new Set(problems.filter(r=>r.name===page).flatMap(r=>r.ids||[]));
 for(const el of $("screen").querySelectorAll(".block"))el.classList.toggle("conflict",ids.has(el.dataset.id));
}
$("checkLayout").onclick=()=>{
 if(sim||drag)return;
 const problems=layoutFeedback(),list=$("issueList");
 list.replaceChildren();
 $("checkHelp").textContent=problems.length?"Choose a row to find the affected control. Restore geometry resets positions, sizes and corners on the current screen and removes extra controls. Colours and menu orders stay in place. Undo reverses it.":"All five layouts pass. Check other languages in Simulate before submitting.";
 for(const name of Object.keys(pages)){
  const found=problems.filter(p=>p.name===name);
  if(!found.length)node("span",list,name+" · Layout OK","passed");
  for(const entry of found){
   const b=node("button",list,name+" · "+entry.text);
   b.onclick=()=>{
    $("problems").close();go(name);
    const i=items().findIndex(a=>entry.ids.includes(a.id));
    if(i>=0){single(i);render()}
    document.querySelector("aside:last-of-type").scrollTop=0
   }
  }
 }
 for(const issue of problems.filter(p=>!p.name)){
  const b=node("button",list,issue.text);
  b.onclick=()=>{$("problems").close();$(issue.text.includes("name")?"name":"bg").focus()}
 }
 $("resetPage").textContent="Restore "+page+" geometry";
 $("problems").showModal()
};
$("checkClose").onclick=()=>$("problems").close();
$("resetPage").onclick=()=>{
 const next=pages[page].map(id=>{
  const original=items().find(a=>a.id===id),base=layer(id);
  if(original)for(const k of ["fill","ink","size","opacity","caption","headingUnits","order","labsOrder","pluginOrder"])
   if(Object.hasOwn(original,k))base[k]=original[k];
  return base
 });
 $("problems").close();
 if(JSON.stringify(next)===JSON.stringify(items()))return;
 remember();doc.pages[page]=next;go(page)
};
// Preview alternate versions using the same renderers and sample values. No device I/O.
function proofView(project,name,parent,ready=false,previewTick=53){
 const surface=node("div",parent,null,"proof");
 surface.inert=true;
 const state={doc,page,sim,tool,tick,detailIndex,fileSection,settingsDepth,scenario:$("scenario").value};
 try{
  doc=project;page=name;sim=true;tool=0;tick=previewTick;detailIndex=fileSection=null;settingsDepth=0;
  $("scenario").value=name==="Print"&&!ready?"Printing":"Ready";
  draw(surface,true)
 }finally{
  ({doc,page,sim,tool,tick,detailIndex,fileSection,settingsDepth}=state);
  $("scenario").value=state.scenario
 }
 return surface
}
const looks=[
 ["Graphite","#242e35","#35424c","#40505a","#ffab4a"],
 ["Ocean","#0c1f29","#193545","#214958","#5ce3d6"],
 ["Moss","#121e1a","#22362e","#314c3b","#b1e673"],
 ["Canyon","#231a1b","#3a2828","#513431","#ff9973"],
 ["Iris","#191727","#2e2942","#413856","#c6afff"],
 ["Slate","#10161f","#232f3f","#35435a","#7ac2ff"],
 ["Berry","#241521","#392437","#4a3041","#ff91bc"],
 ["Mono","#101113","#25282c","#393b3e","#ebeff4"]
];
function paintLook(project,look,only){
 const [,bg,fill,pop,tint]=look,next=structuredClone(project);
 if(!only){next.bg=bg;next.accent=tint}
 for(const [key,rows] of Object.entries(next.pages)){
  if(only&&only!==key)continue;
  for(const a of rows){
   a.fill=a.id.startsWith("nav")?bg:["temperature","progress","sources","homeXYZ","settings"].includes(a.id)?pop:fill;
   a.ink="#ffffff";a.opacity=100
  }
 }
 return next
}
let pin=null;
const bench=$("workbench");
$("benchClose").onclick=()=>bench.close();
bench.onclose=()=>$("benchBody").replaceChildren();
function benchScreen(parent,onchange){
 const select=node("select",parent);
 select.id="benchScreen";select.setAttribute("aria-label","Preview screen");
 for(const name of Object.keys(pages))node("option",select,name);
 select.value=page;select.onchange=onchange;
 return select
}
function workbench(title){
 $("benchTitle").textContent=title;
 const body=$("benchBody");body.replaceChildren();
 const view=node("div",body,null,"proofColumn");
 const pane=node("div",body,null,"proofPanel");
 const bar=node("div",view,null,"proofBar");
 const frame=node("div",view,null,"proofFrame");
 return {view,pane,bar,frame}
}
const exampleButton=node("button",$("homeLayouts"),"Explore Signal…");
exampleButton.id="signalExample";
$("homeLayouts").prepend(exampleButton);
exampleButton.onclick=()=>{
 if(sim||drag)return;
 const prior=json();
 let project=check(FluidThemes.signalExample());
 const {view,pane,bar,frame}=workbench("Signal · editable example");
 const layout=node("select",pane);
 layout.setAttribute("aria-label","Signal layout");
 node("option",layout,"Signal · live readings").value="standard";
 node("option",layout,"Signal Focus · larger controls").value="focus";
 const screen=node("select",bar);
 screen.setAttribute("aria-label","Signal screen");
 for(const [key,title] of [["Home","Home"],["Ready","Print · ready"],["Print","Print · active"],["Files","Files"],["Settings","Settings"],["Motion","Move"]])
  node("option",screen,title).value=key;
 const numbering=node("select",bar);
 numbering.setAttribute("aria-label","Signal tool numbering");
 for(const [value,title] of ["T0 – T3","T1 – T4"].entries())node("option",numbering,title).value=value;
 numbering.value=numberBase;
 numbering.onchange=()=>screen.onchange();
 const desc=node("p",view);
 const hints={
  Home:"The three live fields sit below the shortened cards. Other has its own button beside the bed.",
  Ready:"Four shortcuts sit above the tool temperature grid.",
  Print:"The job card shows progress, elapsed time, the next pause and the current layer.",
  Files:"Rounded tabs and coloured dots identify the file source and tools.",
  Settings:"The coloured tiles open groups of related controls.",
  Motion:"A wide Z control keeps vertical moves separate from X and Y."
 };
 screen.onchange=()=>{
  const ready=screen.value==="Ready";
  const previous=numberBase,active=simulatedActive,hot=simulatedHot;
  try{
   if(layout.value==="focus"&&screen.value==="Home"){simulatedActive=-1;simulatedHot=false}
   numberBase=Number(numbering.value);
   frame.replaceChildren();proofView(project,ready?"Print":screen.value,frame,ready,0)
  }finally{numberBase=previous;simulatedActive=active;simulatedHot=hot}
  const focus=layout.value==="focus";
  desc.textContent=focus&&screen.value==="Home"?"Larger tool and filament controls replace the live readings. Retract and Extrude stay disabled while parked.":
   focus&&screen.value==="Print"?"The progress ring sits on the right. All six temperature cards use the same dark surface.":hints[screen.value]
 };
 layout.onchange=()=>{
  project=check(layout.value==="focus"?FluidThemes.signalFocus():FluidThemes.signalExample());
  open.textContent="Open "+project.name+" project";
  screen.onchange()
 };
 screen.onchange();
 node("h3",pane,"Try a complete layout");
 node("p",pane,"Change the preview above, then open the project to edit it. Find live fields, tile colours and effects in Artwork & motion → UI.");
 node("small",pane,"Numbering affects this preview session only. Requires renderer 28 or later on the printer. Opening Signal replaces the current design in this editor. Undo restores it.");
 const open=node("button",pane,"Open Signal project","primary");
 open.onclick=()=>{
  if(sim||drag||json()!==prior)return message("Project changed. Open the example again.",true);
  if(JSON.stringify(project)!==prior){mcpBridge.changed();remember(prior);doc=project}
  numberBase=Number(numbering.value);bench.close();go("Home")
 };
 node("button",pane,"Keep my project").onclick=()=>bench.close();
 bench.showModal()
};
$("looks").onclick=()=>{
 if(sim||drag)return;
 const {view,pane,bar,frame}=workbench("Colour studio");
 let chosen=1,next;
 const select=benchScreen(bar,update);
 const scope=node("select",bar);scope.id="lookScope";scope.setAttribute("aria-label","Colour scope");
 node("option",scope,"All five screens");node("option",scope,"This screen only");
 scope.onchange=update;
 const grid=node("div",pane,null,"swatches");
 const desc=node("p",view);
 for(const [i,look] of looks.entries()){
  const b=node("button",grid);
  b.dataset.look=look[0];
  const colors=node("div",b,null,"sampleStrip");
  for(const color of look.slice(1))node("span",colors).style.background=color;
  node("strong",b,look[0]);
  b.onclick=()=>{chosen=i;update()}
 }
 const custom=node("label",pane,"Accent"),accent=node("input",custom);
 accent.type="color";accent.id="lookAccent";
 const note=node("small",pane);
 const overrides=new Map();
 accent.oninput=()=>{overrides.set(chosen,accent.value);update()};
 const keep=node("label",pane,"Keep my text colours"),check=node("input",keep);
 check.type="checkbox";check.id="keepText";check.onchange=update;
 const apply=node("button",pane,"Apply colours","primary");
 apply.id="lookApply";
 apply.onclick=()=>{
  if(json()!==JSON.stringify(next)){remember();doc=next}
  bench.close();render()
 };
 function update(){
  const only=scope.selectedIndex?select.value:null,look=[...looks[chosen]];
  if(overrides.has(chosen))look[4]=overrides.get(chosen);
  next=paintLook(doc,look,only);
  if(check.checked)for(const [k,rows] of Object.entries(next.pages))rows.forEach((v,i)=>v.ink=doc.pages[k][i].ink);
  for(const [i,btn] of [...grid.children].entries())btn.setAttribute("aria-pressed",i===chosen);
  frame.replaceChildren();proofView(next,select.value,frame);
  accent.disabled=!!only;accent.value=next.accent;
  const actual=FluidThemes.accent(next.accent);
  note.textContent=only?"Background and accent stay global.":actual===next.accent.toLowerCase()?actual.toUpperCase():"On printer · "+actual.toUpperCase();
  desc.textContent=(only?"Changes surfaces on "+only+".":"Changes all surfaces, background and accent.")+" Uses solid surfaces"+(check.checked?".":" and printer text defaults.")+" Your layout stays in place. Undo restores the previous colours."
 }
 update();bench.showModal()
};
$("versions").onclick=()=>{
 if(sim||drag)return;
 const {view,pane,bar,frame}=workbench("Compare designs");
 const select=benchScreen(bar,update);
 node("small",bar,"Before  /  Current");
 const split=node("input",view);
 split.type="range";split.min=0;split.max=100;split.value=50;split.id="splitView";
 split.setAttribute("aria-label","Show more of the earlier design");
 node("p",view,"Drag the divider or use the slider to compare the same sample on each design.");
 node("h3",pane,"Before");
 const source=node("select",pane);source.id="compareBase";source.setAttribute("aria-label","Compare with");
 function sources(){
  source.replaceChildren();
  if(pin)node("option",source,"Pinned · "+pin.name).value="pin";
  node("option",source,"Original Graphite").value="original";
  if(undo.length)node("option",source,"Before last edit").value="undo";
 }
 sources();source.onchange=update;
 const summary=node("p",pane);summary.id="difference";
 const savePin=node("button",pane,"Pin current design");savePin.id="pinDesign";
 const restorePin=node("button",pane,"Restore pinned design");restorePin.id="restorePin";
 node("small",pane,"One pin per tab. Pinning replaces it. Restore brings back all five screens in one undoable step. Save a project file before closing Studio.");
 savePin.onclick=()=>{
  pin=structuredClone(doc);sources();update();
  $("difference").textContent="Pinned. Make a change, then open Compare again."
 };
 restorePin.onclick=()=>{
  if(!pin)return;
  remember();doc=structuredClone(pin);bench.close();go(select.value)
 };
 function changeSplit(){frame.style.setProperty("--split",split.value+"%")}
 split.oninput=changeSplit;
 function position(e){
  const box=frame.getBoundingClientRect();
  split.value=clamp(Math.round((e.clientX-box.left)*100/box.width),0,100);changeSplit()
 }
 frame.classList.add("scrub");
 frame.onpointerdown=e=>{if(e.button===0){frame.setPointerCapture(e.pointerId);position(e)}};
 frame.onpointermove=e=>{if(frame.hasPointerCapture(e.pointerId))position(e)};
 function update(){
  const prior=source.value==="pin"?pin:source.value==="undo"?JSON.parse(undo.at(-1)):fresh();
  frame.replaceChildren();proofView(doc,select.value,frame);proofView(prior,select.value,frame).classList.add("earlier");changeSplit();
  restorePin.disabled=!pin||JSON.stringify(pin)===json();
  const a=prior.pages[select.value],b=doc.pages[select.value];
  const ids=new Set([...a,...b].map(r=>r.id));
  const changed=[...ids].filter(id=>JSON.stringify(a.find(r=>r.id===id))!==JSON.stringify(b.find(r=>r.id===id)));
  summary.textContent=(changed.length?changed.length+" changed on "+select.value+" · "+changed.slice(0,5).map(componentName).join(", ")+(changed.length>5?"…":""):"No component changes on "+select.value+".")+
   (prior.bg!==doc.bg||prior.accent!==doc.accent?" Global colours changed.":"")
 }
 update();bench.showModal()
};
let designView=null;
for(let k of ["edit","play"])$(k).onclick=()=>{
 if(drag)return;
 if(k==="play"&&!sim)designView={page,index,selection:[...selected],multi:$("multi").checked};
 if(k==="edit"&&sim){
  axes={...demoAxes};selectedStep="step1";
  page=designView.page;index=designView.index;
  selected.clear();for(const id of designView.selection)selected.add(id);
  $("multi").checked=designView.multi;designView=null
 }
 resetSettingsPreview();sim=k==="play";
 $("edit").className=sim?"":"active";$("play").className=sim?"active":"";render()};
$("toolFixture").onchange=()=>setToolFixture($("toolFixture").value);
$("lang").onchange=()=>{draw();if(page==="Settings"&&!sim)inspector()};$("scenario").onchange=()=>{tick=0;$("play").click()};
setInterval(()=>{if(sim&&page!=="Files"&&page!=="Settings"&&!document.hidden&&[1,2].includes($("scenario").selectedIndex)){tick++;draw()}},1000);
$("zoom").onclick=()=>{zoom=1;fit()};
$("plus").onclick=()=>{zoom=Math.min(2,zoom+.1);fit()};$("minus").onclick=()=>{zoom=Math.max(.5,zoom-.1);fit()};
window.onresize=fit;window.onkeydown=e=>{if(document.querySelector("dialog[open]")||drag||sim||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.target.isContentEditable)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();save(false);return}
 if(e.key==="Escape"){single(index);$("multi").checked=false;render();return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();$(e.shiftKey?"redo":"undo").click();return}
 if(!cur()||e.ctrlKey||e.metaKey||e.altKey)return;
 const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
 if(dir){
  if(e.shiftKey){
   if(selected.size!==1||["files","settings"].includes(cur().id))return;
   e.preventDefault();
   const a=cur(),key=dir[0]?"w":"h",limit=dir[0]?480-a.x:320-a.y;
   const next=clamp(a[key]+(dir[0]||dir[1]),16,limit);
   if(next===a[key]||limit<16)return;
   remember();a[key]=next;render();return;
  }
  e.preventDefault();
  let a=selection(),x=clamp(a.x+dir[0],0,480-a.w),y=clamp(a.y+dir[1],0,320-a.h);if(x===a.x&&y===a.y)return;remember();moveBlock(a,"x",x);moveBlock(a,"y",y);render()}};

// Studio artwork. Assets stay in local memory until the author saves a project.
const Art=FluidThemes.art;
function artCanvas(w,h){
 const canvas=document.createElement("canvas");
 canvas.width=w;canvas.height=h;return canvas
}
function artImage(l,frame=0){
 const canvas=artCanvas(l.w,l.h);
 canvas.getContext("2d").putImageData(new ImageData(Art.raster(l,frame),l.w,l.h),0,0);
 return canvas
}
function asB64(bytes){
 let s="";
 for(let n=0;n<bytes.length;n+=16384)s+=String.fromCharCode(...bytes.subarray(n,n+16384));
 return btoa(s)
}
function artPack(imgs,w,h,fill=false){
 if(!imgs.length||imgs.length>24||4*w*h*imgs.length>2096000)throw Error("Too many pixels. Reduce the size or frame count.");
 const result=new Uint8Array(4*w*h*imgs.length),c=artCanvas(w,h),ctx=c.getContext("2d",{willReadFrequently:true});
 imgs.forEach((img,i)=>{
  const dw=img.displayWidth||img.naturalWidth||img.width,dh=img.displayHeight||img.naturalHeight||img.height;
  if(!dw||!dh||dw*dh>16777216)throw Error("Choose an image up to 16 megapixels");
  let s=(fill?Math.max:Math.min)(w/dw,h/dh);
  ctx.clearRect(0,0,w,h);ctx.drawImage(img,(w-dw*s)/2,(h-dh*s)/2,dw*s,dh*s);
  result.set(ctx.getImageData(0,0,w,h).data,i*4*w*h)
 });
 return asB64(result)
}
function artSVG(source,ink="#000000"){
 if(source.length>524288||/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(source))throw Error("Use a simple SVG up to 512 KiB");
 const root=new DOMParser().parseFromString(source,"image/svg+xml").documentElement;
 const all=[root,...root.querySelectorAll("*")];
 if(root.localName!=="svg"||all.length>1500)throw Error("Use a simple SVG with fewer than 1,500 elements");
 if(/^\s*display\s*:\s*block\s*;?\s*$/i.test(root.getAttribute("style")||""))root.removeAttribute("style");
 for(const el of all){
  if(el.namespaceURI!=="http://www.w3.org/2000/svg"||!/^(svg|g|circle|path|rect|line|polygon|polyline|ellipse|title|desc|defs|linearGradient|radialGradient|stop)$/.test(el.localName))
   throw Error("Convert SVG text, styles and references to simple paths first");
  for(const a of [...el.attributes]){
   if(["stroke","fill","stop-color"].includes(a.name)&&/^currentColor$/i.test(a.value.trim()))a.value=ink;
   if(!/^(xmlns|id|viewBox|preserveAspectRatio|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|d|points|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-miterlimit|stroke-dasharray|fill-rule|clip-rule|opacity|fill-opacity|stroke-opacity|transform|gradientUnits|gradientTransform|offset|stop-color|stop-opacity)$/.test(a.name)||
      /[\\@]|javascript|data:|\/\*|[;<>]/i.test(a.value)||(/url/i.test(a.value)&&!/^url\(#[\w-]+\)$/.test(a.value))||(a.name!=="xmlns"&&/:|\/\//.test(a.value)))
    throw Error("SVG contains unsupported attributes. Export a plain SVG or PNG.")
  }
 }
 if(!root.hasAttribute("viewBox")){
  const w=parseFloat(root.getAttribute("width")),h=parseFloat(root.getAttribute("height"));
  if(!(w>0&&h>0))throw Error("SVG needs a viewBox or dimensions");
  root.setAttribute("viewBox","0 0 "+w+" "+h)
 }
 let [,,w,h]=root.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
 const coords=root.getAttribute("viewBox").trim().split(/[\s,]+/);
 if(coords.length!==4||!coords.every(n=>Number.isFinite(Number(n)))||!Number.isFinite(w+h)||w<=0||h<=0)throw Error("Invalid SVG viewBox");
 root.setAttribute("width",String(Math.max(1,Math.round(960*w/Math.max(w,h)))));
 root.setAttribute("height",String(Math.max(1,Math.round(960*h/Math.max(w,h)))));
 return "data:image/svg+xml;base64,"+asB64(new TextEncoder().encode(new XMLSerializer().serializeToString(root)))
}
async function artRead(files,w,h,fill=false,ink){
 const scaleImage=fill?Math.max:Math.min;
 files=[...files].sort((a,b)=>a.name.localeCompare(b.name,"en",{numeric:true}));
 if(!files.length||files.length>24||files.reduce((s,f)=>s+f.size,0)>12582912)throw Error("Select up to 24 frames, 12 MiB in total");
 if(files.length*w*h*4>2096000)throw Error("Reduce frame size before importing");
 const imgs=[];
 let duration=0;
 try{
  for(const file of files){
   if(/\.svg$/i.test(file.name)){
    const img=new Image();img.src=artSVG(await file.text(),ink);await img.decode();imgs.push(img);continue
   }
   if(!/\.(png|jpe?g|gif|webp)$/i.test(file.name))throw Error("Choose a PNG, JPEG, SVG, WebP or GIF");
   const raw=new Uint8Array(await file.arrayBuffer());
   const magic=String.fromCharCode(...raw.slice(0,16));
   const format=magic.startsWith("\x89PNG")?"png":magic.startsWith("\xff\xd8")?"jpeg":magic.startsWith("GIF8")?"gif":magic.startsWith("RIFF")&&magic.slice(8,12)==="WEBP"?"webp":"";
   if(!format)throw Error("The file is not a supported image");
   if(files.length===1&&("ImageDecoder" in window)&&await ImageDecoder.isTypeSupported("image/"+format)){
    const decoder=new ImageDecoder({data:raw,type:"image/"+format,preferAnimation:true});
    try{
     await decoder.tracks.ready;
     const count=decoder.tracks.selectedTrack.frameCount;
     if(count>24||!count||count*w*h*4>2096000)throw Error("Animation exceeds the frame budget. Reduce its size or use up to 24 individual frames.");
     for(let i=0;i<count;i++){
      const {image}=await decoder.decode({frameIndex:i});
      try{
       if(image.displayWidth*image.displayHeight>16777216)throw Error("Frame too large");
       const frame=artCanvas(w,h),s=scaleImage(w/image.displayWidth,h/image.displayHeight);
       frame.getContext("2d").drawImage(image,(w-image.displayWidth*s)/2,(h-image.displayHeight*s)/2,image.displayWidth*s,image.displayHeight*s);
       imgs.push(frame);duration+=Math.round((image.duration||100000)/1000)
      }finally{image.close()}
     }
    }finally{decoder.close()}
   }else{
    if(files.length===1&&(format==="gif"||format==="webp"&&new TextDecoder().decode(raw.slice(0,256)).includes("ANIM")))throw Error("For animation use a PNG frame sequence or a browser with ImageDecoder");
    const img=await createImageBitmap(new Blob([raw],{type:"image/"+format}));
    if(img.width*img.height>16777216){img.close();throw Error("Image too large")}
    const frame=artCanvas(w,h),s=scaleImage(w/img.width,h/img.height);
    frame.getContext("2d").drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);
    imgs.push(frame);img.close()
   }
  }
  return {shape:"pixels",frames:imgs.length,rgba:artPack(imgs,w,h,fill),driver:imgs.length>1?"loop":"still",duration:imgs.length>1?clamp(duration||imgs.length*120,100,30000):1400}
 }finally{imgs.length=0}
}
function artTime(l,ms,sample,stateName){
 if(l.driver==="still")return 0;
 if(l.driver==="loop")return Math.floor((ms%l.duration)/l.duration*1000);
 if(l.driver==="bed"||l.driver==="nozzle"){
  const bed=l.driver==="bed",value=Number.parseInt(info({id:bed?"bed":"temperature"})[1],10);
  return Number.isFinite(value)?Math.floor(value*1000/(bed?120:320)):0
 }
 if(l.driver==="progress")return simPercent(stateName)*10;
 if(l.driver==="paused"&&stateName==="Runout")return 1000;
 return ({printing:"Printing",heating:"Heating",paused:"Paused",idle:"Ready",complete:"Completed"})[l.driver]===stateName?1000:0
}
// Two original digit alphabets. Other characters continue using printer typography.
function instrumentDigits(matrix,targets,q=1){
 const grid=["0e11131519110e","040c040404040e","0e11010204081f","1e01010e01011e","02060a121f0202",
             "1f10101e01011e","0610101e11110e","1f010204080808","0e11110e11110e","0e11110f01010c"];
 const bars=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abcdfg"];
 const c=artCanvas(32*q,36*q),ctx=c.getContext("2d",{willReadFrequently:true});
 ctx.scale(q,q);
 const cell=1152*q*q,data=new Uint8Array(10*cell);ctx.fillStyle="white";
 for(let i=0;i<10;i++){
  ctx.clearRect(0,0,32,36);
  if(matrix){
   for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(parseInt(grid[i].slice(2*y,2*y+2),16)&(16>>x)){
    ctx.beginPath();ctx.roundRect(2+x*4,4+y*4,3.55,3.55,.6);ctx.fill()
   }
  }else{
   const draw=(x,y,n,angle)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(1.7,-1.8);ctx.lineTo(n-1.7,-1.8);ctx.lineTo(n,0);
    ctx.lineTo(n-1.7,1.8);ctx.lineTo(1.7,1.8);ctx.closePath();ctx.fill();ctx.restore()
   };
   for(const k of bars[i]){
    if("agd".includes(k))draw(3.2,5+12*"agd".indexOf(k),15.6,0);
    else draw("bc".includes(k)?19:3,"fb".includes(k)?5.6:17.6,10.8,Math.PI/2)
   }
  }
  const bytes=ctx.getImageData(0,0,32*q,36*q).data;
  for(let j=0;j<cell;j++)data[i*cell+j]=bytes[j*4+3]
 }
 return {...(q===2?{hd:true}:{}),name:matrix?"Dot matrix":"Seven segment",targets,chars:"0123456789",widths:Array(10).fill(q*(matrix?24:22)),alpha:asB64(data)}
}
// Render a tightly bounded alphabet here. The printer receives alpha masks only.
function liveAtlas(family,name,targets,alphabet,q=1,exact=false){
 const chosen=Array.from(new Set((exact?"0123456789":"0123456789%:-./°")+alphabet)).sort().join("");
 if(chosen.length>192||!/^[\u0021-\u007e\u00b0\u00c0-\u024f\u0370-\u052f\u05d0-\u05ea\u0621-\u063a\u0641-\u064a\u0660-\u0669\u0e01-\u0e2e\u0e50-\u0e59\u1e00-\u1eff\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff\uac00-\ud7a3]+$/.test(chosen))
  throw Error("Choose up to 192 letters, digits and punctuation. Other scripts keep the system font.");
 const c=artCanvas(32*q,36*q),ctx=c.getContext("2d",{willReadFrequently:true});
 ctx.scale(q,q);const cell=q*q*1152,widths=[],out=new Uint8Array(chosen.length*cell);
 ctx.font="29px "+family;ctx.textBaseline="alphabetic";ctx.fillStyle="#fff";
 for(let i=0;i<chosen.length;i++){
  const char=chosen[i],m=ctx.measureText(char),left=Math.ceil(m.actualBoundingBoxLeft);
  const w=Math.min(32,Math.max(1,2+Math.ceil(m.actualBoundingBoxRight)+left));
  const scale=Math.min(1,30/Math.max(1,m.actualBoundingBoxRight+left),27/Math.max(1,m.actualBoundingBoxAscent),7/Math.max(1,m.actualBoundingBoxDescent));
  ctx.clearRect(0,0,32,36);ctx.save();ctx.translate(1,28);ctx.scale(scale,scale);ctx.fillText(char,left,0);ctx.restore();
  widths.push(q*Math.min(w,2+Math.ceil(scale*(m.actualBoundingBoxRight+left))));
  const bytes=ctx.getImageData(0,0,32*q,36*q).data;
  for(let j=0;j<cell;j++)out[i*cell+j]=bytes[4*j+3]
 }
 return {...(q===2?{hd:true}:{}),name:name.slice(0,48),targets,chars:chosen,widths,alpha:asB64(out)}
}
const liveMasks=new WeakMap();
function typeProof(f,word,px,colour,cap=460){
 let masks=liveMasks.get(f);
 if(!masks){
  masks=new Map();
  const raw=atob(f.alpha);
  for(let i=0;i<f.chars.length;i++){
   const q=f.hd?2:1,cell=1152*q*q,pic=artCanvas(32*q,36*q),ctx=pic.getContext("2d"),im=ctx.createImageData(pic.width,pic.height);
   for(let j=0;j<cell;j++)im.data[j*4+3]=raw.charCodeAt(cell*i+j);
   ctx.putImageData(im,0,0);masks.set(f.chars[i],[pic,f.widths[i]])
  }
  liveMasks.set(f,masks)
 }
 const c=artCanvas(1,px),ctx=c.getContext("2d");
 ctx.font=Math.round(.8*px)+"px sans-serif";
 const runs=Array.from(word,char=>[char,Math.max(1,Math.round(ctx.measureText(char).width))]);
 c.width=Math.max(1,Math.min(cap,runs.reduce((n,[,w])=>n+w,0)));
 ctx.font=Math.round(.8*px)+"px sans-serif";
 let x=0;
 for(const [ch,w] of runs){
  const glyph=masks.get(ch);
  if(glyph){
   const drawn=Math.min(w,Math.ceil(glyph[1]*px/glyph[0].height));
   ctx.drawImage(glyph[0],0,0,glyph[1],glyph[0].height,x+Math.floor((w-drawn)/2),0,drawn,px)
  }else ctx.fillText(ch,x,Math.round(px*28/36));
  x+=w
 }
 ctx.globalCompositeOperation="source-in";ctx.fillStyle=colour;ctx.fillRect(0,0,c.width,c.height);
 c.setAttribute("aria-label",word);c.className="liveGlyphs";return c
}
function liveProof(target,font,roles=font?.targets){
 if(!font)return;
 const groups=[
  [16,".cardHeading"],[32,".feedPart,.dockCaption,.sectionTile span,.printFace,[data-setting] span"],
  [4,"[data-view]>div>div:nth-child(2)>div:first-child,[data-id=filename] em"],
  [8,"[data-id=settings] > div:first-child:not(.sectionTile)"],
  [64,".toolNumber,.cardValue,.block[data-id=filament] > div:not(.cardHeading),[data-view]>div>div:nth-child(2)>div:not(:first-child)"],
  [1,'.toolDegrees,[data-id="temperature"] .liveHeat,[data-id="temperatures"] > span'],
  [2,'[data-id="progress"] strong,[data-id="progress"] > span:nth-of-type(2),[data-id="progress"] div > span']
 ];
 for(const [mask,selector] of groups)if(roles&mask)for(const el of target.querySelectorAll(selector)){
  if(el.childElementCount||!el.textContent)continue;
  const css=getComputedStyle(el),h=Math.min(64,Math.max(10,Math.round(parseFloat(css.fontSize)*1.19)));
  el.replaceChildren(typeProof(font,el.textContent,h,css.color,el.clientWidth||480))
 }
}
// Representative panel with the same offsets and anchors as the device.
function panelProof(el,scene,art,variant,base=numberBase,accent=doc.accent,projectDoc=doc,plate=true){
 const r=art.views?.[scene]??Art.viewStyle(scene);
 const layer=node("div",el,null,"panelProof");
 const x0=scene==="Dialogs"?0:56;
 function rect(x,y,w,h,body,fill,radius=0,ink="#f2f6f9",px=16,align="left",stroke=""){
  const item=node("div",layer,body,"samplePart");
  Object.assign(item.style,{left:(x0+x)+"px",top:y+"px",width:w+"px",height:h+"px",background:fill||"transparent",
   borderRadius:radius+"px",color:ink,fontSize:px+"px",justifyContent:align==="center"?"center":"flex-start",paddingLeft:align==="center"?"0":"10px"});
  if(stroke)item.style.boxShadow="inset 0 0 0 1px "+stroke;
  return item
 }
 const muted="#b2c4cd",on=r.edge,pale=r.surface;
 if(x0)rect(-56,0,56,320,"","",0);
 if(["Labs","Plugins","Panels"].includes(scene)){
  const title=variant?.title??{Labs:"FluidU1 Labs",Plugins:"Plugins",Panels:"Printer settings"}[scene];
  const cap=rect(r.flip?58+r.x:18+r.x,9+r.y,330-r.x,32,title,null,0,"#fff",21);
  const face=[art.font,...(art.faces||[])].find(f=>f?.targets&8);
  if(face)cap.replaceChildren(typeProof(face,title,26,"#ffffff"));
  const at=title.lastIndexOf(" ");
  if([3,5].includes(art.design?.heading)&&at>0&&at<title.length-1){
   const first=title.slice(0,at),last=title.slice(at+1);
   const run=(s,c)=>face?typeProof(face,s,26,c):document.createTextNode(s);
   const tail=document.createElement("span");
   tail.className="titleAccent";tail.append(run(last,accent));tail.setAttribute("aria-label"," "+last);
   Object.assign(tail.style,{display:"inline-block",width:"max-content",flex:"none",color:accent,transform:"skewX(-11deg)",marginLeft:"6px"});
   const old=[...cap.childNodes];cap.replaceChildren(run(first,"#ffffff"),tail);
   if(cap.scrollWidth>cap.clientWidth+1||tail.offsetWidth>142)cap.replaceChildren(...old)
  }
  rect(r.flip?4+r.x:370,2,44,44,"×",pale,r.radius,"white",24,"center",on);
  if(scene==="Labs"&&art.design?.settings===4){
   const grid=node("div",layer,null,"labProof");
   Object.assign(grid.style,{position:"absolute",left:"65px",top:"55px",display:"grid",gridTemplateColumns:"repeat(3,130px)",gap:"7px",textAlign:"left"});
   const settings=projectDoc.pages.Settings.find(a=>a.id==="settings");
   const names=labsLabels();
   labsOrder(settings).filter(id=>!hiddenPreview.has(id)).slice(0,12).forEach(id=>{
    const tile=node("div",grid,names[id]);tile.dataset.previewRole=id;
    Object.assign(tile.style,{boxSizing:"border-box",fontSize:"16px",lineHeight:"24px"});
    labsButton(tile,id,art.design)
   });
   return
  }
  const names=variant?.rows??{Labs:["Plugins","Printer options","Notifications","Audio","Bed mesh"],Plugins:["PrismFlow","BMCU-Klipper","Spoolman","RFID","Snapphonic"],Panels:["Appearance","Language","Display","Brightness","Sleep timer"]}[scene];
  names.forEach((s,i)=>{
   rect(10,53+i*53,404,48,"   "+s,pale,6,"white",17);
   rect(365,55+i*53,44,44,"›",null,0,muted,26,"center")
  });
 }else if(scene==="Details"){
  const {x:t,y,materials}=detailGeometry(r);
  const cap=rect(8,3,308,42,"Gear housing.3mf",null,0,"#fff",20);
  const fileFace=[art.font,...(art.faces||[])].find(f=>f?.targets&4);
  if(fileFace)cap.replaceChildren(typeProof(fileFace,"Gear housing.3mf",25,"#fff"));
  rect(373,3,42,42,"×","#36434b",10,"white",22,"center");
  rect(8,46,275,23,"3 filaments",null,0,muted);
  rect(t,y,128,128,"3D",pale,r.radius,muted,26,"center",on);
  rect(t,y+135,128,42,"Layers",pale,r.radius,"white",17,"center",on);
  if(art.design?.files===4)materialCards(layer,x0+materials,83,[[0,"PLA","12.40 g"],[1,"PLA","3.20 g"],[2,"PLA","2.80 g"]],base,plate?125:177);
  else [toolTag(0,base)+"    PLA   12.4 g",toolTag(1,base)+"    PLA     3.2 g",toolTag(2,base)+"    PLA     2.8 g"].forEach((v,i)=>rect(materials,83+(plate?43:55)*i,247,plate?39:50,v,"#29363e",4));
  if(plate)rect(materials,213,247,42,"Textured PEI · 55 °C","#34434d",9,"white",16,"center").classList.add("detailPlate");
  rect(12,274,194,44,"Add to queue","#34434b",9,"white",16,"center");
  rect(216,274,196,44,"Next",accent,9,sourceTabInk(accent),18,"center")
 }else if(scene==="Dialogs"){
  const x=40+r.x,y=56+r.y;
  rect(x,y,400,208,"",pale,r.radius,"white",18,"left",on);
  rect(x+10,y+16,360,32,"Export recording?",null,0,"white",20);
  rect(x+10,y+56,368,32,"Copy this recording to USB?",null,0,muted);
  for(const [i,t] of ["Cancel","Export"].entries())rect(x+18+i*188,y+146,176,46,t,i?"#ffab62":"#40505a",9,i?"#131a1f":"white",17,"center")
 }else if(scene==="Keyboard"){
  rect(10,18,402,32,"Rename file",null,0,"white",21);
  rect(14,62,392,44,"Gear housing.3mf","#36434c",6);
  ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].forEach((row,i)=>{
   const w=Math.floor((414+r.x)/10);
   [...row].forEach((ch,j)=>{
    const hit=i===1&&j===3;
    rect(5+Math.round((10-row.length)*w/2)+j*w,124+i*46,w-r.x,46-r.y,ch,hit?on:pale,r.radius,hit?Art.readable("#ffffff",on):"#fff",16,"center")
   })
  });
  rect(82,262,248,44-r.y,"Space",pale,r.radius,"white",15,"center")
 }else{
  rect(8,6,380,36,"Device assistant",null,0,"white",20);
  rect(r.flip?176:12,49,221,26,"Diagnostics",null,0,muted);
  rect(r.flip?14:255,48,159,38,"Klipper log","#38454d",8,"white",16,"center");
  rect(22+r.x,89+r.y,378,64,"   No diagnostic events",pale,r.radius,"white",17,"left",on);
  rect(12,180,386,36,"Notifications appear here.",null,0,muted)
 }
}
const {slotClear,placeControl,metricSpace}=Art;
function tileInk(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
 return r*299+g*587+b*114>143000?"#111113":"#ffffff"
}
const artEvents=new WeakMap();
function sourceTabInk(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(pair=>{
  const c=parseInt(pair,16)/255;
  return Math.round(65535*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4))
 });
 return Math.round(.2126*r+.7152*g+.0722*b)>=11918?"#101418":"#eff4f6"
}
function reactsToEvent(l,source){
 return l.driver===source.driver&&(source.driver!=="tap"||l.kind==="decor"||
  (source.kind!=="decor"&&l.role===source.role))
}
function artApply(target,design,scene,options={}){
 const previous=artEvents.get(target);
 const now=performance.now();
 const same=previous?.scene===scene&&previous?.art===design.art;
 const events=same?previous:{scene,art:design.art,start:now,times:new Map(),values:new Map()};
 artEvents.set(target,events);
 const art=design.art;if(!art)return ()=>{};
 const list=art.layers.filter(l=>l.scene===scene||l.scene==="All"&&["Home","Print","Motion","Files","Settings","Details"].includes(scene));
 const controls=Array.from(target.querySelectorAll(":scope > .block"));
 const roleMap=new Map(controls.map(el=>[el.dataset.id,el]));
 for(const part of design.pages[scene]||[]){
  const el=roleMap.get(part.id);
  if(!el||part.id==="actions")continue;
  el.classList.add("artSurface");
  const selected=part.id==="head"+tool||part.id===selectedStep;
  if(!selected&&part.id!=="feed"){
   el.style.background=part.fill+Math.round(part.opacity*2.55).toString(16).padStart(2,"0");
   if(part.id!=="nav"+Object.keys(pages).indexOf(scene))el.style.color=Art.readable(part.ink,FluidThemes.mix(part.fill,design.bg,part.opacity))
  }
 }
 const opt=art.design||{};
 if(scene==="Home"&&opt.shortcut){
  const home=design.pages.Home,src=home.find(r=>r.id===["nozzle","temperature","filament"][opt.shortcut-3]);
  const bed=roleMap.get("bed"),requested=opt.other??(src?[src.x,src.y+src.h+1,src.w,36]:null);
  const slot=options.editSlot&&opt.other?requested:placeControl(home,requested);
  const detached=!!slot;
  const [x,y,w,h]=slot||[0,0,0,36];
  if(bed){
   const b=node("div",detached?target:bed,opt.shortcut===2?"•••":["••• Other","••• Inne","••• Mehr"][$("lang").selectedIndex]);
   Object.assign(b.style,{position:"absolute",left:detached?x+"px":opt.shortcut===1?"5px":"auto",right:!detached&&opt.shortcut!==1?"5px":"auto",top:detached?y+"px":"3px",width:detached?w+"px":opt.shortcut===2?"46px":"102px",height:(detached?h:36)+"px",lineHeight:(detached?h:36)+"px",borderRadius:"10px",textAlign:"center",fontSize:"16px",color:"white",background:detached&&src?src.fill:"#303d45",pointerEvents:"none"});
   if(opt.paint)Object.assign(b.style,{background:opt.paint[0],color:opt.paint[1],borderRadius:"999px"});
   b.classList.add("otherShortcut");
   if(options.editSlot&&opt.other)Object.assign(b.style,{outline:"2px dashed "+(slotClear(home,requested)?"#67efba":"#ff735c"),zIndex:8});
   if(!detached)bed.style[opt.shortcut===1?"paddingLeft":"paddingRight"]=opt.shortcut===2?"50px":"108px"
  }
 }
 const surfaceInk=bg=>{
  const [r,g,b]=bg.slice(1).match(/../g).map(x=>parseInt(x,16));
  return 299*r+587*g+114*b>143000?"#111113":"#ffffff"
 };
 const showReady=scene==="Print"&&opt.readyTiles&&(options.ready??($("scenario").value==="Ready"));
 const marker=roleMap.get("nav"+Object.keys(pages).indexOf(scene));
 for(const [id,el] of roleMap){
  const q=s=>el.querySelector(s),heading=q(".cardHeading"),status=id==="filament"?el.children[3]:null;
  const shade=opt[id+"Heading"]||(opt.heading>=4?0:opt.heading);
  if(heading&&opt.heading>=4)heading.textContent=heading.textContent.toUpperCase();
  if(heading&&shade)heading.style.color=[null,design.accent,"#b3c3ce","#ffffff"][shade];
  if(q(".liveHeat"))q(".liveHeat").style.fontSize=opt.value===1?"22px":Math.min(opt.value===2?48:44,Math.round((parseInt(el.style.height)-53)*.8))+"px";
  if(status&&opt.chip)Object.assign(status.style,{background:"#193b38",color:"#d4fff1",borderRadius:opt.chip===1?"12px":"0",textAlign:"center"});
  if(status&&opt.chip===3){
   const empty=sim&&$("scenario").value==="Runout";
   const colors=opt.sticker;
   Object.assign(status.style,{background:colors?.[empty?3:0]??(empty?"#d7dfe4":"#d4ff33"),color:colors?.[empty?4:1]??"#111113",borderRadius:"4px",
    boxShadow:colors?"inset 0 0 0 1px "+colors[2]:"none"});
   if(parseInt(el.style.height)>=128&&parseInt(status.style.height)<=24&&!status.nextElementSibling)
    Object.assign(status.style,{rotate:"-3deg",top:(parseFloat(status.style.top)+5)+"px"});
  }
  if(heading){
   const lane=(line,key)=>{
    if(!line)return;
    const inset=opt[id+"Inset"]||0,align=opt[id+key];
    if(align)line.style.textAlign=["","left","center","right"][align];
    if(inset){line.style.left=parseInt(line.style.left)+inset+"px";line.style.width=parseInt(line.style.width)-2*inset+"px"}
   };
   const value=q(".cardValue,.liveHeat"),size=opt[id+"Value"];
   lane(heading,"Align");lane(value,"Align");lane(status||value?.nextElementSibling,"Footer");
   if(opt.heading>=4){
    const width=parseFloat(heading.style.width),sy=(design.pages.Home.find(r=>r.id===id)?.headingUnits||16)/16;
    const c=artCanvas(1,1).getContext("2d");
    c.font=heading.style.fontSize+" sans-serif";
    const sx=Math.min(sy,(width-2)/(1+c.measureText(heading.textContent).width));
    if(sx>=.625){heading.style.width=width/sx+"px";heading.style.transform="scale("+sx+","+sy+")"}
    else heading.textContent=info({id})[0]
   }
   if(opt[id+"Align"]&&!(opt.heading>=4))heading.style.width=parseFloat(heading.style.width)*16/(design.pages.Home.find(r=>r.id===id)?.headingUnits||16)+"px";
   if(value&&size){
    const px=Math.min([0,16,22,44][size],parseInt(value.style.height)*.8,parseInt(value.style.width)/Math.max(1,(id==="temperature"?4:value.textContent.length)*.56));
    value.style.fontSize=Math.max(14,px)+"px";
   }
  }
  if(status&&opt.chip===3&&parseInt(el.style.height)<128&&!(sim&&$("scenario").value==="Runout")){
   const width=parseFloat(status.style.width),x=parseFloat(status.style.left);
   const ctx=artCanvas(1,1).getContext("2d");
   ctx.font=status.style.fontSize+" sans-serif";
   const w=Math.ceil(ctx.measureText(status.textContent).width)+12;
   const scale=width-Math.ceil(w*.75)-2<40?180/256:.75;
   const painted=Math.ceil(w*scale)+2,room=width-painted-4;
   if(w>12&&w<=width*4/3-4){
    const y=parseFloat(status.style.top)+1;
    Object.assign(status.style,{top:(y+Math.floor(painted/40))+"px",width:w+"px",left:(x+1+(room>=32?0:(width-painted)/2))+"px",
     textAlign:"center",lineHeight:"24px",height:"24px",transformOrigin:"left center",rotate:"-3deg",transform:"scale("+scale+")"});
    if(room>=32){
     const sub=node("div",el,"Basic");
     sub.className="sampleSubtype";
     Object.assign(sub.style,{position:"absolute",left:(x+painted+4)+"px",top:y+"px",width:room+"px",height:"24px",lineHeight:"24px",
      overflow:"hidden",whiteSpace:"nowrap",fontSize:"13px",textAlign:"left",pointerEvents:"none"});
    }
   }
  }
  if(id==="nozzle"&&opt.smallUnits){
   const value=q(".cardValue");
   if(value?.textContent.endsWith(" mm")){
    value.textContent=value.textContent.slice(0,-3);
    const unit=node("small",value);
    unit.textContent="mm";unit.className="nozzleUnit";
    Object.assign(unit.style,{fontSize:"0.72em",marginLeft:"4px",fontWeight:400});
   }
  }
  if(q(".targetReading")&&opt.mutedTarget){
   const fill=design.pages.Home.find(r=>r.id===id).fill;
   q(".targetReading").style.color=FluidThemes.mix(surfaceInk(fill),fill,65)
  }
  if(q(".toolNumber")&&opt.nozzleNames){
   const title=q(".toolNumber"),i=Number(id.slice(4)),n=i+(options.numberBase??numberBase);
   const name=["Nozzle","Dysza","Düse"][$("lang").selectedIndex]+" "+n;
   const width=parseFloat(el.style.width),x=width<97?(width-68)/2+32:43,space=width-x-3;
   title.textContent=space>=46?name:"T"+n;
   Object.assign(title.style,{left:x+"px",width:space+"px",textAlign:"left",fontSize:(space>=46?Math.min(15,space/3.8):17)+"px"});
   if(width>=97)q(".toolDegrees").style.left="43px"
  }
  if(q(".toolMark")&&opt.marker===3){
   const selected=id==="head"+tool,m=q(".toolMark"),degrees=q(".toolDegrees");
   Object.assign(m.style,{left:"14px",top:"auto",bottom:"3px",width:"calc(100% - 28px)",height:"3px",boxShadow:"none",background:surfaceInk(design.accent),display:selected?"block":"none"});
   degrees.style.top=Math.min(parseFloat(degrees.style.top),parseFloat(el.style.height)-29)+"px"
  }else if(q(".toolMark")&&opt.marker){
   const m=q(".toolMark"),w=opt.marker===1?38:7;
   m.style.left=parseFloat(m.style.left)+(parseFloat(m.style.width)-w)/2+"px";m.style.width=w+"px"
  }
  if(q(".toolSpool")&&opt.spool===3){
   const fill=["#ff862b","#eeeae2","#202427","#e23838"][Number(id.slice(4))];
   q(".toolSpool").style.background="radial-gradient(circle,#111113 0 19%,"+fill+" 20% 39%,#11111355 40% 49%,"+fill+" 50% 60%,#111113 61%),"+fill
  }else if(q(".toolSpool")&&opt.spool)Object.assign(q(".toolSpool").style,opt.spool===1?{scale:".8"}:{outline:"1px solid "+design.accent});
  if(id==="jobTitle"&&opt.fileAccent&&!showReady){
   const title=el.firstElementChild,match=title?.textContent.match(/^(.+)(\.gcode)$/i);
   if(match){
    title.textContent="";
    Object.assign(title.style,{display:"flex",alignItems:"baseline",minWidth:0,maxWidth:"100%"});
    const stem=node("span",title,match[1]);
    Object.assign(stem.style,{overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"});
    const ext=node("span",title,match[2],"jobSuffix");
    Object.assign(ext.style,{fontStyle:"italic",color:design.accent,flex:"none",paddingRight:"4px"})
   }
  }
  if(showReady&&id==="jobTitle")el.textContent=["Ready","Gotowa","Bereit"][$("lang").selectedIndex];
  if(showReady&&(id==="thumbnail"||id==="progress")){
   el.replaceChildren();
   Object.assign(el.style,{display:"grid",gridTemplateColumns:id==="thumbnail"?"1fr":"repeat(3,minmax(0,1fr))",alignItems:"center",padding:"0",gap:"6px",background:"transparent"});
   const names=[["Files","Bed","Filament","Calibration"],["Pliki","Stół","Filament","Kalibracja urządzenia"],["Dateien","Bett","Filament","Kalibrierung"]][$("lang").selectedIndex];
   const shapes=["M3 6h7l2 2h10v13H3Z","M2 19h20l-3-5H5ZM7 11q3-2 0-5M12 11q3-2 0-5M17 11q3-2 0-5","M4 3h16v3H4ZM4 18h16v3H4ZM6 6v12M18 6v12M6 10l12-3M6 14l12-3M6 18l12-3","M12 4a8 8 0 1 1-.01 0M12 0v7M12 17v7M0 12h7M17 12h7"];
   for(const i of id==="thumbnail"?[0]:[1,2,3]){
    const bg=opt.tiles?.[i]||["#d4ff33","#b77bff","#f45b9a","#7cc4fa"][i];
    const [r,g,b]=bg.slice(1).match(/../g).map(x=>parseInt(x,16));
    const tile=node("div",el,null,"readyTile");
    Object.assign(tile.style,{display:"grid",justifyItems:"center",gridTemplateRows:"47px auto",fontSize:"16px",fontWeight:500,background:bg,color:299*r+587*g+114*b>143000?"#111113":"white",height:"122px",padding:"15px 3px 4px",borderRadius:"14px",boxSizing:"border-box",textAlign:"center",whiteSpace:"normal",lineHeight:"1.2",overflow:"hidden"});
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),path=document.createElementNS(svg.namespaceURI,"path");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("width","30");svg.setAttribute("height","30");path.setAttribute("d",shapes[i]);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.5");svg.append(path);tile.append(svg);
    const title=node("span",tile,names[i]);
    if(i===3)Object.assign(title.style,{width:"130%",transform:"scaleX(.75)"})
   }
  }else if(showReady&&id==="actions"){
   el.replaceChildren();el.textContent=["Print queue","Kolejka wydruków","Druckwarteschlange"][$("lang").selectedIndex];
   Object.assign(el.style,{display:"grid",placeItems:"center",fontSize:"16px"})
  }else if(id==="thumbnail"&&opt.hero&&target.querySelector('[data-id="progress"] strong')){
   const fill=opt.paint?.[2]||"#d4ff33";
   el.style.backgroundColor=fill;
   const badge=el.querySelector("span");
   if(badge)Object.assign(badge.style,{background:"#24333a",color:"#f1f6f8",border:"1px solid "+fill,borderRadius:"7px",padding:"1px 5px",fontSize:"15px"})
  }else if(id==="actions"&&opt.hero){
   for(const face of el.querySelectorAll(".printFace,[data-result]")){
    const kind=face.dataset.control||face.dataset.result;
    if(!["file","again","resume","pause","stop"].includes(kind))continue;
    const bg=kind==="file"?"#202930":kind==="again"?opt.paint?.[2]||"#d4ff33":kind==="stop"?"#50343a":"#f7f7f5";
    Object.assign(face.style,{borderRadius:"999px",background:bg,color:kind==="stop"?"#ffb3af":sourceTabInk(bg),boxShadow:kind==="stop"?"inset 0 0 0 1px #ff9692":"none",padding:"0 16px 0 40px",boxSizing:"border-box",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"});
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),path=document.createElementNS(svg.namespaceURI,"path");
    svg.setAttribute("viewBox","0 0 24 24");
    Object.assign(svg.style,{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",width:"22px",height:"22px",pointerEvents:"none"});
    path.setAttribute("d",kind==="file"?"M5 2H14L19 7V22H5ZM14 2V7H19M8 12H16M8 16H16":kind==="pause"?"M7 4V20M17 4V20":kind==="stop"?"M5 5H19V19H5Z":"M6 3L20 12L6 21Z");
    path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","2");
    svg.append(path);face.prepend(svg)
   }
  }else if(id==="progress"&&opt.hero&&el.querySelector("strong")){
   const percent=el.querySelector("strong").textContent;
   const [status,time,line]=el.children;
   const layer=line.lastElementChild.textContent;
   const fill=opt.paint?.[2]||"#d4ff33";
   let ink=opt.paint?.[3]||"#111113";
   const luma=hex=>hex.slice(1).match(/../g).reduce((s,c,i)=>s+parseInt(c,16)*[299,587,114][i],0);
   if(Math.abs(luma(fill)-luma(ink))<99000)ink=luma(fill)>127500?"#000000":"#ffffff";
   const shift=opt.hero===2?182:0;
   const plate=node("div",el);
   Object.assign(plate.style,{position:"absolute",inset:"30px 0 0",background:fill,color:ink,overflow:"hidden"});
   Object.assign(node("div",plate).style,{position:"absolute",inset:"0 auto 0 "+shift+"px",width:"96px",opacity:.16,
    background:"radial-gradient("+ink+" 1px, transparent 1px) 0 0/7px 7px"});
   const scenario=$("scenario").value,complete=scenario==="Completed",eta=scenario==="Printing";
   const diameter=eta?66:82;
   const ring=node("div",plate,percent,"heroRing");
   Object.assign(ring.style,{position:"absolute",left:(shift+(eta?16:8))+"px",top:eta?"2px":"7px",width:diameter+"px",height:diameter+"px",fontSize:"16px",
    textAlign:"center",lineHeight:diameter+"px",borderRadius:"50%",background:fill,color:ink});
   Object.assign(node("div",ring).style,{position:"absolute",inset:"0",borderRadius:"50%",background:"conic-gradient("+ink+" "+percent+", "+ink+"30 0)",
    mask:"radial-gradient(closest-side,transparent calc(100% - 6px),black calc(100% - 6px))"});
   const language=$("lang").selectedIndex;
   const row={position:"absolute",left:shift?"8px":"98px",width:"174px",overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",fontSize:"16px",lineHeight:"24px"};
   if(eta){
    // Sample job starts at 14:02, lasts 135 minutes and pauses at layer 294.
    const minutes=Math.ceil((294-parseInt(percent,10)*3)*135/300);
    Object.assign(node("div",plate,"~16:17","heroETA").style,{position:"absolute",left:(shift+6)+"px",top:"69px",width:"86px",textAlign:"center",fontSize:"16px",lineHeight:"24px"});
    if(minutes>0){
     const label=["Pause in ","Pauza za ","Pause in "][language]+minutes+" min";
     Object.assign(node("div",plate,label,"heroNext").style,row,{top:"33px"})
    }
   }else if(scenario==="Runout"){
    Object.assign(node("div",plate,["Cause and help","Przyczyna i pomoc","Ursache und Hilfe"][language]+" ›","heroNext").style,row,{top:"33px"})
   }
   const duration=node("div",plate,complete?"2h 32m ":time.textContent,"heroDuration");
   Object.assign(duration.style,row,{top:"1px",fontSize:"21px",lineHeight:"30px",fontWeight:700});
   if(complete)node("small",duration,"18s").style.fontSize="16px";
   duration.append(" ›");
   Object.assign(node("div",plate,layer+" ›","heroLayer").style,row,{top:"63px"});
   Object.assign(status.style,{position:"absolute",top:"4px",left:"10px",right:"8px",justifyContent:"space-between",color:"#ffffff"});
   el.style.background="#222b30";el.replaceChildren(status,plate)
  }
  if(id==="temperatures"&&(opt.heatGrid||showReady)&&el.querySelector("span")){
   Object.assign(el.style,{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:"3px",padding:0});
   for(const [i,tile] of [...el.querySelectorAll("span")].entries())Object.assign(tile.style,{order:opt.heatOrder?.indexOf(i)??i,boxShadow:opt.tiles?"inset 4px 0 "+opt.tiles[6+i]:"",background:opt.surfaces?.[i]||"#29343c",color:opt.surfaces?surfaceInk(opt.surfaces[i]):tile.style.color,borderRadius:corners(opt.heatCorners,10),padding:"12px 4px",fontSize:"13px",whiteSpace:"nowrap",overflow:"hidden"})
   if(opt.nozzleNames)for(const [i,tile] of [...el.querySelectorAll(":scope > span")].slice(0,4).entries()){
    const reading=tile.querySelector("div:last-child")?.textContent??tile.textContent.replace(/^T\d+\s+/,"");
    tile.textContent="";
    const name=node("div",tile,["Nozzle","Dysza","Düse"][$("lang").selectedIndex]+" "+(i+(options.numberBase??numberBase)));
    Object.assign(name.style,{fontSize:"13px",lineHeight:"17px"});
    node("div",tile,reading);
    Object.assign(tile.style,{padding:"1px 3px 1px 10px",fontSize:"16px",lineHeight:"23px",textAlign:"left",boxSizing:"border-box"})
   }
  }
  if(id==="sources"&&opt.pillTabs){
   const tint=FluidThemes.accent(design.accent);
   for(const tab of el.querySelectorAll("[data-selected]")){
    const on=tab.dataset.selected==="true";
    Object.assign(tab.style,{isolation:"isolate",paddingInline:"14px",boxSizing:"border-box",textOverflow:"ellipsis"});
    Object.assign(tab.querySelector("span").style,{borderRadius:"19px",zIndex:"-1",background:on?tint:"#2b363d"});
    tab.style.color=on?sourceTabInk(tint):"#b7c7d0"
   }
  }
  if(id==="files"&&opt.files>=3&&q('[data-view="list"]')){
   q("[data-view]").style.gridAutoRows="80px";
   for(const row of el.querySelectorAll("[data-view]>div"))Object.assign(row.style,{borderRadius:corners(opt.fileCorners,16),background:"#252f36",border:"1px solid #41515d",marginBottom:"6px"})
  }
  if(id==="files"&&opt.files===4){
   el.querySelectorAll('[data-view="list"]>div').forEach((row,i)=>{
    const strip=row.lastElementChild.lastElementChild;
    if(!strip)return;
    strip.replaceChildren();
    for(const n of i%2?[0,1,2]:[3]){
     const dot=document.createElement("i");
     dot.style.cssText="display:inline-block;width:16px;height:16px;box-sizing:border-box;border:1px solid #7f919b;border-radius:50%;vertical-align:middle;margin-right:5px";
     dot.style.backgroundColor=sampleSpools[n];
     strip.append(dot,"T"+(n+(options.numberBase??numberBase))+"  ")
    }
   })
  }
  if(id==="files"&&opt.surfaces&&q("[data-view]")){
   const grid=q("[data-view]").dataset.view==="grid",fill=opt.surfaces[grid?7:6];
   for(const row of el.querySelectorAll("[data-view]>div")){
    Object.assign(row.style,{background:fill,color:surfaceInk(fill),borderRadius:grid?"8px":corners(opt.fileCorners,16),border:"1px solid #41515d"});
    for(const text of row.lastElementChild.children)text.style.opacity=1
   }
  }
  if(id==="files"&&opt.files===2&&q("[data-view]"))q("[data-view]").style.gridAutoRows=fileGrid?"128px":"88px";
  if(id==="files"&&opt.files===1)for(const icon of el.querySelectorAll("[data-view]>div>div:first-child"))icon.style.scale=".72";
  if(id==="settings"&&opt.settings&&opt.settings<3)for(const r of el.querySelectorAll("[data-setting],[data-settings-list] [data-native-row]"))r.style.height=r.style.lineHeight=opt.settings===1?"44px":"62px";
  if(id.startsWith("nav")&&opt.labels&&parseInt(el.style.height)>=58){
   const i=+id.slice(-1),lang=$("lang").selectedIndex;
   const label=node("span",el,[["Home","Print","Move","Files","Settings"],["Główna","Drukuj","Ruch","Pliki","Ustawienia"],["Start","Druck","Bewegen","Dateien","Einstellungen"]][lang][i],"dockCaption");
   Object.assign(label.style,{position:"absolute",left:"50%",bottom:"5px",fontSize:[13,11,15][opt.dockSize||0]+"px",whiteSpace:"nowrap",width:"max-content",maxWidth:"none"});
   const space=Math.max(1,parseInt(el.style.width)-(opt.slide?8:4));
   const width=label.scrollWidth||label.textContent.length*8;
   label.style.transform="translateX(-50%) scaleX("+Math.min(1,space/width)+")";
   el.style.paddingBottom="22px"
  }
  bindPress(el)
 }
 function bindPress(el){
  if(opt.jelly){
   let motion=null,held=null;
   const stop=()=>{motion?.cancel();motion=null;held=null};
   const allowed=()=>el.getAttribute("aria-disabled")!=="true"&&el.offsetWidth<=424&&el.offsetHeight<=160&&["Ready","Completed"].includes($("scenario").value)&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
   el.addEventListener("pointerdown",e=>{
    if(!allowed()||e.target.closest(".handle")||!e.isPrimary)return;
    stop();held=e.pointerId;
    motion=el.animate([{scale:"1 1"},{scale:"1.05 .91"}],{duration:120,easing:"ease",fill:"forwards"})
   });
   el.addEventListener("pointerup",e=>{
    if(held!==e.pointerId)return;
    stop();
    if(!allowed())return;
    const easing="cubic-bezier(.34,1.56,.64,1)";
    motion=el.animate([{scale:".97 1.06",easing},{scale:"1.02 .98",offset:.45,easing},{scale:"1 1"}],{duration:500})
   });
   for(const event of ["pointercancel","pointerleave","lostpointercapture"])el.addEventListener(event,e=>{if(held===e.pointerId)stop()})
  }else if(opt.bounce)el.addEventListener("pointerdown",()=>{
   if(!["Ready","Completed"].includes($("scenario").value)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   for(const child of el.children)if(!child.matches(".handle,.artFace,.pill"))child.animate([{translate:"0 3px"},{translate:"0 -1px"},{translate:"0 0"}],155)
  })
 }
 if(marker&&opt.slide){
  const pill=node("div",target,null,"pill"),r=marker.style;
  const sourcePart=design.pages[scene]?.find(item=>item.id===marker.dataset.id);
  const x=parseFloat(r.left)+2,y=parseFloat(r.top)+2,w=parseFloat(r.width)-4,h=parseFloat(r.height)-4;
  Object.assign(pill.style,{position:"absolute",left:x+"px",top:y+"px",width:w+"px",height:h+"px",borderRadius:opt.labels&&h>=54?"14px":"999px",background:design.accent+"1c",border:"2px solid "+design.accent,pointerEvents:"none",zIndex:3,boxSizing:"border-box"});
  if(opt.paint){
   marker.prepend(pill);
   Object.assign(pill.style,{left:"2px",top:"2px",border:"none",background:opt.paint[2],zIndex:-1});
   Object.assign(marker.style,{isolation:"isolate",overflow:"visible",color:opt.paint[3]});
   const caption=marker.querySelector(".dockCaption");if(caption)caption.style.color=opt.paint[4];
  }
  const cx=x+w/2,cy=y+h/2;
  if(target.dataset.markerX&&["Ready","Completed"].includes($("scenario").value)&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
   const dx=Number(target.dataset.markerX)-cx,dy=Number(target.dataset.markerY)-cy;
   if(dx||dy){
    const spring="cubic-bezier(.34,1.56,.64,1)";
    pill.animate([{translate:dx+"px "+dy+"px"},{translate:"0 0"}],{duration:opt.paint?450:230,easing:opt.paint?spring:"ease-out"});
    if(opt.paint)marker.animate([{color:sourcePart?.ink||"#ffffff"},{color:opt.paint[3]}],{duration:150,easing:"linear"});
    if(opt.paint)pill.animate([{scale:"1 1",easing:spring},{offset:.3,scale:"1 1.25",easing:spring},{scale:"1 1"}],{duration:350})
   }
  }
  target.dataset.markerX=cx;target.dataset.markerY=cy
 }
 const fonts=[art.font,...(art.faces||[])].filter(Boolean);
 const fallback=fonts.find(f=>f.targets&64);
 for(const f of fonts)liveProof(target,f);
 if(fallback)liveProof(target,fallback,127);
 const jobs=[],plane=node("div",target,null,"artBackdrop");target.prepend(plane);
 const paint=(l,parent)=>{
  const canvas=artImage(l);
  canvas.className="artSprite";canvas.dataset.art=l.name;
  if(l.kind==="decor")parent.append(canvas);
  else if(l.kind==="skin"){
   const surface=node("div",parent,null,"artFace");parent.prepend(surface);surface.append(canvas);
   if(l.state==="normal"){
    if(!parent.dataset.id.startsWith("head")||parent.dataset.id!=="head"+tool)parent.style.background="transparent";
    if(l.shape!=="pixels"&&parent.dataset.id!=="head"+tool&&parent.dataset.id!=="nav"+Object.keys(pages).indexOf(scene)){
     const it=design.pages[scene]?.find(r=>r.id===l.role);if(it)parent.style.color=Art.readable(it.ink,l.a)
    }
    for(const f of parent.querySelectorAll(".feedPart"))f.style.background="transparent";
   }
  }else{
   if(l.state==="normal"){
    for(const n of [...parent.childNodes])if(n.nodeType===3)n.textContent="";
    parent.classList.add("artHasIcon")
   }
   if(parent.querySelector(".dockCaption")){
    const scale=Math.min(1,(parseInt(parent.style.height)-28)/l.h,(parseInt(parent.style.width)-4)/l.w);
    canvas.style.width=l.w*scale+"px";canvas.style.height=l.h*scale+"px"
   }
   parent.append(canvas)
  }
  jobs.push({l,canvas,parent,frame:0});
 };
 // Bind once per target, even when several layers share the same press.
 const taps=list.filter(l=>l.driver==="tap");
 function bindTouch(el,role){
  const layers=taps.filter(l=>l.kind==="decor"||l.role===role);
  if(!layers.length)return;
  el.addEventListener("pointerdown",()=>{
   if(el.getAttribute("aria-disabled")==="true")return;
   const stamp=performance.now();
   for(const l of layers)events.times.set(l,stamp)
  })
 }
 if(taps.length)for(const el of controls)bindTouch(el,el.dataset.id);
 for(const l of list){
  const parent=l.kind==="decor"?plane:roleMap.get(l.role);
  if(parent)paint(l,parent)
 }
 const particles=scene==="Saver"?opt.particles:0;
 const flakes=particles?Array.from({length:14},(_,i)=>{
  const star=!!(particles&2)&&(!(particles&1)||i%3===0);
  const el=node("div",plane);
  const size=star?7:3+2*(i%2);
  Object.assign(el.style,{position:"absolute",width:size+"px",height:size+"px",pointerEvents:"none",
   borderRadius:star?"0":"50%",background:star?"#ffe6a1":"#daeeff",
   clipPath:star?"polygon(43% 0,57% 0,57% 43%,100% 43%,100% 57%,57% 57%,57% 100%,43% 100%,43% 57%,0 57%,0 43%,43% 43%)":"none"});
  return {el,star}
 }):[];
 const lookup=new Map(list.map(l=>[l.role+"/"+l.kind+"/"+l.state,l]));
 function update(ms=0,sample=500,forced="",trigger=""){
  const elapsed=options.scrub&&ms===0?sample*6:Math.floor(ms);
  flakes.forEach(({el,star},i)=>{
   const x=9+i*53%118+(i%2?343:0)+(star?0:(Math.floor(elapsed/220)+7*i)%16);
   const y=(i*83+11+(star?0:Math.floor(elapsed/(26+i%4*13))))%320;
   el.style.transform="translate("+x+"px,"+y+"px) translate(-50%,-50%)";
   el.style.opacity=(star?215-Math.abs((Math.floor(elapsed/16)+41*i)%300-150):96+i%4*32)/255
  });
  for(const job of jobs){
   const {l,canvas,parent}=job;
   if(l.kind!=="decor"){
    const pressed=parent.matches(":active"), active=l.role==="nav"+Object.keys(pages).indexOf(scene)||l.role==="head"+tool||l.role===selectedStep;
    const state=forced||(pressed?"pressed":active?"active":"normal"),id=l.role+"/"+l.kind+"/";
    canvas.hidden=(lookup.get(id+state)||lookup.get(id+"normal"))!==l;
    if(l.kind==="skin"&&l.role==="head"+tool&&l.state==="normal")canvas.hidden=true;
    if(canvas.hidden)continue
   }
   let t;
   if(trigger&&Art.drivers.indexOf(l.driver)>=10){
    t=reactsToEvent(l,trigger)?Math.min(1000,Math.floor(ms*1000/l.duration)):1000
   }else if(options.scrub&&ms===0&&l.driver!=="still")t=sample;
   else if(Art.drivers.indexOf(l.driver)>=10){
    const stamp=performance.now(),scenario=$("scenario").value;
    if(l.driver.endsWith("Change")){
     const key=l.driver.slice(0,-6);
     const slotDriver=Art.drivers.indexOf(l.driver)-22;
     const signal=slotDriver>=0?10+slotDriver:{layer:3,remaining:4,material:5,file:6,nozzleTarget:8,bedTarget:9}[key];
     const value=signal!==undefined?withSlotReadings(simSignals())[signal]:key==="state"?scenario:key==="nozzle"?tool+"/"+info({id:"temperature"})[1]:artTime({driver:key},ms,sample,scenario);
     if(events.values.has(l)&&events.values.get(l)!==value)events.times.set(l,stamp);
     events.values.set(l,value)
    }
    const start=l.driver==="open"?events.start:events.times.get(l);
    t=start==null||matchMedia("(prefers-reduced-motion: reduce)").matches?1000:Math.min(1000,Math.floor((stamp-start)*1000/l.duration))
   }else t=artTime(l,ms,sample,$("scenario").value);
   const [dx,dy,alpha,scale=100,angle=0]=Art.pose(l,t);
   if(l.scene==="Saver")canvas.style.transform="rotate("+angle+"deg) scale("+(scale/100)+")";
   canvas.style.opacity=Math.min(alpha/100*(forced==="disabled"?.51:1),scene==="Saver"?180/255:Art.scenes.indexOf(scene)>=9?64/255:1);
   if(l.kind==="decor"){canvas.style.left=l.x+dx+"px";canvas.style.top=l.y+dy+"px"}
   else{canvas.style.left="50%";canvas.style.top=l.kind==="icon"&&parent.querySelector(".dockCaption")?"calc(50% - 12px)":"50%";canvas.style.transform="translate(-50%,-50%)"}
   const frame=Math.min(l.frames-1,Math.floor(t*l.frames/1000));
   if(frame!==job.frame){
    canvas.getContext("2d").putImageData(new ImageData(Art.raster(l,frame),l.w,l.h),0,0);
    job.frame=frame
   }
  }
 }
 if(opt.metrics?.some(v=>v.page===scene)){
  const used=metricSpace(design,scene);
  const samples=sim&&(target===$("screen")||target.classList.contains("proof")&&!options.scrub)?simSignals():["216°","60°","64%","128","1:24","PETG","Sample.gcode","Printing","220°","60°"];
  withSlotReadings(samples);
  const percent=parseInt(samples[2],10);
  for(const v of opt.metrics){
   if(v.page!==scene||!slotClear(used,[v.x,v.y,v.w,v.h]))continue;
   used.push(v);
   const out=node("div",target,v.action||samples[v.source],"liveMetric");
   out.dataset.metric=opt.metrics.indexOf(v);
   if(v.action){
    out.dataset.action=v.action;
    if(taps.length)bindTouch(out,null);
    if(opt.jelly&&!options.editSlot)bindPress(out);
    if(v.w<84){
     out.title=v.action;
     out.textContent=({"Home":"⌂","Print":"▷","Files":"▱","Settings":"⚙","Move":"✥","Pause":"Ⅱ","Stop":"■"})[v.action]
    }
    if(sim&&target===$("screen")){
     const job=$("scenario").value;
     const disabled=v.action==="Pause"?job!=="Printing":v.action==="Stop"?!["Printing","Paused"].includes(job):
      v.action==="Pick up"?simHead()!=="parked":v.action==="Load filament"&&["busy","hot"].includes(simHead());
     out.setAttribute("aria-disabled",String(disabled));
     if(disabled)out.style.opacity=".5";
     else out.onclick=e=>{
      if(Art.actions.indexOf(v.action)<5)go(v.action==="Move"?"Motion":v.action);
      else if(v.action==="Pick up"){setToolFixture("active")}
      else if(v.action==="Pause"&&$("scenario").value==="Printing"){$("scenario").value="Paused";draw();burstAt(e)}
      else message(v.action+" · simulation only")
     }
    }
   }
   if(options.editSlot){
    out.style.outline="1px dashed #67efba";
    const grip=node("div",target,null,"metricGrip");
    grip.setAttribute("aria-hidden","true");
    Object.assign(grip.style,{position:"absolute",left:v.x+v.w-12+"px",top:v.y+v.h-12+"px",width:"12px",height:"12px",
     zIndex:"12",cursor:"nwse-resize",background:"linear-gradient(135deg,transparent 35%,#122025 36% 48%,#67efba 49% 62%,#122025 63% 75%,#67efba 76%)"})
   }
   Object.assign(out.style,{position:"absolute",left:v.x+"px",top:v.y+"px",width:v.w+"px",height:v.h+"px",
    borderRadius:v.radius+"px",background:v.fill+Math.round(255*(v.opacity??100)/100).toString(16).padStart(2,"0"),color:v.action?Art.readable(v.ink,v.fill):v.ink,fontSize:[16,21,32][v.size]+"px",
    textAlign:"center",lineHeight:(v.h-(v.bar?3:0))+"px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",pointerEvents:"none"});
    if(v.action)out.style.boxShadow="inset 0 0 0 1px "+(v.action==="Stop"?"#ff9692":design.accent);
    if(out.onclick)out.style.pointerEvents="auto";
    if(v.ring)Object.assign(node("div",out).style,{position:"absolute",inset:"0",borderRadius:"50%",
     background:"conic-gradient("+v.ink+" "+percent+"%, "+v.ink+"30 0)",mask:"radial-gradient(closest-side,transparent calc(100% - 3px),black calc(100% - 3px))"});
   if(v.bar)Object.assign(node("div",out).style,{position:"absolute",bottom:"1px",height:"3px",left:"6px",width:((v.w-12)*percent/100)+"px",background:v.ink})
  }
 }
 update(0,options.sample??500,options.state);
 return update
}
let runArt=null;
function visuals(){
 if(sim||drag||$("artDesk"))return;
 const initial=json(),draft=JSON.parse(initial);
 draft.art??=Art.create();
 let variantId="Default";
 const selectedVariant=()=>studioProfile.previews.find(row=>row.panel===scene&&row.id===variantId);
 let idlePreview=false,gridPreview=fileGrid,previewPlate=true;
 let a=draft.art,scene=page,idx=a.layers.findLastIndex(l=>l.scene===scene),pose=0,mode="Design",stateView="normal",
     play=false,sample=0,start=0,last=0,eventMs=0,raf=0,refresh=null,revision=0,move=null,font=null,fontName="",text="FluidU1",size=26,letter="#ffe1a6";
 let slot=0,resolution=1;
 const typefaces=()=>a.font?[a.font,...(a.faces||[])]:[];
 function saveFace(face){
  const list=typefaces();list.splice(slot,1,...(face?[face]:[]));
  if(list.length)a.font=list[0];else delete a.font;
  if(list.length>1)a.faces=list.slice(1);else delete a.faces;
  if(!face)slot=0;
  restoreGlyphs()
 }
 let cardId="temperature",charset="Polish",extras="",targets=a.font?.targets??15,panelMove=null,slotMove=null;
 function restoreGlyphs(){
  const face=typefaces()[slot];
  resolution=face?.hd?2:1;
  charset=face?"Saved characters":"Polish";
  extras=""
 }
 restoreGlyphs();
 const dlg=node("dialog",document.body,null,"artDesk");dlg.id="artDesk";dlg.setAttribute("aria-label","Artwork and motion");
 function button(parent,label,handler,cls){
  const n=node("button",parent,label,cls);n.onclick=handler;return n
 }
 function field(parent,label,type,value,apply,lo=0,hi=480){
  const wrap=node("label",parent,label,"artField"),el=node(Array.isArray(type)?"select":"input",wrap);
  el.setAttribute("aria-label",label);
  if(Array.isArray(type)){
   for(const option of type){
    const [v,s]=Array.isArray(option)?option:[option,option[0]?.toUpperCase()+option.slice(1)];
    el.add(new Option(s,v))
   }
  }else{
   el.type=type;if(type==="number"||type==="range"){el.min=lo;el.max=hi}
   if(type==="text")el.maxLength=48
  }
  const tag=/^T([0-4]) (tile|background)$/.exec(label);
  if(tag){el.dataset.toolLabel=Number(tag[1])-numberBase;el.dataset.role=tag[2]}
  if(/^Position .* · Print$/.test(label))for(let i=0;i<4;i++)el.options[i].dataset.toolIndex=i;
  el.value=value;
  el.onchange=()=>{
   if(el.type==="number"&&(!el.value||!el.checkValidity())){el.value=value;notice("Choose "+lo+"–"+hi);return}
   apply(el.type==="number"||el.type==="range"?Number(el.value):el.value)
  };
  return el
 }
 const head=node("div",dlg,null,"artHead");
 node("b",head,"Artwork & motion");node("small",head,"FluidU1   /   480 × 320");
 const stackUndo=[],stackRedo=[];
 const back=button(head,"Undo",()=>history(stackUndo,stackRedo)),forward=button(head,"Redo",()=>history(stackRedo,stackUndo));
 button(head,"Cancel",()=>dlg.close());const ok=button(head,"Apply design",()=>{
  if(json()!==initial)return notice("The project changed. Close this window and reopen it.");
  if(Art.validate(a).length)return notice(Art.validate(a)[0]);
  if(JSON.stringify(draft)!==initial){remember();doc=draft}
  dlg.close();render()
 },"primary");
 const grid=node("div",dlg,null,"artGrid"),left=node("div",grid,null,"artPane"),mid=node("div",grid,null,"artCentre"),right=node("div",grid,null,"artPane");
 const row=node("div",mid,null,"artRow");
 const screens=field(row,"View",Art.scenes.slice(1),scene,v=>{scene=v;if(Art.viewLimits[v])mode="Panels";else if(mode==="Panels")mode="Design";idx=a.layers.findLastIndex(l=>l.scene===v);pose=0;show()});
 const previewState=field(row,"State",Art.states,stateView,v=>{stateView=v;preview()});
 const frame=node("div",mid,null,"artFrame");
 const timeline=node("div",mid,null,"artTimeline");
 const readout=node("div",mid,null,"artReadout"),metric=node("div",mid,null,"artMetric");
 const status=node("output",dlg,null,"artNotice");status.setAttribute("aria-live","polite");
 const tell=(m="Select a layer to edit it. Drag artwork directly in the preview.")=>{status.textContent=m;status.classList.remove("bad")};
 function notice(msg){status.textContent=msg;status.classList.add("bad")}
 const layer=()=>a.layers[idx], snapshot=()=>JSON.stringify([a,idx,pose,scene,draft.pages]);
 function push(list,v){list.push(v);while(list.length>1&&(list.length>30||list.reduce((s,n)=>s+n.length,0)>12582912))list.shift()}
 function revert(v){[a,idx,pose,scene,draft.pages]=JSON.parse(v);draft.art=a;sample=layer()?.keys[pose]?.[0]??0;stateView=layer()?.state||"normal"}
 function history(from,to){
  if(!from.length)return;
  push(to,snapshot());revert(from.pop());restoreGlyphs();show()
 }
 function change(fn,prior=snapshot()){
  try{
   fn();const error=Art.validate(a)[0];if(error)throw Error(error);
   if(prior!==snapshot()){push(stackUndo,prior);stackRedo.length=0}
   show()
  }catch(e){revert(prior);show();notice(e.message)}
 }
 function pick(j){idx=j;pose=0;let l=layer();if(l.scene!=="All")scene=l.scene;sample=l.keys[0][0];stateView=l.state;show()}
 function add(l){
  change(()=>{idx=a.layers.push(l)-1;pose=0;stateView=l.state;sample=0;mode="Design"})
 }
 function roleOf(id){return draft.pages[scene]?.find(r=>r.id===id)}
 const roleList=()=>draft.pages[scene]?.filter(o=>o.id!=="actions").map(o=>o.id)||[];
 const selectedRole=()=>roleList().includes(cur()?.id)?cur().id:roleList()[0];
 function addSkin(icon){
  const role=icon?roleList().find(id=>id.startsWith("nav")&&!a.layers.some(l=>l.scene===scene&&l.role===id&&l.kind==="icon"&&l.state==="normal")):selectedRole();
  const part=roleOf(role);
  if(!part)return notice("Choose a main screen with an available control.");
  const l=Object.assign(Art.layer(scene),{kind:icon?"icon":"skin",role,name:(icon?"Icon · ":"Finish · ")+role,w:icon?28:part.w,h:icon?28:part.h,shape:icon?"hex":"round",effect:icon?"outline":"glass",r:part.radius});
  const free=Art.states.find(s=>!a.layers.some(b=>b.scene===scene&&b.role===role&&b.state===s&&b.kind===l.kind));
  if(!free)return notice("All four states already exist. Select an existing layer.");
  l.state=free;add(l)
 }
 function preview(){
  const showArt={...draft,art:a};

  frame.replaceChildren();
  let view;
  if(Object.hasOwn(draft.pages,scene)){
   const clean={...draft,art:{version:1,layers:[],fps:a.fps,transition:"none",ms:a.ms,design:{settings:a.design?.settings||0,...Object.fromEntries(Object.entries(a.design||{}).filter(([k])=>k.startsWith("tile")))}}};
   const priorGrid=fileGrid;
   try{fileGrid=gridPreview;view=proofView(clean,scene,frame,idlePreview&&a.design?.readyTiles)}
   finally{fileGrid=priorGrid}
   view.querySelector(".artBackdrop")?.remove()
  }else{
   view=node("div",frame,null,"proof artExtra artActive");view.style.background=draft.bg;
   if(mode==="Panels")panelProof(view,scene,a,selectedVariant(),numberBase,FluidThemes.accent(draft.accent),draft,previewPlate);
  }
  const opts={scrub:true,numberBase,ready:idlePreview,state:stateView,sample,editSlot:mode==="UI"};
  if(frame.dataset.markerX&&frame.dataset.dockScene!==scene){
   view.dataset.markerX=frame.dataset.markerX;
   view.dataset.markerY=frame.dataset.markerY
  }
  refresh=artApply(view,showArt,scene,opts);
  frame.dataset.dockScene=scene;
  frame.dataset.markerX=view.dataset.markerX||"";
  frame.dataset.markerY=view.dataset.markerY||"";
  refresh(0,sample,stateView);
  const l=layer();
  if(l&&l.kind==="decor"&&(scene===l.scene||l.scene==="All")){
   const mark=node("div",frame,null,"artBounds");mark.style.width=l.w+"px";mark.style.height=l.h+"px";
   const [dx,dy,,scale=100,angle=0]=Art.pose(l,l.driver==="still"?0:sample);
   mark.style.left=l.x+dx+"px";mark.style.top=l.y+dy+"px";
   mark.style.transform="rotate("+angle+"deg) scale("+(scale/100)+")";
   if(mode==="Design"&&scale===100&&angle%360===0){
    const grip=node("div",mark,null,"artResize");
    const tiny=l.w<28&&l.h<28;
    grip.title=l.shape==="pixels"?"Resize image proportionally":"Resize shape";
    Object.assign(grip.style,{position:"absolute",bottom:tiny&&l.y+dy+l.h<14?l.y+dy+l.h-14+"px":"0",right:tiny?(l.x+dx+l.w<=464?"-16px":l.w+2+"px"):"0",width:"14px",height:"14px",cursor:"nwse-resize",
     background:"linear-gradient(135deg,transparent 45%,#13171c 46% 52%,#ffe1a3 53% 63%,#13171c 64% 71%,#ffe1a3 72%)"})
   }
  }
  frame.classList.toggle("running",play)
 }
 function cost(){
  const c=Art.cost(a);
  readout.replaceChildren();
  for(const [label,value,max,unit] of [["Theme size",c.bytes,2097152,"KiB"],["Motion",c.dynamic,65536,"px"],["Overdraw",c.pixels,360000,"px"]]){
   let tile=node("div",readout),num=unit==="KiB"?Math.ceil(value/1024):value;
   node("small",tile,label);node("strong",tile,num.toLocaleString("en-US")+" "+unit);
   const bar=node("meter",tile);bar.min=0;bar.max=max;bar.value=value;bar.high=max*.8;bar.low=max*.5;bar.optimum=0
  }
  metric.textContent=readout.title="Worst scene · "+c.animations+" animated layers · "+c.texelsPerSecond.toLocaleString("en-US")+" pixels/s at "+a.fps+" fps. Printing caps motion at 8 fps."
 }
 function drawTime(){
  timeline.replaceChildren();
  const row=node("div",timeline,null,"artRow");
  const trigger=eventDriver(),label=trigger?"Test event":"Play";
  const toggle=button(row,play?(trigger?"Stop":"Pause"):label,()=>{
   cancelAnimationFrame(raf);
   play=!play;
   if(trigger){
    sample=play&&!matchMedia("(prefers-reduced-motion: reduce)").matches?0:1000;
    play=sample===0;
    eventMs=eventLength(layer());
    refresh(play?0:eventMs,sample,stateView,layer())
   }
   start=last=performance.now()-sample*(layer()?.duration||1400)/1000;
   drawTime();frame.classList.toggle("running",play);
   if(play)raf=requestAnimationFrame(anim)
  });
  if(trigger)toggle.title=trigger==="tap"?"Replay this touch target and screen effects":"Replay all layers for this event once";
  toggle.id="artPlay";
  const progress=node("input",row);progress.type="range";progress.min=0;progress.max=1000;progress.value=sample;progress.id="artScrub";progress.setAttribute("aria-label","Timeline");
  const value=node("output",row,Math.round(sample/10)+"%");value.id="artPercent";
  progress.oninput=()=>{play=false;frame.classList.remove("running");toggle.textContent=label;sample=+progress.value;value.textContent=Math.round(sample/10)+"%";preview()};
  const chips=node("div",timeline,null,"artChips");
  const l=layer();
  if(l){
   for(const [i,k] of l.keys.entries())button(chips,k[0]/10+"%",()=>{pose=i;sample=k[0];mode="Motion";show()},i===pose?"on":"");
   if(l.keys.length<5)button(chips,"+ Pose",()=>change(()=>{
    const at=l.keys.some(k=>k[0]===sample)?[1000,500,250,750].find(t=>l.keys.every(k=>k[0]!==t)):sample;
    const k=[at,...Art.pose(l,at)];l.keys.push(k);l.keys.sort((a,b)=>a[0]-b[0]);pose=l.keys.indexOf(k);sample=at;if(l.driver==="still")l.driver="loop";mode="Motion"
   }))
  }
  button(chips,"Test transition",()=>transition())
 }
 function eventDriver(){
  const driver=layer()?.driver;
  return Art.drivers.indexOf(driver)>=10?driver:""
 }
 function eventLength(source){
  return Math.max(...a.layers.filter(l=>reactsToEvent(l,source)&&(l.scene===scene||l.scene==="All")).map(l=>l.duration),1)
 }
 function anim(now){
  if(!dlg.open||!play)return;
  if(now-last>=1000/a.fps){
   last=now;
   const trigger=eventDriver(),elapsed=now-start;
   if(trigger){
    const duration=eventMs;
    const done=elapsed>=duration||matchMedia("(prefers-reduced-motion: reduce)").matches;
    sample=done?1000:Math.min(1000,Math.floor(elapsed*1000/layer().duration));
    refresh(done?duration:elapsed,sample,stateView,layer());
    if(done){play=false;frame.classList.remove("running");drawTime();return}
   }else{
    sample=Math.floor(elapsed*1000/(layer()?.duration||1400))%1000;
    refresh(scene==="Saver"?elapsed:0,sample,stateView)
   }
   $("artScrub").value=sample;$("artPercent").textContent=Math.round(sample/10)+"%"
  }
  raf=requestAnimationFrame(anim)
 }
 function transition(){
  if(a.transition==="none")return notice("Choose an entrance in the Motion tab first.");
  const mask=node("div",frame,null,"artMask");mask.style.background=draft.bg;
  const transform={fade:"none",slide:"translateX(100%)",rise:"translateY(-100%)"}[a.transition];
  mask.animate([{opacity:.7},{opacity:0,transform}],{duration:a.ms}).onfinish=()=>mask.remove()
 }
 function layers(){
  left.replaceChildren();
  node("h3",left,"Create");
  const buttons=node("div",left,null,"artTwo");
  button(buttons,"+ Shape",()=>add({...Art.layer(scene),name:"Glass",x:48,y:26}));
  button(buttons,"+ Finish",()=>addSkin(false));
  button(buttons,"+ Icon",()=>addSkin(true));
  button(buttons,"+ Media",()=>chooseImage(null));
  if(scene==="Saver"){
   button(buttons,"+ Saver logo",()=>chooseImage("logo"));
   button(buttons,"+ Orbit scene",orbitScene);
  }
  button(buttons,"+ Text",()=>startLettering(null));
  button(buttons,"+ Wallpaper",()=>chooseImage("wall"));
  node("h3",left,"Layer stack  ·  "+a.layers.length+" / 96");
  const stack=node("div",left,null,"artStack");
  for(let i=a.layers.length-1;i>=0;i--){
   const l=a.layers[i];
   if(l.scene!==scene&&l.scene!=="All")continue;
   const item=button(stack,"",()=>pick(i),i===idx?"on":"");
   const pic=artImage(l);item.append(pic);
   const title=node("span",item,l.name);node("small",title,(l.kind==="decor"?l.scene:l.role+"  ·  "+l.state)+(l.driver!=="still"?"  ↻":""));
   item.title=l.name
  }
  if(!stack.childElementCount)node("p",stack,"Choose a finish for a control or place artwork behind the controls.");
  const l=layer();
  if(l){
   button(left,"Surface presets",()=>{idx=-1;pose=0;mode="Design";show()}).disabled=!draft.pages[scene];
   const line=node("div",left,null,"artTwo");
   for(const [label,step] of [["Raise",1],["Lower",-1]]){
    const j=a.layers.findIndex((v,i)=>i>idx&&(v.scene===scene||v.scene==="All"));
    const dest=step>0?j:a.layers.findLastIndex((v,i)=>i<idx&&(v.scene===scene||v.scene==="All"));
    button(line,label,()=>change(()=>{[a.layers[idx],a.layers[dest]]=[a.layers[dest],l];idx=dest})).disabled=dest<0||l.kind!=="decor"
   }
   button(line,"Duplicate",()=>{const copy=structuredClone(l);copy.name=copy.name.slice(0,42)+" copy";
    if(l.kind!=="decor"){
     const state=Art.states.find(s=>a.layers.every(b=>b.kind!==l.kind||b.scene!==l.scene||b.role!==l.role||b.state!==s));
     if(!state)return notice("This control already has all four states.");
     copy.state=state
    }
    add(copy)
   });
   button(line,"Remove",()=>change(()=>{a.layers.splice(idx,1);idx=-1;pose=0;sample=0}),"remove")
  }
  node("p",left,"Drag a decoration to move it. Finishes follow controls. Foreground labels and touch actions stay native.");
 }
 function design(l){
  if(!l){
   node("h3",right,"Quick start");
   node("p",right,"Try a layered finish on a main screen, or add an image. Choose a layer to edit its style and movement.");
   const list=node("div",right,null,"artPresets");
   for(const [name,fill,accent,effect] of [["Aurora","#15263e","#67f0c4","glass"],["Porcelain","#f3f5ef","#b4cfe4","bevel"],["Afterglow","#43214f","#ff875c","neon"]]){
    const b=button(list,name,()=>change(()=>{
     if(!draft.pages[scene])throw Error("Choose a main screen for this preset");
     const blocks=draft.pages[scene].filter(r=>r.id!=="actions"&&!/^(files|settings)$/.test(r.id));
     a.layers=a.layers.filter(b=>b.scene!==scene||b.kind!=="skin"||b.state!=="normal");
     for(const r of blocks)a.layers.push({...Art.layer(scene),name:name+" "+r.id,role:r.id,kind:"skin",w:r.w,h:r.h,r:r.radius,effect,a:fill,b:accent});
     idx=a.layers.length-1
    }));
    b.style.borderLeft="5px solid "+accent
   }
   node("p",right,"A preset replaces normal finishes on this screen. Use Undo to restore the previous set.");
   return
  }
  const prop=(parent,label,key,type,min,max)=>field(parent,label,type,l[key],v=>change(()=>{l[key]=v}),min,max);
  prop(right,"Layer","name","text");
  if(l.kind==="decor"){
   field(right,"Backdrop",Art.scenes,l.scene,v=>change(()=>{l.scene=v;if(v!=="All")scene=v}));
   const pair=node("div",right,null,"artTwo");
   prop(pair,"X","x","number",0,480-l.w);prop(pair,"Y","y","number",0,320-l.h)
  }else{
   const roles=roleList().filter(id=>l.kind!=="icon"||id.startsWith("nav"));
   field(right,"Control",roles,l.role,v=>change(()=>{l.role=v;if(l.kind==="skin"&&l.shape!=="pixels"){const {w,h,radius}=roleOf(v);Object.assign(l,{w,h,r:radius})}}));
   field(right,"State",Art.states,l.state,v=>change(()=>{l.state=stateView=v}));
   if(l.kind==="icon"){
    button(right,"Copy icon to all screens",()=>change(()=>{
     const set=a.layers.filter(b=>b.kind==="icon"&&b.scene===l.scene&&b.role===l.role);
     for(const dest of Object.keys(draft.pages)){
      if(dest===l.scene)continue;
      for(const src of set){
       const copy={...structuredClone(src),scene:dest};
       const j=a.layers.findIndex(b=>b.kind==="icon"&&b.scene===dest&&b.role===src.role&&b.state===src.state);
       if(j<0)a.layers.push(copy);else a.layers[j]=copy
      }
     }
    }));
    node("p",right,"Copies this button’s icons to the other four screens. Matching states are replaced.")
   }
  }
  const dims=node("div",right,null,"artTwo");
  for(const [key,title,limit] of [["w","Width",480-l.x],["h","Height",320-l.y]]){
   field(dims,title,"number",l[key],v=>change(()=>{
    const w=key==="w"?v:l.w,h=key==="h"?v:l.h;
    resizeArtwork(l,w,h)
   }),1,l.kind==="icon"?48:limit)
  }
  if(l.shape==="pixels"){
   if(l.lettering)button(right,"Edit lettering",()=>startLettering(l));
   button(right,"Replace graphic…",()=>chooseImage(l));
   if(l.kind==="icon"){
    const ink=field(right,"Icon tint","color",l.a,v=>change(()=>Object.assign(l,Art.tintIcon(l,v))));
    button(right,"Use one colour",()=>change(()=>Object.assign(l,Art.tintIcon(l,ink.value)))).title="Apply to every frame and keep transparency";
   }
   node("p",right,l.frames+" frame"+(l.frames>1?"s":"")+"  ·  "+Math.ceil(l.w*l.h*l.frames/256)+" KiB. Resizing resamples this copy.");
  }else{
   prop(right,"Shape","shape",Art.shapes.filter(s=>s!=="pixels"));
   prop(right,"Radius","r","number",0,160);
   const colors=node("div",right,null,"artTwo");
   prop(colors,"Fill","a","color");prop(colors,"Edge","b","color");
   node("h3",right,"Surface library");
   const swatches=node("div",right,null,"artSwatches");
   for(const effect of Art.effects){
    const sw=button(swatches,effect,()=>change(()=>{l.effect=effect}),l.effect===effect?"on":"");
    sw.prepend(artImage({...l,w:48,h:27,r:6,effect}))
   }
   button(right,l.kind==="icon"?"Import icon…":"Use image…",()=>chooseImage(l))
  }
  field(right,"Opacity %","number",l.keys[pose][3],v=>change(()=>{l.keys[pose][3]=v}),0,100);
  if(l.kind==="decor"){
   const pair=node("div",right,null,"artTwo");
   button(pair,"Centre X",()=>change(()=>{l.x=Math.floor((480-l.w)/2)}));
   button(pair,"Centre Y",()=>change(()=>{l.y=Math.floor((320-l.h)/2)}))
  }
 }
 function motion(l){
  node("h3",right,"Whole project");
  field(right,"Entrance",Art.transitions,a.transition,v=>{change(()=>a.transition=v);if(v!=="none")transition()});
  const settings=node("div",right,null,"artTwo");
  field(settings,"Time ms","number",a.ms,v=>change(()=>a.ms=v),80,500);
  field(settings,"FPS","number",a.fps,v=>change(()=>a.fps=v),1,15);
  if(scene==="Saver")field(right,"Particles",[[0,"None"],[1,"Snow"],[2,"Stars"],[3,"Snow and stars"]],a.design?.particles||0,v=>change(()=>{
   a.design??={};if(+v)a.design.particles=+v;else delete a.design.particles
  }));
  if(!l)return;
  node("h3",right,"Animation");
  field(right,"Driver",l.scene==="Saver"?["still","loop"]:Art.drivers,l.driver,v=>change(()=>{
   if(v==="still"&&l.frames>1)throw Error("A frame sequence needs a motion driver");
   l.driver=v;
   if(v==="still"){l.keys=[l.keys[0].slice(0,4)];pose=0;sample=0}
  }));
  field(right,"Cycle ms","number",l.duration,v=>change(()=>l.duration=v),100,30000);
  const slotSource=Art.drivers.indexOf(l.driver)-22;
  node("p",right,slotSource>=0?"Replay when "+Art.signals[10+slotSource]+" changes, even when another nozzle is selected.":({open:"Play once when the screen opens.",tap:"Play once on press. Decorative layers respond to controls on this screen.",bedChange:"Replay when bed temperature changes.",nozzleChange:"Replay on nozzle temperature or tool change.",progressChange:"Replay at each progress change.",stateChange:"Replay on a change of print state.",layerChange:"Replay on a new layer.",remainingChange:"Replay when the estimated minutes remaining change.",materialChange:"Replay when the selected material changes.",fileChange:"Replay when the job filename changes.",nozzleTargetChange:"Replay when the nozzle target changes.",bedTargetChange:"Replay when the bed target changes.",bed:"0–120 °C",nozzle:"Active nozzle 0–320 °C",progress:"0–100% print progress",loop:"Repeat on the display clock.",still:"Add a pose to animate."})[l.driver]||"First pose when false, last pose when true.");
  const key=l.keys[pose];
  node("h3",right,"Pose "+(pose+1)+" of "+l.keys.length);
  const pair=node("div",right,null,"artTwo");
  field(pair,"Time ‰","number",key[0],v=>change(()=>{sample=key[0]=v}),0,1000).disabled=pose===0;
  field(pair,"Alpha %","number",key[3],v=>change(()=>{key[3]=v}),0,100);
  if(l.kind==="decor"){
   field(pair,"Δ X","number",key[1],v=>change(()=>key[1]=v),-l.x,480-l.x-l.w);
   field(pair,"Δ Y","number",key[2],v=>change(()=>key[2]=v),-l.y,320-l.y-l.h)
  }
  if(l.scene==="Saver"){
   function transform(i,value){
    change(()=>{
     l.driver="loop";
     if(key.length===4)key.push(100,0);
     key[i]=value
    })
   }
   field(pair,"Scale %","number",key[4]??100,v=>transform(4,v),25,150);
   field(pair,"Rotation °","number",key[5]??0,v=>transform(5,v),-360,360);
   node("p",right,"Animated artwork pauses during printing. Keep the centre clear for the clock.");
  }
  if(l.scene==="Saver"&&l.shape==="pixels"&&l.frames===1){
   button(right,"Sweep shine",()=>change(()=>{
    a.layers[idx]=Art.shine(a,idx);
    sample=550;pose=0
   })).title="Bake a moving reflection into the image, keeping its transparency and motion"
  }
  if(l.lettering&&l.frames>1){
   button(right,"Remove shine",()=>change(()=>{
    l.rgba=btoa(atob(l.rgba).slice(0,4*l.w*l.h));l.frames=1
   })).title="Keep the lettering and motion without the reflection"
  }
  if(l.scene==="Saver"&&l.shape==="pixels"&&l.frames===1&&l.w>=2&&!l.lettering){
   const split=button(right,"Split logo…",()=>{
    split.disabled=true;
    const panel=node("div",right);
    right.insertBefore(panel,split.nextSibling);
    const crop=node("div",panel);
    Object.assign(crop.style,{position:"relative",width:"100%",maxWidth:Math.min(240,110*l.w/l.h)+"px",margin:"8px auto",background:"#242730"});
    const image=artImage(l);crop.append(image);Object.assign(image.style,{display:"block",width:"100%",height:"auto"});
    const line=node("div",crop);
    Object.assign(line.style,{position:"absolute",top:0,bottom:0,width:"1px",background:"#fff",boxShadow:"0 0 2px 1px #000"});
    const slider=node("input",panel);
    slider.type="range";slider.min=1;slider.max=l.w-1;slider.value=Math.max(1,Math.round(l.w/4));
    slider.setAttribute("aria-label","Logo split position");slider.style.width="100%";
    const caption=node("p",panel);
    slider.oninput=()=>{
     line.style.left=100*slider.value/l.w+"%";
     caption.textContent="Hop · "+slider.value+" px    /    Slide · "+(l.w-slider.value)+" px"
    };
    slider.oninput();
    button(panel,"Split and animate",()=>splitLogo(Number(slider.value)));
    button(panel,"Split with shine",()=>splitLogo(Number(slider.value),true));
    button(panel,"Keep whole",()=>{panel.remove();split.disabled=false});
    slider.focus()
   })
  }
  button(right,"Remove pose",()=>change(()=>{l.keys.splice(pose,1);pose=0;sample=0})).disabled=pose===0;
  const presets=node("div",right,null,"artTwo");
  if(l.scene==="Saver"){
   const up=-Math.min(14,l.y),down=Math.min(8,320-l.y-l.h);
   for(const [name,keys,ms] of [
    ["Spring logo",[[0,0,down,0,60,-6],[180,0,up,100,112,3],[330,0,0,100,98,0],[840,0,0,100,100,0],[1000,0,down,0,60,-6]],3600],
    ["Orbit",[[0,0,0,95,100,0],[500,0,0,65,86,180],[1000,0,0,95,100,360]],12000],
    ["Hop",[[0,0,0,100,100,0],[250,0,up,100,105,6],[520,0,0,100,96,-3],[700,0,0,100,100,0],[1000,0,0,100,100,0]],2200],
    ["Twinkle",[[0,0,0,30,50,0],[520,0,0,100,105,45],[1000,0,0,30,50,0]],2600]
   ])button(presets,name,()=>change(()=>{l.keys=keys;l.driver="loop";l.duration=ms;pose=1;sample=keys[1][0]}))
  }
  for(const [name,keys] of [["Breathe",[[0,0,0,32],[500,0,0,100],[1000,0,0,32]]],["Fade in",[[0,0,0,0],[1000,0,0,100]]],["Shimmer",[[0,0,0,70],[450,0,0,85],[500,0,0,100],[950,0,0,80],[1000,0,0,70]]],["Drift",[[0,0,0,100],[500,Math.min(16,480-l.x-l.w)||-Math.min(16,l.x),0,100],[1000,0,0,100]]]]){
   button(presets,name,()=>change(()=>{l.keys=keys;pose=0;sample=0;l.driver="loop"})).disabled=name==="Drift"&&l.kind!=="decor"
  }
 }
 function filePicker(accept,multiple,callback){
  const token=revision;
  const picker=document.createElement("input");picker.type="file";picker.accept=accept;picker.multiple=multiple;
  picker.onchange=async()=>{
   if(!picker.files.length)return;
   try{
    if(!dlg.open||token!==revision)return;
    const complete=await callback([...picker.files]);
    if(dlg.open&&token===revision)complete()
   }catch(e){if(dlg.open&&token===revision)notice(e.message||"Unable to read the file")}
  };picker.click()
 }
 function splitLogo(cut,highlight=false){
  change(()=>{
   a.layers.splice(idx,1,...Art.splitLogo(a,idx,cut,highlight));
   pose=2;sample=300
  })
 }
 function orbitScene(){
  change(()=>{
   const mint="#69ffce",violet="#9980ff";
   function sprite(name,x,y,w,h,duration,keys,draw){
    const pic=artCanvas(w,h),c=pic.getContext("2d");
    draw(c);
    const l={...Art.layer("Saver"),name,x,y,w,h,duration,keys,shape:"pixels",driver:"loop",rgba:artPack([pic],w,h)};
    a.layers.push(l);return l
   }
   sprite("Ion halo",26,40,112,112,12000,[[0,0,0,95,100,0],[500,0,0,75,95,180],[1000,0,0,95,100,360]],c=>{
    const glow=c.createRadialGradient(56,56,4,56,56,56);
    glow.addColorStop(0,"#5140ba");glow.addColorStop(1,"#5140ba00");
    c.fillStyle=glow;c.fillRect(0,0,112,112);
    c.translate(56,56);
    for(const [r,t,end,color] of [[48,0,4.8,violet],[42,3,6,mint],[51,5,5.9,mint]]){
     c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.arc(0,0,r,t,end);c.stroke();
     c.fillStyle=color;c.beginPath();c.arc(r*Math.cos(t),r*Math.sin(t),3,0,7);c.fill()
    }
   });
   const hop=[[0,0,6,0,65,-10],[165,0,-6,100,110,4],[320,0,1,100,98,0],[760,0,-4,100,100,-3],[1000,0,6,0,65,-10]];
   sprite("Orbit pilot",50,66,64,60,5200,hop,c=>{
    function box(x,y,w,h,r,color){
     c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
    }
    box(30,4,4,14,2,violet);box(28,1,8,8,4,mint);
    box(0,24,64,18,6,violet);box(17,45,30,13,6,violet);
    box(5,12,54,39,14,"#e8edff");box(10,19,44,25,11,"#0b112b");
    for(const x of [21,37])box(x,25,6,12,3,mint)
   });
   idx=a.layers.length-1;
   sprite("Visor glint",77,84,10,23,5200,[[0,-16,0,0],[350,-16,0,0],[425,0,0,70],[500,16,-1,0],[1000,16,-1,0]],c=>{
    c.fillStyle="#ffffff";c.transform(1,0,-.25,1,6,0);c.fillRect(0,0,3,23)
   });
   const title=sprite("FluidU1",31,156,102,28,5200,[[0,-22,0,0],[145,-22,0,0],[310,3,0,100],[420,0,0,100],[1000,0,0,0]],c=>{
    c.fillStyle=mint;c.font="bold 20px sans-serif";c.textAlign="center";c.fillText("FluidU1",51,21)
   });
   title.lettering={value:title.name,size:20,ink:mint,bold:true,accent:false,accentSize:20,accentInk:violet,local:false};
   a.design??={};a.design.particles??=3;
   pose=2;sample=320;stateView="normal";mode="Design"
  })
 }
 function chooseImage(target){
  const old=typeof target==="object"?target:null;
  filePicker(".png,.jpg,.jpeg,.svg,.webp,.gif",true,async files=>{
   let w=old?.w||(target==="wall"?480:target==="logo"?104:144),h=old?.h||(target==="wall"?320:target==="logo"?80:96);
   const ink=old?.kind==="icon"?(old.state==="active"&&a.design?.paint?a.design.paint[3]:"#f7f7f5"):undefined;
   const data=await artRead(files,w,h,target==="wall"||old?.kind==="decor"&&w===480&&h===320,ink);
   if(ink)data.a=ink;
   const next={...Art.layer(scene),...old,name:files[0].name.slice(0,48),w,h,...data,keys:[[0,0,0,100]]};
   if(old?.keys?.length>1 && old.driver!=="still"){
    Object.assign(next,{keys:old.keys,driver:old.driver,duration:old.duration});
   }
   return ()=>{
    if(target==="logo"){
     Object.assign(next,{scene:"Saver",x:24,y:104,driver:"loop",duration:data.frames>1?data.duration:4200,
      keys:[[0,0,8,15,68,-5],[190,0,-6,100,110,2],[340,0,0,100,100,0],[840,0,-5,100,100,0],[1000,0,8,15,68,-5]]});
     add(next)
    }else if(old)change(()=>{Object.assign(old,next);delete old.lettering;pose=0});
    else if(target==="wall")change(()=>{a.layers.unshift(next);idx=0;pose=0;mode="Design"});
    else add(next)
   }
  })
 }
 function viewPanel(){
  const extra=Art.scenes.slice(6,13);
  node("h3",right,"Panel layouts");
  const tabs=node("div",right,null,"artTwo");
  for(const name of extra){
   button(tabs,name,()=>{scene=name;idx=-1;pose=0;show()},scene===name?"on":"")
  }
  if(!extra.includes(scene)){node("p",right,"Select a secondary view. You can also drag the header, card or preview in its example.");return}
  const variants=studioProfile.previews.filter(row=>row.panel===scene);
  if(variants.length){
   field(right,"Preview",["Default",...variants.map(v=>v.id)],selectedVariant()?.id||"Default",v=>{variantId=v;show()});
   if(selectedVariant())node("p",right,"This example shares the "+scene+" style.")
  }
  if(scene==="Details")field(right,"Plate preview",[[1,"Textured PEI"],[0,"No plate data"]],+previewPlate,v=>{previewPlate=!!+v;preview()});
  const keys=Art.viewLimits[scene],current=a.views?.[scene];
  const r=current||Art.viewStyle(scene);
  const set=(key,v)=>change(()=>{a.views??={};a.views[scene]={...r,[key]:v}});
  const labels={Keyboard:["Column gap","Row gap"],Dialogs:["Offset X","Offset Y"],Details:["Preview X","Preview Y"],
   Assistant:["Card X","Card Y"]}[scene]||["Inset","Title Y"];
  node("h3",right,scene+(current?"   ·   Custom":"   ·   Default"));
  const grid=node("div",right,null,"artTwo");
  for(let i=0;i<2;i++){
   const k=i?"y":"x";
   field(grid,labels[i],"number",r[k],v=>set(k,v),keys[i*2],keys[i*2+1])
  }
  field(right,"Corners","number",r.radius,v=>set("radius",v),0,18);
  if(keys[4]){
   const flag=scene==="Details"?"Model":scene==="Assistant"?"Log switch":"Close button";
   const order=scene==="Details"?["Left","Right"]:["Right","Left"];
   field(right,flag,order.map((v,i)=>[String(i),v]),String(+r.flip),v=>set("flip",!!+v))
  }
  const colours=node("div",right,null,"artTwo");
  field(colours,"Surface","color",r.surface,v=>set("surface",v));
  field(colours,scene==="Keyboard"?"Pressed":"Edge","color",r.edge,v=>set("edge",v));
  const palettes=node("div",right,null,"artChips");
  for(const [text,fill,edge] of [["Lagoon","#203641","#70e6da"],["Amber","#3e3027","#ffb469"],["Iris","#322b4b","#c9acff"]]){
   const b=button(palettes,text,()=>change(()=>{a.views??={};a.views[scene]={...r,surface:fill,edge}}));b.style.color=edge
  }
  button(right,"Apply finish to all panels",()=>change(()=>{
   a.views??={};for(const id of extra)a.views[id]={...a.views[id]||Art.viewStyle(id),surface:r.surface,edge:r.edge,radius:r.radius}
  }));
  button(right,"Restore native panel",()=>change(()=>{
   delete a.views[scene];if(!Object.keys(a.views).length)delete a.views
  })).disabled=!current;
  node("p",right,"These are layout samples. System alerts, print actions and reserved header buttons keep their protected locations.")
 }
 function livePanel(){
  node("h3",right,"Live type");
  const list=typefaces(),current=list[slot];
  const options=list.map((f,i)=>[i,(i+1)+" · "+f.name]);
  if(options.length<4)options.push([options.length,"Add typeface"]);
  field(right,"Typeface",options,slot,v=>{
   slot=+v;targets=list[slot]?.targets??([1,2,4,8,16,32,64].find(t=>!list.some(f=>f.targets&t))||1);
   restoreGlyphs();show()
  });
  field(right,"Imported glyphs",[[1,"32 × 36"],[2,"64 × 72"]],resolution,v=>resolution=+v);
  node("p",right,"Use a local font for changing text. Missing letters fall back to the printer font.");
  const styles=node("div",right,null,"artTwo");
  button(styles,"Seven segment",()=>change(()=>{saveFace(instrumentDigits(false,targets,resolution))}));
  button(styles,"Dot matrix",()=>change(()=>{saveFace(instrumentDigits(true,targets,resolution))}));
  button(right,"Load font…",()=>filePicker(".ttf,.otf,.woff,.woff2",false,async files=>{
   const f=files[0];if(f.size>8388608)throw Error("Choose a font under 8 MiB");
   const data=await f.arrayBuffer();
   const face=new FontFace("StudioArt"+revision,data);
   await face.load();return ()=>{if(font)document.fonts.delete(font);font=face;document.fonts.add(font);fontName=f.name;show()}
  }));
  if(fontName)node("p",right,fontName);
  const sets={Digits:"",Latin:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",Polish:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzĄĆĘŁŃÓŚŹŻąćęłńóśźż",Cyrillic:"АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя"};
  Object.assign(sets,{
   "Western Europe":sets.Latin+"ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŒœ",
   "Central Europe":sets.Polish+"ÁÄČĎÉĚÍĹĽŇÓÔÖŐŔŘŠŤÚŮÜŰÝŽáäčďéěíĺľňóôöőŕřšťúůüűýž",
   Greek:"ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρςστυφχψωάέήίόύώϊϋΆΈΉΊΌΎΏ",
   Hebrew:"אבגדהוזחטיךכלםמןנסעףפץצקרשת",
   "CJK sample":"打印设置文件温度喷嘴耗材模型开始暂停恢复取消加热完成主页工具校准印刷設定ホームファイルノズルベッド移動출력설정파일온도"
  });
  if(current)sets["Saved characters"]=current.chars;
  else if(charset==="Saved characters")charset="Polish";
  field(right,"Alphabet",Object.keys(sets),charset,v=>{charset=v});
  field(right,"Extra letters","text",extras,v=>{extras=v});
  right.lastElementChild.querySelector("input").maxLength=192;
  const checks=node("div",right,null,"liveChecks");
  for(const [i,title] of ["Temperatures","Print time and progress","File names","Panel titles","Card headings","Button labels","Other text"].entries()){
   const lab=node("label",checks),cb=node("input",lab);cb.type="checkbox";cb.checked=!!(targets&(1<<i));
   lab.append(document.createTextNode(title));cb.onchange=()=>{
    targets^=1<<i;
    if(current&&targets)change(()=>{current.targets=targets});
    else if(!targets){cb.checked=true;targets=1<<i;notice("Choose one group or remove the live typeface.")}
   }
  }
  button(right,current?"Replace live type":"Apply live type",()=>{
   if(!font)return notice("Choose a local font first.");
   change(()=>{saveFace(liveAtlas(font.family,fontName,targets,sets[charset]+extras.replaceAll(" ",""),resolution,charset==="Saved characters"))})
  },"primary").disabled=!font;
  if(current){
   node("p",right,current.name+"   ·   "+current.chars.length+" glyphs   ·   "+(current.hd?"64 × 72":"32 × 36"));
   const face=node("div",right,null,"liveDemo");
   face.append(typeProof(current,"216°  62%",32,"#9aeadd",212),typeProof(current,"Gear 04 · 12:45",19,"#e1e9ee",212));
   button(right,"Remove live type",()=>change(()=>saveFace(null)))
  }
 }
 let metricIndex=0;
 function metricPanel(){
  const metrics=a.design?.metrics||[];
  const items=metrics.filter(v=>v.page===scene);
  if(!["Home","Print","Motion","Files","Settings"].includes(scene))return;
  node("h4",right,"Live printer data");
  function addMetric(compact,action){
   change(()=>{
    if(metrics.length>=12)throw Error("Limit of 12 live fields per theme");
    if(compact)for(const r of draft.pages.Home)if(["nozzle","temperature","filament"].includes(r.id))r.h=98;
    const used=metricSpace(draft,scene).concat(items);
    const gaps=used.filter(r=>["nozzle","temperature","filament"].includes(r.id))
     .map(r=>[r.x,r.y+r.h+3,r.w,32]);
    const slot=gaps.find(r=>slotClear(used,r))||placeControl(used,[64,175,124,32])||placeControl(used,[64,175,84,action?32:24]);
    if(!slot)throw Error("Make space for a live field first");
    const [x,y,w,h]=slot;
    a.design??={};a.design.metrics??=[];
    a.design.metrics.push({page:scene,source:scene==="Home"?0:2,x,y,w,h,size:0,radius:8,fill:"#20252b",ink:"#ffffff",bar:scene==="Print"});
    if(action)Object.assign(a.design.metrics.at(-1),{action,source:0,bar:false});
    metricIndex=items.length
   })
  }
  function compactDock(action){change(()=>{
   const nav=draft.pages[scene].filter(r=>r.id.startsWith("nav")).sort((a,b)=>a.y-b.y);
   if(metrics.length>=12||nav.length!==5||nav.some(r=>r.x!==nav[0].x||r.w!==56||r.h!==64))throw Error("Use a standard side dock with five full-height tabs");
   nav.forEach((r,i)=>{r.y=i*52;r.h=52});
   const x=nav[0].x,y=262;
   if(!slotClear(draft.pages[scene].concat(items),[x,y,56,56]))throw Error("Dock space occupied");
   a.design??={};a.design.metrics??=[];
   a.design.metrics.push({page:scene,source:2,x,y,w:56,h:56,size:0,radius:16,fill:"#20252b",ink:"#d4ff33",bar:false,ring:true});
   if(action)Object.assign(a.design.metrics.at(-1),{action,source:0,ring:false});
   metricIndex=items.length
  })}
  if(scene!=="Home"){
   button(right,"Compact dock and add progress ring",()=>compactDock());
   button(right,"Compact dock and add button",()=>compactDock(scene==="Print"?"Pause":"Home"))
  }
  button(right,"Add live field",()=>addMetric(false));
  const actions=Art.actions.filter((name,i)=>i<5||(scene==="Home"?i<7:scene==="Print"&&i>=7));
  button(right,"Add action button",()=>addMetric(false,scene==="Home"?"Files":"Home"));
  if(scene==="Home"){
   button(right,"Compact cards and add field",()=>addMetric(true));
   button(right,"Compact cards and add button",()=>addMetric(true,"Files"))
  }
  if(!items.length)return;
  metricIndex=Math.min(items.length-1,metricIndex);
  field(right,"Live field",items.map((v,i)=>[i,(i+1)+" · "+(v.action||Art.signals[v.source])]),metricIndex,i=>{metricIndex=+i;show()});
  const v=items[metricIndex];
  node("p",right,"Drag a field to move it. Drag its striped corner to resize.","device-note");
  if(v.action){
   field(right,"Button action",actions.map(name=>[name,name]),v.action,name=>change(()=>v.action=name));
   node("p",right,"The printer supplies the translated label and checks availability. A theme cannot send commands.","device-note")
  }else field(right,"Printer value",Art.signals.map((name,i)=>[i,name]),v.source,i=>change(()=>{v.source=+i;if(v.source!==2){v.bar=false;delete v.ring}}));
  if(v.source===2){
   const choices=[[0,"Text"],[1,"Bar"]];
   if(v.w===v.h&&v.w>=[56,72,96][v.size])choices.push([2,"Ring"]);
   field(right,"Progress style",choices,v.ring?2:+v.bar,i=>change(()=>{v.bar=+i===1;v.ring=+i===2}))
  }
  for(const [key,label,lo,hi] of [["x","X",0,480-v.w],["y","Y",0,320-v.h],["w","Width",v.action?(v.page!=="Home"&&v.h>=56?56:84):44,480-v.x],["h","Height",Math.max(v.action?(v.w<84?56:32):0,[24,32,48][v.size]),320-v.y],["radius","Radius",0,Math.min(24,v.w>>1,v.h>>1)]]){
   field(right,"Field "+label,"number",v[key],n=>change(()=>{v[key]=n;if(v.ring&&(key==="w"||key==="h"))v.w=v.h=n;v.radius=Math.min(v.radius,v.w>>1,v.h>>1)}),lo,hi)
  }
  if(!v.action)field(right,"Field background %","number",v.opacity??100,n=>change(()=>{if(n===100)delete v.opacity;else v.opacity=n}),0,100);
  field(right,"Field size",[[0,"Normal"],[1,"Medium"],[2,"Large"]].filter(([i])=>(v.ring?[56,72,96]:[24,32,48])[i]<=v.h),v.size,i=>change(()=>v.size=+i));
  for(const key of ["fill","ink"])field(right,"Field "+key,"color",v[key],c=>change(()=>v[key]=c));
  node("p",right,"Drag to align with nearby edges. Hold Alt for pixel precision.");
  const taken=metricSpace(draft,scene);
  for(const item of items){
   if(slotClear(taken,[item.x,item.y,item.w,item.h]))taken.push(item);
   else{
    const label=item.action||Art.signals[item.source];
    const slot=Art.nearestLiveSlot(draft,metrics.indexOf(item));
    node("p",right,label+" hidden due to overlap. "+(slot?"Free space at X "+slot[0]+", Y "+slot[1]+".":"Make space or reduce the field size."),"bad");
    if(slot)button(right,"Move "+label+" to free space",()=>change(()=>{
     [item.x,item.y]=slot;metricIndex=items.indexOf(item)
    }))
   }
  }
  button(right,v.action?"Remove button":"Remove field",()=>change(()=>{metrics.splice(metrics.indexOf(v),1);if(!metrics.length)delete a.design.metrics}))
 }
 function interfacePanel(){
  const panelAccent=FluidThemes.accent(draft.accent);
  metricPanel();
  field(right,"Tile colours",[[0,"Classic"],[1,"Individual"]],a.design?.tiles?1:0,v=>change(()=>{
   a.design??={};
   if(+v){
    a.design.tiles=["#d4ff33","#b77bff","#f45b9a","#7cc4fa","#ff9f43","#f7f7f5","#ff9f43","#d4ff33","#7cc4fa","#f45b9a","#b77bff","#f7f7f5"];
    if(a.design.settings!==4)a.design.settings=3;
    a.design.heatGrid=1;
    if(scene!=="Print")scene="Settings"
   }else delete a.design.tiles
  }));
  if(a.design?.tiles)["Personalization","Network","Printer","Information","System","FluidU1 Labs",...[0,1,2,3].map(i=>toolTag(i)),"Bed","Chamber"].forEach((label,i)=>
   field(right,label+" tile","color",a.design.tiles[i],c=>change(()=>{a.design.tiles[i]=c;scene=i<6?"Settings":"Print"})));
  if(a.design?.tiles){
   const details=node("details",right,null,"calibrationSample");
   node("summary",details,"Calibration preview");
   const selected=new Set();
   const state=node("p",details,"Select one or more checks");
   for(const [index,name] of ["Tool offsets","Vibration","Bed leveling","Motor noise"].entries()){
    const btn=node("button",details,name),bg=a.design.tiles[index];
    btn.type="button";btn.setAttribute("aria-pressed","false");
    Object.assign(btn.style,{display:"block",width:"100%",textAlign:"left",background:bg,color:tileInk(bg),border:"none",borderRadius:"12px",padding:"9px",margin:"5px 0"});
    btn.onclick=()=>{
     if(selected.has(index))selected.delete(index);else selected.add(index);
     btn.setAttribute("aria-pressed",String(selected.has(index)));
     btn.textContent=(selected.has(index)?"✓ ":"")+name;
     state.textContent=selected.size?selected.size+" selected · preview only":"Select one or more checks"
    }
   }
   const running=node("div",details,"◌  Homing calibration");
   Object.assign(running.style,{background:a.design.tiles[2],color:tileInk(a.design.tiles[2]),padding:"14px",borderRadius:"20px",marginTop:"12px"})
  }
  field(right,"Card backgrounds",[[0,"Classic"],[1,"Individual"]],a.design?.surfaces?1:0,v=>change(()=>{
   a.design??={};
   if(+v){
    a.design.surfaces=["#503825","#3e3457","#582c43","#243d50","#493733","#344039","#283343","#303b4b"];
    if(scene!=="Files"){scene="Print";a.design.heatGrid=1}
   }else if(!Object.keys(a.design).filter(k=>k!=="surfaces").length)delete a.design;
   else delete a.design.surfaces
  }));
  if(a.design?.surfaces){
   node("p",right,"Text switches between light and dark. Temperature backgrounds apply to the grid. File colours follow list and grid views.");
   [...[0,1,2,3].map(i=>toolTag(i)),"Bed","Chamber","File list","File grid"].forEach((label,i)=>
    field(right,label+" background","color",a.design.surfaces[i],c=>change(()=>{
     a.design.surfaces[i]=c;
     if(i<6){scene="Print";a.design.heatGrid=1}
     else{scene="Files";gridPreview=i===7}
    })));
   field(right,"File preview",[[0,"List"],[1,"Grid"]],+gridPreview,v=>{gridPreview=!!+v;scene="Files";show()})
  }
  button(right,"Place Other beside bed",()=>change(()=>{
   const bed=draft.pages.Home.find(r=>r.id==="bed");
   if(bed.w<408)throw Error("Start with a bed card at least 408 px wide.");
   bed.w-=88;
   a.design??={};a.design.shortcut=6;
   a.design.other=[bed.x+bed.w+4,bed.y+Math.floor((bed.h-42)/2),84,42];
   scene="Home"
  }));
  field(right,"Component colours",[[0,"Classic"],[1,"Solid dock & pill"]],a.design?.paint?1:0,v=>change(()=>{
   a.design??={};
   if(+v){a.design.paint=["#ffffff","#15151a","#d4ff33","#111113","#16161b"];a.design.slide=1}
   else delete a.design.paint
  }));
  if(a.design?.paint)["Other fill","Other text","Dock fill","Dock icon","Dock label"].forEach((label,i)=>
   field(right,label,"color",a.design.paint[i],v=>change(()=>{a.design.paint[i]=v})));
  if(a.design?.chip===3){
   field(right,"Sticker colours",[[0,"Standard"],[1,"Custom"]],a.design?.sticker?1:0,v=>change(()=>{
    const d=a.design;
    if(+v)d.sticker=["#d4ff33","#111113","#ffffff","#d7dfe4","#111113"];
    else delete d.sticker
   }));
   if(a.design.sticker)["Loaded fill","Loaded ink","Sticker outline","Empty fill","Empty ink"].forEach((label,i)=>
    field(right,label,"color",a.design.sticker[i],v=>change(()=>{a.design.sticker[i]=v})));
  }
  const toggle=["Off","On"];
  for(const [key,label,options] of [
   ["heading","Headings",["Default","Accent","Muted","Italic last word","Uppercase cards","Uppercase cards + italic titles"]],["value","Values",["Default","Compact","Large"]],
   ["chip","Status",["Default","Pill","Square","Sticker"]],["marker","Tool marker",["Default","Bar","Dot","Underline"]],
   ["spool","Spool",["Default","Small","Framed","Ring"]],["nozzleNames","Nozzle names",toggle],["mutedTarget","Muted target",toggle],["labels","Localized dock",toggle],["bounce","Press bounce",toggle],["tapBurst","Pause / resume burst",toggle],["jelly","Jelly press and release",toggle],["springControls","Spring controls",toggle],
   ["slide","Sliding marker",toggle],["shortcut","Other shortcut",["Right","Left","Icon","Below nozzle","Below temperature","Below filament","Free position"]],
   ["pillTabs","Rounded source tabs",toggle],["files","File rows",["Default","Small thumbnails","Roomy","Cards","Nozzle dots"]],["settings","Settings rows",["Default","Compact","Roomy","Category tiles","Category tiles + Labs grid"]],["heatGrid","Temperature grid",toggle],["hero","Print progress",["Classic","Hero ring · left","Hero ring · right"]],["readyTiles","Idle shortcuts",toggle],["fileAccent","Italic file extension",toggle],
   ["smallUnits","Small nozzle unit",toggle],["saver","Home wallpaper on idle",toggle]
  ])field(right,label,options.map((v,i)=>[i,v]),a.design?.[key]||0,v=>change(()=>{
   a.design??={};if(+v)a.design[key]=+v;else delete a.design[key];
   if(key==="shortcut"){
    scene="Home";
    if(+v===6){
     const rows=draft.pages.Home;
     const slots=["temperature","nozzle","filament"].map(id=>rows.find(r=>r.id===id)).map(r=>[r.x,r.y+r.h+1,Math.min(220,r.w),36]);
     a.design.other=slots.find(rect=>slotClear(rows,rect))||[196,174,132,36]
    }else delete a.design.other
   }
   if(["chip","smallUnits","marker","spool","nozzleNames","mutedTarget"].includes(key))scene="Home";
   if(key==="files"||key==="pillTabs")scene="Files";
   if(key==="settings")scene="Settings";
   if(key==="readyTiles"){idlePreview=!!+v;scene="Print"}
   if(key==="springControls")scene="Motion";
   if(key==="jelly"&&+v)delete a.design.bounce;
   if(key==="bounce"&&+v)delete a.design.jelly;
   if(key==="tapBurst"||key==="heatGrid"||key==="hero"||key==="fileAccent"){scene="Print";idlePreview=false}
   if(!Object.keys(a.design).length)delete a.design
  }));
  if(a.design?.files===4){
   const details=node("details",right,null,"materialCheckSample");
   node("summary",details,"Pre-print material check");
   node("p",details,"Red means a mismatch. Grey means missing information. Warning colours stay fixed.");
   ["PLA","PLA Matte","PETG Carbon Fiber","PLA Support"].forEach((name,i)=>{
    const row=node("div",details);
    Object.assign(row.style,{display:"grid",gridTemplateColumns:"36px 1fr 1.4fr",gap:"4px",marginBottom:"4px"});
    const sample=(text,fill,border)=>{
     const item=node("span",row,text);
     Object.assign(item.style,{padding:"8px 3px",background:fill,color:sourceTabInk(fill),borderRadius:"10px",textAlign:"center",fontSize:"12px",boxShadow:border?"inset 0 0 0 2px "+border:"none"});
     return item
    };
    sample("T"+(numberBase+i),a.design.tiles?.[i]||"#34434b").dataset.slot=i;
    const unknown=i===1?null:"#86949c";
    sample(["3 colours","#72D58B","#5DA9FA","#BE91EF"][i],unknown?"#29353d":a.design.surfaces?.[6]||"#29353d",unknown);
    sample(name,unknown?"#29353d":a.design.surfaces?.[7]||"#29353d",i===0?"#f06464":unknown)
   })
  }
  if(a.design?.files===4){
   const details=node("details",right,null,"materialCheckSample");
   node("summary",details,"Assign a nozzle");
   const info=node("p",details,"Select a nozzle with the same material type. PLA");
   const fill=a.design.surfaces?.[7]||"#29353d";
   Object.assign(info.style,{background:fill,color:sourceTabInk(fill),padding:"8px",borderRadius:"12px",border:"1px solid "+panelAccent});
   const options=[];
   function paintChoice(index){
    options.forEach((item,i)=>{
     const picked=i===index,bg=i>=2?"#263139":picked?panelAccent:fill,fg=i>=2?"#b1bfc6":sourceTabInk(bg);
     Object.assign(item.style,{background:bg,color:fg,boxShadow:picked?"inset 0 0 0 2px "+fg:"none",opacity:"1"});
     item.setAttribute("aria-pressed",String(picked));
     item.lastChild.textContent=picked?"●":""
    })
   }
   for(const [i,name] of ["PLA","PLA","PETG Carbon Fiber","PLA Matte"].entries()){
    const item=node("button",details);
    item.type="button";item.disabled=i>=2;
    Object.assign(item.style,{display:"flex",alignItems:"center",width:"100%",gap:"8px",marginBottom:"4px",padding:"6px",borderRadius:"12px",border:"none"});
    const badge=node("span",item,"T"+(numberBase+i));badge.dataset.slot=i;
    const bg=i<2&&a.design.tiles?.[i];
    if(bg)Object.assign(badge.style,{background:bg,color:sourceTabInk(bg),borderRadius:"8px",padding:"3px 6px"});
    node("span",item,name);node("span",item).style.marginLeft="auto";
    item.onclick=()=>paintChoice(i);options.push(item)
   }
   paintChoice(1)
  }
  if(a.design?.pillTabs){
   node("small",right,"Rounded tabs also style filament controls and recovery dialogs.");
   recoverySample(right,panelAccent)
  }
  if(a.design?.pillTabs||a.design?.nozzleNames)filamentSample(right,a.design,panelAccent,numberBase);
  if(a.design?.settings>=3){
   timezoneSample(right,a.design,panelAccent);
   wifiSample(right,a.design,panelAccent);
   systemSample(right,a.design);
   appearanceSample(right,a.design,panelAccent);
   displaySample(right,a.design,panelAccent);
   updateSample(right,panelAccent)
  }
  if(a.design?.files===4)viewerSample(right,a.design,panelAccent,numberBase);
  if(a.design?.tapBurst)button(right,"Preview tap burst",()=>{
   const area=$("artDesk").querySelector('[data-id="actions"]');
   if(area)tapBurst(area,area.clientWidth/4,area.clientHeight/2)
  });
  if(a.design?.slide&&a.design?.paint)button(right,"Preview calibration lock",()=>{
   const view=$("artDesk"),tab=view.querySelector('[data-id="nav3"]');
   if(!tab)return;
   view.querySelector(".lockSample")?.remove();
   const badge=node("div",tab,null,"lockSample"),fill=a.design.paint[2],ink=sourceTabInk(fill);
   Object.assign(badge.style,{position:"absolute",pointerEvents:"none",right:"4px",top:"3px",width:"22px",height:"22px",borderRadius:"50%",boxSizing:"border-box",border:"1px solid "+ink,background:fill,zIndex:9});
   const arch=node("span",badge),body=node("span",badge);
   Object.assign(arch.style,{position:"absolute",left:"6px",top:"3px",width:"8px",height:"9px",boxSizing:"border-box",border:"2px solid "+ink,borderRadius:"4px"});
   Object.assign(body.style,{position:"absolute",left:"4px",top:"9px",width:"12px",height:"8px",background:ink,borderRadius:"2px"});
   if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const glyph=tab.querySelector("svg,img")||badge;
    glyph.animate([0,4,0,-4,0].map(x=>({translate:x+"px 0"})),{duration:400/3,iterations:3})
   }
   setTimeout(()=>badge.remove(),1000)
  });
  field(right,"Preview numbering",[[0,"0–3"],[1,"1–4"]],numberBase,v=>{
   numberBase=Number(v);preview();
   right.querySelector(".filamentSample")?.dispatchEvent(new CustomEvent("numbering",{detail:numberBase}));
   right.querySelectorAll(".materialCheckSample [data-slot],.viewerSample [data-slot]").forEach(el=>el.textContent=toolTag(el.dataset.slot));
   for(const input of right.querySelectorAll(".artField [data-tool-label]")){
    const label=toolTag(input.dataset.toolLabel)+" "+input.dataset.role;
    input.setAttribute("aria-label",label);input.parentElement.firstChild.nodeValue=label
   }
   for(const option of right.querySelectorAll("option[data-tool-index]"))option.textContent=toolTag(option.dataset.toolIndex)
  });
  node("small",right,"Preview only. The printer follows its own tool numbering.");
  if(a.design?.springControls){
   const sample=node("div",right,null,"springSample");
   Object.assign(sample.style,{display:"flex",gap:"6px",alignItems:"center",padding:"8px 0"});
   const tint=panelAccent,off="#44535b",easing="cubic-bezier(.34,1.56,.64,1)";
   const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
   const alarmPreview=node("button",right,"Warning pulse","alarmSample");
   alarmPreview.type="button";
   alarmPreview.onclick=()=>{
    alarmPreview.parentElement.querySelector(".alarmStage")?.remove();
    const stage=node("button",alarmPreview.parentElement,null,"alarmStage");
    alarmPreview.after(stage);
    stage.type="button";
    Object.assign(stage.style,{display:"block",width:"100%",height:"116px",background:"#2a0a14",color:"#f0f4f6",border:"none"});
    const mark=node("span",stage,"⚠");
    Object.assign(mark.style,{display:"block",fontSize:"38px",color:"#ffbe72",lineHeight:"46px"});
    node("span",stage,"Alarm preview · Close");
    if(!reduce()){
     stage.animate([{backgroundColor:"#2a0a14"},{backgroundColor:"#5a1226"}],{duration:1000,iterations:Infinity,direction:"alternate"});
     mark.animate([0,-3,3,-2,2,0,0,0,0,0,0].map(x=>({transform:"translateX("+x+"px)"})),{duration:500,iterations:Infinity})
    }
    const close=()=>stage.remove();
    stage.onclick=close;
    setTimeout(close,6000)
   };
   const caret=node("span",right,"Text cursor ","caretSample");
   Object.assign(caret.style,{display:"block",padding:"6px 0"});
   const blink=node("span",caret,"▏");
   if(!reduce())blink.animate([{opacity:1},{opacity:0,offset:.5},{opacity:1}],{duration:1000,easing:"steps(1,end)",iterations:Infinity});
   const demo=node("button",right,"Preview messages","noteSample");
   demo.type="button";
   demo.onclick=()=>{
    const parent=demo.parentElement;
    parent.querySelector(".noteStage")?.remove();
    const stage=node("div",parent,null,"noteStage");
    demo.after(stage);
    Object.assign(stage.style,{position:"relative",height:"104px",overflow:"hidden",pointerEvents:"none"});
    const note=node("div",stage,"Notification"),chip=node("div",stage,"PARK");
    Object.assign(note.style,{margin:"6px",padding:"6px",background:"#f7f7f5",color:"#111113",borderRadius:"9px",textAlign:"center"});
    Object.assign(chip.style,{width:"fit-content",margin:"14px auto",padding:"6px 16px",background:tint,color:tileInk(tint),borderRadius:"7px",transform:"rotate(-2deg)"});
    if(!reduce()){
     note.animate([{transform:"translateY(-48px)"},{transform:"none"}],{duration:500,easing});
     chip.animate([{opacity:0,translate:"0 10px"},{opacity:1,translate:"0 0",offset:.1},{opacity:1,offset:.8},{opacity:0}],{duration:2200,fill:"forwards"})
    }
    setTimeout(()=>stage.remove(),3000)
   };
   const chips=node("div",right,null,"chipSample");
   Object.assign(chips.style,{display:"flex",gap:"5px",marginBottom:"8px"});
   const tone=node("input",right,null,"toneSample");
   tone.type="range";tone.min="0";tone.max="359";tone.value="216";
   tone.setAttribute("aria-label","Preview hue");
   const degrees=node("output",right);
   const previewHue=()=>{
    degrees.textContent=tone.value+"°";
    for(const c of chips.children)c.style.boxShadow=c.dataset.hue===tone.value?"inset 0 0 0 2px white":"none";
   };
   tone.oninput=previewHue;
   for(const hue of [0,27,82,165,216,286]){
    const chip=node("button",chips);
    chip.type="button";chip.dataset.hue=hue;chip.setAttribute("aria-label","Preview "+hue+"°");
    Object.assign(chip.style,{background:"hsl("+hue+" 92% 61%)",padding:"0",borderRadius:"7px",height:"36px",flex:"1",border:"0"});
    chip.onclick=()=>{
     tone.value=String(hue);previewHue();
     chip.getAnimations().forEach(x=>x.cancel());
     if(!reduce())chip.animate([{transform:"scale(.71)"},{transform:"scale(1)"}],{duration:350,easing})
    }
   }
   previewHue();
   const sw=node("button",sample);sw.type="button";sw.setAttribute("role","switch");
   sw.setAttribute("aria-label","Preview switch");sw.setAttribute("aria-checked","false");
   Object.assign(sw.style,{background:off,width:"48px",height:"26px",padding:"2px",border:"none",borderRadius:"16px",flex:"none"});
   const knob=node("span",sw);
   Object.assign(knob.style,{display:"block",width:"22px",height:"22px",borderRadius:"50%",background:"white"});
   sw.onclick=()=>{
    const on=sw.getAttribute("aria-checked")!=="true";
    sw.setAttribute("aria-checked",String(on));
    sw.style.transition=reduce()?"none":"background-color 200ms linear";
    sw.style.backgroundColor=on?tint:off;
    knob.style.transition=reduce()?"none":"transform 400ms "+easing;
    knob.style.transform=on?"translateX(22px)":"none";
    knob.style.background=on?Art.readable("#ffffff",tint):"#ffffff"
   };
   const bar=node("div",sample);
   Object.assign(bar.style,{display:"flex",position:"relative",background:off,borderRadius:"8px",overflow:"hidden",flex:"1"});
   const indicator=node("span",bar,null,"stepMarker");
   Object.assign(indicator.style,{position:"absolute",inset:"0 auto 0 0",width:"33.3333%",background:tint,borderRadius:"8px",transform:"translateX(100%)"});
   const buttons=["0.1","1","10"].map((text,i)=>{
    const b=node("button",bar,text);b.type="button";
    Object.assign(b.style,{position:"relative",flex:"1",background:"transparent",border:0,padding:"6px 0",minWidth:0});
    b.onclick=()=>select(i);return b
   });
   function select(i){
    indicator.style.transition=reduce()?"none":"transform 400ms "+easing;
    indicator.style.transform="translateX("+i*100+"%)";
    buttons.forEach((b,j)=>{b.style.color=i===j?Art.readable("#111113",tint):"white";b.setAttribute("aria-pressed",String(i===j))})
   }
   select(1)
  }
  if(a.design?.readyTiles)field(right,"Print preview",[[0,"Printing"],[1,"Idle"]],+idlePreview,v=>{idlePreview=!!+v;scene="Print";show()});
  if(a.design?.other){
   const rect=a.design.other;
   const free=slotClear(draft.pages.Home,rect);
   node("p",right,free?"Drag Other on the Home preview or set its bounds.":"Move Other into a free area. The printer looks for free space, then falls back to the bed bar.",free?"":"bad");
   for(const [i,title] of ["X","Y","Width","Height"].entries()){
    field(right,"Other "+title,"number",rect[i],v=>change(()=>{
     rect[i]=v;rect[0]=Math.min(rect[0],480-rect[2]);rect[1]=Math.min(rect[1],320-rect[3]);scene="Home"
    }),[0,0,84,36][i],[480-rect[2],320-rect[3],220,80][i])
   }
  }
  const options=(key,label,values,view)=>{
   field(right,label,values.map((v,i)=>[i,v]),a.design?.[key]||0,v=>change(()=>{
    a.design??={};if(+v)a.design[key]=+v;else delete a.design[key];
    if(!Object.keys(a.design).length)delete a.design;
    if(view)scene=view
   }))
  };
  node("h3",right,"Inside a card");
  field(right,"Edit card",["nozzle","temperature","filament"],cardId,v=>{cardId=v;scene="Home";show()});
  options(cardId+"Heading","Title colour",["Inherit","Accent","Muted","White"],"Home");
  const align=["Inherit","Left","Centre","Right"];
  options(cardId+"Align","Title and value",align,"Home");
  options(cardId+"Footer","Footer alignment",align,"Home");
  options(cardId+"Value","Value size",["Inherit","Small","Medium","Fit large"],"Home");
  options(cardId+"Inset","Side inset",Array.from({length:9},(_,i)=>i+" px"),"Home");
  node("h3",right,"Finish");
  options("dockSize","Dock type",["Standard","Small","Large"]);
  const radii=["Default","Square","10 px","20 px"];
  if(a.design?.files===3)options("fileCorners","File corners",radii,"Files");
  const arrange=(key,names,view)=>{
   const list=a.design[key]??[0,1,2,3,4,5];
   node("h3",right,view+" · tile order");
   for(const [i,item] of list.entries())field(right,"Position "+(i+1)+" · "+view,names.map((v,n)=>[n,v]),item,v=>change(()=>{
    const next=list.slice(),j=next.indexOf(+v);
    [next[i],next[j]]=[next[j],next[i]];a.design[key]=next;scene=view
   }))
  };
  if(a.design?.settings>=3){
   options("tileStyle","Category colours",["Colour","Dark · colour icons","Dark · accent icons"],"Settings");
   options("tileCorners","Category corners",radii,"Settings");
   arrange("tileOrder",["Personalization","Network","Printer","Information","System","FluidU1 Labs"],"Settings")
  }
  if(a.design?.heatGrid){
   options("heatCorners","Temperature corners",radii,"Print");
   arrange("heatOrder",[...[0,1,2,3].map(i=>toolTag(i)),"Bed","Chamber"],"Print")
  }
  node("p",right,"Select Saver in View for custom clock artwork. Otherwise enable the first full-screen still Home background. Touch and sleep follow printer settings.")
 }
 let editing=null,bold=false,accent=false,accentInk="#ff833d",accentSize=26,useLocal=null;
 function startLettering(l){
  editing=l;useLocal=null;
  if(l){
   const t=l.lettering;
   text=t.value;size=t.size;letter=t.ink;bold=t.bold;accent=t.accent;
   accentSize=t.accentSize;accentInk=t.accentInk;useLocal=t.local
  }
  mode="Type";show()
 }
 function typePanel(){
  if(editing&&editing!==layer()){editing=null;useLocal=null}
  livePanel();node("h3",right,editing?"Edit lettering":"Custom lettering");
  field(right,"Text","text",text,v=>{text=v;illustrate()});
  field(right,"Size px","number",size,v=>{size=v;illustrate()},8,120);
  field(right,"Colour","color",letter,v=>{letter=v;illustrate()});
  field(right,"Weight",["regular","bold"],bold?"bold":"regular",v=>{bold=v==="bold";illustrate()});
  field(right,"Last word",["normal","italic"],accent?"italic":"normal",v=>{accent=v==="italic";show()});
  if(accent){
   field(right,"Accent size px","number",accentSize,v=>{accentSize=v;illustrate()},8,120);
   field(right,"Accent ink","color",accentInk,v=>{accentInk=v;illustrate()})
  }
  const local=useLocal??!!font;
  if(font||local)field(right,"Lettering font",[["system","System sans"],["local","Loaded font"]],local?"local":"system",v=>{useLocal=v==="local";show()});
  const area=node("div",right,null,"artText");let pic;
  function illustrate(){
   if(local&&!font){area.textContent="Load the original font again or select System sans.";return}
   const probe=artCanvas(1,1).getContext("2d"),split=accent?text.trimEnd().lastIndexOf(" ")+1:text.length;
   let x=0,left=0,end=0,up=0,down=0;
   const runs=[];
   for(const last of [false,true]){
    const value=last?text.slice(split):text.slice(0,split);if(!value)continue;
    const px=last?accentSize:size;
    probe.font=(last?"italic ":"")+(bold?"bold ":"")+px+"px "+(local?font.family:"sans-serif");
    const m=probe.measureText(value);
    runs.push({value,x,font:probe.font,ink:last?accentInk:letter});
    left=Math.min(left,x-m.actualBoundingBoxLeft);end=Math.max(end,x+m.actualBoundingBoxRight);
    up=Math.max(up,m.actualBoundingBoxAscent);down=Math.max(down,m.actualBoundingBoxDescent);x+=m.width
   }
   const scale=Math.min(1,472/Math.max(1,end-left),312/Math.max(1,up+down));
   pic=artCanvas(Math.ceil((end-left)*scale)+8,Math.ceil((up+down)*scale)+8);
   const ctx=pic.getContext("2d");ctx.translate(4,4);ctx.scale(scale,scale);
   for(const r of runs){ctx.font=r.font;ctx.fillStyle=r.ink;ctx.fillText(r.value,r.x-left,up)}
   area.replaceChildren(pic)
  }
  illustrate();
  button(right,editing?"Update lettering":"Add lettering",()=>{
   if(!text.trim())return notice("Enter text first");
   if(!pic)return notice("Choose a font first");
   const w=pic.width,h=pic.height,lettering={value:text,size,ink:letter,bold,accent,accentSize,accentInk,local};
   const next={shape:"pixels",w,h,rgba:artPack([pic],w,h),lettering};
   if(editing){
    const l=editing;
    change(()=>{
     const shine=l.frames>1;
     Object.assign(l,next,{frames:1,name:l.name===l.lettering.value?text:l.name,x:Math.min(l.x,480-w),y:Math.min(l.y,320-h)});
     if(shine)a.layers[idx]=Art.shine(a,idx);
     editing=null;mode="Design"
    })
   }else add({...Art.layer(scene),name:text,...next,x:Math.floor((480-w)/2),y:Math.min(10,320-h)})
  });
  if(editing)button(right,"Cancel edit",()=>{editing=null;mode="Design";show()});
  node("p",right,"The project keeps editable text. Only pixels go to the printer. Reload custom fonts before editing.")
 }
 function show(){
  revision++;cancelAnimationFrame(raf);play=false;frame.classList.remove("running");
  screens.value=scene;previewState.value=stateView;back.disabled=!stackUndo.length;forward.disabled=!stackRedo.length;
  slot=Math.min(slot,typefaces().length,3);targets=typefaces()[slot]?.targets??targets;
  tell();layers();right.replaceChildren();
  const tabs=node("div",right,null,"artTabs");
  for(const s of ["Design","Motion","Type","Panels","UI"])button(tabs,s,()=>{mode=s;if(s==="Panels"&&!Art.viewLimits[scene]){scene="Labs";idx=-1}show()},mode===s?"on":"");
  ({Design:design,Motion:motion,Type:typePanel,Panels:viewPanel,UI:interfacePanel})[mode](layer());
  drawTime();cost();preview();
  const l=layer();
  if(mode==="Panels")tell("Layout sample   ·   Drag the preview to tune placement. Use Design to edit the artwork beneath it.");
  else if(l&&l.kind==="skin"&&l.a==="#f3f5ef")tell("Review colours on printer-supplied status text before submitting a light finish.");
  else if(!draft.pages[scene])tell("Previewing the backdrop only. System controls appear above the artwork on the device.");
  else if(l?.kind==="decor")tell("Decorations sit behind controls. Reduce Surface % in Design to show more of the backdrop.")
 }
 function resizeArtwork(l,w,h){
  if(w===l.w&&h===l.h)return;
  if(l.shape==="pixels"){
   if(4*w*h*l.frames>2096000)throw Error("Reduce the image size or frame count.");
   const frames=Array.from({length:l.frames},(_,j)=>artImage(l,j));
   l.rgba=artPack(frames,w,h)
  }
  l.w=w;l.h=h
 }
 frame.onpointerdown=e=>{
  if(e.button===0&&!play&&mode==="UI"&&a.design?.metrics){
   for(const el of frame.querySelectorAll(".liveMetric")){
    const b=el.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)continue;
    const metric=a.design.metrics[+el.dataset.metric],items=a.design.metrics.filter(v=>v.page===scene);
    metricIndex=items.indexOf(metric);
    const resize=e.clientX>=b.right-14*b.width/metric.w&&e.clientY>=b.bottom-14*b.height/metric.h;
    slotMove={id:e.pointerId,x:e.clientX,y:e.clientY,start:[metric.x,metric.y,metric.w,metric.h],
     sx:metric.w/b.width,sy:metric.h/b.height,old:snapshot(),metric,resize,radius:metric.radius,
     taken:metricSpace(draft,scene).concat(items.filter(v=>v!==metric))};
    frame.setPointerCapture(e.pointerId);e.preventDefault();return
   }
  }
  if(e.button===0&&!play&&mode==="UI"&&scene==="Home"&&a.design?.other){
   const box=frame.querySelector(".otherShortcut")?.getBoundingClientRect();
   if(box&&e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom){
    slotMove={id:e.pointerId,x:e.clientX,y:e.clientY,start:a.design.other.slice(),sx:a.design.other[2]/box.width,sy:a.design.other[3]/box.height,old:snapshot()};
    frame.setPointerCapture(e.pointerId);e.preventDefault()
   }
   return
  }
  if(e.button===0&&!play&&mode==="Panels"&&Art.viewLimits[scene]){
   panelMove={pointer:e.pointerId,x:e.clientX,y:e.clientY,start:a.views?.[scene]??Art.viewStyle(scene),old:snapshot()};
   frame.setPointerCapture(e.pointerId);e.preventDefault();return
  }
  const l=layer();if(e.button!==0||play||!l||l.kind!=="decor")return;
  const mark=e.target.closest(".artBounds");
  if(!mark)return;
  const b=frame.getBoundingClientRect();
  move={id:e.pointerId,x:e.clientX,y:e.clientY,sx:480/b.width,sy:320/b.height,left:l.x,top:l.y,before:snapshot()};
  if(e.target.closest(".artResize"))Object.assign(move,{mark,w:l.w,h:l.h,
   maxW:480-l.x-Math.max(0,...l.keys.map(k=>k[1])),maxH:320-l.y-Math.max(0,...l.keys.map(k=>k[2]))});
  frame.setPointerCapture(e.pointerId);e.preventDefault()
 };
 // Editor-only guides. Try both axes together, then either free axis.
 function alignLive(rect,raw){
  const {taken,metric:v,resize}=slotMove;
  const [x,y,w,h]=rect;
  const xs=new Map(),ys=new Map();
  function candidates(out,pos,len,origin,extent){
   const fixed=resize?len===slotMove.start[out===xs?2:3]:pos===slotMove.start[out===xs?0:1];
   const links=resize?[[pos+len,origin+extent],[pos+len,origin]]:
    [[pos,origin],[pos+len,origin+extent],[pos+len/2,origin+extent/2],[pos,origin+extent],[pos+len,origin]];
   for(const [a,b] of links)if(Number.isInteger(b-a)&&Math.abs(b-a)<=(raw||fixed?0:3)&&!out.has(b-a))out.set(b-a,b)
  }
  for(const other of taken){
   candidates(xs,x,w,other.x,other.w);
   candidates(ys,y,h,other.y,other.h)
  }
  const choices=[];
  for(const dx of [...xs.keys(),null])for(const dy of [...ys.keys(),null]){
   const delta=dx??dy??0;
   if(resize&&v.ring&&dx!=null&&dy!=null&&dx!==dy)continue;
   const box=resize?[x,y,w+(v.ring?delta:dx??0),h+(v.ring?delta:dy??0)]:[x+(dx??0),y+(dy??0),w,h];
   const [,,width,height]=box;
   if(width<44||height<[24,32,48][v.size]||v.ring&&width<[56,72,96][v.size])continue;
   if(v.action&&(height<32||width<84&&(v.page==="Home"||height<56||width<56)))continue;
   if(slotClear(taken,box))choices.push({box,guides:[xs.get(dx),ys.get(dy)],score:(dx==null?8:Math.abs(dx))+(dy==null?8:Math.abs(dy))})
  }
  return choices.sort((a,b)=>a.score-b.score)[0]
 }
 function showGuides(guides){
  guides.forEach((v,i)=>{
   if(v===undefined)return;
   const line=node("div",frame,null,"liveGuide");
   line.setAttribute("aria-hidden","true");
   Object.assign(line.style,{position:"absolute",pointerEvents:"none",zIndex:99,background:"#67efba",boxShadow:"0 0 2px #001c29"},
    i?{left:0,top:Math.min(319,v)+"px",width:"100%",height:"1px"}:{top:0,left:Math.min(479,v)+"px",height:"100%",width:"1px"})
  })
 }
 frame.onpointermove=e=>{
  if(slotMove?.id===e.pointerId){
   const {x,y,start:[left,top,w,h],sx,sy}=slotMove;
   const rect=[clamp(Math.round(left+(e.clientX-x)*sx),0,480-w),clamp(Math.round(top+(e.clientY-y)*sy),0,320-h),w,h];
   if(slotMove.metric){
    const v=slotMove.metric;
    if(slotMove.resize){
     const dx=Math.round((e.clientX-x)*sx),dy=Math.round((e.clientY-y)*sy);
     let width=clamp(w+dx,44,480-left),height=clamp(h+dy,[24,32,48][v.size],320-top);
     if(v.ring){
      width=height=clamp(w+(Math.abs(dx)>Math.abs(dy)?dx:dy),[56,72,96][v.size],Math.min(480-left,320-top))
     }else if(v.action){
      const compact=v.page!=="Home"&&width<84&&(height>=56||480-left<84);
      width=Math.max(width,compact?56:84);height=Math.max(height,compact?56:32)
     }
     rect[0]=left;rect[1]=top;rect[2]=width;rect[3]=height
    }
    const fit=alignLive(rect,e.altKey);
    if(!fit)return notice("Another control needs this space.");
    [v.x,v.y,v.w,v.h]=fit.box;
    if(slotMove.resize)v.radius=Math.min(slotMove.radius,v.w>>1,v.h>>1);
    tell(v.w+" × "+v.h+" px   ·   X "+v.x+"   Y "+v.y);
    preview();showGuides(fit.guides);return
   }else a.design.other=rect;
   preview();return
  }
  if(panelMove?.pointer===e.pointerId){
   const {x,y,start}=panelMove,[x0,x1,y0,y1]=Art.viewLimits[scene];
   a.views??={};a.views[scene]={...start,x:Math.round(Math.min(x1,Math.max(x0,start.x+e.clientX-x))),y:Math.round(Math.min(y1,Math.max(y0,start.y+e.clientY-y)))};
   preview();return
  }
  if(move?.id!==e.pointerId)return;
  const l=layer(),dx=(e.clientX-move.x)*move.sx,dy=(e.clientY-move.y)*move.sy;
  if(move.mark){
   if(l.shape==="pixels"){
    const scale=Math.min(move.maxW/l.w,move.maxH/l.h,1+(dx*l.w+dy*l.h)/(l.w*l.w+l.h*l.h));
    move.w=Math.max(1,Math.round(l.w*scale));move.h=Math.max(1,Math.round(l.h*scale))
   }else{
    move.w=clamp(Math.round(l.w+dx),1,move.maxW);move.h=clamp(Math.round(l.h+dy),1,move.maxH)
   }
   move.mark.style.width=move.w+"px";move.mark.style.height=move.h+"px";
   tell(move.w+" × "+move.h+" px");return
  }
  for(const [key,n,limit,pos] of [["x",1,480-l.w,move.left+dx],["y",2,320-l.h,move.top+dy]]){
   const stops=l.keys.map(k=>k[n]);
   l[key]=clamp(Math.round(pos),-Math.min(0,...stops),limit-Math.max(0,...stops))
  }
  preview()
 };
 frame.onpointerup=e=>{if(slotMove?.id===e.pointerId){const before=slotMove.old;slotMove=null;change(()=>{},before);return}if(panelMove?.pointer===e.pointerId){const before=panelMove.old;panelMove=null;change(()=>{},before);return}if(move?.id===e.pointerId){const {before,mark,w,h}=move;move=null;change(()=>{if(mark)resizeArtwork(layer(),w,h)},before)}};
 frame.onpointercancel=()=>{if(slotMove){revert(slotMove.old);slotMove=null;show()}if(panelMove){revert(panelMove.old);panelMove=null;show()}if(move){revert(move.before);move=null;show()}};
 dlg.onclose=()=>{cancelAnimationFrame(raf);if(font)document.fonts.delete(font);dlg.remove();render()};
 dlg.showModal();show()
}
$("artOpen").onclick=visuals;
let artLast=0;
setInterval(()=>{
 if(!sim||!runArt||!doc.art||document.hidden||$("artDesk")||["Error","Runout"].includes($("scenario").value))return;
 const speed=$("scenario").value==="Printing"?Math.min(8,doc.art.fps):doc.art.fps;
 if(performance.now()-artLast<1000/speed)return;
 artLast=performance.now();runArt(artLast,tick%101*10)
},40);

// Optional, explicitly paired local assistant. No network permissions or arbitrary paths.
const mcpBridge=(()=>{
 const api=FluidThemes.assistant,button=$("mcpOpen"),dlg=$("mcpDialog");
 const note=text=>{$("mcpNotice").textContent=text};
 const liveFolder="FluidU1-MCP",list=$("mcpSessions");
 let connection=null,folder=null,offered=null,viewing=null,selection=0;
 const embedded=!document.scripts[0].src;
 $("mcpSdk").hidden=!embedded;
 $("mcpSdk").onclick=()=>$("getSdk").click();
 if(!embedded&&location.protocol==="file:"){
  const p=decodeURIComponent(new URL(document.scripts[0].src).pathname);
  if(!location.host)$("mcpPath").value=p[2]===":"?p.slice(1):p;
  $("mcpSdkHint").textContent="Use the included sdk.js in a writable, private folder. You need Node.js 22 LTS or later."
 }
 function config(){
  const format=$("mcpFormat").value,script=$("mcpPath").value.trim().replace(/^"|"$/g,"");
  const valid=(script.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(script))&&/[\\/]sdk\.js$/i.test(script);
  $("mcpSnippet").value=valid?api.config(format,"node",script):"node sdk.js config "+format;
  $("mcpCopy").textContent=valid?"Copy configuration":"Copy command";
  $("mcpCopyStatus").textContent="";
  $("mcpConfigHint").textContent=valid?
   "Merge this entry into your client’s MCP configuration. Keep existing servers.":
   "Paste the full file path above or run this command in the SDK folder. Add its output to your client’s MCP configuration."
 }
 $("mcpFormat").onchange=$("mcpPath").oninput=config;
 $("mcpCopy").onclick=async()=>{
  const text=$("mcpSnippet");text.select();
  try{await navigator.clipboard.writeText(text.value);$("mcpCopyStatus").textContent="Copied"}
  catch{$("mcpCopyStatus").textContent="Use Ctrl+C or ⌘C"}
 };
 config();
 function update(){
  const ready=!!connection,review=connection?.access==="review";
  $("mcpSetup").hidden=ready;$("mcpLive").hidden=!ready;
  $("mcpState").className=ready?"online":"";
  $("mcpState").textContent=ready?(review?"Connected · Proposals":"Connected · Read only"):"Offline";
  button.classList.toggle("online",ready);button.classList.toggle("pending",!!offered);
  button.textContent=offered?"Review AI":ready?"AI · On":"AI · MCP";
  button.title=offered?"Review a proposed change":ready?"Connected · Manage AI access":"Local AI assistant via MCP";
  $("mcpWaiting").hidden=!!viewing;$("mcpReview").hidden=!viewing;
  $("mcpReviewNow").hidden=!offered;
  $("mcpClient").textContent=ready?connection.label:"";
  $("mcpExample").textContent=review?
   "“Inspect my theme. Make the accent mint green, move the Home toolbar to the bottom and show me a proposal.”":
   "“Inspect my theme and tell me which controls could benefit from higher contrast.”";
  if(!viewing)for(const id of ["mcpBefore","mcpAfter","mcpDelta","mcpScene"])$(id).replaceChildren()
 }
 function disconnect(reason=""){
  const c=connection;
  selection++;connection=folder=offered=viewing=null;
  if(c){clearTimeout(c.timer);c.session.close();c.unlock?.()}
  list.replaceChildren();node("option",list,"No session selected");
  list.disabled=$("mcpConnect").disabled=true;
  $("mcpAccess").value="read";
  note(reason);update()
 }
 window.addEventListener("pagehide",()=>disconnect());
 const available=typeof window.showDirectoryPicker==="function";
 if(!available){
  $("mcpFolder").disabled=true;
  note("Live review needs a browser with local folder access, such as desktop Chrome or Edge. You can also use file mode in the SDK.")
 }
 button.onclick=()=>{
  update();dlg.showModal();if(offered)review()
 };
 $("mcpClose").onclick=()=>dlg.close();
 dlg.onclose=()=>{viewing=null;update()};
 $("mcpDisconnect").onclick=()=>disconnect("Disconnected. No edits are pending.");
 async function readLocal(dir,name,max){
  const file=await (await dir.getFileHandle(name)).getFile();
  if(file.size>max||Date.now()-file.lastModified>11000)throw Error("Expired");
  return FluidThemes.readJSON(await file.text())
 }
 async function marker(dir,sid){
  const m=await readLocal(dir,"session-"+sid+".json",1024);
  if(m.id!==sid||m.app!=="FluidU1 Theme Studio"||m.protocol!==1||m.firmware!==studioProfile.firmware||
     m.renderer!==studioProfile.renderer||typeof m.client!=="string"||!/^[a-z0-9 ._-]{1,40}$/i.test(m.client))throw Error("Incorrect SDK");
  return m.client+" · "+sid.slice(0,8)
 }
 $("mcpFolder").onclick=async()=>{
  const key=++selection;
  folder=null;list.disabled=$("mcpConnect").disabled=true;
  list.replaceChildren();note("");
  try{
   const dir=await window.showDirectoryPicker({id:"fluidu1-mcp",mode:"readwrite"});
   if(dir.name!==liveFolder)return note("Choose only the FluidU1-MCP subfolder created by the SDK.");
   const sessions=[];let scanned=0;
   for await(const [name] of dir.entries()){
    if(++scanned>1024)break;
    const match=/^session-([0-9a-f]{32})\.json$/.exec(name);
    if(match)try{sessions.push([match[1],await marker(dir,match[1])])}catch{}
   }
   if(key!==selection)return;
   if(!sessions.length)return note("No matching session. Use the SDK for FluidU1 "+studioProfile.firmware+" from this Studio, update its path in the MCP client and restart the client. Then choose FluidU1-MCP again.");
   folder=dir;
   if(sessions.length>1)node("option",list,"Choose a client…").value="";
   for(const [sid,label] of sessions)node("option",list,label).value=sid;
   list.disabled=false;list.onchange=()=>{$("mcpConnect").disabled=!list.value};list.onchange()
  }catch(e){if(e.name!=="AbortError")note("Unable to read the folder. Check local file permissions.")}
 };
 function refresh(){
  if(!offered)return;
  try{connection.session.review(offered)}
  catch{offered=viewing=null;update();note("Project changed. Ask your assistant to inspect the new revision.")}
 }
 function execute(c,msg){
  if(drag||sim||document.querySelector("dialog[open]:not(#mcpDialog)"))
   throw Error("Finish the current edit or return to Design mode first");
  if(issues()&&!["studio_status","theme_profile"].includes(msg.name))
   throw Error("Resolve the project issues in Studio before using the assistant");
  const result=c.session.call(msg.name,msg.arguments);
  if(msg.name==="theme_propose"){
   offered=result.proposal;update();note("A new proposal is ready to review.")
  }else if(msg.name==="theme_withdraw"){
   offered=viewing=null;update();note("The assistant withdrew its proposal.")
  }
  return result
 }
 async function poll(c){
  if(connection!==c)return;
  try{
   if(Date.now()>c.nextCheck){
    await marker(c.dir,c.sid);c.nextCheck=Date.now()+3000
   }
   let msg;
   try{msg=await readLocal(c.dir,"request-"+c.sid+".json",65536)}
   catch(e){if(e.name==="NotFoundError"||e.name==="SyntaxError"||e.name==="NotReadableError")return;throw e}
   if(connection!==c||msg?.session!==c.sid||typeof msg.id!=="string"||!/^[a-f0-9]{32}$/.test(msg.id)||c.last===msg.id)return;
   c.last=msg.id;
   const reply={id:msg.id};
   try{
    reply.result=execute(c,msg);
    reply.ok=true
   }catch(e){reply.ok=false;reply.error=String(e.message).slice(0,320)}
   const file=await c.dir.getFileHandle("reply-"+msg.id+".json",{create:true});
   const stream=await file.createWritable();
   if(connection!==c){await stream.abort();return}
   await stream.write(JSON.stringify(reply));
   if(connection===c)await stream.close();else await stream.abort()
  }catch{
   if(connection===c)disconnect("The client stopped or folder access expired. Reconnect to continue.")
  }finally{if(connection===c)c.timer=setTimeout(()=>poll(c),260)}
 }
 $("mcpConnect").onclick=async()=>{
  const dir=folder,sid=list.value,access=$("mcpAccess").value,key=++selection;
  if(!dir||!sid||connection)return;
  if(sim||drag||issues())return note("Return to Design mode and resolve project issues before connecting.");
  $("mcpConnect").disabled=true;
  const before=json();
  try{
   const label=await marker(dir,sid);
   if(key!==selection||!dlg.open||before!==json())return;
   const start=unlock=>{
    const c=connection={session:api.session(()=>doc,access),sid,dir,access,label,unlock,nextCheck:0,previous:new Set([...undo,...redo])};
    note("");update();poll(c)
   };
   if(navigator.locks)await navigator.locks.request("fluidu1-mcp-"+sid,{ifAvailable:true},lock=>{
    if(key!==selection||!dlg.open||before!==json())return;
    if(!lock)return note("Another Studio tab already uses this session.");
    return new Promise(release=>start(release))
   });
   else start()
  }catch{note("The session is no longer available. Choose the folder again.")}
  finally{if(!connection&&key===selection)$("mcpConnect").disabled=false}
 };
 function compare(){
  if(!viewing)return;
  const name=$("mcpScene").value;
  for(const [project,id] of [[doc,"mcpBefore"],[viewing.project,"mcpAfter"]]){
   const host=$(id);host.replaceChildren();
   if(Object.hasOwn(project.pages,name))proofView(project,name,host);
   else{
    const panel=node("div",host,null,"proof");
    panel.style.background=project.bg;
    panelProof(panel,name,project.art||Art.create(),undefined,0,project.accent,project);
    artApply(panel,project,name)
   }
  }
 }
 $("mcpScene").onchange=compare;
 function review(){
  refresh();if(!offered)return;
  viewing=connection.session.review(offered);
  note("");update();
  const select=$("mcpScene");select.replaceChildren();
  for(const scene of viewing.affected)node("option",select,scene);
  if(viewing.affected.includes(page))select.value=page;
  compare();
  const {artwork,contrast,minimum}=viewing.report;
  $("mcpReport").textContent=viewing.rows.length+(viewing.rows.length===1?" change · ":" changes · ")+(minimum?"Renderer "+minimum:"Base layout")+" · "+
   (artwork?Math.ceil(artwork.bytes/1024)+" KiB artwork":"No artwork")+" · "+(contrast.length?contrast.length+" contrast suggestions":"Contrast checked");
  const box=$("mcpDelta");box.replaceChildren();
  const table=node("table",box),head=node("tr",node("thead",table)),body=node("tbody",table);
  for(const title of ["Screen","Control","Property","Current","Proposed"])node("th",head,title);
  for(const {page,id,field,from,to} of viewing.rows){
   const tr=node("tr",body);
   for(const value of [page,id,field,from,to]){
    const cell=node("td",tr),text=Array.isArray(value)?value.join(", "):String(value??"—");
    if(/^#[\da-f]{6}$/i.test(text))node("i",cell).style.background=text;
    cell.append(text)
   }
  }
  box.scrollTop=0;dlg.scrollTop=0;
  $("mcpApply").disabled=sim||!!drag
 }
 $("mcpReviewNow").onclick=review;
 function decide(apply){
  if(!viewing||viewing.proposal!==offered||!connection||!dlg.open||apply&&(sim||drag))return;
  const plan=viewing;
  try{
   const next=connection.session.complete(plan.proposal,apply?"applied":"rejected");
   viewing=offered=null;update();
   if(!apply)return note("Proposal rejected. Your design is unchanged.");
   remember();doc=next;dlg.close();go(page);
   message("AI changes applied · Undo to restore the previous design")
  }catch{refresh()}
 }
 $("mcpApply").onclick=()=>decide(true);
 $("mcpReject").onclick=()=>decide(false);
 return {refresh,changed(){if(connection)disconnect("Project changed. Connect again to share this design.")},
  restoring(value){if(connection?.previous.has(value))this.changed()}}
})();
render();
