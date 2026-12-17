// Browser/React stubs + seeded Math.random (setSeed) so game.js runs headless in Node.

globalThis.React={useState(){},useRef(){},useEffect(){},useReducer(){}};
globalThis.htm={bind:()=>()=>null};
globalThis.ReactDOM={createRoot:()=>({render(){}})};
globalThis.document={getElementById:()=>({})};
globalThis.window={devicePixelRatio:1};
let __seed=1;const __mul=()=>{__seed|=0;__seed=__seed+0x6D2B79F5|0;let t=Math.imul(__seed^__seed>>>15,1|__seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
Math.random=__mul;const setSeed=s=>{__seed=s};
const __m={};globalThis.localStorage={getItem:k=>__m[k]??null,setItem:(k,v)=>{__m[k]=v},removeItem:k=>{delete __m[k]}};
