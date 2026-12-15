export type Body={id:string;name:string;color:string;r:number;d:number;speed:number;diam:string;dist:string;year:string;moons:string;fact:string;ring?:boolean}
// r (size) and d (orbit radius) are illustrative, NOT to scale. Facts are simplified educational values.
export const BODIES:Body[]=[
{id:'sun',name:'Sun',color:'#ffb347',r:3,d:0,speed:0,diam:'1,392,700 km',dist:'—',year:'—',moons:'—',fact:'The Sun holds about 99.8% of the Solar System\'s mass and is a G-type main-sequence star.'},
{id:'mercury',name:'Mercury',color:'#9a8f86',r:.5,d:6,speed:.9,diam:'4,879 km',dist:'57.9 M km',year:'88 days',moons:'0',fact:'Mercury is the smallest planet and has temperature swings of over 500 °C between day and night.'},
{id:'venus',name:'Venus',color:'#d9a441',r:.9,d:9,speed:.65,diam:'12,104 km',dist:'108.2 M km',year:'225 days',moons:'0',fact:'Venus is the hottest planet (~465 °C) thanks to a dense CO₂ atmosphere, and it spins backwards.'},
{id:'earth',name:'Earth',color:'#2f7fd1',r:1,d:12.5,speed:.5,diam:'12,742 km',dist:'149.6 M km',year:'365.25 days',moons:'1',fact:'Earth is the only known world with life and liquid water oceans on its surface.'},
{id:'mars',name:'Mars',color:'#c1502e',r:.7,d:16,speed:.4,diam:'6,779 km',dist:'227.9 M km',year:'687 days',moons:'2',fact:'Mars hosts Olympus Mons, the tallest known volcano in the Solar System at about 22 km high.'},
{id:'jupiter',name:'Jupiter',color:'#c8a27a',r:2.2,d:22,speed:.22,diam:'139,820 km',dist:'778.5 M km',year:'11.9 years',moons:'90+',fact:'Jupiter\'s Great Red Spot is a storm larger than Earth that has been observed for centuries.'},
{id:'saturn',name:'Saturn',color:'#e3cf9a',r:1.9,d:28,speed:.16,diam:'116,460 km',dist:'1,433 M km',year:'29.5 years',moons:'270+',fact:'Saturn is less dense than water, and its rings are mostly water ice only metres thick in places.',ring:true},
{id:'uranus',name:'Uranus',color:'#7fd6e0',r:1.3,d:33,speed:.11,diam:'50,724 km',dist:'2,871 M km',year:'84 years',moons:'28',fact:'Uranus rotates tilted about 98°, so it essentially orbits the Sun on its side.'},
{id:'neptune',name:'Neptune',color:'#3d5be0',r:1.25,d:38,speed:.09,diam:'49,244 km',dist:'4,495 M km',year:'164.8 years',moons:'16',fact:'Neptune has the fastest winds in the Solar System, measured above 2,000 km/h.'}]
export const QUIZ=[
{q:'Which planet is closest to the Sun?',o:['Venus','Mercury','Mars','Earth'],a:1},
{q:'Which planet is the hottest?',o:['Mercury','Mars','Venus','Jupiter'],a:2},
{q:'What is the largest planet?',o:['Saturn','Jupiter','Neptune','Earth'],a:1},
{q:'Which planet rotates on its side?',o:['Uranus','Mars','Neptune','Venus'],a:0},
{q:'How long is a year on Earth?',o:['88 days','225 days','365.25 days','687 days'],a:2}]
export const TERMS:[string,string][]=[
['Orbit','The curved path an object takes around a more massive body due to gravity.'],
['Light-year','The distance light travels in one year, about 9.46 trillion km.'],
['Terrestrial planet','A rocky planet: Mercury, Venus, Earth or Mars.'],
['Gas giant','A large planet made mostly of hydrogen and helium: Jupiter and Saturn.'],
['Ice giant','A planet rich in water, ammonia and methane ices: Uranus and Neptune.'],
['Astronomical unit','The average Earth–Sun distance, about 149.6 million km.']]
