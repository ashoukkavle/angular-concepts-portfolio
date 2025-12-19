import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-demo',
  imports:[FormsModule,ReactiveFormsModule,AsyncPipe,CommonModule],
  templateUrl: './search-demo.component.html',
  styleUrls: ['./search-demo.component.css']
})
export class SearchDemoComponent implements OnInit {

 
  searchControl = new FormControl('');


  allFrameworks = [
    'Angular', 'React', 'Vue', 'Svelte', 
    'Ember', 'Backbone', 'jQuery', 'Next.js', 
    'Nuxt.js', 'Alpine.js', 'Preact', 'Lit'
  ];


  filteredFrameworks$: Observable<string[]> | undefined;

  ngOnInit() {
    debugger
    console.log("this is search")

    this.filteredFrameworks$ = this.searchControl.valueChanges.pipe(
     
      debounceTime(300),
      

      distinctUntilChanged(),
      

      map(value => this._filter(value || ''))
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.allFrameworks.filter(option => 
      option.toLowerCase().includes(filterValue)
    );
  }
}