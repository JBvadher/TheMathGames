// Small in-engine travel shots. The clue in the window changes at each stop.
const stamps=[
 ['Silver ticket','<path fill="#c4dff1" d="M-32-17h64v10a7 7 0 0 0 0 14v10h-64V7a7 7 0 0 0 0-14Z"/><path d="M15-16v32M-24-7h24m-24 7h15m-15 7H4" stroke="#41658f" stroke-width="3"/>'],
 ['Tiny sunhat','<ellipse rx="36" ry="10" cy="11" fill="#eb9333"/><path fill="#ffdc7d" d="M-21 10Q-23-21 0-21T21 10Q0 19-21 10"/><path d="M-21 1Q0 10 21 1" stroke="#ed513b" stroke-width="7" fill="none"/>'],
 ['Measuring tape','<rect x="-28" y="-21" width="46" height="44" rx="15" fill="#e74d32"/><circle cx="-6" r="14" fill="#fec561"/><path d="M5 18h27v-6" fill="none" stroke="#ffdb79" stroke-width="7"/>'],
 ['Chalk message','<rect x="-31" y="-23" width="62" height="46" rx="5" fill="#195456" stroke="#d79047" stroke-width="5"/><path d="M-17-4q13-17 21 0T18-6M-16 9H6" stroke="white" stroke-width="4" fill="none"/>'],
 ['Holiday request','<rect x="-28" y="-20" width="56" height="40" rx="5" fill="#ffde9b"/><path d="M-28-18 0 3 28-18" fill="#fff1c2" stroke="#c78444" stroke-width="3"/><circle r="8" cy="3" fill="#ea5840"/>'],
 ['Paw stamp','<path fill="#ec7550" d="M-22 21v-9l13-5q0-7-4-15a14 14 0 1 1 26 0Q9 0 9 7l13 5v9"/><path d="M-22 20h44" stroke="#f8d481" stroke-width="8"/>'],
 ['Mountain radio','<path d="M13-12 23-33" stroke="#d0e4ff" stroke-width="4"/><rect x="-28" y="-15" width="56" height="37" rx="7" fill="#f0ae53"/><circle cx="-10" cy="4" r="12" fill="#235679"/><circle cx="14" cy="5" r="6" fill="#b54638"/>'],
 ['Pillowcase flag','<path d="M-18 26v-50" stroke="#ffcd65" stroke-width="5"/><path d="M-16-22Q-7-30 5-22T27-22V7Q17 15 5 7T-16 7Z" fill="#eff6ff"/>'],
 ['Telescope','<path d="M-15 27 0 0 16 27" fill="none" stroke="#ce8b46" stroke-width="5"/><path fill="#ffc35e" d="M-30-7H8v-6h18v26H8V7h-38Z"/><rect x="22" y="-14" width="8" height="28" fill="#83eafa"/>'],
 ['Duck’s key','<circle cx="-15" r="12" stroke="#ffcf61" stroke-width="8" fill="none"/><path d="M-4 0h34m-6 0v13M13 0v9" stroke="#ffcf61" stroke-width="7"/>'],
 ['Brass dial','<circle r="24" fill="#f8b949"/><circle r="18" fill="#145482"/><path d="M0 0v-18A18 18 0 0 1 18 0Z" fill="#ffefbb"/>'],
 ['Steam valve','<circle r="23" fill="none" stroke="#f26d46" stroke-width="7"/><path d="M-22 0h44M0-22v44" stroke="#f26d46" stroke-width="6"/><circle r="8" fill="#ffdf8a"/>'],
 ['Station clock','<circle r="24" fill="#ffedc1" stroke="#edad4d" stroke-width="5"/><path d="M0-16V0l11 6" stroke="#133253" stroke-width="5" fill="none"/>'],
 ['Cinema pass','<rect x="-32" y="-20" width="64" height="40" rx="5" fill="#ef7250"/><path d="M-9-12 13 0-9 12Z" fill="#fff2cd"/>']
]
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
export function travel(ch,passenger=''){
 const [clue,prop]=stamps[ch-1]
 return `<figure class="travel">
 <svg viewBox="0 0 560 128" aria-hidden="true">
 <rect width="560" height="128" fill="#091e46"/>
 ${repeat(36,i=>`<circle cx="${(i*151)%558}" cy="${(i*i*357)%75}" r="${1+i%2*.6}" fill="#bde3ff"/>`)}
 <path d="M0 92 98 30 147 72 208 44 273 85 341 35 418 86 534 36 560 70V128H0Z" fill="#194678"/>
 <path d="m61 53 37-23 27 23-20-8-7 4-9-6ZM309 59l32-24 41 27-32-12-9 5-6-7Z" fill="#86bbe0"/>
 <g fill="#051634">${repeat(30,i=>`<path transform="translate(${i*20},99) scale(${.55+(i*17%7)/9})" d="M0-50-11-29H-7L-16-8H-3V0H3V-8H16L7-29H11Z"/>`)}</g>
 <path d="M0 106h560" stroke="#db984b" stroke-width="4"/><path d="M0 118h560" stroke="#07152d" stroke-width="18" stroke-dasharray="25 6"/>
 <g class="journeyTrain" transform="translate(290 0)">
 ${repeat(2,i=>`<g transform="translate(${-82*(i+1)} 0)"><rect y="56" width="79" height="39" rx="5" fill="#157880"/><path d="M0 55h79" stroke="#e8763d" stroke-width="6"/>${repeat(4,j=>`<rect x="${7+17*j}" y="63" width="12" height="19" rx="2" fill="#ffdd80"/>`)}<circle cx="14" cy="95" r="9"/><circle cx="64" cy="95" r="9"/></g>`)}
 ${passenger?`<g transform="translate(-30 51) scale(.38)">${passenger}</g>`:''}
 <path d="m95 69 71-19v47L95 77Z" fill="#ffde7244"/>
 <rect y="39" width="45" height="55" rx="6" fill="#158894"/><rect x="8" y="46" width="28" height="28" rx="5" fill="#ffce5d"/>
 <path d="M10 73V55l7 6h10l7-6v18" fill="#c15b32"/><path d="M17 66h2m7 0h2" stroke="#031329" stroke-width="3"/>
 <rect x="38" y="60" width="55" height="32" rx="7" fill="#11656c"/>
 <path d="M0 38h47M0 89h98M64 47h21" stroke="#ff633c" stroke-width="6"/><path d="M74 50v10" stroke="#164262" stroke-width="13"/>
 <circle cx="94" cy="72" r="8" fill="#fff3b3"/>
 ${repeat(3,i=>`<circle cx="${15+32*i}" cy="94" r="10" fill="#07152d" stroke="#e39541" stroke-width="3"/><circle cx="${15+32*i}" cy="94" r="3" fill="#ffc961"/>`)}
 <g fill="#96d2ff70">${repeat(5,i=>`<circle cx="${74-13*i}" cy="${36-i*5}" r="${6+i*1.5}"/>`)}</g>
 </g>
 <g transform="translate(493 63)"><circle r="48" fill="#0a254e" stroke="#ffc454" stroke-width="3"/><g class="clue" transform="rotate(-12)">${prop}</g></g>
 </svg>
 <figcaption>${clue} · ${ch} of 14</figcaption></figure>`
}
