import { Component } from '@angular/core';
import { DataService } from '../Service/data.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sender',
  imports: [FormsModule],
  templateUrl: './sender.component.html',
  styleUrl: './sender.component.css'
})
export class SenderComponent {
message:string="";
constructor(private dataService: DataService) { } 

newMessage(){
  console.log('Sending message:', this.message); // Check if this prints
  this.dataService.changeMassage(this.message)
}
}
