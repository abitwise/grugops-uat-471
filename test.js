const a=require("./add");if(a(1,2)!==3)process.exit(1);const s=require("./sub");if(s(5,3)!==2)process.exit(1);if(s(3,5)!==-2)process.exit(1);console.log("ok");console.log("skipped: 0")
