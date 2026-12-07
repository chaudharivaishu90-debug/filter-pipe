import { Pipe, PipeTransform } from '@angular/core';
import { IProduct } from './model/productinterface';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value:IProduct[], searchProduct:string,searchcategory:string): IProduct[] {
    if(!value){
    return[]

    }
    return value.filter(product=>{
      return product.productName.toLowerCase().includes((searchProduct||"").toLowerCase())
      && product.category.toLowerCase().includes((searchcategory||"").toLowerCase())
    })
  }

}
