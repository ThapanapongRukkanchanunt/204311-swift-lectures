import { mkdir, writeFile, readFile } from 'node:fs/promises';
import {lessons} from './lessons.mjs';
import {isLabReleased,isReleased,lockedPage} from './availability.mjs';
for (const {week,slides,title,label} of lessons) {
if(!isReleased(week)){
 await mkdir(`2027/week-${week}`,{recursive:true});
 for(const file of ['index.html','reading.html'])await writeFile(`2027/week-${week}/${file}`,lockedPage(week,'../../'));
 continue;
}
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const sections = slides.map((s,i)=>`<section id="${s.id}" class="${s.kind||''}" aria-labelledby="title-${s.id}" data-time="${s.time}"><div class="slide-inner"><p class="eyebrow">${s.chapter} <span class="section-count">${String(i+1).padStart(2,'0')} / ${slides.length}</span></p><h2 id="title-${s.id}" tabindex="-1">${s.title}</h2>${s.body}${s.source?`<p class="sources">Read further: ${s.source}</p>`:''}</div></section>`).join('\n');
const toc = slides.map((s,i)=>`<li><a href="#/${s.id}">${String(i+1).padStart(2,'0')} · ${s.title}</a></li>`).join('');
// Inline this local simulation so Read also works from an extracted file without a module server.
const chatDemo = week==='07' ? '<script>'+await readFile('src/chat7.js','utf8')+'</script>' : '';
const chatStyle = week==='07' ? '<style>'+await readFile('src/chat7.css','utf8')+'</style>' : '';
const shell = reading => `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Week ${week}: ${title}. Interactive CS 311 lecture."><title>Week ${week} · ${title} · CS 311</title><link rel="icon" href="../../mark.svg"><link rel="stylesheet" href="/src/style.css">${chatStyle}</head>
<body class="${reading?'reading':'deck'}"><a class="skip" href="#main">Skip to lesson</a><header class="toolbar"><a class="brand" href="../../index.html">204311 <span>/ SWIFT</span></a><span class="lesson-label">W${week} · ${label}</span><nav aria-label="Lesson tools"><button id="overview" type="button">Overview</button><a href="${reading?'index.html':'reading.html'}" id="mode-link">${reading?'Slides':'Read'}</a><a href="../../downloads/week-${week}-offline.zip" download>Offline ↓</a></nav></header>
<main id="main" class="reveal" tabindex="-1"><h1 class="sr-only">Week ${week} ${title}</h1><div class="slides">${sections}</div></main>
<footer class="navigation"><span id="chapter-label">Week ${week}</span><span id="position" role="status" aria-live="polite">1 / ${slides.length}</span><div><button id="previous" type="button" aria-label="Previous slide">← Previous</button><button id="next" type="button" aria-label="Next slide">Next →</button></div></footer><div class="course-progress" aria-hidden="true"><i></i></div>
<dialog id="contents" aria-labelledby="contents-title"><div class="dialog-heading"><h2 id="contents-title">Week ${week} overview</h2><button id="close-overview" type="button">Close</button></div><p>Use ← → or Previous / Next to reveal points, then change slides. Read shows all content together at a comfortable text size.</p><ol>${toc}</ol></dialog>
<noscript><p class="no-script">Reading mode is available without JavaScript. All core explanations and examples are below; prediction answers open with their disclosure controls.</p></noscript>${chatDemo}<script type="module" src="/src/main.js"></script></body></html>`;
await mkdir(`2027/week-${week}`,{recursive:true});
await writeFile(`2027/week-${week}/index.html`,shell(false));
await writeFile(`2027/week-${week}/reading.html`,shell(true));
console.log(`Generated Week ${week}: ${slides.length} slides, ${slides.reduce((n,s)=>n+s.time,0)} minutes.`);
}
const lessonLinks = week => `<nav class="home-links" aria-label="Week ${week} resources"><a href="./2027/week-${week}/reading.html">Read the lesson</a>${isLabReleased(week)?`<a href="./2027/week-${week}/lab/">Lab sheet · ใบงานปฏิบัติการ</a>`:'<span aria-disabled="true">Lab sheet · Not yet available</span>'}<a href="./downloads/week-${week}-practice.zip" download>Practice source ↓</a><a href="./downloads/week-${week}-offline.zip" download>Offline package ↓</a></nav>`;
const cards=lessons.map(({week,title})=>isReleased(week)?`<a class="lesson-card" href="./2027/week-${week}/"><span class="week-number">${week}</span><div><p class="eyebrow">120 MINUTES · LECTURE</p><h2>${title}</h2><p>Concepts, examples and decisions to discuss</p></div><span aria-hidden="true">↗</span></a>${lessonLinks(week)}`:`<article class="lesson-card locked-card" aria-disabled="true"><span class="week-number">${week}</span><div><p class="eyebrow">LECTURE + LAB · NOT YET AVAILABLE</p><h2>${title}</h2><p>Awaiting instructor confirmation</p></div><span aria-hidden="true">🔒</span></article><p class="home-links locked-resources">Lecture · Read · Lab sheet · Downloads — not yet available</p>`).join('');
await writeFile('index.html',`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>CS 311 · Swift lectures</title><link rel="icon" href="./mark.svg"><link rel="stylesheet" href="/src/style.css"></head><body class="home"><header class="toolbar"><span class="brand">204311 <span>/ SWIFT</span></span><span>2027 COURSE EDITION</span></header><main><p class="eyebrow">CS 311 · MOBILE APPLICATION DEVELOPMENT FRAMEWORKS</p><h1>From a useful idea<br>to a mobile app.</h1><p class="lead">Explore mobile development with Swift and SwiftUI.</p><p class="small">Locked lectures and labs will open after instructor confirmation.</p>${cards}<p><a href="./2027/labs/">All lab sheets · ใบงานทั้งหมด</a></p><p class="small">English lectures · Thai lab sheets · Xcode on Mac / Swift Playgrounds on iPad<br>No login, response collection or analytics.</p></main><footer>CS 311 · Campus Life, But Smarter</footer></body></html>`);
