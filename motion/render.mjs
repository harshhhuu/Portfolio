import path from 'node:path';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {bundle} = require('@remotion/bundler');
const {selectComposition,renderFrames,renderStill,openBrowser} = require('@remotion/renderer');
const out=path.resolve('motion/.output');
process.env.TEMP=process.env.TMP=out;
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const serveUrl=await bundle({entryPoint:path.resolve('motion/stage.jsx'),publicDir:path.resolve('motion/screens'),webpackOverride:config=>{
   if(process.env.NODE_PATH)config.resolve.modules=[process.env.NODE_PATH,...(config.resolve.modules||['node_modules'])];
   return config;
 }});
 const browserExecutable=process.env.BROWSER_BIN;
 const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
 const opts={browserExecutable,puppeteerInstance,serveUrl};
 try{
 for(const id of process.argv.slice(3)){
 const composition=await selectComposition({...opts,id});
 if(process.argv[2]==='proof'){
 for(const frame of [36,115,204,280,357,436,508])await renderStill({...opts,composition,frame,scale:0.3333333333333333,output:path.join(out,id+frame+'.jpg'),imageFormat:'jpeg'});
 }else{

 const outputDir=path.join(out,id);
 fs.mkdirSync(outputDir,{recursive:true});
 const ranges=process.argv[2]==='screens'
   ? ({'pos-saas':[[60,149],[384,473]],'aura-ai':[[150,239],[384,473]],'access-ai':[[60,239]]})[id]
   : [[0,composition.durationInFrames-1]];
 for(const frameRange of ranges) await renderFrames({...opts,composition,outputDir,frameRange,imageFormat:'jpeg',jpegQuality:96,concurrency:4,onFrameUpdate:n=>{if(n%60===0)console.log(id,n)}});
 }
 }
 }finally{await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exitCode=1});

