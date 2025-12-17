import { Component } from '@angular/core';
import { DataService } from '../Service/data.service';

@Component({
  selector: 'app-receiver',
  imports: [],
  templateUrl: './receiver.component.html',
  styleUrl: './receiver.component.css'
})
export class ReceiverComponent {
message:string='';
constructor(private data:DataService) { } 

ngOnInit() {
  this.data.currentMessage.subscribe(message => {
    console.log('Receiver got:', message); 
    this.message = message;
  });
}

}
