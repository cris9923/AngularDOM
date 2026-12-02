export function yellowSubmarine(id: any){
  document.getElementById(id)!.style.backgroundColor = "yellow";
}

export function changeSize(id: any){
  document.getElementById(id)!.style.fontSize = "40px"
  alert("40px augmentats")
}

export function countWords(id:any){
  return document.getElementById(id)!.innerHTML.length;
}
