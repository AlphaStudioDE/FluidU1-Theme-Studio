"use strict";
// Project tools for authors. No installation, signing or device communication.
const FluidThemes = (() => {
 /* public-profile */
 const profile={"firmware":"1.5.0","renderer":28,"schema":1,"layout":{"Home":{"nozzle":[124,98,64,75,124,128,12],"temperature":[132,98,196,75,132,128,12],"filament":[136,98,336,75,136,128,12],"tool":[148,54,64,211,148,54,12],"feed":[124,54,220,211,252,54,12],"bed":[320,42,64,274,408,42,12],"head0":[68,50,64,7,97,58,12],"head1":[68,50,167,7,97,58,12],"head2":[68,50,270,7,97,58,12],"head3":[68,50,373,7,97,58,12],"nav0":[44,40,0,0,56,64,12],"nav1":[44,40,0,64,56,64,12],"nav2":[44,40,0,128,56,64,12],"nav3":[44,40,0,192,56,64,12],"nav4":[44,40,0,256,56,64,12]},"Print":{"jobTitle":[424,47,56,0,424,47,12],"thumbnail":[116,122,68,49,116,122,12],"progress":[280,127,192,47,280,127,12],"temperatures":[408,96,64,176,408,96,12],"actions":[424,42,56,278,424,42,12],"nav0":[44,40,0,0,56,64,12],"nav1":[44,40,0,64,56,64,12],"nav2":[44,40,0,128,56,64,12],"nav3":[44,40,0,192,56,64,12],"nav4":[44,40,0,256,56,64,12]},"Motion":{"motionTitle":[390,61,74,0,390,61,12],"axisX":[124,35,74,65,124,35,12],"axisY":[124,35,206,65,124,35,12],"axisZ":[124,35,338,65,124,35,12],"stepTitle":[132,24,74,119,132,24,12],"step01":[78,38,211,111,78,38,12],"step1":[78,38,295,111,78,38,12],"step10":[78,38,379,111,78,38,12],"plusY":[73,44,155,162,73,44,12],"minusX":[73,44,74,214,73,44,12],"plusX":[73,44,236,214,73,44,12],"minusY":[73,44,155,266,73,44,12],"plusZ":[126,44,336,162,126,44,12],"minusZ":[126,44,336,214,126,44,12],"homeXY":[73,44,155,214,73,44,12],"homeXYZ":[126,44,336,266,126,44,12],"nav0":[44,40,0,0,56,64,12],"nav1":[44,40,0,64,56,64,12],"nav2":[44,40,0,128,56,64,12],"nav3":[44,40,0,192,56,64,12],"nav4":[44,40,0,256,56,64,12]},"Files":{"files":[424,271,56,49,424,271,0],"sources":[372,46,56,0,372,46,12],"fileMenu":[44,40,432,3,44,40,12],"nav0":[44,40,0,0,56,64,12],"nav1":[44,40,0,64,56,64,12],"nav2":[44,40,0,128,56,64,12],"nav3":[44,40,0,192,56,64,12],"nav4":[44,40,0,256,56,64,12]},"Settings":{"settings":[424,320,56,0,424,320,0],"nav0":[44,40,0,0,56,64,12],"nav1":[44,40,0,64,56,64,12],"nav2":[44,40,0,128,56,64,12],"nav3":[44,40,0,192,56,64,12],"nav4":[44,40,0,256,56,64,12]}},"labels":{"nozzle":["Nozzle","Dysza","D\u00fcse"],"temperature":["Temperature","Temperatura","Temperatur"],"filament":["Filament","Filament","Filament"],"tool":["Park","Parkuj","Parken"],"feed":["Load / Unload","Za\u0142aduj / Wycofaj","Laden / Entladen"],"bed":["Bed","St\u00f3\u0142","Bett"],"head0":["T0","T0","T0"],"head1":["T1","T1","T1"],"head2":["T2","T2","T2"],"head3":["T3","T3","T3"],"nav0":["\u2302","\u2302","\u2302"],"nav1":["\u25b7","\u25b7","\u25b7"],"nav2":["\u2725","\u2725","\u2725"],"nav3":["\u25a4","\u25a4","\u25a4"],"nav4":["\u2637","\u2637","\u2637"],"jobTitle":["Job","Zadanie","Auftrag"],"thumbnail":["3D","3D","3D"],"progress":["Progress","Post\u0119p","Fortschritt"],"temperatures":["Temperatures","Temperatury","Temperaturen"],"actions":["Actions","Akcje","Aktionen"],"motionTitle":["Manual movement","Ruch r\u0119czny","Manuelle Bewegung"],"axisX":["X","X","X"],"axisY":["Y","Y","Y"],"axisZ":["Z","Z","Z"],"stepTitle":["Step (mm)","Krok (mm)","Schritt (mm)"],"step01":["0.1","0.1","0.1"],"step1":["1","1","1"],"step10":["10","10","10"],"plusY":["Y+","Y+","Y+"],"minusX":["X\u2212","X\u2212","X\u2212"],"plusX":["X+","X+","X+"],"minusY":["Y\u2212","Y\u2212","Y\u2212"],"plusZ":["Z+","Z+","Z+"],"minusZ":["Z\u2212","Z\u2212","Z\u2212"],"homeXY":["\u2302 XY","\u2302 XY","\u2302 XY"],"homeXYZ":["\u2302 XYZ","\u2302 XYZ","\u2302 XYZ"],"files":["Files","Pliki","Dateien"],"sources":["Local         USB         FTP","Lokalne         USB         FTP","Lokal         USB         FTP"],"fileMenu":["\u2022\u2022\u2022","\u2022\u2022\u2022","\u2022\u2022\u2022"],"settings":["Settings","Ustawienia","Einstellungen"]},"menus":{"EN":{"Settings":["Appearance","FluidU1 Labs","Display","Screen lock","Language","Time zone","Account","Wi-Fi","Ethernet","LAN Mode","Quiet mode","Print preferences","Device calibration","Maintenance","Export time-lapse","Updates","About","System status","Terms of service","Factory reset"],"Labs":["Plugins","Printer options","Spoolman","RFID","BMCU-Klipper","Notifications","FTP Servers","FluidU1 Remote","FluidU1 Android","Remote help","Audio","AI Connect","Tailscale","OctoEverywhere","Codex Voice LAB","Bed mesh","G-code Viewer","Exclude Object LAB","YouTube LAB","External Display","Screen recorder","FluidU1 Vision AI","Timelapse","Top Cover","DIY chamber heater","Filament queue","Storage","Games"],"Plugins":["PrismFlow","BMCU-Klipper","Spoolman","RFID","DIY chamber heater","Snapphonic","Bespok3D"]},"PL":{"Settings":["Wygl\u0105d","FluidU1 Labs","Wy\u015bwietlacz","Blokada ekranu","J\u0119zyk","Strefa czasowa","Konto","Wi-Fi","Ethernet","Tryb LAN","Tryb cichy","Preferencje drukowania","Kalibracja urz\u0105dzenia","Konserwacja","Eksport filmu poklatkowego","Aktualizacje","Informacje","Stan systemu","Warunki korzystania","Ustawienia fabryczne"],"Labs":["Wtyczki","Opcje drukarki","Spoolman","RFID","BMCU-Klipper","Powiadomienia","Serwery FTP","FluidU1 Remote","FluidU1 Android","Pomoc zdalna","Audio","AI Connect","Tailscale","OctoEverywhere","Codex Voice LAB","Siatka sto\u0142u","Podgl\u0105d G-code","Wyklucz obiekt","YouTube LAB","Ekran zewn\u0119trzny","Nagrywanie ekranu","FluidU1 Vision AI","Timelapse","G\u00f3rna pokrywa","Grza\u0142ka komory","Kolejka filamentu","Pami\u0119\u0107","Gry"],"Plugins":["PrismFlow","BMCU-Klipper","Spoolman","RFID","Grza\u0142ka komory","Snapphonic","Bespok3D"]},"DE":{"Settings":["Erscheinungsbild","FluidU1 Labs","Anzeige","Bildschirmsperre","Sprache","Zeitzone","Konto","Wi-Fi","Ethernet","LAN-Modus","Leiser Modus","Druckeinstellungen","Ger\u00e4tekalibrierung","Wartung","Zeitraffer exportieren","Updates","\u00dcber","Systemstatus","Nutzungsbedingungen","Werkseinstellungen"],"Labs":["Plugins","Druckeroptionen","Spoolman","RFID","BMCU-Klipper","Benachrichtigungen","FTP-Server","FluidU1 Remote","FluidU1 Android","Fernhilfe","Audio","AI Connect","Tailscale","OctoEverywhere","Codex Voice LAB","Druckbettnetz","G-Code-Ansicht","Objekt ausschlie\u00dfen","YouTube LAB","Externer Bildschirm","Bildschirmaufnahme","FluidU1 Vision AI","Timelapse","Abdeckung","Kammerheizung","Filamentwarteschlange","Speicher","Spiele"],"Plugins":["PrismFlow","BMCU-Klipper","Spoolman","RFID","Kammerheizung","Snapphonic","Bespok3D"]}},"panels":{"Details":[-8,8,-8,8,true],"Labs":[0,12,-4,4,true],"Plugins":[0,12,-4,4,true],"Dialogs":[-28,28,-32,32,false],"Keyboard":[0,6,0,6,false],"Assistant":[-16,16,-2,2,true],"Panels":[0,12,-4,4,true]},"previews":[{"id":"Audio","panel":"Panels","title":"Audio","rows":["Audio In","Audio Out","Volume"]},{"id":"Storage","panel":"Panels","title":"Storage","rows":["Local","USB"]},{"id":"PrinterOptions","panel":"Panels","title":"Printer options","rows":["Toolhead numbers","Auto-resume after a short power cut","Leveling before print","Faster print start","Power off after print"]},{"id":"Parts","panel":"Panels","title":"Parts","rows":["Prime tower","Part 1","Part 2"]}]};
 /* end-profile */
 const layout=profile.layout;
 const copy=v=>JSON.parse(JSON.stringify(v));
 const exact = (v,keys) => v && typeof v==="object" && !Array.isArray(v)
   && Object.keys(v).length===keys.length && keys.every(k=>Object.hasOwn(v,k));
 const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 const text=v=>typeof v==="string"&&v.length<=48&&!/[\p{C}\p{Z}]/u.test(v.replaceAll(" ",""));
 const rgb=v=>typeof v==="string"&&/^#[a-f0-9]{6}$/i.test(v);
 const dark=v=>rgb(v)&&v.slice(1).match(/../g).every(c=>parseInt(c,16)<=90);
 function mix(fg,bg,amount){
  if(!rgb(fg)||!rgb(bg)||!integer(amount,0,100))throw Error("Invalid surface");
  const parts=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16));
  const b=parts(bg);
  return "#"+parts(fg).map((v,i)=>Math.floor((v*amount+b[i]*(100-amount)+50)/100).toString(16).padStart(2,"0")).join("");
 }
 function accent(c){
  for(let n=100;n>=0;n--){
   const result=mix(c,"#ffffff",n);
   const [r,g,b]=result.slice(1).match(/../g).map(x=>parseInt(x,16));
   if(21*r+72*g+7*b>=16500)return result;
  }
 }
 function permutation(order,n){
  return Array.isArray(order)&&order.length===n&&new Set(order).size===n&&order.every(i=>integer(i,0,n-1));
 }
 const validPluginOrder=order=>permutation(order,profile.menus.EN.Plugins.length);
 const validLabsOrder=order=>permutation(order,profile.menus.EN.Labs.length);
 const validOrder=order=>permutation(order,profile.menus.EN.Settings.length-1);
 const scenes=Object.freeze(["All",...Object.keys(layout),...Object.keys(profile.panels),"Saver"]);
 const drivers=["still","loop","bed","nozzle","progress","printing","paused","heating","idle","complete","open","tap","bedChange","nozzleChange","progressChange","stateChange","layerChange","remainingChange","materialChange","fileChange","nozzleTargetChange","bedTargetChange",
  "slot1TemperatureChange", "slot2TemperatureChange", "slot3TemperatureChange", "slot4TemperatureChange", "slot1TargetChange", "slot2TargetChange", "slot3TargetChange", "slot4TargetChange", "slot1MaterialChange", "slot2MaterialChange", "slot3MaterialChange", "slot4MaterialChange"];
 const kinds=["decor","skin","icon"],states=["normal","pressed","active","disabled"];
 const shapes=["round","cut","ellipse","hex","diamond","pixels"];
 const effects=["solid","gradient","glass","bevel","neon","shadow","outline"];
 const transitions=["none","fade","slide","rise"];
 const artwork=()=>({version:1,fps:12,transition:"none",ms:220,layers:[]});
 const layerArt=(scene="Home")=>({name:"New layer",scene,kind:"decor",role:"",state:"normal",shape:"round",effect:"glass",a:"#33596d",b:"#83ded8",x:0,y:0,w:144,h:70,r:12,frames:1,rgba:"",driver:"still",duration:1400,keys:[[0,0,0,100]]});
 // Additional surfaces are opt-in. Coordinates are offsets from native anchors.
 const viewLimits=Object.freeze(Object.fromEntries(Object.entries(profile.panels).map(([id,row])=>[id,Object.freeze(row)])));
 const viewStyle=scene=>({x:scene==="Keyboard"?3:0,y:scene==="Keyboard"?3:0,
  flip:false,radius:scene==="Keyboard"?6:10,surface:"#24313c",edge:"#71e2ce"});
 const designLimits={heading:5,value:2,chip:3,marker:3,spool:3,labels:1,bounce:1,slide:1,shortcut:6,files:4,settings:4,saver:1,heatGrid:1,hero:2,particles:3,smallUnits:1,readyTiles:1,fileAccent:1,jelly:1,springControls:1,nozzleNames:1,mutedTarget:1,pillTabs:1,tapBurst:1};
 const parts=Object.fromEntries(["nozzle","temperature","filament"].flatMap(id=>Object.entries({Heading:3,Align:3,Value:3,Inset:8,Footer:3}).map(([k,v])=>[id+k,v])));
 const finish={tileStyle:2,dockSize:2,tileCorners:3,heatCorners:3,fileCorners:3};
 const orderKeys=["tileOrder","heatOrder"];
 const signals=Object.freeze(["Nozzle temperature","Bed temperature","Progress","Layer","Remaining","Filament","File name","State","Nozzle target","Bed target",
  ...["temperature","target","filament"].flatMap(kind=>[1,2,3,4].map(slot=>"Slot "+slot+" "+kind))]);
 const actions=Object.freeze(["Home","Print","Files","Settings","Move","Load filament","Pick up","Pause","Stop"]);
 const liveScreens=Object.freeze(["Home","Print","Files","Settings","Motion"]);
 const validMetric=v=>v&&exact(v,["page","source","x","y","w","h","radius","fill","ink","size","bar",...(Object.hasOwn(v,"ring")?["ring"]:[]),...(Object.hasOwn(v,"action")?["action"]:[]),...(Object.hasOwn(v,"opacity")?["opacity"]:[])])&&
  (!Object.hasOwn(v,"opacity")||(!Object.hasOwn(v,"action")&&integer(v.opacity,0,100)))&&
  (!Object.hasOwn(v,"action")||actions.includes(v.action)&&v.source===0&&(v.w>=84||v.page!=="Home"&&v.w>=56&&v.h>=56)&&v.h>=32&&
   (actions.indexOf(v.action)<5||v.page===(actions.indexOf(v.action)<7?"Home":"Print")))&&
  liveScreens.includes(v.page)&&integer(v.source,0,signals.length-1)&&integer(v.size,0,2)&&
  integer(v.w,44,480)&&integer(v.h,[24,32,48][v.size],320)&&integer(v.x,0,480-v.w)&&integer(v.y,0,320-v.h)&&
  integer(v.radius,0,Math.min(24,v.w>>1,v.h>>1))&&rgb(v.fill)&&rgb(v.ink)&&typeof v.bar==="boolean"&&(!v.bar||v.source===2)&&
  (!Object.hasOwn(v,"ring")||typeof v.ring==="boolean"&&(!v.ring||v.source===2&&!v.bar&&v.w===v.h&&v.w>=[56,72,96][v.size]));
 const composed=d=>!!d&&[...Object.keys(parts),...orderKeys,"paint","sticker","other",...Object.keys(finish)].some(k=>Object.hasOwn(d,k));
 const knobs={...designLimits,...parts,...finish};
 const validShortcut=r=>Array.isArray(r)&&r.length===4&&integer(r[2],84,220)&&integer(r[3],36,80)&&integer(r[0],0,480-r[2])&&integer(r[1],0,320-r[3]);
 const tilePermutation=a=>Array.isArray(a)&&a.length===6&&new Set(a).size===6&&a.every(i=>integer(i,0,5));
 const extended=art=>!!(art.views||art.font||art.design);
 const advanced=a=>!!(a.design||a.faces||a.font?.hd||a.font?.targets>15||typeof a.font?.chars==="string"&&/[\u0530-\uffff]/.test(a.font.chars));
 const faces=a=>a.font?[a.font,...(a.faces||[])]:[];
 const cell=f=>f.hd?4608:1152;
 const liveChars=s=>/^[\u0021-\u007e\u00b0\u00c0-\u024f\u0370-\u052f\u05d0-\u05ea\u0621-\u063a\u0641-\u064a\u0660-\u0669\u0e01-\u0e2e\u0e50-\u0e59\u1e00-\u1eff\u3041-\u3096\u30a1-\u30fa\u4e00-\u9fff\uac00-\ud7a3]+$/.test(s);
 function checkExtra(art){
  if("views" in art){
   const v=art.views;
   if(!v||typeof v!=="object"||Array.isArray(v)||!Object.keys(v).length)return "Choose at least one secondary view";
   for(const [id,p] of Object.entries(v)){
    if(!Object.hasOwn(viewLimits,id)||!exact(p,Object.keys(viewStyle(id))))return "Unknown panel or property";
    const [x0,x1,y0,y1,swap]=viewLimits[id];
    if(!integer(p.x,x0,x1)||!integer(p.y,y0,y1)||typeof p.flip!=="boolean"||p.flip&&!swap||
       !integer(p.radius,0,18)||!rgb(p.surface)||!dark(p.surface)||!rgb(p.edge))return "Check panel limits and keep each surface channel at 90 or below";
   }
  }
  if("design" in art&&(!art.design||typeof art.design!=="object"||Array.isArray(art.design)||(art.design.shortcut===6)!==Object.hasOwn(art.design,"other")||Object.entries(art.design).some(([k,v])=>k==="surfaces"?(!Array.isArray(v)||v.length!==8||!v.every(rgb)):k==="tiles"?(!Array.isArray(v)||v.length!==12||!v.every(rgb)):k==="metrics"?(!Array.isArray(v)||v.length>12||!v.every(validMetric)):(k==="paint"||k==="sticker")?(!Array.isArray(v)||v.length!==5||!v.every(rgb)):k==="other"?!validShortcut(v):orderKeys.includes(k)?!tilePermutation(v):!Object.hasOwn(knobs,k)||!integer(v,0,knobs[k]))))return "Invalid design settings";
  if("font" in art&&!art.font||"faces" in art&&(!art.font||!Array.isArray(art.faces)||!integer(art.faces.length,1,3)))return "Choose up to four typefaces";
  let used=0;
  for(const f of faces(art)){
   if(!f||used&f.targets)return "Choose separate type groups for each font";
   used|=f.targets;
   const stride=cell(f);
   if(!exact(f,["name","targets","chars","widths","alpha",...(f.hd===true?["hd"]:[])])||!text(f.name)||!f.name.trim()||!integer(f.targets,1,127)||
      typeof f.chars!=="string"||f.chars.length>192||!liveChars(f.chars)||
      !f.chars.includes("0123456789")||!Array.isArray(f.widths)||f.widths.length!==f.chars.length||
      typeof f.alpha!=="string"||f.alpha.length!==stride*4/3*f.chars.length||!/^[A-Za-z0-9+/]+$/.test(f.alpha))
      return "Check the live typeface and its target groups";
   let data;
   try{data=atob(f.alpha)}catch{return "Invalid glyph data"}
   for(let i=0;i<f.chars.length;i++){
    if(i&&f.chars.charCodeAt(i)<=f.chars.charCodeAt(i-1)||!integer(f.widths[i],1,f.hd?64:32)||
       !/[^\0]/.test(data.slice(i*stride,(i+1)*stride)))return "Use visible, unique glyphs in code point order";
   }
  }
  return ""
 }
 const saverLoop=l=>l.scene==="Saver"&&l.driver==="loop";
 function motionArea(l){
  if(!saverLoop(l))return l.w*l.h;
  const scale=Math.max(...l.keys.map(k=>k[4]??100));
  return Math.max(l.w*l.h,Math.ceil((l.w*l.w+l.h*l.h)*scale*scale/10000))
 }
 function cost(art){
  const count=art.layers.length;
  let bytes=1036+count*64+(extended(art)?92+(advanced(art)?12:0)+(composed(art.design)?32:0)+(art.design?.other?8:0)+(art.design?.paint?16:0)+(art.design?.sticker?16:0)+(art.design?.tiles?36:0)+(art.design?.surfaces?24:0)+20*(art.design?.metrics?.length||0)+faces(art).reduce((n,f)=>n+(advanced(art)?4:0)+(cell(f)+4)*f.chars.length,0):0);
  for(const a of art.layers)bytes+=4*a.w*a.h*a.frames+(saverLoop(a)?16:0);
  let pixels=0,dynamic=0,animations=0;
  for(const scene of scenes.slice(1)){
   let p=0,m=0,n=0;
   for(const a of art.layers)if(a.scene===scene||a.scene==="All"){
    p+=a.w*a.h;
    if(a.driver!=="still"){m+=motionArea(a);n++}
   }
   pixels=Math.max(pixels,p);dynamic=Math.max(dynamic,m);animations=Math.max(animations,n)
  }
  return {bytes,pixels,dynamic,animations,texelsPerSecond:dynamic*art.fps,ram:bytes+count*256};
 }
 function artCheck(art){
  if(!art||!exact(art,[...Object.keys(artwork()),...["views","font","faces","design"].filter(k=>Object.hasOwn(art,k))])||art.version!==1||!integer(art.fps,1,15)||
     !transitions.includes(art.transition)||!integer(art.ms,80,500)||!Array.isArray(art.layers)||art.layers.length>96)
    return ["Invalid artwork settings or over 96 layers"];
  const extra=checkExtra(art);if(extra)return [extra];
  const used=new Set();
  for(const [i,l] of art.layers.entries()){
   const error=m=>["Artwork "+(i+1)+" · "+m];
   const style=l?.lettering;
   if(style!==undefined&&(!exact(style,["value","size","ink","bold","accent","accentSize","accentInk","local"])||
      !text(style.value)||!style.value.trim()||!integer(style.size,8,120)||!integer(style.accentSize,8,120)||
      !rgb(style.ink)||!rgb(style.accentInk)||[style.bold,style.accent,style.local].some(v=>typeof v!=="boolean")||
      l.kind!=="decor"||l.shape!=="pixels"||(l.frames!==1&&!(saverLoop(l)&&integer(l.frames,10,20)))))return error("Invalid editable lettering");
   if(!exact(l,[...Object.keys(layerArt()),...(style===undefined?[]:["lettering"])])||!text(l.name)||!l.name.trim()||!scenes.includes(l.scene)||!kinds.includes(l.kind)||
      !states.includes(l.state)||!shapes.includes(l.shape)||!effects.includes(l.effect)||!drivers.includes(l.driver)||
      !rgb(l.a)||!rgb(l.b)||typeof l.role!=="string"||!integer(l.x,0,479)||!integer(l.y,0,319)||
      !integer(l.w,1,480-l.x)||!integer(l.h,1,320-l.y)||!integer(l.r,0,160)||
      !integer(l.frames,1,24)||!integer(l.duration,100,30000)||typeof l.rgba!=="string")return error("Check layer fields and bounds");
   if(l.scene==="Saver"&&(l.kind!=="decor"||!["still","loop"].includes(l.driver)))return error("Use still artwork or a loop on the screensaver");
   if(l.kind==="decor"){
    if(l.role!==""||l.state!=="normal")return error("Decorations have no control state")
   }else{
    const id=[l.scene,l.role,l.kind,l.state].join("/");
    if(!Object.hasOwn(layout,l.scene)||!Object.hasOwn(layout[l.scene],l.role)||used.has(id)||
       l.x!==0||l.y!==0||l.role==="actions"||l.kind==="icon"&&(!/^nav[0-4]$/.test(l.role)||l.w>48||l.h>48))return error("Choose a unique, supported control and state");
    used.add(id)
   }
   if(l.shape==="pixels"){
    const size=l.w*l.h*l.frames*4;
    if(l.rgba.length!==4*Math.ceil(size/3)||!/^[a-zA-Z0-9+/]+={0,2}$/.test(l.rgba))return error("Damaged bitmap");
    try{if(atob(l.rgba).length!==size)return error("Check the frame dimensions")}catch{return error("Invalid pixels")}
   }else if(l.frames!==1||l.rgba!=="")return error("Unexpected image data");
   if(!Array.isArray(l.keys)||l.keys.length<1||l.keys.length>5||l.keys[0]?.[0]!==0||
      l.driver==="still"&&(l.keys.length!==1||l.frames!==1))return error("Choose 1–5 poses, starting at zero. Use a driver for motion");
   let prev=-1;
   for(const k of l.keys){
    if(!Array.isArray(k)||(k.length!==4&&!(saverLoop(l)&&k.length===6&&integer(k[4],25,150)&&integer(k[5],-360,360)))||!integer(k[0],prev+1,1000)||!integer(k[1],-l.x,480-l.x-l.w)||
      !integer(k[2],-l.y,320-l.y-l.h)||!integer(k[3],0,100)||l.kind!=="decor"&&(k[1]||k[2]))
      return error("Check pose times, opacity and movement inside the canvas");
    prev=k[0]
   }
  }
  for(const l of art.layers)if(l.kind==="icon"&&l.state!=="normal"&&!used.has([l.scene,l.role,"icon","normal"].join("/")))
   return ["Create a normal icon first. Remove its state variants before deleting the base icon."];
  const m=cost(art);
  if(m.bytes>2097152)return ["Art exceeds 2 MiB. Reduce image size or frames"];
  if(m.pixels>360000)return ["Too much overdraw. Keep each scene within 360,000 pixels"];
  if(m.dynamic>65536||m.animations>4)return ["Keep up to four animated layers within 65,536 pixels per screen"];
  return []
 }
 function pose(layer,t){
  t=Math.min(1000,Math.max(0,Math.floor(t)));
  let a=layer.keys[0],b=a;
  for(const k of layer.keys){b=k;if(k[0]>=t)break;a=k}
  return (saverLoop(layer)?[1,2,3,4,5]:[1,2,3]).map(i=>{
   const start=a[i]??(i===4?100:0),end=b[i]??(i===4?100:0);
   return start+Math.trunc((end-start)*(t-a[0])/(b[0]-a[0]||1))
  })
 }
 function readable(ink,fill){
  function light(c){return c.slice(1).match(/../g).reduce((s,v,i)=>s+[21,72,7][i]*parseInt(v,16),0)}
  const bg=light(fill);
  if(Math.abs(light(ink)-bg)>=11300)return ink;
  return bg>12750?"#10151a":"#ffffff"
 }
 function raster(l,frame=0){
  const {w,h,shape,effect}=l, out=new Uint8ClampedArray(w*h*4);
  if(shape==="pixels"){
   const pixels=atob(l.rgba), offset=frame*out.length;
   for(let i=0;i<out.length;i++)out[i]=pixels.charCodeAt(offset+i);
   return out;
  }
  const triplet=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16));
  const lo=triplet(l.a),hi=triplet(l.b);
  const inset=["neon","shadow"].includes(effect)?Math.min(6,Math.min(w,h)/5):0;
  const rx=w/2-inset,ry=h/2-inset,r=Math.min(l.r,rx,ry);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const f=y/Math.max(1,h-1),dx=Math.abs(x+.5-w/2),dy=Math.abs(y+.5-h/2),u=rx-dx,v=ry-dy;
   let d=Math.min(u,v);
   if(shape==="cut")d=Math.min(d,(u+v-r)*.707);
   else if(shape==="ellipse")d=(1-Math.hypot(dx/rx,dy/ry))*Math.min(rx,ry);
   else if(shape==="hex")d=Math.min(v,u-.32*rx*dy/ry);
   else if(shape==="diamond")d=(1-dx/rx-dy/ry)*Math.min(rx,ry);
   else if(r&&u<r&&v<r)d=r-Math.hypot(r-u,r-v);
   let alpha=Math.max(0,Math.min(1,d+.5)),t=0;
   if(effect==="gradient")t=f;
   else if(effect==="bevel")t=d<3?(y<h/2?.92:.22):.06;
   else if(effect==="glass"){t=d<1.6?.92:.34*(1-f)+(f<.44?.15:0);alpha*=d<2?.94:.68}
   else if(effect==="outline"||effect==="neon"){
    t=d<2?1:0;
    if(effect==="outline"&&d>=2)alpha=0;
    if(effect==="neon"&&d<0)alpha=.66*Math.max(0,1+d/inset)**2;
   }else if(effect==="shadow"&&d<0){t=1;alpha=.65*Math.max(0,1+d/inset)*(f+.03)}
   if(!alpha)continue;
   const i=(y*w+x)*4;
   for(let c=0;c<3;c++)out[i+c]=Math.floor(lo[c]+(hi[c]-lo[c])*t+.5);
   out[i+3]=Math.floor(alpha*255+.5)
  }
  return out
 }

function slotClear(home,[x,y,w,h]){
 return x>=0&&y>=0&&x+w<=480&&y+h<=320&&!home.some(b=>x<b.x+b.w&&x+w>b.x&&y<b.y+b.h&&y+h>b.y)
}
function placeControl(home,slot){
 if(!slot||slotClear(home,slot))return slot;
 for(const y of [0,...home.map(r=>r.y+r.h)])for(const x of [0,...home.map(r=>r.x+r.w)]){
  const next=[x,y,slot[2],slot[3]];
  if(slotClear(home,next))return next
 }
 return null
}
function metricSpace(design,scene){
 const used=design.pages[scene].map(r=>({...r}));
 const opt=design.art?.design;
 if(scene==="Home"&&opt?.shortcut>=3){
  const src=used.find(r=>r.id===["nozzle","temperature","filament"][opt.shortcut-3]);
  const slot=placeControl(used,opt.other??(src?[src.x,src.y+src.h+1,src.w,36]:null));
  if(slot){const [x,y,w,h]=slot;used.push({x,y,w,h})}
 }
 return used
}
 function liveLayout(project,page){
  const used=metricSpace(project,page),out=[];
  for(const [index,m] of (project.art?.design?.metrics||[]).entries()){
   if(m.page!==page)continue;
   const rect=[m.x,m.y,m.w,m.h],slot=slotClear(used,rect)?rect:null;
   if(slot)used.push({x:slot[0],y:slot[1],w:m.w,h:m.h});
   out.push({...m,index,binding:m.action||signals[m.source],slot})
  }
  return out
 }
 function nearestLiveSlot(project,index){
  const v=project.art?.design?.metrics?.[index];
  if(!v||!validMetric(v))return null;
  const taken=metricSpace(project,v.page);
  for(const item of liveLayout(project,v.page)){
   if(item.index!==index&&item.slot)taken.push(item)
  }
  const {x,y,w,h}=v;
  const xs=new Set([x,0,480-w]),ys=new Set([y,0,320-h]);
  for(const r of taken){
   xs.add(r.x-w);xs.add(r.x+r.w);ys.add(r.y-h);ys.add(r.y+r.h)
  }
  let best=null,dist=Infinity;
  for(const top of ys)for(const left of xs){
   const d=(x-left)**2+(y-top)**2;
   if(d<dist&&slotClear(taken,[left,top,w,h])){
    best=[left,top,w,h];dist=d
   }
  }
  return best
 }
 // Bake a highlight once in the editor. Frame zero stays pixel-exact.
 function saverImage(art,index,allowText=false){
  const invalid=artCheck(art)[0];if(invalid)throw Error(invalid);
  const l=art.layers[index];
  if(!Number.isInteger(index)||!l||l.scene!=="Saver"||l.shape!=="pixels"||l.frames!==1||(!allowText&&l.lettering))
   throw Error("Select a single-frame screensaver image.");
  return l
 }
 function tintIcon(layer,color){
  if(layer?.kind!=="icon"||layer.shape!=="pixels"||!integer(layer.w,1,48)||!integer(layer.h,1,48)||
     !integer(layer.frames,1,24)||!rgb(color))throw Error("Choose an imported icon and an RGB colour.");
  const length=4*layer.w*layer.h*layer.frames;
  if(typeof layer.rgba!=="string"||layer.rgba.length!==4*Math.ceil(length/3))throw Error("Invalid icon size");
  const raw=atob(layer.rgba);
  if(raw.length!==length)throw Error("Invalid icon pixels");
  const bytes=new Uint8Array(length),ink=parseInt(color.slice(1),16);
  for(let i=0;i<length;i+=4){
   bytes[i+3]=raw.charCodeAt(i+3);
   if(bytes[i+3]){bytes[i]=ink>>>16;bytes[i+1]=ink>>>8;bytes[i+2]=ink}
  }
  return {...layer,a:color,rgba:packRGBA(bytes)}
 }
 function packRGBA(bytes){
  let raw="";
  for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(raw)
 }
 function shineCount(art,l,reserve){
  const stride=4*l.w*l.h;
  const frames=Math.min(20,1+Math.floor((2097152-reserve-cost(art).bytes-(saverLoop(l)?0:16))/stride));
  if(frames<10)throw Error("Reduce the image size to fit the shine effect.");
  return frames
 }
 function highlightFrames(l,frames){
  const stride=4*l.w*l.h;
  const pixels=raster(l),out=new Uint8Array(stride*frames);
  const width=Math.max(2,l.w*.16),first=Math.floor(frames*.3),last=Math.floor(frames*.85);
  for(let f=0;f<frames;f++){
   const offset=f*stride;
   out.set(pixels,offset);
   if(f<first||f>=last)continue;
   const centre=((f-first+.5)/(last-first)*1.3-.15)*l.w;
   for(let y=0;y<l.h;y++){
    const x0=centre+(.5-(y+.5)/l.h)*l.w*.21;
    for(let x=Math.max(0,Math.floor(x0-width));x<Math.min(l.w,x0+width);x++){
     const i=offset+(y*l.w+x)*4;
     if(!out[i+3])continue;
     const gain=.86*Math.max(0,1-Math.abs(x+.5-x0)/width);
     for(let c=i;c<i+3;c++)out[c]+=Math.round((255-out[c])*gain)
    }
   }
  }
  return {out,frames}
 }
 function splitLogo(art,index,cut,highlight=false){
   const l=saverImage(art,index);
   if(!integer(cut,1,l.w-1)||typeof highlight!=="boolean")throw Error("Choose a pixel boundary inside the image.");
   if(art.layers.length>=96)throw Error("Free a layer before splitting the logo.");
   const {out:bytes,frames}=highlight?highlightFrames(l,shineCount(art,l,80)):{out:raster(l),frames:1};
   function piece(offset,w,name,keys){
    const rgba=new Uint8Array(w*l.h*4*frames);
    for(let y=0;y<l.h*frames;y++){
     const start=(y*l.w+offset)*4;
     rgba.set(bytes.subarray(start,start+w*4),y*w*4)
    }
    if(!rgba.some((b,i)=>i%4===3&&b))throw Error("Move the divider so both parts contain visible pixels.");
    return {...l,x:l.x+offset,w,name:l.name.slice(0,39)+" · "+name,frames,rgba:packRGBA(rgba),driver:"loop",duration:4200,keys}
   }
   const up=-Math.min(12,l.y),slide=Math.min(24,480-l.x-l.w)||-Math.min(24,l.x+cut);
   const icon=piece(0,cut,"Mark",[[0,0,0,0,68,-5],[160,0,up,100,110,3],[300,0,0,100,100,0],[840,0,0,100,100,0],[1000,0,0,0,68,-5]]);
   const word=piece(cut,l.w-cut,"Text",[[0,slide,0,0],[140,slide,0,0],[300,0,0,100],[840,0,0,100],[1000,slide,0,0]]);
   const layers=art.layers.slice();
   layers.splice(index,1,icon,word);
   const error=artCheck({...art,layers})[0];if(error)throw Error(error);
   return [icon,word]
 }
 function shine(art,index){
  const l=saverImage(art,index,true),frames=shineCount(art,l,0);
  const layers=art.layers.slice();
  layers[index]={...l,driver:"loop",duration:saverLoop(l)?l.duration:4200};
  const guard=artCheck({...art,layers})[0];if(guard)throw Error(guard);
  const {out}=highlightFrames(l,frames);
  const next={...layers[index],frames,rgba:packRGBA(out)};
  layers[index]=next;
  const error=artCheck({...art,layers})[0];if(error)throw Error(error);
  return next
 }
 const artTools=Object.freeze({tintIcon,splitLogo,shine,slotClear,placeControl,metricSpace,nearestLiveSlot,signals,actions,viewStyle,viewLimits,raster,create:artwork,layer:layerArt,validate:artCheck,cost,pose,readable,scenes,drivers,kinds,shapes,states,effects,transitions});
 function validate(d){
  const errors=[];
  const custom=!!d&&Object.hasOwn(d,"art");
  if(!exact(d,["format","name","bg","accent","pages",...(custom?["art"]:[])])||d.format!==1)return ["Invalid project fields or version"];
  if(!text(d.name)||!d.name.trim())errors.push("Enter a printable name of up to 48 characters");
  if(custom)errors.push(...artCheck(d.art));
  if(!(custom?rgb:dark)(d.bg)||!rgb(d.accent))errors.push("Use a dark background and valid accent");
  if(!exact(d.pages,Object.keys(layout)))return [...errors,"Provide exactly five pages"];
  for(const [key,components] of Object.entries(layout)){
   const list=d.pages[key], seen=new Set(), rects=[];
   if(!Array.isArray(list)||list.length!==Object.keys(components).length){
    errors.push(key+" requires "+Object.keys(components).length+" components");continue;
   }
   for(const a of list){
    if(!exact(a,["id","x","y","w","h","radius","fill","ink","size","opacity","caption",...(key==="Home"&&["nozzle","temperature","filament"].includes(a?.id)&&Object.hasOwn(a,"headingUnits")&&integer(a.headingUnits,12,16)?["headingUnits"]:[]),...(key==="Settings"&&a?.id==="settings"&&Object.hasOwn(a,"order")?["order"]:[]),...(key==="Settings"&&a?.id==="settings"&&Object.hasOwn(a,"pluginOrder")?["pluginOrder"]:[]),...(key==="Settings"&&a?.id==="settings"&&Object.hasOwn(a,"labsOrder")?["labsOrder"]:[])])||
       typeof a.id!=="string"||!Object.hasOwn(components,a.id)||seen.has(a.id)){
      errors.push(key+" has an unknown or duplicate component or field");continue;
    }
    if(Object.hasOwn(a,"pluginOrder")&&!validPluginOrder(a.pluginOrder))errors.push("Invalid Plugins order");
    if(Object.hasOwn(a,"labsOrder")&&!validLabsOrder(a.labsOrder))errors.push("Invalid Labs order");
    if(Object.hasOwn(a,"order")&&!validOrder(a.order))errors.push("Invalid settings order");
    const label=key+" / "+a.id+" ";
    seen.add(a.id);
    const [w,minH]=components[a.id];
    const h=a.id==="feed"&&a.w<252?96:a.id.startsWith("head")&&a.w<97?68:minH;
    if(!(custom?rgb:dark)(a.fill)||!rgb(a.ink)||!integer(a.size,8,48)||!integer(a.opacity,0,100)||!text(a.caption))
      errors.push(label+"has invalid styling");
    if(!integer(a.w,a.id==="bed"&&!custom?408:w,480)||!integer(a.h,h,320)||!integer(a.x,0,480-a.w)||!integer(a.y,0,320-a.h)||
       !integer(a.radius,0,Math.min(24,a.w/2,a.h/2))||
       (["files","settings"].includes(a.id)&&(a.w!==w||a.h!==h||a.radius!==0))){
      errors.push(label+"needs valid bounds, corner radius and at least "+w+" × "+h+" pixels");continue;
    }
    for(const b of rects)if(a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y)
      errors.push(label+"overlaps "+b.id);
    rects.push(a);
   }
  }
  return errors;
 }
 function create(name="My theme"){
  const pages={};
  for(const [page,components] of Object.entries(layout))
   pages[page]=Object.entries(components).map(([id,[,,x,y,w,h,radius]])=>({
    id,x,y,w,h,radius,fill:"#35424c",size:16,ink:"#ffffff",opacity:100,caption:""
   }));
  return {format:1,name,bg:"#242e35",accent:"#ffab4a",pages};
 }
 function replaceColor(project,key,from,to,page){
  if(!["fill","ink"].includes(key)||!rgb(from)||!rgb(to)||page!==undefined&&!Object.hasOwn(layout,page))throw Error("Invalid colour selection");
  if(!project.art&&key==="fill"&&!dark(to))throw Error("Use a dark surface. Each RGB channel must be 90 or less.");
  const next=JSON.parse(serialize(project));
  let count=0;
  for(const rows of page===undefined?Object.values(next.pages):[next.pages[page]]){
   for(const a of rows){
    if(key==="ink"&&a.id==="actions")continue;
    if(a[key].toLowerCase()===from.toLowerCase()&&from.toLowerCase()!==to.toLowerCase()){
     a[key]=to.toLowerCase();count++;
    }
   }
  }
  serialize(next);
  return {project:next,count};
 }
 function swapSlots(project,page,first,second,all=false){
  if(!Object.hasOwn(layout,page)||first===second||typeof all!=="boolean")throw Error("Choose two different components");
  if(all&&![first,second].every(id=>/^nav[0-4]$/.test(id)))throw Error("Only navigation can change across all screens");
  const next=JSON.parse(serialize(project));
  for(const rows of all?Object.values(next.pages):[next.pages[page]]){
   const a=rows.find(v=>v.id===first),b=rows.find(v=>v.id===second);
   if(!a||!b)throw Error("Missing component");
   for(const key of ["x","y","w","h"])[a[key],b[key]]=[b[key],a[key]];
  }
  serialize(next);
  return next;
 }
 function homeLayout(project,mode,keepTools=false){
  if(typeof keepTools!=="boolean")throw Error("Choose whether to retain tool order");
  const next=homePreset(project,mode);
  if(!keepTools)return next;
  const heads=project.pages.Home.filter(r=>/^head[0-3]$/.test(r.id));
  const span=k=>Math.max(...heads.map(r=>r[k]))-Math.min(...heads.map(r=>r[k]));
  const vertical=span("y")>span("x");
  heads.sort((a,b)=>vertical?a.y-b.y||a.x-b.x:a.x-b.x||a.y-b.y);
  const rows=next.pages.Home;
  const slots=heads.map((_,i)=>{
   const {x,y,w,h}=rows.find(r=>r.id==="head"+i);
   return {x,y,w,h}
  });
  heads.forEach((head,i)=>Object.assign(rows.find(r=>r.id===head.id),slots[i]));
  serialize(next);
  return next
 }
 function homePreset(project,mode){
  if(!["split","left","right","top","bottom","toolsLeft","toolsRight","stack"].includes(mode))throw Error("Unknown Home layout");
  const next=JSON.parse(serialize(project));
  if(mode==="stack"){
   const band={nozzle:[62,51,124,128],temperature:[192,51,132,128],
    filament:[332,51,136,128],tool:[62,180,254,96],
    feed:[322,180,146,96],bed:[62,278,408,42]};
   for(let i=0;i<4;i++)band["head"+i]=[62+103*i,0,100,50];
   for(let i=0;i<5;i++)band["nav"+i]=[0,i*64,56,64];
   for(const a of next.pages.Home){
    const [x,y,w,h]=band[a.id];
    Object.assign(a,{x,y,w,h,radius:Math.min(a.radius,Math.floor(Math.min(w,h)/2))});
   }
   serialize(next);
   return next
  }
  if(mode==="toolsLeft"||mode==="toolsRight"){
   const x=mode==="toolsLeft"?71:1;
   const band={nozzle:[x,58,124,128],temperature:[x+132,58,132,128],
    filament:[x+272,58,136,128],tool:[x,196,148,54],
    feed:[x+156,196,252,54],bed:[x,262,408,42]};
   for(let i=0;i<4;i++)band["head"+i]=[mode==="toolsLeft"?0:412,4+80*i,68,72];
   for(let i=0;i<5;i++)band["nav"+i]=[x+82*i,4,80,44];
   for(const a of next.pages.Home){
    const [x,y,w,h]=band[a.id];
    Object.assign(a,{x,y,w,h,radius:Math.min(a.radius,Math.floor(Math.min(w,h)/2))});
   }
   serialize(next);
   return next;
  }
  if(mode==="top"||mode==="bottom"){
   const y=mode==="top"?41:0;
   const band={nozzle:[36,y+52,124,128],temperature:[168,y+52,132,128],
    filament:[308,y+52,136,128],tool:[36,y+182,148,54],
    feed:[192,y+182,252,54],bed:[36,y+237,408,42]};
   for(let i=0;i<4;i++)band["head"+i]=[10+116*i,y,112,50];
   for(let i=0;i<5;i++)band["nav"+i]=[2+96*i,mode==="top"?0:280,92,40];
   for(const a of next.pages.Home){
    const [x,y,w,h]=band[a.id];
    Object.assign(a,{x,y,w,h,radius:Math.min(a.radius,Math.floor(Math.min(w,h)/2))});
   }
   serialize(next);
   return next;
  }
  const split={nozzle:[44,75,124,128],temperature:[168,75,132,128],filament:[300,75,136,128],
   tool:[36,211,148,54],feed:[192,211,252,54],bed:[36,274,408,42],
   nav0:[0,7,44,58],nav1:[0,75,44,58],nav2:[0,145,44,58],nav3:[436,7,44,58],nav4:[436,145,44,58]};
  for(let i=0;i<4;i++)split["head"+i]=[46+i*97,7,97,58];
  for(const a of next.pages.Home){
   const [x,y,w,h]=mode==="split"?split[a.id]:layout.Home[a.id].slice(2,6);
   Object.assign(a,{x,y,w,h,radius:Math.min(a.radius,Math.floor(Math.min(w,h)/2))});
  }
  serialize(next);
  return mode==="right"?dock(next,"right","Home"):next;
 }
 function dock(project,side,only){
  if(!["left","right"].includes(side)||only!==undefined&&!Object.hasOwn(layout,only))throw Error("Invalid destination");
  const next=JSON.parse(serialize(project));
  for(const [key,rows] of Object.entries(next.pages)){
   if(only&&only!==key)continue;
   const nav=rows.filter(v=>v.id.startsWith("nav"));
   const min=Math.min(...nav.map(v=>v.x)),max=Math.max(...nav.map(v=>v.x+v.w));
   if(min!==0&&max!==480||min===0&&max===480)throw Error(key+" needs a navigation strip at one edge");
   const right=max===480;
   if(right===(side==="right"))continue;
   const width=max-min,sign=right?-1:1;
   const bodies=rows.filter(v=>!nav.includes(v));
   const room=right?480-Math.max(...bodies.map(a=>a.x+a.w)):Math.min(...bodies.map(a=>a.x));
   const shift=width<=56&&room>=56?56:width;
   for(const a of rows)a.x+=sign*(nav.includes(a)?480-width:-shift);
   const problem=validate(next)[0];
   if(problem)throw Error(key+" cannot move as a unit. Check "+problem);
  }
  return next;
 }
 function copyNavigation(project,source,mode="all"){
  if(!Object.hasOwn(layout,source)||!["all","style"].includes(mode))throw Error("Choose a screen and copy mode");
  const next=JSON.parse(serialize(project));
  const buttons=rows=>rows.filter(a=>/^nav[0-4]$/.test(a.id));
  const side=(rows,key)=>{
   if(rows.every(a=>a.x+a.w<=56))return "left";
   if(rows.every(a=>a.x>=424))return "right";
   throw Error(key+" needs navigation within one side strip")
  };
  const src=buttons(next.pages[source]);
  for(const [key,rows] of Object.entries(next.pages)){
   if(key===source)continue;
   const dest=buttons(rows);
   const mirror=mode==="all"&&side(src,source)!==side(dest,key);
   for(const a of dest){
    const from=src.find(b=>b.id===a.id);
    for(const k of ["fill","ink","opacity","radius"])a[k]=from[k];
    if(mode==="all")Object.assign(a,{x:mirror?480-from.x-from.w:from.x,y:from.y,w:from.w,h:from.h})
   }
  }
  serialize(next);
  return next
 }
 function rail(project,source,width,height,gap,anchor){
  if(!Object.hasOwn(layout,source)||!integer(width,44,56)||!integer(height,40,64)||
     !integer(gap,0,30)||5*height+4*gap>320||!["top","middle","bottom"].includes(anchor))
    throw Error("Five buttons and four gaps must fit in 320 px");
  const next=JSON.parse(serialize(project));
  const order=next.pages[source].filter(a=>a.id.startsWith("nav")).sort((a,b)=>a.y-b.y||a.x-b.x).map(a=>a.id);
  const free=320-5*height-4*gap,top=anchor==="top"?0:anchor==="bottom"?free:Math.floor(free/2);
  for(const [key,rows] of Object.entries(next.pages)){
   const buttons=rows.filter(a=>a.id.startsWith("nav"));
   const left=buttons.every(a=>a.x+a.w<=56),right=buttons.every(a=>a.x>=424);
   if(!left&&!right)throw Error(key+" needs its navigation on one side");
   for(const a of buttons){
    a.x=left?0:480-width;
    a.y=top+order.indexOf(a.id)*(height+gap);
    a.w=width;a.h=height;a.radius=Math.min(a.radius,Math.floor(Math.min(width,height)/2));
   }
  }
  serialize(next);
  return next;
 }
 function luminance(c,panel){
  const values=c.slice(1).match(/../g).map((hex,i)=>{
   let v=parseInt(hex,16);
   if(panel===2)v=Math.round((v>>(i===1?2:3))*255/(i===1?63:31));
   else if(panel)v=i===1?(v&252)|(v>>6):(v&248)|(v>>5);
   v/=255;
   return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)
  });
  return values[0]*0.2126+values[1]*0.7152+values[2]*0.0722
 }
 function contrastPlan(project){
  const next=JSON.parse(serialize(project)),changes=[],automatic=[];
  for(const [page,list] of Object.entries(next.pages))for(const item of list){
   if(item.id==="actions")continue;
   const surface=mix(item.fill,next.bg,item.opacity);
   const ratio=c=>Math.min(...[0,1,2].map(panel=>
    (luminance(c,panel)+0.05)/(luminance(surface,panel)+0.05)));
   const before=accent(item.ink);
   if(before==="#ffffff"){automatic.push({page,id:item.id});continue}
   if(ratio(before)>=4.5)continue;
   for(let n=99;n>=0;n--){
    const after=mix(before,"#ffffff",n);
    if(ratio(after)<4.5)continue;
    changes.push({page,id:item.id,before,after,surface,from:ratio(before),to:ratio(after)});
    item.ink=after;
    break
   }
  }
  return {project:next,changes,automatic}
 }
 // JSON.parse alone silently takes the last occurrence of a repeated key.
 // Validate syntax first, then scan complete string tokens (including escaped keys).
 function readJSON(input){
  const bytes=typeof input==="string"?new TextEncoder().encode(input):input;
  if(bytes.byteLength>3145728)throw Error("Project exceeds 3 MiB");
  const source=new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(bytes);
  const data=JSON.parse(source);
  if(bytes.byteLength>65536&&!data?.art)throw Error("Project exceeds 64 KiB");
  const stack=[];
  for(const m of source.matchAll(/"(?:\\.|[^"\\])*"|[{}]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g)){
   const token=m[0];
   if(token==="{")stack.push(new Set());
   else if(token==="}")stack.pop();
   else if(token[0]==='"'){
    let i=m.index+token.length;
    while(/\s/.test(source[i]))i++;
    if(source[i]!==":")continue;
    const key=JSON.parse(token), keys=stack.at(-1);
    if(keys.has(key))throw Error("Repeated JSON field · "+key.slice(0,48));
    keys.add(key);
   }else if(!/^-?\d+$/.test(token)||!Number.isSafeInteger(Number(token)))throw Error("Use whole numbers without decimals or exponents");
  }
  return data
 }
 // The original five-placeholder print screen identifies a legacy project.
 // Keep edited modern drafts intact, even when controls are temporarily missing.
 function upgradeLayout(input){
  const project=copy(input),changes=[];
  const old=project?.pages,defaults=create().pages;
  const matches=(a,ids)=>Array.isArray(a)&&a.length===ids.length&&ids.every(id=>a.some(v=>v?.id===id));
  const legacy={Print:["progress","elapsed","remaining","pause","cancel"],Motion:["move"],Files:["files"],Settings:["settings"]};
  if(!matches(old?.Print,legacy.Print))return {project,changes};
  if(project.format!==1||!exact(old,Object.keys(defaults)))throw Error("Unknown project version");
  for(const [page,ids] of Object.entries(legacy)){
   if(!matches(old[page],ids))throw Error("Mixed or incomplete legacy layout");
   for(const a of old[page]){
    if(!exact(a,Object.keys(defaults.Home[0]))||!rgb(a.ink)||!rgb(a.fill)||!text(a.caption)||
       !integer(a.w,16,480)||!integer(a.h,16,320)||!integer(a.x,0,480-a.w)||!integer(a.y,0,320-a.h)||
       !integer(a.size,8,48)||!integer(a.opacity,0,100)||!integer(a.radius,0,80))throw Error("Invalid legacy component");
   }
   for(const v of defaults[page]){
    const source=old[page].find(a=>a.id===v.id);
    if(source)for(const key of ["fill","ink","size","opacity","caption"])v[key]=source[key];
   }
   old[page]=defaults[page];changes.push(page)
  }
  if(matches(old.Home,defaults.Home.slice(0,6).map(a=>a.id))){
   old.Home.push(...defaults.Home.slice(6));changes.push("Home")
  }
  serialize(project);
  return {project,changes}
 }
 function migrate(input){
  const result=upgradeLayout(readJSON(input));
  serialize(result.project);
  return result
 }
 function parse(input){
  const data=readJSON(input);
  serialize(data);
  return data;
 }
 function serialize(d){
  const errors=validate(d);
  if(errors.length)throw Error(errors.join("\n"));
  const value=JSON.stringify(d,null,2);
  if(new TextEncoder().encode(value).length>(d.art?3145728:65536))throw Error("Project exceeds size limit");
  return value;
 }
 function importScreen(project,source,page,mode){
  if(!Object.hasOwn(layout,page)||!["layout","full"].includes(mode))throw Error("Choose a screen and import mode");
  const next=JSON.parse(serialize(project)),rows=JSON.parse(serialize(source)).pages[page];
  next.pages[page]=next.pages[page].map(item=>{
   const other=rows.find(a=>a.id===item.id);
   if(mode==="full")return other;
   const {x,y,w,h}=other;
   return {...item,x,y,w,h}
  });
  if(mode==="full"&&(source.art||next.art)){
   next.art??=artwork();
   next.art.layers=next.art.layers.filter(a=>a.scene!==page).concat(source.art?.layers.filter(a=>a.scene===page)??[]);
  }
  serialize(next);
  return next
 }
 function arrangeMotion(project,mode){
  const next=JSON.parse(serialize(project));
  if(mode==="wideZ"){
   next.art??=artwork();
   const rows=next.pages.Motion,rail=rows.filter(r=>r.id.startsWith("nav"));
   const left=rail.every(r=>r.x>=424)?12:68;
   const place=(id,x,y,w,h,radius,fill="#1a1a1f",ink="#f7f7f5")=>{
    const row=rows.find(v=>v.id===id);
    Object.assign(row,{x:left+x,y,w,h,radius,fill,ink,opacity:100});
   };
   place("motionTitle",0,0,400,61,0,"#111113");
   place("stepTitle",0,117,132,24,0,"#111113","#bdbecc");
   for(let i=0;i<3;i++){
    place("axis"+"XYZ"[i],135*i,64,130,40,14);
    place(["step01","step1","step10"][i],136+89*i,109,86,40,16,"#292931");
    place(["plusZ","minusZ","homeXYZ"][i],247,155+54*i,153,49,18,i===2?"#d4ff33":"#292931",i===2?"#111113":"#f7f7f5");
   }
   for(const [id,x,y] of [["plusY",1,0],["minusX",0,1],["homeXY",1,1],["plusX",2,1],["minusY",1,2]]){
    place(id,81*x,155+54*y,76,49,16,id==="homeXY"?"#f7f7f5":"#292931",id==="homeXY"?"#111113":"#f7f7f5");
   }
   serialize(next);
   return next
  }
  if(!["pad","step"].includes(mode))throw Error("Choose pad, step or wideZ");
  const horizontal=mode==="pad",axis=horizontal?"x":"y",size=horizontal?"w":"h";
  const groups=horizontal?[["minusX","plusX","minusY","plusY","homeXY"],["plusZ","minusZ","homeXYZ"]]:
   [["axisX","axisY","axisZ"],["stepTitle","step01","step1","step10"]];
  const [a,b]=groups.map(ids=>{
   const items=next.pages.Motion.filter(r=>ids.includes(r.id));
   return {items,start:Math.min(...items.map(r=>r[axis])),end:Math.max(...items.map(r=>r[axis]+r[size]))}
  }).sort((l,r)=>l.start-r.start);
  if(a.end>b.start)throw Error(horizontal?"Separate XY and Z horizontally first":"Separate coordinates and step vertically first");
  for(const r of a.items)r[axis]+=b.end-a.end;
  for(const r of b.items)r[axis]+=a.start-b.start;
  serialize(next);
  return next
 }
 function arrangePrint(project,id,direction){
  const next=JSON.parse(serialize(project));
  const rows=next.pages.Print;
  const groups=[["jobTitle"],["thumbnail","progress"],["temperatures"],["actions"]].map(ids=>{
   const items=rows.filter(a=>ids.includes(a.id));
   const top=Math.min(...items.map(a=>a.y)),bottom=Math.max(...items.map(a=>a.y+a.h));
   return {ids,items,top,bottom}
  }).sort((a,b)=>a.top-b.top);
  const i=groups.findIndex(g=>g.ids.includes(id));
  if(i<0)throw Error("Choose a Print row");
  if(direction==="flip"){
   if(groups[i].items.length!==2)throw Error("Choose the preview or progress");
   const [left,right]=groups[i].items.sort((a,b)=>a.x-b.x);
   if(left.x+left.w>right.x)throw Error("Place preview and progress side by side first");
   const x=left.x;
   left.x=right.x+right.w-left.w;
   right.x=x;
  }else{
   if(direction!=="up"&&direction!=="down")throw Error("Choose up, down or flip");
   const j=i+(direction==="up"?-1:1);
   if(!groups[j])throw Error("Already at the edge");
   const upper=groups[Math.min(i,j)],lower=groups[Math.max(i,j)];
   if(upper.bottom>lower.top)throw Error("Align the preview and progress into one row first");
   for(const a of upper.items)a.y+=lower.bottom-upper.bottom;
   for(const a of lower.items)a.y+=upper.top-lower.top;
  }
  const problem=validate(next)[0];
  if(problem)throw Error(problem);
  return next;
 }
 function compatibility(project){
  const errors=validate(project);
  if(errors.length)throw Error(errors[0]);
  const {Home,Settings}=project.pages;
  const heads=Home.filter(a=>a.id.startsWith("head"));
  const reasons=[];
  if(heads.some(a=>a.h<58))reasons.push([19,"compact toolheads"]);
  if(heads.some(a=>a.w<97))reasons.push([20,"narrow toolheads"]);
  if(Home.some(a=>a.id==="feed"&&a.w<252))reasons.push([21,"stacked feed controls"]);
  if(Home.some(a=>a.headingUnits<16))reasons.push([22,"scaled headings"]);
  if(Settings.find(a=>a.id==="settings").labsOrder?.some((v,i)=>i!==v))reasons.push([23,"custom Labs order"]);
  if(Settings.find(a=>a.id==="settings").pluginOrder?.some((v,i)=>i!==v))reasons.push([24,"custom Plugins order"]);
  if(project.art)reasons.push([25,"artwork and motion"]);
  if(project.art&&extended(project.art))reasons.push([26,"panel layouts or live type"]);
  if(project.art&&(advanced(project.art)||project.art.layers.length>48||project.art.layers.some(l=>l.scene==="Saver"||l.kind==="icon"&&(l.w>36||l.h>36))))reasons.push([27,"expanded artwork"]);
  if(Home.some(a=>["nozzle","temperature","filament"].includes(a.id)&&a.h<128))reasons.push([27,"compact cards"]);
  if(project.art?.layers?.some(l=>drivers.indexOf(l.driver)>=10))reasons.push([28,"event animation"]);
  if(project.art?.design?.settings===4||project.art?.design?.heading>=3||project.art?.design?.marker===3||project.art?.design?.spool===3||project.art?.design?.nozzleNames||project.art?.design?.tapBurst||project.art?.design?.pillTabs||project.art?.design?.mutedTarget||project.art?.design?.springControls||project.art?.design?.jelly||project.art?.design?.files===4||project.art?.design?.fileAccent||project.art?.design?.surfaces||project.art?.design?.readyTiles||project.art?.design?.chip===3||project.art?.design?.smallUnits||project.art?.design?.particles||project.art?.layers?.some(saverLoop)||project.art?.design?.tiles||project.art?.design?.hero||project.art?.design?.metrics?.length||project.art?.design?.paint||project.art?.design?.sticker||Home.some(a=>a.id==="bed"&&a.w<408))reasons.push([28,"component colours or narrow bed"]);
  return {minimum:reasons.at(-1)?.[0]??null,reasons};
 }
 // Shared, data-only operations for Studio and the optional stdio adapter.
 const assistant=(()=>{
  const pages=Object.keys(layout), panels=Object.keys(profile.panels);
  const object=(properties,required=[])=>({type:"object",properties,required,additionalProperties:false});
  const options=values=>({type:"string",enum:values});
  const number=(minimum,maximum)=>({type:"integer",minimum,maximum});
  const colour={type:"string",pattern:"^#[0-9a-fA-F]{6}$"};
  const token={type:"string",pattern:"^[a-f0-9]{32}$"};
  const page=options(pages), id=options(Object.keys(profile.labels));
  const edits={
   palette:[{bg:colour,accent:colour,fill:colour,ink:colour,page},[]],
   control:[{page,id,x:number(0,479),y:number(0,319),w:number(16,480),h:number(16,320),
    radius:number(0,24),fill:colour,ink:colour,opacity:number(0,100),size:number(8,48)},["page","id"]],
   swap:[{page,first:id,second:id},["page","first","second"]],
   home:[{mode:options(["left","right","top","bottom","stack","split","toolsLeft","toolsRight"])},["mode"]],
   dock:[{page,side:options(["left","right"])},["side"]],
   live:[{page:options(liveScreens),index:number(0,11),signal:options(signals),action:options(actions),
    x:number(0,479),y:number(0,319),w:number(44,480),h:number(24,320),radius:number(0,24),fill:colour,ink:colour,
    size:number(0,2),opacity:number(0,100),format:options(["label","bar","ring"])},["page","x","y","w","h"]],
   removeLive:[{page:options(liveScreens),index:number(0,11)},["page","index"]],
   motion:[{mode:options(["pad","step","wideZ"])},["mode"]],
   print:[{id,direction:options(["up","down","flip"])},["id","direction"]],
   contrast:[{},[]],
   panel:[{panel:options(panels),x:number(-48,48),y:number(-48,48),radius:number(0,18),flip:{type:"boolean"},surface:colour,edge:colour},["panel"]],
   transition:[{style:options(transitions),fps:number(1,15),ms:number(80,500)},["style"]],
   finish:[{page,id,shape:options(shapes.filter(k=>k!=="pixels")),effect:options(effects),a:colour,b:colour,radius:number(0,160),
    state:options(states)},["page","id","shape","effect","a","b"]],
   order:[{menu:options(["Settings","Labs","Plugins"]),indices:{type:"array",items:number(0,62),minItems:1,maxItems:63}},["menu","indices"]]
  };
  const ops=Object.fromEntries(Object.entries(edits).map(([k,[fields,keys]])=>
   [k,object({op:options([k]),...fields},["op",...keys])]));
  function expect(condition,reason){if(!condition)throw Error(reason)}
  function verify(s,v){
   if(s.anyOf){
    expect(typeof v?.op==="string"&&Object.hasOwn(ops,v.op),"Unknown edit");
    return verify(ops[v.op],v)
   }
   if(s.type==="object"){
    expect(v&&typeof v==="object"&&!Array.isArray(v)&&s.required.every(k=>Object.hasOwn(v,k)),"Missing required fields");
    for(const [k,val] of Object.entries(v)){
     expect(Object.hasOwn(s.properties,k),"Unexpected field");
     verify(s.properties[k],val)
    }
   }else if(s.type==="array"){
    expect(Array.isArray(v)&&v.length>=s.minItems&&v.length<=s.maxItems,"Invalid list length");
    for(const it of v)verify(s.items,it)
   }else if(s.type==="integer")expect(integer(v,s.minimum,s.maximum),"Number outside range");
   else expect(typeof v===s.type&&(!s.enum||s.enum.includes(v))&&(!s.pattern||new RegExp(s.pattern).test(v)),"Invalid value")
  }
  const specs={
   studio_status:["Check connection, access mode, project revision and the last proposal decision.",object({})],
   theme_profile:["List public controls, minimum sizes and allowed menu indices. No open project required.",object({page})],
   theme_inspect:["Read the project colours, screen geometry and revision. Artwork and custom text stay private. Pass proposal to inspect a pending design.",object({page,proposal:token})],
   theme_preview:["Get a numbered 480 by 320 PNG layout map of one screen or pending proposal. This hides private content and omits artwork and live data.",object({page,proposal:token},["page"])],
   theme_audit:["Validate compatibility, contrast and artwork budgets for the current design or a pending proposal.",object({proposal:token})],
   theme_propose:["Prepare one validated change set. Use revision from theme_inspect. Palette fill and ink can target one page. No overwrite. In Studio only the user can apply changes.",object({
    revision:token,edits:{type:"array",items:{anyOf:Object.values(ops)},minItems:1,maxItems:40}
   },["revision","edits"])],
   theme_withdraw:["Discard the specified pending proposal without editing the project.",object({proposal:token},["proposal"])],
   theme_export:["Write the specified proposal once to the new JSON destination selected by the user at startup. Never edits the input.",object({proposal:token},["proposal"])]
  };
  function tools(mode="review"){
   return Object.entries(specs).filter(([name])=>name!=="theme_export"||mode==="copy")
    .filter(([name])=>mode!=="read"||!["theme_propose","theme_withdraw"].includes(name))
    .map(([name,[description,inputSchema]])=>({name,description,inputSchema:copy(inputSchema),
     annotations:{readOnlyHint:!["theme_propose","theme_withdraw","theme_export"].includes(name),destructiveHint:false,openWorldHint:false}}))
  }
  function args(name,input){
   expect(typeof name==="string"&&Object.hasOwn(specs,name),"Unknown tool");
   verify(specs[name][1],input)
  }
  function describe(input){
   args("theme_profile",input);
   const fields={};
   for(const k of input.page?[input.page]:pages)
    fields[k]=Object.entries(layout[k]).map(([id,[minW,minH]])=>({id,label:profile.labels[id][0],minW,minH}));
   const {Settings,Labs,Plugins}=profile.menus.EN;
   return copy({firmware:profile.firmware,renderer:profile.renderer,screen:[480,320],controls:fields,
    live:{signals,actions,pages:liveScreens,limit:12,
     usage:"Use live with either signal or action. Omit index to append. Replace or removeLive by global zero-based index. Only Progress supports bar or ring. Load filament and Pick up require Home. Pause and Stop require Print. Leave space for the whole field."},
    panelLimits:profile.panels,menus:{Settings:Settings.slice(0,-1),Labs,Plugins},
    notes:["Menu order uses all zero-based indices once. Factory reset stays fixed.",
     "Stacked feed below 252 px needs 96 px height. Toolheads below 97 px need 68 px height.",
     "Keep RGB channels of flat fills and backgrounds at or below 90 unless using artwork. Actions use system ink."]})
  }
  function audit(project){
   const issues=validate(project);
   if(issues.length)return {valid:false,issues:issues.slice(0,10)};
   serialize(project);
   const contrast=contrastPlan(project);
   return {valid:true,renderer:profile.renderer,minimum:compatibility(project).minimum,contrast:contrast.changes.map(v=>({page:v.page,id:v.id})),
    artwork:project.art?{...cost(project.art),fps:project.art.fps,layers:project.art.layers.length}:null}
  }
  function inspect(project,input){
   args("theme_inspect",input);
   const report=audit(project);
   if(!report.valid)return report;
   const screens={};
   for(const k of input.page?[input.page]:pages)
    screens[k]=project.pages[k].map(({id,x,y,w,h,fill,ink,radius,opacity,size,headingUnits,order,pluginOrder,labsOrder})=>
     ({id,x,y,w,h,fill,ink,radius,opacity,size,headingUnits,order,pluginOrder,labsOrder}));
   const art=project.art;
   return copy({bg:project.bg,accent:project.accent,screens,report,live:(input.page?[input.page]:liveScreens).flatMap(k=>liveLayout(project,k)),views:art?.views,
    transition:art&&{style:art.transition,ms:art.ms},surfaces:art?.layers.map(({scene,kind,role,state,shape,effect})=>({scene,kind,role,state,shape,effect}))})
  }
  function differences(before,after){
   const rows=[],affected=new Set();
   function record(page,id,field,a,b){
    if(JSON.stringify(a)===JSON.stringify(b))return;
    rows.push({page,id,field,from:a??null,to:b??null});
    if(page==="All")pages.forEach(k=>affected.add(k));else affected.add(page)
   }
   for(const k of ["bg","accent"])record("All","theme",k,before[k],after[k]);
   for(const page of pages)for(const item of after.pages[page]){
    const old=before.pages[page].find(v=>v.id===item.id);
    for(const k of ["x","y","w","h","radius","fill","ink","opacity","size","order","labsOrder","pluginOrder"])
     record(page,item.id,k,old[k],item[k])
   }
   if(after.art){
    const prev=before.art||artwork();
    if(!before.art)record("All","art","enabled",false,true);
    for(const k of ["transition","fps","ms"])record("All","art",k,prev[k],after.art[k]);
    for(const [panel,v] of Object.entries(after.art.views||{})){
     if(!prev.views?.[panel])record(panel,"panel","custom",false,true);
     for(const k of Object.keys(v))record(panel,"panel",k,(prev.views?.[panel]||viewStyle(panel))[k],v[k])
    }
    const showMetric=m=>m?[m.action?"Button":"Field",m.action||signals[m.source],m.ring?"ring":m.bar?"bar":"label",m.x,m.y,m.w,m.h,m.size,m.radius,m.fill,m.ink,m.opacity??100].join(" "):null;
    const old=prev.design?.metrics||[],now=after.art.design?.metrics||[];
    for(let i=0;i<Math.max(old.length,now.length);i++){
     const a=old[i],b=now[i];
     if(a&&a.page!==b?.page)record(a.page,"live "+i,"binding",showMetric(a),null);
     if(b)record(b.page,"live "+i,"binding",a?.page===b.page?showMetric(a):null,showMetric(b))
    }
    for(const l of after.art.layers.slice(prev.layers.length))
     record(l.scene,l.role,"finish",null,[l.state,l.shape,l.effect,l.a,l.b,l.r].join(" "))
   }
   expect(rows.length,"No visible change");
   return {rows,affected:[...affected]}
  }
  function propose(source,edits){
   verify(specs.theme_propose[1].properties.edits,edits);
   let next=JSON.parse(serialize(source));
   for(const change of edits){
    const {op,page,id,...values}=change;
    switch(op){
     case "palette":
      expect(!page||!values.bg&&!values.accent,"Background and accent apply to the entire theme");
      for(const field of ["bg","accent"])if(values[field])next[field]=values[field];
      for(const k of page?[page]:pages)for(const c of next.pages[k]){
       if(values.fill)c.fill=values.fill;
       if(values.ink&&c.id!=="actions")c.ink=values.ink
      }
      break;
     case "control":{
      const row=next.pages[page].find(v=>v.id===id);
      expect(row&&!(id==="actions"&&values.ink),"Unknown control or protected action colour");
      Object.assign(row,values);break
     }
     case "home":next=homeLayout(next,values.mode,true);break;
     case "dock":next=dock(next,values.side,page);break;
     case "swap":next=swapSlots(next,page,values.first,values.second);break;
     case "motion":next=arrangeMotion(next,values.mode);break;
     case "print":next=arrangePrint(next,id,values.direction);break;
     case "contrast":next=contrastPlan(next).project;break;
     case "order":{
      const key={Settings:"order",Labs:"labsOrder",Plugins:"pluginOrder"}[values.menu];
      next.pages.Settings.find(a=>a.id==="settings")[key]=[...values.indices];break
     }
     case "live":
     case "removeLive":{
      const a=next.art??=artwork(),design=a.design??={},list=design.metrics??=[];
      const {index,signal,action,format="label",...box}=values;
      if(index!==undefined)expect(list[index]?.page===page,"Check live field index and screen");
      if(op==="removeLive"){
       list.splice(index,1);
       if(!list.length){delete design.metrics;if(!Object.keys(design).length)delete a.design}
       break
      }
      expect(!!signal!==!!action,"Choose one signal or built-in action");
      const item={page,source:signal?signals.indexOf(signal):0,fill:"#20252b",ink:"#ffffff",size:0,radius:8,...box,
       bar:format==="bar",...(format==="ring"?{ring:true}:{}),...(action?{action}:{})};
      expect(validMetric(item),"Check live field dimensions, format and action screen");
      list[index??list.length]=item;
      break
     }
     case "transition":{
      const a=next.art??=artwork();a.transition=values.style;
      if(values.ms)a.ms=values.ms;if(values.fps)a.fps=values.fps;break
     }
     case "panel":{
      const a=next.art??=artwork(),{panel,...style}=values;
      a.views??={};a.views[panel]={...(a.views[panel]||viewStyle(panel)),...style};break
     }
     case "finish":{
      const target=next.pages[page].find(o=>o.id===id);
      expect(target&&id!=="actions","Choose a supported control");
      const a=next.art??=artwork(),{shape,effect,a:primary,b:secondary,state="normal",radius}=values;
      expect(!a.layers.some(l=>l.scene===page&&l.kind==="skin"&&l.role===id&&l.state===state),"A finish already exists. Edit it in Studio.");
      a.layers.push({...layerArt(page),name:"MCP "+id,kind:"skin",role:id,state,shape,effect,a:primary,b:secondary,w:target.w,h:target.h,r:radius??target.radius});
      break
     }
    }
   }
   if(next.art?.design?.metrics){
    const strict=edits.some(e=>e.op==="live");
    for(const k of liveScreens){
     const hidden=strict?[]:liveLayout(source,k).filter(m=>!m.slot).map(m=>JSON.stringify(source.art.design.metrics[m.index]));
     for(const m of liveLayout(next,k))if(!m.slot){
      const prior=hidden.indexOf(JSON.stringify(next.art.design.metrics[m.index]));
      expect(prior>=0,"Make room for live fields on "+k+" · "+m.binding);
      hidden.splice(prior,1)
     }
    }
   }
   const report=audit(next);
   expect(report.valid,report.issues?.join(" · "));
   expect((report.minimum||0)<=profile.renderer,"A newer renderer is required");
   return {project:next,report,...differences(source,next)}
  }
  const random=()=>Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
  function session(getProject,mode="read"){
   expect(["read","review","copy"].includes(mode),"Invalid access level");
   let prior=null,revision=random(),pending=null,decision="none",lastId=null,closed=false;
   function refresh(){
    expect(!closed,"Session closed");
    const current=getProject(),snapshot=JSON.stringify(current);
    if(prior!==snapshot){
     if(pending){pending=null;decision="stale"}
     revision=random();prior=snapshot
    }
    return current
   }
   function review(id){
    refresh();expect(pending&&pending.proposal===id,"Proposal expired or project changed");
    return pending
   }
   function complete(id,action){
    const result=review(id);
    pending=null;decision=action;
    return result.project
   }
   function call(name,input={}){
    args(name,input);
    const current=refresh();
    const status={revision,access:mode,decision,proposal:lastId,connected:true};
    switch(name){
     case "studio_status":return status;
     case "theme_profile":return describe(input);
     case "theme_inspect":return {revision,...inspect(input.proposal?review(input.proposal).project:current,input)};
     case "theme_preview":{
      const project=input.proposal?review(input.proposal).project:current;
      const active="nav"+pages.indexOf(input.page);
      const regions=project.pages[input.page].map(({id,x,y,w,h,radius,fill,opacity},index)=>
       ({number:index+1,id,x,y,w,h,radius,fill:id===active||id==="head0"?project.accent:mix(fill,project.bg,opacity)}));
      for(const m of liveLayout(project,input.page))if(m.slot){
       regions.push({number:regions.length+1,id:"live "+m.index+" "+m.binding,x:m.slot[0],y:m.slot[1],w:m.w,h:m.h,radius:m.radius,fill:mix(m.fill,project.bg,m.opacity??100)})
      }
      return {revision,page:input.page,background:project.bg,regions}
     }
     case "theme_audit":return {revision,...audit(input.proposal?review(input.proposal).project:current)};
     case "theme_propose":{
      expect(mode!=="read","Read only. Enable proposals in Studio or select an output at startup.");
      expect(revision===input.revision,"Project changed. Inspect the current revision.");
      expect(!pending,"A proposal is awaiting review");
      const plan=propose(current,input.edits);
      lastId=random();pending={proposal:lastId,...plan};decision="pending";
      return {proposal:lastId,decision,changes:plan.rows.length,affected:plan.affected,report:plan.report}
     }
     case "theme_withdraw":
      complete(input.proposal,"withdrawn");return {decision};
     default:throw Error("Export is available only in the file adapter")
    }
   }
   return {call,review,complete,close(){closed=true;pending=prior=null}}
  }
function studioConfig(format,executable,script){
 const spec={command:executable,args:[script,"mcp","--studio"]};
 if(format==="toml")return "[mcp_servers.fluidu1_studio]\ncommand = "+JSON.stringify(executable)+"\nargs = "+JSON.stringify(spec.args);
 if(format!=="json")throw Error("Choose json or toml");
 return JSON.stringify({mcpServers:{fluidu1_studio:spec}},null,2)
}
  return Object.freeze({session,tools,describe,inspect,audit,propose,args,random,config:studioConfig})
 })();
 // Offline preview uses only validated pixels and geometry. No project names or scripts.
 function usbPreview(input){
  const d=copy(input);d.art??=artwork();
  const problems=validate(d);if(problems.length)throw Error(problems.join("; "));
  const a=d.art,bytes=new Uint8Array(cost(a).bytes),dv=new DataView(bytes.buffer);
  let p=0;
  const u8=(...v)=>{for(const n of v)bytes[p++]=n};
  const u16=(...v)=>{for(const n of v){dv.setUint16(p,n,true);p+=2}};
  const color=c=>u8(...c.slice(1).match(/../g).map(s=>parseInt(s,16)));
  const append=data=>{bytes.set(data,p);p+=data.length};
  const rows=["Home","Files","Motion","Settings","Print"].flatMap(page=>Object.keys(layout[page]).map(id=>[page,d.pages[page].find(v=>v.id===id)]));
  const inks=[];
  append(new TextEncoder().encode(extended(a)?"FT14":"FT13"));color(d.bg);
  for(const [page,r] of rows){
   u16(r.x,r.y,r.w,r.h);color(r.fill);u8(r.radius);
   const skin=a.layers.find(l=>l.scene===page&&l.role===r.id&&l.kind==="skin"&&l.state==="normal"&&l.shape!=="pixels");
   inks.push(readable(r.ink,skin?.a||mix(r.fill,d.bg,r.opacity)))
  }
  color(accent(d.accent));inks.forEach(color);
  const settings=d.pages.Settings.find(v=>v.id==="settings");
  const order=(key,n)=>u8(...(settings[key]??Array.from({length:n},(_,i)=>i)));
  order("order",profile.menus.EN.Settings.length-1);
  for(const k of ["nozzle","temperature","filament"])u8(d.pages.Home.find(r=>r.id===k).headingUnits??16);
  order("labsOrder",profile.menus.EN.Labs.length);order("pluginOrder",profile.menus.EN.Plugins.length);
  u8(a.layers.length,a.fps,transitions.indexOf(a.transition),1);u16(a.ms);
  u8(...rows.map(([,r])=>r.opacity),0,0,0);
  if(p!==1036)throw Error("Incompatible preview layout");
  for(const l of a.layers){
   const start=p;
   u8(scenes.indexOf(l.scene),l.kind==="decor"?255:rows.findIndex(([page,r])=>l.scene===page&&l.role===r.id),
      kinds.indexOf(l.kind),states.indexOf(l.state),drivers.indexOf(l.driver),l.frames,l.keys.length,+saverLoop(l));
   u16(l.x,l.y,l.w,l.h,l.duration,0);
   for(const k of l.keys){
    u16(...k.slice(0,4));if(saverLoop(l))u16(k[4]??100,k[5]??0)
   }
   p=start+(saverLoop(l)?80:64);
   for(let i=0;i<l.frames;i++){
    const frame=raster(l,i);
    for(let j=0;j<frame.length;j+=4){const red=frame[j];frame[j]=frame[j+2];frame[j+2]=red}
    append(frame)
   }
  }
  if(extended(a)){
   const v2=advanced(a),start=p;u8(86,v2?50:49);p+=6;
   Object.keys(profile.panels).forEach((id,i)=>{
    const v=a.views?.[id];if(!v)return;
    bytes[start+2]|=1<<i;p=start+8+i*12;u8(v.x,v.y,+v.flip,v.radius);color(v.surface);color(v.edge)
   });
   p=start+92;
   if(v2){bytes[start+5]=faces(a).length;bytes[start+6]=(a.design?.heatGrid??0)|(a.design?.hero?2:0);for(const k of Object.keys(designLimits).slice(0,12))u8(a.design?.[k]??0);if(a.design?.hero===2)bytes[start+103]|=2}
   if(composed(a.design)){
    bytes[start+7]=a.design.other?2:1;
    for(const k of Object.keys(parts))u8(a.design[k]??0);
    for(const k of orderKeys)u8(...(a.design[k]??[0,1,2,3,4,5]));
    for(const k of Object.keys(finish))u8(a.design[k]??0);
    if(a.design.other)u16(...a.design.other);
    if(a.design.paint){bytes[start+7]+=2;a.design.paint.forEach(color);u8(0)}
    if(a.design.sticker){bytes[start+7]+=2;a.design.sticker.forEach(color);u8(1)}
   }
   if(a.design?.nozzleNames)bytes[start+4]|=16;
   if(a.design?.mutedTarget)bytes[start+4]|=32;
   if(a.design?.pillTabs)bytes[start+4]|=64;
   if(a.design?.tapBurst)bytes[start+4]|=128;
   if(a.design?.springControls)bytes[start+4]|=4;
   if(a.design?.jelly)bytes[start+4]|=2;
   if(a.design?.fileAccent)bytes[start+4]|=1;
   if(a.design?.readyTiles)bytes[start+6]|=64;
   if(a.design?.smallUnits)bytes[start+6]|=32;
   if(a.design?.particles)bytes[start+6]|=a.design.particles<<3;
   if(a.design?.tiles){bytes[start+6]|=4;a.design.tiles.forEach(color)}
   if(a.design?.surfaces){bytes[start+6]|=128;a.design.surfaces.forEach(color)}
   if(a.design?.metrics){
    bytes[start+3]=a.design.metrics.length;
    for(const v of a.design.metrics){
     u8(liveScreens.indexOf(v.page)+1,v.source,v.size,v.radius);u16(v.x,v.y,v.w,v.h);
     if(v.action)bytes[start+4]|=8;
     color(v.fill);color(v.ink);u8(+v.bar+2*(100-(v.opacity??100)),v.action?2+actions.indexOf(v.action):v.ring?1:0)
    }
   }
   for(const f of faces(a)){
    const raw=atob(f.alpha),stride=cell(f);
    if(v2)u8(f.targets,f.chars.length,f.hd?2:1,0);
    else{bytes[start+3]=f.targets;bytes[start+4]=f.chars.length}
    for(let i=0;i<f.chars.length;i++){
     u16(f.chars.charCodeAt(i));u8(f.widths[i],0);
     for(let j=0;j<stride;j++)u8(raw.charCodeAt(i*stride+j))
    }
   }
  }
  if(p!==bytes.length||p>2097152)throw Error("Invalid preview size");
  return bytes
 }
 function signalFocus(){
  const d=signalExample(),design=d.art.design;
  d.name="Signal Focus";
  design.metrics=[];design.hero=2;
  design.surfaces.fill("#1a1a1f",0,6);design.tiles.fill("#7cc4fa",6);
  for(const r of d.pages.Home){
   if(r.id==="feed"||r.id==="tool"){r.y=179;r.h=88;r.radius=20}
   if(["nozzle","temperature","filament"].includes(r.id)||r.id.startsWith("head"))r.radius=18;
  }
  return d;
 }
 function signalExample(){
  let d=create();
  d.name="Signal";
  d.bg="#111113";d.accent="#d4ff33";
  for(const rows of Object.values(d.pages))for(const r of rows){
   r.fill="#1a1a1f";r.ink="#f7f7f5";
   if(["nozzle","temperature","filament"].includes(r.id))r.h=98;
   if(r.id==="temperature"){r.fill="#f7f7f5";r.ink="#111113";r.radius=12}
   if(r.id==="bed"){r.w=320;r.radius=20}
  }
  d.art=artwork();
  d.art.design={
   heading:5,chip:3,marker:3,spool:3,nozzleNames:1,mutedTarget:1,smallUnits:1,
   labels:1,bounce:1,slide:1,jelly:1,springControls:1,tapBurst:1,particles:3,
   shortcut:6,other:[388,274,84,42],settings:4,files:4,hero:1,readyTiles:1,
   fileAccent:1,heatGrid:1,pillTabs:1,
   paint:["#ffffff","#15151a","#d4ff33","#111113","#16161b"],sticker:["#d4ff33","#111113","#9bb61b","#d7dfe4","#111113"],
   tiles:["#d4ff33","#b77bff","#f45b9a","#7cc4fa","#ff9f43","#f7f7f5","#ff9f43","#d4ff33","#7cc4fa","#f45b9a","#b77bff","#f7f7f5"],
   surfaces:["#342837","#272635","#382132","#1b2c3b","#413423","#1f3525","#202024","#24242a"],
   metrics:d.pages.Home.slice(0,3).map((r,i)=>({page:"Home",source:[2,3,7][i],x:r.x,y:176,w:r.w,h:32,
   radius:10,fill:"#26262c",ink:["#d4ff33","#b77bff","#7cc4fa"][i],size:0,bar:i===0}))
  };
  return arrangeMotion(d,"wideZ");
 }
 return Object.freeze({signalExample,signalFocus,usbPreview,assistant,art:artTools,readJSON,parse,profile:()=>copy(profile),upgradeLayout,migrate,importScreen,arrangeMotion,arrangePrint,compatibility,validPluginOrder,validLabsOrder,validOrder,create,validate,serialize,replaceColor,swapSlots,homeLayout,dock,rail,copyNavigation,mix,accent,contrastPlan,components:()=>JSON.parse(JSON.stringify(layout))});
})();
if(typeof module!=="undefined"&&module.exports){
 module.exports=FluidThemes;
// Optional MCP transport. Only the Node entry point loads filesystem modules.
async function runThemeMCP(argv){
 const fs=require("node:fs"),path=require("node:path"),a=FluidThemes.assistant;
 const profile=FluidThemes.profile(),app="FluidU1 Theme Studio";
 const info={name:"fluidu1-theme-studio",title:app,version:profile.firmware};
 const instructions="Inspect first. Keep the revision. Prepare a single proposal, then let the user review it. Never request private files.";
 const live=argv[0]==="--studio"&&argv.length===1;
 const file=argv[0]==="--project"&&argv[1]&&[2,4].includes(argv.length);
 const fresh=argv[0]==="--new"&&argv.length===3;
 const output=!live&&argv.at(-2)==="--out"&&argv.at(-1);
 const mode=live?"review":output?"copy":"read";
 const legacy=["2025-11-25","2025-06-18","2025-03-26","2024-11-05"],current="2026-07-28";
 const capabilities={tools:{}},cache={resultType:"complete",ttlMs:0,cacheScope:"private"};
 const tools=a.tools(mode);
 const limit=65536;
 let adapter,clean=()=>{},initialized=false;
 function read(filename,max){
  const stat=fs.lstatSync(filename);
  if(!stat.isFile()||stat.size>max)throw Error("Unsupported file or size");
  const fd=fs.openSync(filename,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
  try{
   const data=Buffer.alloc(stat.size);
   if(!fs.fstatSync(fd).isFile()||fs.readSync(fd,data,0,data.length,0)!==data.length)throw Error("Incomplete file");
   return data
  }finally{fs.closeSync(fd)}
 }
 // Render only the public rectangles and a numeric legend. No screen capture,
 // text, user artwork, font data or project-provided image codecs are involved.
 function mapImage(map){
  const zlib=require("node:zlib");
  const validColour=c=>typeof c==="string"&&/^#[a-f0-9]{6}$/i.test(c);
  const controls=profile.layout[map.page];
  const count=Object.keys(controls||{}).length,seen=new Set();
  function validRegion(b,i){
   if(!b||typeof b.id!=="string")return false;
   let key=b.id;
   if(i<count){
    if(!Object.hasOwn(controls,b.id))return false
   }else{
    const match=/^live ([0-9]|1[01]) (.+)$/.exec(b.id);
    if(!match||![...FluidThemes.art.signals,...FluidThemes.art.actions].includes(match[2]))return false;
    key="live "+match[1]
   }
   if(seen.has(key))return false;
   seen.add(key);return true
  }
  if(!Object.hasOwn(profile.layout,map.page)||!validColour(map.background)||!Array.isArray(map.regions)||
     map.regions.length<count||map.regions.length>count+12||map.regions.some((b,i)=>!validRegion(b,i)||
       !validColour(b.fill)||![b.x,b.y,b.w,b.h,b.radius].every(Number.isInteger)||
       b.x<0||b.y<0||b.w<16||b.h<16||b.x+b.w>480||b.y+b.h>320||b.radius<0||b.radius>Math.min(24,b.w/2,b.h/2)))
   throw Error("Invalid preview map");
  if(!zlib.crc32)throw Error("PNG previews require Node.js 22 LTS or later");
  const width=480,height=320,stride=width*3+1;
  const pixels=Buffer.alloc(height*stride);
  const digits=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717"];
  function rect(x,y,w,h,colour,radius=0){
   const value=parseInt(colour.slice(1),16);
   for(let j=0;j<h;j++){
    const dy=Math.max(0,radius-Math.min(j+.5,h-j-.5));
    const border=Math.round(radius-Math.sqrt(radius*radius-dy*dy));
    for(let i=border;i<w-border;i++)pixels.writeUIntBE(value,(y+j)*stride+1+(x+i)*3,3)
   }
  }
  rect(0,0,width,height,map.background);
  for(const [i,b] of map.regions.entries()){
   const {x,y,w,h,radius,fill}=b;
   rect(x,y,w,h,"#80909c",radius);
   rect(x+1,y+1,w-2,h-2,fill,Math.max(0,radius-1));
   const num=String(i+1),scale=w>=24&&h>=16?2:1;
   let dx=x+Math.floor((w-(num.length*4-1)*scale)/2);
   const dy=y+Math.floor((h-5*scale)/2);
   for(const digit of num){
    for(let row=0;row<5;row++)for(let col=0;col<3;col++)
     if(digits[digit][row]&(4>>col))rect(dx+col*scale,dy+row*scale,scale,scale,FluidThemes.art.readable("#ffffff",fill));
    dx+=4*scale
   }
  }
  const u32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b};
  function block(name,bytes){
   const full=Buffer.concat([Buffer.from(name),bytes]);
   return Buffer.concat([u32(bytes.length),full,u32(zlib.crc32(full))])
  }
  const ihdr=Buffer.concat([u32(width),u32(height),Buffer.from([8,2,0,0,0])]);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),block("IHDR",ihdr),
   block("IDAT",zlib.deflateSync(pixels)),block("IEND",Buffer.alloc(0))]).toString("base64")
 }
 function projectAdapter(){
  if(!file&&!fresh||fresh&&!output||file&&argv.length===4&&!output||
     file&&!/\.json$/i.test(argv[1])||output&&!/\.json$/i.test(output))
   throw Error("Use mcp --studio, mcp --project INPUT.json [--out NEW.json] or mcp --new --out NEW.json");
  const project=fresh?FluidThemes.create():FluidThemes.migrate(read(argv[1],3145728)).project;
  FluidThemes.serialize(project);
  const s=a.session(()=>project,mode);
  let exported=false;
  clean=()=>s.close();
  return (name,input)=>{
   if(name==="theme_export"&&mode==="copy"){
    const proposal=s.review(input.proposal);
    try{fs.writeFileSync(output,FluidThemes.serialize(proposal.project),{flag:"wx",mode:0o600})}
    catch{throw Error("Cannot create the selected output. Choose a new writable JSON file.")}
    s.complete(input.proposal,"exported");exported=true;
    return {decision:"exported",report:proposal.report}
   }
   if(name==="theme_propose"&&exported)throw Error("This output has already been saved. Start a new session.");
   return s.call(name,input)
  }
 }
 function studioAdapter(client){
  const dir=path.join(__dirname,"FluidU1-MCP");
  if(!fs.existsSync(dir))try{fs.mkdirSync(dir,{mode:0o700})}catch(e){if(e.code!=="EEXIST")throw e}
  if(!fs.lstatSync(dir).isDirectory())throw Error("Select a writable SDK folder");
  const sid=a.random(),marker=path.join(dir,"session-"+sid+".json");
  const request=path.join(dir,"request-"+sid+".json");
  const write=(f,v)=>fs.writeFileSync(f,JSON.stringify(v),{flag:"wx",mode:0o600});
  const drop=f=>{if(f)try{fs.unlinkSync(f)}catch{}};
  // A Windows client can tear down the whole process tree without delivering
  // EOF or an exit event. Only reclaim a verified exchange of a vanished owner.
  function reap(name){
   const match=/^session-([0-9a-f]{32})\.json$/.exec(name);
   if(!match)return;
   try{
    const oldFile=path.join(dir,name);
    const old=JSON.parse(read(oldFile,1024).toString("utf8"));
    if(old.app!==app||old.protocol!==1||old.id!==match[1]||
       !Number.isSafeInteger(old.owner)||old.owner<1||old.owner>2147483647)return;
    try{process.kill(old.owner,0);return} // Signal zero tests existence only.
    catch(e){if(e.code!=="ESRCH")return}
    const pending=path.join(dir,"request-"+old.id+".json");
    if(fs.existsSync(pending)){
     const task=JSON.parse(read(pending,limit).toString("utf8"));
     if(task.session!==old.id||typeof task.id!=="string"||!/^[a-f0-9]{32}$/.test(task.id))return;
     const reply=path.join(dir,"reply-"+task.id+".json");
     if(fs.existsSync(reply)){
      const answer=read(reply,limit);
      if(!answer.length||JSON.parse(answer.toString("utf8")).id===task.id)drop(reply)
     }
     drop(pending)
    }
    drop(oldFile)
   }catch{/* Files from other clients may disappear between directory reads. */}
  }
  for(const name of fs.readdirSync(dir).slice(0,1024))reap(name);
  const label=typeof client==="string"?client.replace(/[^A-Za-z0-9 _.-]/g,"").trim().slice(0,40):"";
  write(marker,{app,protocol:1,id:sid,owner:process.pid,client:label||"MCP",firmware:profile.firmware,renderer:profile.renderer});
  const beat=setInterval(()=>{try{const now=new Date();fs.utimesSync(marker,now,now)}catch{process.exit(1)}},3000);
  beat.unref();
  let active;
  clean=()=>{clearInterval(beat);drop(marker);if(active){drop(request);drop(active)}};
  return async(name,input)=>{
   const id=a.random(),reply=path.join(dir,"reply-"+id+".json");
   write(request,{session:sid,id,name,arguments:input});
   active=reply;
   try{
    const until=Date.now()+4200;
    do{
     await new Promise(resolve=>setTimeout(resolve,70));
     if(!fs.existsSync(reply))continue;
     // A newly created browser file is empty until its writable stream closes.
     const bytes=read(reply,limit);
     if(!bytes.length)continue;
     const msg=JSON.parse(bytes.toString("utf8"));
     if(msg.id!==id)throw Error("Response expired");
     if(!msg.ok)throw Error(String(msg.error||"Request rejected").slice(0,320));
     return name==="studio_status"?{...msg.result,session:sid.slice(0,8)}:msg.result
    }while(Date.now()<until);
    if(name==="studio_status")return {connected:false,access:"none",session:sid.slice(0,8),hint:"Select FluidU1-MCP in the AI panel, connect and keep Studio open."};
    throw Error("No response. Connect Studio to this session and bring it to the foreground. Check status before retrying.")
   }finally{drop(request);drop(reply);active=null}
  }
 }
 if(!live)adapter=projectAdapter();
 process.on("exit",()=>clean());
 for(const event of ["SIGINT","SIGTERM"])process.once(event,()=>process.exit(0));
 const send=obj=>process.stdout.write(JSON.stringify({jsonrpc:"2.0",...obj})+"\n");
 async function dispatch(line){
  let msg;
  try{msg=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(line))}
  catch{return send({id:null,error:{code:-32700,message:"Invalid JSON"}})}
  const {method,params={},id}=msg??{};
  const validId=Number.isSafeInteger(id)||typeof id==="string"&&id.length<=512;
  if(msg?.jsonrpc!=="2.0"||typeof method!=="string"||id!==undefined&&!validId)
   return send({id:null,error:{code:-32600,message:"Invalid request"}});
  if(id===undefined)return;
  const fail=(code,message,data)=>send({id,error:{code,message,data}});
  if(!params||typeof params!=="object"||Array.isArray(params))return fail(-32602,"Invalid params");
  const meta=params._meta,version=meta?.["io.modelcontextprotocol/protocolVersion"],modern=version===current;
  if(version!==undefined&&!modern&&!legacy.includes(version))
   return fail(-32022,"Unsupported protocol version",{requested:version,supported:[current,...legacy]});
  const ok=value=>send({id,result:modern?{resultType:"complete",...value}:value});
  if(method==="ping")return ok({});
  if(method==="initialize"||modern){
   try{adapter??=studioAdapter((params.clientInfo||meta?.["io.modelcontextprotocol/clientInfo"])?.name)}
   catch{return fail(-32603,"Cannot open the local MCP folder. Use a writable copy of the SDK.")}
   if(method==="initialize"){
    initialized=true;
    return ok({protocolVersion:legacy.includes(params.protocolVersion)?params.protocolVersion:legacy[0],serverInfo:info,capabilities,instructions})
   }
  }
  if(!initialized&&!modern)return fail(-32600,"Initialize the session first");
  if(method==="server/discover")return ok({...cache,supportedVersions:[current,...legacy],capabilities,instructions,
   _meta:{"io.modelcontextprotocol/serverInfo":info}});
  if(method==="tools/list")return ok({...modern?cache:{},tools});
  if(method!=="tools/call")return fail(-32601,"Unknown method");
  const name=params.name,input=params.arguments===undefined?{}:params.arguments;
  if(!tools.some(v=>v.name===name))return fail(-32602,"Unknown tool or unavailable access mode");
  try{
   a.args(name,input);
   const result=name==="theme_profile"?a.describe(input):await adapter(name,input);
   const content=[{type:"text",text:JSON.stringify(result)}];
   if(name==="theme_preview")content.push({type:"image",mimeType:"image/png",data:mapImage(result)});
   return ok({content,structuredContent:result})
  }catch(e){
   const text=e.code||!(e instanceof Error)||e instanceof SyntaxError?"Unable to exchange a local request":e.message.slice(0,360);
   return ok({isError:true,content:[{type:"text",text}]})
  }
 }
 // Consume one line at a time with backpressure even if Studio is in the background.
 let pending=Buffer.alloc(0),skip=false;
 for await(const chunk of process.stdin){
  for(let offset=0;offset<chunk.length;){
   const end=chunk.indexOf(10,offset),piece=chunk.subarray(offset,end<0?chunk.length:end);
   if(pending.length+piece.length>limit)skip=true;
   if(!skip)pending=Buffer.concat([pending,piece]);
   if(end<0)break;
   if(skip)send({id:null,error:{code:-32600,message:"Maximum request size is 64 KiB"}});
   else if(pending.length)await dispatch(pending);
   pending=Buffer.alloc(0);skip=false;offset=end+1
  }
 }
}
 if(require.main===module){
  const fs=require("node:fs"),[action,file,out]=process.argv.slice(2);
  if(action==="mcp")runThemeMCP(process.argv.slice(3)).catch(()=>{
   console.error("Could not start MCP. Use --studio in a writable folder, --project INPUT.json [--out NEW.json] or --new --out NEW.json.");
   process.exitCode=1
  });
  else if(action==="config"&&[undefined,"json","toml"].includes(file))
   console.log(FluidThemes.assistant.config(file||"json",process.execPath,__filename));
  else try{
   if(action==="new"&&file)fs.writeFileSync(file,FluidThemes.serialize(FluidThemes.create()),{flag:"wx"});
   else if(action==="profile"&&file)fs.writeFileSync(file,JSON.stringify(FluidThemes.profile(),null,2),{flag:"wx"});
   else if(action==="migrate"&&file&&out){
    if(fs.statSync(file).size>3145728)throw Error("Project exceeds 3 MiB");
    const result=FluidThemes.migrate(fs.readFileSync(file));
    fs.writeFileSync(out,FluidThemes.serialize(result.project),{flag:"wx"});
    console.log(result.changes.length?"Updated "+result.changes.join(", "):"Already current");
   }
   else if(action==="check"&&file){
    if(fs.statSync(file).size>3145728)throw Error("Project exceeds 3 MiB");
    const bytes=fs.readFileSync(file);
    FluidThemes.parse(bytes);
   }else throw Error("Use node sdk.js new FILE, check FILE, profile FILE, migrate INPUT OUTPUT, config [json|toml] or mcp --studio");
   console.log("OK",file);
  }catch(e){console.error(e.message);process.exitCode=1}
 }
}
