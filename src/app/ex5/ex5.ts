import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ex5',
  styleUrl: './ex5.css',
  templateUrl: './ex5.html',
})
export class Ex5 {
    constructor() {
  }

  augmentarPrimera(classe:any){
    let elements = document.getElementsByClassName('llista')
    for (let i = 0; i < elements.length; i++){
      let element = elements[i]
     element!.classList.add("primera");
    }
  }

    protected readonly console = console;
}


