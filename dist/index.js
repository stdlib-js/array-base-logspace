"use strict";var c=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(t){throw (r=0, t)}};};var v=c(function(q,p){
var s=require('@stdlib/math-base-special-pow/dist');function f(e,r,t){var u,a,o,i;if(t===0)return[];if(t===1)return[s(10,r)];for(a=t-1,o=(r-e)/a,u=[s(10,e)],i=1;i<a;i++)u.push(s(10,e+o*i));return u.push(s(10,r)),u}p.exports=f
});var n=v();module.exports=n;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
