import React from 'react';
import {AbsoluteFill, Composition, Img, staticFile, registerRoot, useCurrentFrame} from 'remotion';
import {gsap} from 'gsap';
import {ScanBarcode, ReceiptText, Check, ArrowRight, BookOpen, Volume2, WandSparkles, Sparkles, Send, Clock3, MousePointer2, ShoppingBasket, Headphones, Coffee, Layers, FileText, CalendarDays} from 'lucide-react';

const themes = [
  ['pos-saas','Inventa POS','#123bfa','#eff4ff','#deff43','From cart to receipt.'],
  ['access-ai','AccessAI','#6934ff','#f3f0ff','#51e7c1','More ways to use the web.'],
  ['aura-ai','Aura','#87c9ff','#0a101e','#65f0c4','Social posts on your schedule.']
];
const ease=gsap.parseEase('power3.out');
const pop=gsap.parseEase('back.out(1.35)');
const ramp=(f,d=16)=>Math.min(1,Math.max(0,f/d));
const go=(f,d)=>ease(ramp(f,d));
const flex={display:'flex',alignItems:'center'};
const center={...flex,justifyContent:'center'};
const abs={position:'absolute'};
const mono={fontFamily:'Consolas, monospace',fontSize:30,letterSpacing:2};
const bold={fontWeight:700,letterSpacing:'-.055em',lineHeight:1.02};
const head={...bold,fontSize:116};
const row={...flex,justifyContent:'space-between',gap:25};
const sheet={borderRadius:42,padding:56,background:'white',boxShadow:'0 42px 100px #11256423,0 5px 16px #11256410'};
const label={...mono,fontWeight:700,fontSize:26,letterSpacing:3,textTransform:'uppercase'};
function Rise({f,children,style={}}){
 const a=go(f,21);
 return <div style={{opacity:ramp(f,7),transform:'translateY('+((1-a)*115)+'px) scale('+(0.952+a*.048)+')',...style}}>{children}</div>
}
function Pill({children,bg,ink}){
 return <span style={{...center,background:bg,color:ink,padding:'16px 30px',borderRadius:60,gap:14,fontWeight:600,fontSize:34,letterSpacing:-1}}>{children}</span>
}
function Pointer({f,x,y}){
 const a=go(f,21);
 return <div style={{...abs,left:x+340*(1-a),top:y+400*(1-a),opacity:ramp(f,8),transform:'scale('+(1-.23*Math.exp(-(((f-20)/3)**2)))+')',filter:'drop-shadow(0 6px 6px #0004)'}}><MousePointer2 size={85} fill="#11162c" stroke="white" strokeWidth={1.4}/></div>
}
function Bars({f,color,width=850}){
 return <div style={{...flex,height:124,width,justifyContent:'space-between'}}>
 {Array.from({length:82},(_,i)=><div key={i} style={{width:width*(2+(i*37%9))/1000,background:color,height:'100%',transform:'scaleY('+go(f-i*.14,15)+')'}}/>)}</div>
}
function Field({k,f,hero}){
 const [, ,accent,,mint]=themes[k];
 if(k===0)return <AbsoluteFill style={{overflow:'hidden'}}>
  {Array.from({length:18},(_,i)=><div key={i} style={{...abs,background:hero?'#557bff':'#c5d5ff',width:32+(i*43)%150,height:1850,left:i*194-850+f*1.5,top:-380,opacity:.25,transform:'skewX(-26deg)'}}/>)}
 </AbsoluteFill>;
 if(k===1)return <AbsoluteFill style={{background:'radial-gradient(ellipse at '+(10+f*.14)+'% 92%, #95f8de 0%, transparent 51%),radial-gradient(ellipse at 91% 12%,#c4acff,transparent 60%)'}}>
 {Array.from({length:15},(_,i)=><div key={i} style={{...abs,border:'2px solid #ffffff72',width:1740+i*62,height:820+i*37,top:320-i*16,left:-500,transform:'rotate('+(-21+Math.sin(f*.014)*8+i*1.6)+'deg)',borderRadius:'50%'}}/>)}
 </AbsoluteFill>;
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 100%,#183678,transparent 65%)'}}>
 <svg width="1920" height="1080" viewBox="0 0 1920 1080">
 <defs><linearGradient id="wave"><stop stopColor={accent}/><stop offset=".5" stopColor="#9767ff"/><stop offset="1" stopColor={mint}/></linearGradient></defs>
 {Array.from({length:55},(_,i)=>{
 const p=f*.026+i*.034,y=640+Math.sin(p)*315;
 return <path key={i} d={`M -40 ${650+i*6} C 460 ${y-630} 740 ${y+380} 1010 ${y} S 1590 ${y-610+i*14} 1960 ${320+i*10}`} stroke="url(#wave)" strokeWidth="2.5" fill="none" opacity={hero?.55:.24}/>
 })}
 </svg></AbsoluteFill>
}
function Opener({k,f}){
 const words=[['One cart.','Two items.'],['Web tools for','people with disabilities'],['One brief.','Three posts.']][k];
 return <div style={{textAlign:'center',...bold,fontSize:k===1?145:173,transform:'scale('+(1+f*.0016)+')'}}>
 <Rise f={f+6}>{words[0]}</Rise>
 <Rise f={f-8} style={{color:['#deff43','#6334ef','#82e8ff'][k],fontFamily:k===1?'Georgia':'Arial',fontStyle:k===1?'italic':'normal'}}>{words[1]}</Rise>
 {k===0&&<div style={{...center,marginTop:54}}><Bars f={f-9} color="#fff"/></div>}
 </div>
}
function Retail({f,s}){
 const blue='#123bfa';
 if(s===1)return <div style={{...center,gap:90}}>
 <div style={{width:650}}>
 <Rise f={f} style={head}>Add to<br/>cart.</Rise>
 <Rise f={f-10} style={{...mono,marginTop:50,color:blue}}>CHECKOUT &nbsp; / &nbsp; 01</Rise></div>
 <Rise f={f} style={{perspective:1500}}>
 <div style={{...sheet,width:855,transform:'rotateY('+(-9+f*.1)+'deg) rotateZ(2deg)'}}>
 <div style={{...row,...bold,fontSize:54}}>Current cart<ShoppingBasket size={60} color={blue}/></div>
 {['Studio headphones','Travel mug'].map((v,i)=>{const Icon=i===0?Headphones:Coffee;return <Rise key={i} f={f-8-i*29} style={{...row,padding:'46px 0',borderBottom:'2px solid #dae0f2',fontSize:39,letterSpacing:-1}}>
 <div style={{...flex,gap:24}}><span style={{...center,width:104,height:104,borderRadius:28,background:i?'#edffad':'#dce6ff'}}><Icon color={blue} size={64}/></span>{v}</div><b>{i?'₹350':'₹900'}</b></Rise>})}
 <div style={{...row,...bold,marginTop:48,fontSize:58,color:blue}}>Total <span>{f<8?'₹0':f<37?'₹900':'₹1,250'}</span></div>
 </div></Rise></div>;
 if(s===2)return <Rise f={f} style={{...sheet,width:1220,padding:70,position:'relative'}}>
 <div style={{...row,...bold,fontSize:64}}>Payment <span style={{color:blue}}>₹1,250</span></div>
 <div style={{...row,margin:'65px 0 42px'}}>{['Cash','Card','UPI'].map((x,i)=><div key={x} style={{...center,width:340,height:140,fontSize:54,fontWeight:600,borderRadius:26,border:'3px solid '+(i===2&&f>=28?blue:'#dce3f2'),background:i===2&&f>=28?'#e2edff':'white',color:i===2&&f>=28?blue:'#18234b'}}>{x}</div>)}</div>
 <div style={{...center,height:116,borderRadius:26,background:blue,color:'white',fontSize:44,gap:28}}>Complete payment <ArrowRight size={46}/></div>
 <Pointer f={f-8} x={1050-275*go(f-32,22)} y={315+184*go(f-32,22)}/>
 </Rise>;
 return <div style={{...center,gap:155}}>
 <div style={{...sheet,width:680,transform:'rotate(-6deg) translateY('+(-900*(1-go(f,21)))+'px)',borderRadius:0,clipPath:'polygon(0 0,100% 0,100% 100%,'+Array.from({length:41},(_,i)=>(100-i*2.5)+'% '+(i%2?97:100)+'%').join(',')+')'}}>
 <div style={{...row,...mono}}>RECEIPT <ReceiptText size={50}/></div>
 <div style={{...bold,fontSize:99,margin:'55px 0 22px'}}>₹1,250</div>
 <div style={{...mono,paddingBottom:44,borderBottom:'3px dashed #929cbc'}}>2 ITEMS / UPI</div>
 <div style={{margin:'48px 0 30px'}}><Bars width={560} f={f-9} color="#111932"/></div>
 </div>
 <div><Rise f={f-7} style={{...head,fontSize:132}}>Paid in full.</Rise>
 <Rise f={f-16} style={{...flex,marginTop:40}}><Pill bg="#deff43" ink="#102145"><Check size={40}/> Order saved</Pill></Rise></div></div>
}
function Access({s,f}){
 const purple='#6934ff';
 const source='Applicants are required to furnish documentary evidence of residency.';
 if(s===1)return <Rise f={f} style={{...sheet,width:1410,padding:80}}>
 <div style={{...flex,gap:20,...label,color:purple}}><FileText size={42}/> Original text</div>
 <div style={{marginTop:40,fontSize:84,letterSpacing:-3,lineHeight:1.2}}>
 {source.split(' ').map((word,i)=><span key={i} style={{background:'linear-gradient(#e4dbff,#e4dbff) 0 95% / '+(100*go(f-20-3*i,12))+'% 80% no-repeat'}}>{word} </span>)}</div>
 </Rise>;
 if(s===2)return <div style={{textAlign:'center'}}>
 <Rise f={f} style={head}>Pick a reading level.</Rise>
 <Rise f={f-4} style={{...row,...sheet,marginTop:75,padding:32,position:'relative'}}>
 {['Grade 3','Grade 5','Grade 8'].map((x,i)=><div key={x} style={{...center,flexDirection:'column',gap:17,width:390,height:186,borderRadius:26,background:i===1&&f>=30?purple:'#f4f6fb',color:i===1&&f>=30?'white':'#172038',transform:'scale('+(1+(i===1?.05:0)*pop(ramp(f-30,12)))+')'}}>
 <b style={{...bold,fontSize:55}}>{x}</b><span style={{fontSize:30}}>{['Very simple','Plain language','Clear and concise'][i]}</span></div>)}
 <Pointer f={f-10} x={757} y={145}/>
 </Rise></div>;
 return <Rise f={f} style={{...sheet,width:1370,padding:80}}>
 <div style={row}><div style={{...flex,gap:20,...label,color:purple}}><WandSparkles size={46}/> Simplified · Grade 5</div><Pill bg="#eeebff" ink={purple}><Volume2 size={36}/> Read aloud</Pill></div>
 <div style={{...bold,fontSize:105,lineHeight:1.1,marginTop:55}}>Show a document that<br/><Rise f={f-8} style={{color:purple,fontFamily:'Georgia',fontStyle:'italic',fontWeight:400}}>proves where you live.</Rise></div>
 </Rise>
}
function Social({s,f}){
 const glass={...sheet,background:'linear-gradient(130deg,#1c2a44,#0e1626)',border:'2px solid #465778',boxShadow:'0 40px 120px #0006'};
 const green='#65f0c4';
 if(s===1){
 const prompt='Announce our Saturday photo walk.';
 return <Rise f={f} style={{...glass,width:1400,padding:65}}>
 <div style={{...flex,gap:22,...label,color:'#8bcaff'}}><Sparkles size={42}/> Generator</div>
 <div style={{height:125,fontSize:63,letterSpacing:-3,margin:'54px 0 24px'}}>{prompt.slice(0,Math.floor(ramp(f-4,54)*prompt.length))}<span style={{color:green}}>|</span></div>
 <div style={row}><div style={{...flex,gap:18}}>{['Friendly','Photographers'].map(x=><Pill key={x} bg="#30415f" ink="#d7eaff">{x}</Pill>)}</div>
 <div style={{transform:'scale('+(1-.09*Math.exp(-(((f-70)/4)**2)))+')'}}><Pill bg="#87c9ff" ink="#06162c">Generate <ArrowRight size={40}/></Pill></div></div>
 </Rise>
 }
 if(s===2)return <div style={{...center,flexDirection:'column',gap:66}}>
 <Rise f={f} style={{...head,fontSize:105}}>Ready for review.</Rise>
 <div style={{...flex,gap:26,perspective:2000}}>
 {['LinkedIn','Instagram','Twitter'].map((x,i)=>{const a=go(f-5-i*6,26);return <div key={x} style={{...glass,width:498,height:435,padding:45,opacity:a,transform:`rotateY(${(1-i)*10}deg) translateY(${(1-a)*420+(i===1?0:34)}px) rotateZ(${(i-1)*4}deg)`}}>
 <div style={{...row,fontSize:37,fontWeight:600,color:['#8bcaff','#ebacff',green][i]}}>{x}<Send size={35}/></div>
 <div style={{fontSize:41,letterSpacing:-1,lineHeight:1.22,marginTop:43}}>{['Meet local photographers this Saturday.','Sunrise in the city. Bring your camera.','Saturday photo walk. Who’s in?'][i]}</div></div>})}</div></div>;
 const approved=f>=39;
 return <Rise f={f} style={{...glass,width:1240,position:'relative'}}>
 <div style={{...flex,...label,gap:20,color:'#84c8ff'}}><CalendarDays size={42}/> Approval queue</div>
 <div style={{...bold,fontSize:84,margin:'54px 0 52px'}}>Saturday photo walk</div>
 <div style={row}><div style={{...flex,gap:18,color:'#bbc9e1',fontSize:38}}><Clock3 size={40}/> Friday, 6:00 PM</div>
 <div style={{transform:'scale('+(1-.08*Math.exp(-(((f-39)/3)**2)))+')'}}><Pill bg={approved?green:'#87c9ff'} ink="#05172d"><Check size={40}/>{approved?'Approved':'Approve'}</Pill></div></div>
 <Pointer f={f-19} x={1060} y={337}/></Rise>
}
const shots = [
  [['pos-saas-0.webp','Start at the checkout.',1,1,'50% 50%'],
   ['pos-saas-1.webp','Track sales across branches.',1,1,'50% 50%']],
  [['signCall.png','Sign language captions for video calls',1.23,1.32,'49% 31%'],
   ['imageDescirber.png','Image descriptions for blind and low-vision users',1.24,1.33,'43% 36%']],
  [['generator.png','Review the drafts.',1.10,1.21,'68% 40%'],
   ['approved.png','Check the approval status.',1,1,'50% 50%']],
];

function Screen({k,s,f}) {
 const [file,caption,from,to,origin]=shots[k][s-5];
 const queue=k===2&&s===6;
 const width=k===0?1460:queue?850:k===2?1530:1610;
 const scale=from+(to-from)*(.5-.5*Math.cos(Math.PI*ramp(f,87)));
 return <div style={{...center,flexDirection:'column',gap:47}}>
  <Rise f={f} style={{...bold,fontSize:caption.length>42?68:80,textAlign:'center',whiteSpace:'nowrap'}}>{caption}</Rise>
  <Rise f={f-3} style={{position:"relative",width,height:700,borderRadius:28,overflow:'hidden',boxShadow:'0 30px 65px #0d183334',background:k===2?'#0d1117':'white'}}>
    <Img src={staticFile(file)} style={queue
      ? {...abs,width:'226%',height:'auto',left:'-118%',top:'-23%'}
      : {width:'100%',height:'100%',objectFit:k===0?'contain':'cover',objectPosition:origin,transformOrigin:origin,transform:'scale('+scale+')'}}/>
  </Rise>
 </div>
}

// Each entry pairs a scene with its start frame. Keep the original action timings.
const edits=[
 [[0,0],[5,60],[1,150],[2,240],[3,312],[6,384],[4,474]],
 [[0,0],[5,60],[6,150],[1,240],[2,330],[3,402],[4,474]],
 [[0,0],[1,60],[5,150],[2,240],[3,312],[6,384],[4,474]],
];
export function Frame({k,t}){
 const [,name,accent,bg,mint,tag]=themes[k];
 const edit=edits[k];
 const cuts=[...edit.map(pair=>pair[1]),540];
 const step=cuts.findIndex(n=>n>t)-1, s=edit[step][0], f=t-cuts[step], end=cuts[step+1]-t;
 const hero=s===0||s===4;
 const color=k===2||k===0&&hero?'#fff':'#10172e';
 const Icon=[ScanBarcode,BookOpen,Layers][k];
 const Scene=[Retail,Access,Social][k];
 return <div style={{...abs,inset:0,overflow:'hidden',fontFamily:'Arial',background:k===0&&hero?accent:bg,color}}>
 <Field k={k} f={t} hero={hero}/>
 {!hero&&<div style={{...abs,top:58,left:86,right:86,...row}}>
 <div style={{...flex,gap:18,...bold,fontSize:42}}><Icon size={47} color={accent}/>{name}</div>
 <div style={{...flex,gap:14}}>{[1,2,3,4,5].map(i=><div key={i} style={{width:60,height:8,background:i<=step?accent:color+'25',borderRadius:6}}/>)}</div>
 </div>}
 <div style={{...abs,inset:0,...center,transform:'translateY('+(hero?0:40)+'px) scale('+(1+(hero?0:f*.00055)-(s===4?0:.09*(1-go(end,10))))+')'}}>
 {s===0?<Opener k={k} f={f}/>:s===4?<div style={{textAlign:'center'}}>
 <Rise f={f} style={{...center,gap:40,...bold,fontSize:190}}><div style={{...center,width:191,height:191,borderRadius:56,color:k===1?'white':'#0d1c38',background:k===1?accent:mint,transform:'rotate('+(-90*(1-pop(ramp(f,24))))+'deg)'}}><Icon size={120} strokeWidth={2.1}/></div>{name}</Rise>
 <Rise f={f-6} style={{fontSize:59,marginTop:52,letterSpacing:-2}}>{tag}</Rise>
 </div>:s>=5?<Screen k={k} s={s} f={f}/>:<Scene f={f} s={s}/>}
 </div>
 {s>0&&f<12&&<div style={{...abs,inset:0,background:k===1?accent:mint,transform:'translateX('+(go(f,12)*115)+'%) skewX(-8deg)'}}/>}
 {s!==4&&end<=7&&<div style={{...abs,inset:0,background:k===1?accent:mint,transform:'translateX('+(-115*(1-ramp(8-end,7)**2))+'%) skewX(-8deg)'}}/>}
 </div>
}
const Film=({k})=><AbsoluteFill><Frame k={k} t={useCurrentFrame()}/></AbsoluteFill>;
registerRoot(()=> <>{themes.map(([id],k)=><Composition key={id} id={id} component={Film} defaultProps={{k}} width={1920} height={1080} durationInFrames={540} fps={30}/>)}</>);

