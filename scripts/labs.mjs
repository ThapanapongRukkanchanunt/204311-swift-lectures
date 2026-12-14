import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {styleCaptureCallouts} from './lab-callouts.mjs';
import {lessons} from './lessons.mjs';
import {isReleased,lockedPage} from './availability.mjs';
const labs=lessons.map(x=>[x.week,x.labTitle]);
const shell=(title,body,back)=>`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · CS 311</title><script type="module" src="/src/labs.js"></script><link rel="stylesheet" href="/src/labs.css"></head><body><a class="skip" href="#lab-main">ข้ามไปเนื้อหา</a><header><a href="${back}">204311 / SWIFT</a><span>ใบงานปฏิบัติการ</span></header><main id="lab-main">${body}</main><footer>CS 311 · Campus Life, But Smarter</footer></body></html>`;
await mkdir('2027/labs',{recursive:true});
await mkdir('public/downloads/labs',{recursive:true});
for(const [week,title] of labs){
 if(!isReleased(week)){
  await mkdir(`2027/week-${week}/lab`,{recursive:true});
  await writeFile(`2027/week-${week}/lab/index.html`,lockedPage(week,'../../../',true));
  continue;
 }
 const fragment=styleCaptureCallouts(await readFile(`content/labs/week-${week}.html`,'utf8'));
 if(/<!--|<script|<style|<html|<head|<body/i.test(fragment))throw Error('Lab must be a student-facing HTML fragment');
 await mkdir(`2027/week-${week}/lab`,{recursive:true});
 const webFragment=week==='05'?fragment.replace('https://thapanapongrukkanchanunt.github.io/204311-swift-lectures/downloads/week-05-starter.zip','../../../downloads/week-05-starter.zip'):fragment;
 await writeFile(`2027/week-${week}/lab/index.html`,shell(`W${week}-Lab: ${title}`,`<nav aria-label="นำทางใบงาน"><a href="../../labs/">ใบงานทั้งหมด</a> · <a href="../">สไลด์ Week ${week}</a> · <a href="../../../downloads/labs/week-${week}-canvas.html" download>ดาวน์โหลด HTML สำหรับ Canvas</a></nav>${['03','04'].includes(week)?'':'<p class="draft">ฉบับรอตรวจทาน</p>'}${webFragment}`,'../../../'));
 let canvasFragment=fragment.replaceAll('src="../../../images/', 'src="../../images/');
 if(week==='04')canvasFragment=fragment.replaceAll('../../../images/week-04-lab/','https://thapanapongrukkanchanunt.github.io/204311-swift-lectures/images/week-04-lab/');
 if(week==='03'){
  const images=JSON.parse(await readFile('public/images/week-03-apple/lab/manifest.json','utf8'));
  for(const im of images)canvasFragment=canvasFragment.replaceAll('../../images/week-03-apple/lab/'+im.file,im.url);
 }
 await writeFile(`public/downloads/labs/week-${week}-canvas.html`,canvasFragment);
}
await writeFile('2027/labs/index.html',shell('ใบงานปฏิบัติการ',`<h1>ใบงานปฏิบัติการ SwiftUI</h1><p>คำแนะนำภาษาไทยสำหรับ Xcode บน Mac และ Swift Playgrounds บน iPad</p><p class="draft">ฉบับรอผู้สอนตรวจทานและตรวจบนอุปกรณ์กับ Canvas</p><ul>${labs.map(([w,t])=>isReleased(w)?`<li><a href="../week-${w}/lab/">Week ${w} — ${t}</a></li>`:`<li aria-disabled="true" style="color:#625B66;background:#EEECEE;padding:12px">Week ${w} — ${t} · ยังไม่เปิดให้ใช้งาน</li>`).join('')}</ul><p>ทำตามขั้นตอนและส่ง PDF ใน Canvas Assignment ของสัปดาห์นั้น</p>`,'../../'));
console.log(`Generated ${labs.length} Thai lab pages, lab index and Canvas fragment downloads.`);
