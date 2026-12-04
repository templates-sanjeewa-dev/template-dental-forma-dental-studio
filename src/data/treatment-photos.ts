// Provisional stock photography; source register in docs/ASSETS.md.
function photo(id:number,alt:string,slug:string){return {image:`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`,alt,source:`https://www.pexels.com/photo/${slug}-${id}/`};}
export const treatmentPhotos = {
  exam:photo(3845735,"Dental professionals attending to a patient in a dental chair","dental-cleaning"),
  whitening:photo(7800663,"A dental professional comparing tooth shades with a patient","a-dentist-holding-a-dental-shade-guide"),
  veneers:photo(6627599,"Close-up of tooth-shaped dental veneer samples","close-up-of-teeth-veneers"),
  aligners:photo(13207280,"Hands holding transparent dental appliances and a tooth model","hands-of-a-person-holding-clear-retainers-and-teeth-mould"),
  alignerLab:photo(13085186,"A dental technician working on a clear dental appliance","close-up-of-a-dental-technician-making-an-invisalign"),
  restorative:photo(12746003,"A dentist explaining a dental model to a patient","dentist-showing-a-dental-model-to-a-patient"),
  crowns:photo(6627274,"A dental professional holding a dental model","dentist-holding-a-denture-model"),
  implants:photo(6502306,"A close-up of an illustrative dental implant model","close-up-shot-of-dental-implant-model"),
  shade:photo(5355904,"Gloved hands holding a tooth shade guide","close-up-photo-of-a-tooth-shade-guide"),
  implantDetail:photo(6502343,"An illustrative dental implant model","close-up-shot-of-dental-implant-model"),
} as const;
