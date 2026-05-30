import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { ProductService } from '../../service/product.service';
import { SnackBarService } from '../../service/snack.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent implements OnInit {
  @Input() prodObj!: Iproduct;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackBarService,
  ) {}

  ngOnInit(): void {}

  onUpadte(
    updateObj: Iproduct,
    status: 'InProgress' | 'Dispatched' | 'Delivered',
  ) {
    let UPDATED_OBJ = {
      pName: this.prodObj.pName,
      pInfo: this.prodObj.pInfo,
      pId: this.prodObj.pId,
      pStatus: status,
    };
    this._productService.onUpdate(UPDATED_OBJ).subscribe({
      next: (data) => {
        this._snackbar.openSnackbar(data.msg);
      },
    });
  }
}
