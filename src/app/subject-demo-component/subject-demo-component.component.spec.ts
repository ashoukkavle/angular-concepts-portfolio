import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectDemoComponentComponent } from './subject-demo-component.component';

describe('SubjectDemoComponentComponent', () => {
  let component: SubjectDemoComponentComponent;
  let fixture: ComponentFixture<SubjectDemoComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectDemoComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectDemoComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
