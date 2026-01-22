import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyserviceService } from '../myservice'; // Matches src/app/myservice.ts

@Component({
  selector: 'app-new-cmp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './new-cmp.html' // Matches src/app/new-cmp/new-cmp.html
})
export class NewCmpComponent implements OnInit {
  newcomponent = "Entered in new component!";
  todaydate: any;
  componentproperty: any;

  constructor(private myservice: MyserviceService) { }

  ngOnInit() {
    this.todaydate = this.myservice.showTodayDate();
    this.myservice.serviceproperty = "Component Created";
    this.componentproperty = this.myservice.serviceproperty;
  }
}
