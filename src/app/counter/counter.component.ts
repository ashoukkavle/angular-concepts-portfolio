import { Component } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { AppStore } from '../Store/counter.reducer';
import { increment,decrement } from '../Store/counter.action';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [AsyncPipe],
  standalone: true,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  countervalue:Observable<number>= new Observable<number>;
  constructor( private store:Store<AppStore>) {
    this.countervalue=this.store.pipe(select('count'));
   }

  decrement() {
this.store.dispatch(decrement());
  }
  increment() {
this.store.dispatch(increment());

  }
}
