// Public practice contact details only. Never construct URLs from patient input.
export function phoneHref(value:string|null|undefined):string|null {
  if(!value||!/^\+?[\d().\s-]+$/.test(value))return null;
  const number=value.replace(/[().\s-]/g,"");
  return /^\+?\d{7,15}$/.test(number)?"tel:"+number:null;
}
export function emailHref(value:string|null|undefined):string|null {
  if(!value||!/^[A-Za-z0-9.!#$%&'*+/=_~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(value))return null;
  return "mailto:"+encodeURIComponent(value).replace("%40","@");
}
export function directionsHref(address:string|null,configured:string|null):string|null {
  if(!address?.trim())return null;
  if(configured){
    try{const url=new URL(configured);return url.protocol==="https:"&&!url.username&&!url.password?url.href:null;}catch{return null;}
  }
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address.trim());
}
