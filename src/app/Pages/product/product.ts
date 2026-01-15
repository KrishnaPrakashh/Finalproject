
import { ChangeDetectorRef, Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { Service } from '../../service';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  product:any[]=[];   //for unknown size array
  constructor(private service:Service,private cdr:ChangeDetectorRef){} //
  ngOnInit() {// Call the getProduct method from Apiservice
    this.service.getProduct().subscribe((res:any) =>{  // Store the received data in the product variable
      this.product=res.products;this.cdr.detectChanges();

    });
  }

}
