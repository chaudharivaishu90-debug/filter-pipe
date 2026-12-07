import { Component, OnInit } from '@angular/core';
import { IProduct } from './model/productinterface';
import { FilterPipe } from './filter.pipe';
import{products} from'../app/const/data'
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'filter-pipe';
  searchcategory="";
  searchProduct="";
ProductArr:Array<IProduct>=[];

constructor(){}
  ngOnInit(): void {
      this.ProductArr = products;

  }
}

