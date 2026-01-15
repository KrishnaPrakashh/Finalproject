import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Service } from '../../service';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer.html',
  styleUrls: ['./customer.css'],
})
export class Customer implements OnInit {
  customer: any[] = [];

  constructor(private service:Service, private cdr:ChangeDetectorRef) {}

  ngOnInit(): void {
    this.service.getCustomer().subscribe((data: any) => {
      this.customer = data;this.cdr.detectChanges();
    });
  }
}


/*import { Component } from '@angular/core';
import { CommonModule } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
import { Service } from '../../service';

@Component({
  selector: 'app-customer',
  imports: [CommonModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {

  customer:any[]=[];   //for unknown size array
  constructor(private service:Service){} //
  ngOnInit() {// Call the getProduct method from Apiservice
    this.service.getProduct().subscribe((data:any) =>{  // Store the received data in the product variable
      this.customer=data

});
  }
}*/
