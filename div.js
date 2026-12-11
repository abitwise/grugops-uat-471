// shortcut: no zero check, div(a, 0) returns Infinity or NaN, add a guard when a caller needs an error on zero
module.exports = (a,b)=>a/b;
