import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from './employee';
import { ProductsService } from './products';
import { MyserviceService } from './myservice';
import { NewCmpComponent } from './new-cmp/new-cmp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NewCmpComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  todaydate: any;
  componentproperty: any;
  public employees: any[] = [];
  public products: any[] = [];

  constructor(
    private _employeeService: EmployeeService,
    private _productsService: ProductsService,
    private myservice: MyserviceService
  ) {}

  ngOnInit() {
    this.todaydate = this.myservice.showTodayDate();
    this.componentproperty = this.myservice.serviceproperty;
    this.employees = this._employeeService.getEmployees();
    this.products = this._productsService.getProducts();
  }
}
