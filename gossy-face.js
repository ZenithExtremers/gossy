// ゴッシー（架空の人物）の似顔絵パーツ
// 架空の人物ゴッシーの似顔絵（SVGパーツ）
function face(o={}){
const g=o.glow||'#39ff7a', sm=o.smile||0, sq=o.squint||0;
const eh=1-sq*.75, br=sq*8;
return `
<g>
<!-- 首・シャツ -->
<path d="M196 330 L196 400 L316 400 L316 330Z" fill="#d9a57c"/>
<path d="M40 560 L60 450 Q100 390 196 375 L256 430 L316 375 Q412 390 452 450 L472 560Z" fill="url(#st)"/>
<path d="M196 368 L256 430 L226 462 L178 392Z M316 368 L256 430 L286 462 L334 392Z" fill="#f4f4f2" stroke="#b9b9b9" stroke-width="3"/>
<!-- 耳 -->
<ellipse cx="140" cy="250" rx="20" ry="30" fill="#dba57a"/><ellipse cx="372" cy="250" rx="20" ry="30" fill="#dba57a"/>
<!-- 顔（丸く頬がふっくら） -->
<path d="M144 200 Q146 108 256 104 Q366 108 368 200 L374 266 Q376 336 322 364 Q290 382 256 382 Q222 382 192 362 Q136 336 138 266Z" fill="#e8b88e"/>
<path d="M330 150 Q366 200 362 270 Q356 330 312 362 Q344 300 340 230Z" fill="${g}" opacity=".22"/>
<path d="M150 270 Q160 340 220 372 Q190 330 182 280Z" fill="#000" opacity=".12"/>
<!-- ひげの剃り跡 -->
<path d="M196 318 Q256 396 316 318 Q300 360 256 364 Q212 360 196 318Z" fill="#6d5a4c" opacity=".28"/>
<path d="M222 306 Q256 296 290 306 Q256 314 222 306Z" fill="#6d5a4c" opacity=".3"/>
<!-- 髪（短めでぼさっと） -->
<path d="M140 222 Q128 120 196 92 Q256 66 318 90 Q384 116 372 222 Q366 180 350 160 Q344 186 330 170 Q312 150 300 160 Q284 140 266 158 Q248 138 232 156 Q214 140 200 160 Q186 150 176 172 Q160 162 156 186 Q146 196 140 222Z" fill="#17181a"/>
<path d="M150 150 Q150 96 200 86 Q190 70 220 74 Q236 58 262 68 Q290 58 304 76 Q340 74 344 98 Q372 110 368 150 Q330 120 256 116 Q190 118 150 150Z" fill="#17181a"/>
<!-- 眉（目を細めると内側が下がる） -->
<path d="M180 ${212-sm*2} Q206 ${198+br*.3} 236 ${208+br}" stroke="#202020" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M276 ${206+br} Q306 ${194+br*.3} 334 ${206-sm*2}" stroke="#202020" stroke-width="10" fill="none" stroke-linecap="round"/>
<!-- 目 -->
<path d="M188 240 Q210 ${240-14*eh} 234 238 Q212 ${240+8*eh} 188 240Z" fill="#fff"/><circle cx="213" cy="${239-2*sq}" r="${7-2*sq}" fill="#1a1a1a"/>
<path d="M186 236 Q210 ${236-14*eh} 236 236" stroke="#2a1d16" stroke-width="${5+sq*2}" fill="none"/>
<path d="M278 236 Q302 ${238-14*eh} 326 238 Q302 ${238+8*eh} 278 236Z" fill="#fff"/><circle cx="302" cy="${237-2*sq}" r="${7-2*sq}" fill="#1a1a1a"/>
<path d="M276 234 Q302 ${234-14*eh} 328 234" stroke="#2a1d16" stroke-width="${5+sq*2}" fill="none"/>
<path d="M190 ${250-sm*3} Q210 ${258-sm*2} 232 ${250-sm*3} M280 ${248-sm*3} Q302 ${256-sm*2} 324 ${248-sm*3}" stroke="#b07c58" stroke-width="${3+sm*2}" fill="none"/>
<!-- 目の下の影 -->
<path d="M188 ${252} Q212 ${262+sq*4} 236 ${252} M276 ${250} Q302 ${260+sq*4} 326 ${250}" stroke="#5a3a2a" stroke-width="4" opacity="${sq*.5}" fill="none"/>
<!-- 頬（笑うと上がる） -->
<ellipse cx="196" cy="${300-sm*10}" rx="26" ry="16" fill="#d9a07a" opacity="${sm*.6}"/><ellipse cx="318" cy="${298-sm*10}" rx="26" ry="16" fill="#d9a07a" opacity="${sm*.6}"/>
<!-- 鼻 -->
<path d="M256 244 Q252 276 240 290 Q256 302 274 290 Q262 276 260 244" fill="#d39c72"/>
<path d="M238 290 Q244 298 252 294 M262 294 Q270 298 276 290" stroke="#8a5a3c" stroke-width="3" fill="none"/>
<!-- 口（笑みが広がり、歯がのぞく） -->
${sm>.45?`<path d="M${224-sm*14} ${326-sm*14} Q256 ${328-sm*4} ${296+sm*12} ${318-sm*18} Q258 ${334+sm*28} ${224-sm*14} ${326-sm*14}Z" fill="#3a1410"/>
<path d="M${226-sm*12} ${326-sm*13} Q256 ${329-sm*4} ${294+sm*11} ${318-sm*17} Q258 ${334+sm*18} ${226-sm*12} ${326-sm*13}Z" fill="#f4efe2"/>`:''}
<path d="M${224-sm*14} ${326-sm*14} Q256 ${332-sm*4} ${296+sm*12} ${318-sm*18}" stroke="#7a4a36" stroke-width="5" fill="none" stroke-linecap="round"/>
4 292 326" stroke="#c48a68" stroke-width="3" fill="none"/>
</g>`;}
function hands(){return `
<g fill="#e3ad84" stroke="#8a5a3c" stroke-width="3">
<path d="M120 560 Q150 470 220 440 L250 380 Q258 372 262 386 L250 450 L200 560Z"/>
<path d="M392 560 Q362 470 292 440 L262 380 Q254 372 250 386 L262 450 L312 560Z"/>
<path d="M226 440 L246 392 M236 452 L252 404 M286 440 L266 392 M276 452 L260 404" fill="none" stroke-width="3"/>
</g>`;}
const defs=`<defs><pattern id="st" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#e6ece6"/><rect width="9" height="22" fill="#2f7353"/></pattern>
<radialGradient id="bg" cx="70%" cy="20%" r="90%"><stop offset="0" stop-color="#1f5a3e"/><stop offset="1" stop-color="#020604"/></radialGradient></defs>`;
