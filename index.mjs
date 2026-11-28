// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import r from"https://cdn.jsdelivr.net/gh/stdlib-js/math-base-special-pow@v0.3.1-esm/index.mjs";function t(t,e,s){var i,n,p,u;if(0===s)return[];if(1===s)return[r(10,e)];for(p=(e-t)/(n=s-1),i=[r(10,t)],u=1;u<n;u++)i.push(r(10,t+p*u));return i.push(r(10,e)),i}export{t as default};
//# sourceMappingURL=index.mjs.map
