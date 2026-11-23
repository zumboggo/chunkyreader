// Appearance-only refresh requested by David. Keep the original frame with versioned filenames
// so released scripts, audio and account-scoped progress remain compatible.
import fs from 'node:fs'
export function buildLeahArt() {
 for(const emotion of ['neutral','happy','curious','sad','proud']) {
 const happy=['happy','proud'].includes(emotion)
 const mouth=emotion==='sad'?'M108 401Q120 394 132 401':happy?'M106 394Q120 409 134 394Q120 416 106 394Z':'M110 398Q120 402 130 398'
 const brows=emotion==='sad'?'M89 359Q96 352 104 355M136 355Q144 352 151 359':emotion==='curious'?'M88 352Q96 347 105 351M136 357Q144 353 152 357':'M89 355Q97 352 105 355M135 355Q143 352 151 355'
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 600" role="img" aria-label="Leah, a seated baby, ${emotion}">
 <defs><radialGradient id="skin" cx="38%" cy="28%" r="80%"><stop stop-color="#ffe9d6"/><stop offset=".65" stop-color="#f2ceb1"/><stop offset="1" stop-color="#dfad90"/></radialGradient><linearGradient id="cloth" x2=".8" y2="1"><stop stop-color="#f8e3aa"/><stop offset="1" stop-color="#dabb75"/></linearGradient><linearGradient id="hair" x2=".5" y2="1"><stop stop-color="#99704c"/><stop offset="1" stop-color="#684832"/></linearGradient></defs>
 <g stroke="#a57460" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="120" cy="571" rx="83" ry="10" fill="#987b70" opacity=".15" stroke="none"/>
 <path d="M88 492C65 491 47 507 49 528C51 547 77 554 102 540L119 513L140 541C165 554 188 541 189 523C189 506 169 490 151 491" fill="url(#skin)"/>
 <path d="M81 529C68 522 52 525 47 536C43 545 50 555 62 558C77 562 93 554 98 544M147 543C153 531 170 528 181 535C192 542 190 553 179 558C166 564 152 557 147 550" fill="url(#skin)"/>
 <path d="M54 538l5 5m2-9 5 6m2-8 5 6m99 0-4 5m11-1-4 5m-12-9-4 5" fill="none" stroke="#cb9b80"/>
 <path d="M91 426Q120 416 149 426C163 445 168 479 161 505Q121 528 78 505C74 479 78 447 91 426Z" fill="url(#cloth)"/>
 <path d="M85 442Q71 445 67 465L62 489Q64 502 74 501Q84 499 86 486L96 454M151 441Q166 446 172 466L177 489Q176 501 165 502Q155 500 152 487L143 455" fill="url(#skin)"/>
 <path d="M63 487q8-6 15 1m-13 4 2 7m4-9 2 9m88-12q8-6 15 1m-12 3 1 8m5-8 1 7" fill="none" stroke="#cb9b80"/>
 <path d="M106 416L105 431Q120 442 135 431L134 415" fill="url(#skin)"/>
 <ellipse cx="72" cy="376" rx="10" ry="16" fill="url(#skin)"/><ellipse cx="168" cy="376" rx="10" ry="16" fill="url(#skin)"/>
 <path d="M72 370q-6 4 0 12m96-12q6 4 0 12" fill="none" stroke="#d09e83"/>
 <path d="M120 311C86 309 69 332 70 366C70 397 84 426 120 429C155 426 171 399 170 367C170 334 153 311 120 311Z" fill="url(#skin)"/>
 <path d="M71 349C70 324 89 307 119 308C149 305 169 325 169 346C156 332 146 330 130 331C113 340 97 333 94 324Q82 334 71 349Z" fill="url(#hair)" stroke="#80583d"/>
 <path d="M112 313Q102 295 121 299Q136 303 126 316M83 331Q98 312 115 317M129 318Q148 316 160 334" fill="none" stroke="#b18a62" stroke-width="2.3"/>
 <path d="${brows}" fill="none" stroke="#936b4e" stroke-width="2"/>
 <path d="M88 368Q97 360 106 368Q97 375 88 368ZM134 368Q143 360 152 368Q143 375 134 368Z" fill="#fff7e8" stroke="#997361"/>
 <ellipse cx="98" cy="368" rx="4.8" ry="5.7" fill="#6e5944" stroke="none"/><ellipse cx="142" cy="368" rx="4.8" ry="5.7" fill="#6e5944" stroke="none"/>
 <ellipse cx="98" cy="369" rx="2.6" ry="3.7" fill="#342f2c" stroke="none"/><ellipse cx="142" cy="369" rx="2.6" ry="3.7" fill="#342f2c" stroke="none"/>
 <circle cx="96.5" cy="366" r="1.6" fill="white" stroke="none"/><circle cx="140.5" cy="366" r="1.6" fill="white" stroke="none"/>
 <ellipse cx="88" cy="389" rx="11" ry="7" fill="#e8a49a" opacity=".3" stroke="none"/><ellipse cx="152" cy="389" rx="11" ry="7" fill="#e8a49a" opacity=".3" stroke="none"/>
 <path d="M119 373q-4 10-3 12q4 3 9 0" fill="none" stroke="#ce9c81"/><path d="${mouth}" fill="${happy?'#ae6962':'none'}" stroke="#b87f72" stroke-width="1.9"/>
 ${happy?'<path d="M113 398h14" stroke="#fff8e8" stroke-width="3"/>':''}
 <path d="M111 414q9 3 18 0" fill="none" stroke="#dfb89c"/>
 <path d="M99 433Q120 448 141 433L137 468Q120 476 103 468Z" fill="#fff6df" stroke="#dec993"/><path d="M91 478q-5 13-3 20m63-21q5 14 2 22M104 506q15 5 31 0" fill="none" stroke="#c9ab69"/>
 </g></svg>`
 fs.writeFileSync(`public/stories/adventures/v1/leah-baby-v2-${emotion}.svg`,svg.replace(/^ +$/gm,''))
 }
}
buildLeahArt()
