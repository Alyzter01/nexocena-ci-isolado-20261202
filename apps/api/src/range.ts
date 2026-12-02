// Parse a single HTTP byte range. Invalid, multipart and unsatisfiable ranges
// return null so the caller can reply with 416 without exposing other files.
export function parseByteRange(header:string,size:number):{start:number;end:number}|null{
 if(!Number.isSafeInteger(size)||size<=0)return null;
 const match=/^bytes=(\d*)-(\d*)$/.exec(header.trim());
 if(!match||(!match[1]&&!match[2]))return null;
 if(!match[1]){
  const suffix=Number(match[2]);
  if(!Number.isSafeInteger(suffix)||suffix<=0)return null;
  return {start:Math.max(0,size-suffix),end:size-1};
 }
 const start=Number(match[1]);
 if(!Number.isSafeInteger(start)||start>=size)return null;
 const requestedEnd=match[2]?Number(match[2]):size-1;
 if(!Number.isSafeInteger(requestedEnd)||requestedEnd<start)return null;
 return {start,end:Math.min(requestedEnd,size-1)};
}
