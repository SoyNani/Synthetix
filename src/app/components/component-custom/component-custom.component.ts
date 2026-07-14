import { Component, OnInit, OnChanges, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-component-custom',
  templateUrl: './component-custom.component.html',
  styleUrls: ['./component-custom.component.scss'],
  
})
export class ComponentCustomComponent  implements OnInit, OnChanges {

  @Input() variable! : boolean

  constructor() {
    console.log("desde el constructor")
   }

  ngOnInit() {
    console.log("desde onIniti")
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['variable']){
      console.log("Valor: ", changes['variable'].currentValue)
    }
  }

  ngOnDestroy(): void{
    console.log("Evento de destrucción")
  }

}
