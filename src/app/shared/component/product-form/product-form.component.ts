import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Iproduct } from '../../model/Iproduct';
import { SnackBarService } from '../../service/snack.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productName') productName!: ElementRef;
  @ViewChild('productDescription') productDescription!: ElementRef;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackBarService,
  ) {}

  ngOnInit(): void {}

  onAddProduct() {
    let val1: string = this.productName.nativeElement.value;
    let val2: string = this.productDescription.nativeElement.value;
    if (val1.length > 0 && val2.length > 0) {
      let NEW_OBJ: Iproduct = {
        pName: val1,
        pInfo: val2,
        pId: Date.now().toString(),
        pStatus: 'InProgress',
      };

      this._productService.createNewProduct(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.productName.nativeElement.value = '';
          this.productDescription.nativeElement.value = '';
        },
      });
    }
  }
}
