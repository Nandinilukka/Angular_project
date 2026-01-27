import { Component } from '@angular/core';
import { SidenavigationComponent } from '../sidenavigation/sidenavigation.component';
import { ProductComponent } from '../../product/product.component';
import { ProductsStoreItem } from '../services/product/products.storeItem';

@Component({
  selector: 'app-products-gallery',
  imports: [ProductComponent, SidenavigationComponent],
  templateUrl: './products-gallery.component.html',
  styleUrl: './products-gallery.component.css',
})
export class ProductsGalleryComponent {
  constructor(private productsStoreItem: ProductsStoreItem) {}

  onSelectSubCategory(subCategoryId: number): void {
    this.productsStoreItem.loadproducts({
      subcategoryid: subCategoryId,
    });
  }
}
