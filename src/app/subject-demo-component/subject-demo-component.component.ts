import { Component } from '@angular/core';
import { SenderComponent } from '../sender/sender.component';
import { ReceiverComponent } from '../receiver/receiver.component';

@Component({
  selector: 'app-subject-demo-component',
  imports: [SenderComponent,ReceiverComponent],
  templateUrl: './subject-demo-component.component.html',
  styleUrl: './subject-demo-component.component.css'
})
export class SubjectDemoComponentComponent {

}
