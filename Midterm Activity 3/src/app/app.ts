import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyserviceService } from './myservice';
import { NewCmpComponent } from './new-cmp/new-cmp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NewCmpComponent],
  templateUrl: './app.html', // Fixed filename to match your upload
  styleUrls: []
})
export class AppComponent implements OnInit {
  todaydate: any;
  componentproperty: any;

  constructor(private myservice: MyserviceService) {}

  ngOnInit() {
    this.todaydate = this.myservice.showTodayDate();
    this.componentproperty = this.myservice.serviceproperty;
  }
}
