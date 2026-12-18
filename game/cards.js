const suits=['Tool','Gem','Pattern','Special']
const names=['Graver','Hammer','File','Saw','Ruby','Sapphire','Emerald','Pearl','Rope Twist','Floral','Star','Wave','Masterstroke','Sabotage','Polish']
const svg=(body,box='0 0 120 120')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const sparkle='<path fill="#fffcea" stroke="none" d="M0-18 Q2-2 13 0 Q2 2 0 18 Q-2 2-13 0 Q-2-2 0-18"/>'
const gem=(light,base,dark)=>`<path fill="${base}" d="M7 44 30 17H90L113 44 60 105Z"/>
<g stroke="none"><path fill="${light}" d="M8 44 30 18H90L72 44Z"/><path fill="${dark}" d="M60 104 79 44H112L89 18 88 44 60 18 36 44H9Z"/><path fill="${base}" d="M60 104 36 44H85Z"/><path fill="#fff" opacity=".6" d="M30 18 36 44 60 18ZM36 44 60 104 50 44Z"/></g><path stroke="#fff9" stroke-width="2" fill="none" d="M8 44H112M30 18 36 44 60 18 85 44 90 18M36 44 60 104 85 44"/><g transform="translate(32 29)">${sparkle}</g>`
const handle='<path fill="#c56835" d="M53 27H67L70 103Q60 113 50 103Z"/><path stroke="#ffba61" d="M56 58 55 99"/><path d="M51 86H69V94H51Z"/>'
const flower=repeat(6,i=>`<g transform="rotate(${60*i} 60 60)"><path fill="#ffc445" d="M60 60Q26 33 60 7Q94 33 60 60Z"/><path stroke="#fff2a3" d="M56 40Q50 31 60 20"/></g>`)+'<circle cx="60" cy="60" r="15" fill="#ef5342"/>'
const designs=[
'<path fill="#aad7da" d="M54 64V18L66 5V64Z"/><path fill="#a94c2f" d="M47 56H73Q65 74 80 91Q84 109 60 109T40 91Q55 74 47 56Z"/><path d="M46 51H74V62H46Z"/>',
handle+'<path fill="#42838a" d="M12 14H71Q95 15 108 47Q84 32 71 44H12Z"/><path d="M11 11H30V49H11ZM47 14H72V46H47Z"/><path stroke="#fff5ab" d="M17 18H25M54 20H66"/>',
handle+'<path fill="#7badb0" d="M48 65V9H72V65Z"/>'+repeat(6,i=>`<path d="M49 ${20+8*i}l22-9" stroke-width="2"/>`),
'<path fill="#9ac6ca" d="M38 79 50 9H72L70 18 77 24 70 31 77 38 70 45 77 52 70 59 77 66 70 80Z"/><path fill="#c46333" fill-rule="evenodd" d="M32 73H86V109H32ZM44 84V98H74V84Z"/>',
gem('#ff967e','#f63146','#a40c39'),gem('#73eafa','#247fee','#183a99'),gem('#91ffbb','#09b689','#006751'),
'<circle cx="60" cy="60" r="43" fill="#edcbbb"/><circle cx="55" cy="52" r="36" fill="#fff6ea" stroke="none"/><circle cx="43" cy="40" r="11" fill="white" stroke="none"/>',
repeat(4,i=>`<path d="M42 ${16+23*i}q36-19 36 1T42 ${34+23*i}Q30 ${23+23*i} 42 ${16+23*i}Z"/>`),flower,
'<path d="M60 5 73 40 112 43 82 69 93 108 60 86 27 108 38 69 8 43 47 40Z"/><path fill="#fff5a9" stroke="none" d="M60 11V62L17 46 50 44Z M60 62 88 101 60 81Z"/>',
'<path d="M6 91Q27 101 38 56T98 24Q116 35 105 60Q89 36 73 57T112 91Q60 114 6 91Z"/><path stroke="#fff7bb" fill="none" d="M30 92Q53 72 55 49T85 30"/>',
'<path d="M14 31 39 56 60 16 81 56 106 31 94 92H26Z"/><path fill="#eb473e" d="M60 52 72 67 60 81 48 67Z"/><path d="M25 86H95V98H25Z"/>',
'<path fill="#507582" d="M25 9 65 53 97 10 75 68 87 88 68 96 60 73 46 98 31 86 48 63Z"/><circle cx="37" cy="92" r="16"/><circle cx="85" cy="92" r="16"/>',
'<path fill="#27a698" d="M45 19H75V43Q119 78 84 103H36Q1 78 45 43Z"/><path d="M40 16H80V33H40Z"/><g transform="translate(60 73) scale(1.4)"> '+sparkle+'</g>'
]
function icon(id){
 return svg(`<g fill="#ffb625" stroke="#653424" stroke-width="4" transform="rotate(${id<4||id===8?36:0} 60 60)">${designs[id]}</g>`)
}
function smith(master){
 const hair=master?'#fff6da':'#ab4026', shadow=master?'#9ba7a1':'#672637'
 return svg(`<g stroke="#48252b" stroke-width="5" fill="#ffc081">
 <path fill="${shadow}" d="M91 278Q36 208 76 121L118 71 252 69 288 208 223 308Z"/>
 ${master?'':`<circle cx="96" cy="94" r="66" fill="${hair}"/><path fill="none" stroke="#ed793d" stroke-width="13" d="M51 97Q43 54 101 44"/><path fill="#ffc336" d="M42 132Q76 83 151 68L159 88 57 155Z"/>`}
 <path fill="${master?'#a63737':'#fff3d6'}" d="M10 461Q14 323 119 306L197 290Q311 303 347 461Z"/>
 <path fill="#e88859" d="M140 234 139 316Q188 381 235 311L221 235Z"/>
 <path fill="${master?'#502636':'#087578'}" d="M81 461 104 309 129 301 151 361 235 350 238 304 264 313 304 461Z"/>
 <path fill="${master?'#ed5141':'#fff9df'}" d="M117 273 191 341 149 372 99 313ZM191 341 237 287 261 313 236 366Z"/>
 <circle cx="192" cy="353" r="17" fill="#ffc438"/><path fill="#09a79a" d="M192 341 201 353 192 365 183 353Z"/>
 <path d="M108 169Q96 62 225 70Q303 72 301 185L318 215 300 224Q301 284 239 292Q170 297 126 238Q72 237 74 198Q74 166 108 169Z"/>
 <path fill="#ea8557" stroke="none" d="M108 186Q75 173 90 210L105 201 130 222Q164 286 236 289Q147 283 149 158Z"/>
 <path fill="${hair}" d="${master?'M112 195Q72 172 49 112L76 119Q37 51 106 18L100 44Q156 7 240 37L303 24Q334 74 291 110Q184 127 151 103L137 203Z':'M109 183Q49 138 104 76Q151 20 234 44Q324 40 327 140Q275 139 247 99Q231 154 155 164L134 205Z'}"/>
 <path fill="none" stroke="${master?'#d8c8a5':'#fb8b47'}" stroke-width="10" d="M107 116Q129 61 211 63M137 118Q161 89 181 87"/>
 <ellipse fill="#f5795f" stroke="none" cx="183" cy="222" rx="25" ry="11"/>
 <g fill="#48252b"><ellipse cx="222" cy="191" rx="9" ry="15"/><ellipse cx="286" cy="187" rx="7" ry="13"/></g>
 <path stroke="white" d="M225 185h1M288 182h1"/>
 <path fill="${hair}" d="${master?'M166 130 242 161 240 175Q177 172 166 130ZM268 160 308 136 305 152 267 173Z':'M184 162Q204 139 232 158Q205 151 184 162ZM269 153Q286 141 298 156Z'}"/>
 ${master?`<path fill="#fffa" fill-opacity=".25" stroke="#b67816" stroke-width="6" d="M252 196a35 35 0 1 0-70 0a35 35 0 1 0 70 0M184 210Q100 338 171 452"/>
 <path fill="${hair}" d="M259 228Q193 204 177 238L153 222Q163 297 259 247Q324 285 342 217L321 231Q303 211 259 228Z"/>
 <path fill="${hair}" d="M209 272Q245 291 283 267L252 324Z"/>`:
 `<path fill="#8d2934" d="M216 241Q253 247 276 230Q260 279 216 241Z"/>
 <path fill="#fff" stroke="none" d="M226 245 268 237Q249 253 226 245Z"/>
 <circle fill="#ffca34" cx="107" cy="230" r="11"/><path fill="#12b8aa" d="M106 239 118 258 106 272 94 258Z"/>`}
 ${master?`<path fill="#f5b63e" d="M51 456 82 342 100 348 79 456ZM282 347 315 455H292L266 358Z"/>
 <path fill="none" stroke="#ffc849" stroke-width="8" d="M95 349Q108 439 189 362Q248 441 278 351"/>`:
 `<g transform="rotate(14 329 311)">
 <path fill="#66322b" d="M319 351H339V460H319Z"/>
 <circle cx="329" cy="308" r="49" fill="#ffbd30"/>
 <circle cx="329" cy="308" r="38" fill="#a5eced" fill-opacity=".76"/>
 <path fill="none" stroke="white" stroke-width="7" d="M306 309Q308 291 325 286M318 325L348 295"/>
 <path d="M287 444Q273 396 297 377L310 364Q338 361 308 392L349 378Q367 378 356 397Q367 407 353 416Q360 433 338 448L337 462Z"/>
 <path fill="none" d="M356 397 326 405M353 416 331 422"/>
 <path fill="#118886" d="M273 455 343 438 348 489H272Z"/></g>`}
 </g>`,'0 0 400 460')
}
function atelier(){
 const arch=`<path fill="#fff7db" stroke="#e7af53" stroke-width="7" d="M-50 700V230A235 235 0 0 1 420 230V700Z"/>
 <path fill="#c0efe9" d="M-35 694V233A220 220 0 0 1 405 233V694Z"/>
 <circle cx="209" cy="200" r="113" fill="#fffbd1"/>
 <path fill="#fffef0" d="M0 153Q37 115 77 154Q131 143 161 173H0M405 262Q356 224 303 258Q273 253 236 276H405"/>
 <path fill="#79c5b8" d="M0 460Q143 313 240 398L405 330V693H0"/>
 <path stroke="#fff9de" stroke-width="15" fill="none" d="M0 231H406M185 11V701M32 78 185 231 340 78M61 231V690M309 231V690"/>
 <path stroke="#d99739" stroke-width="4" d="M0 231H406M185 11V701"/>`
 return svg(`${arch}<g transform="translate(1440) scale(-1 1)">${arch}</g>
 ${repeat(18,i=>`<g transform="translate(${35+i*79} ${54+(i*131)%430}) scale(${.45+i%3*.34})">${sparkle}</g>`)}`,'0 0 1440 840')
}
