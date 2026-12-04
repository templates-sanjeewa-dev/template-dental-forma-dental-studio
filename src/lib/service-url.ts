// Accept only a public HTTPS destination, never credentials or patient-specific URLs.
// Host ownership, redirects, vendor contracts and data practices require manual review.
export function approvedServiceUrl(value:string|null|undefined, origins:readonly string[]):string|null {
  if(!value||!value.startsWith("https://")||value!==value.trim()||/[\u0000-\u0020\u007f]/.test(value))return null;
  try{
    const url=new URL(value);
    if(url.protocol!=="https:"||url.username||url.password||!origins.includes(url.origin))return null;
    return url.href;
  }catch{return null;}
}
