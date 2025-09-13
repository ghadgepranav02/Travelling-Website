import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { CarouselComponent } from './carousel/carousel.component';
import { FooterComponent } from './footer/footer.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ProductItemComponent } from './product-item/product-item.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { SearchComponent } from './search/search.component';
import { StarsComponent } from './stars/stars.component';
import { ProductService } from './shared/product.service';

import { RouterModule, Routes } from '@angular/router';
import { Error404Component } from './error404/error404.component';
import { SellerInfoComponent } from './seller-info/seller-info.component';
import { ProductDescriptionComponent } from './product-description/product-description.component';
import { PackagesListComponent } from './packages-list/packages-list.component';
import { PackageDetailComponent } from './package-detail/package-detail.component';
import { MapComponent } from './map/map.component';
import { FormsModule } from '@angular/forms';
import { StatsCounterComponent } from './stats-counter/stats-counter.component';
import { NavPackageDetailsComponent } from './nav-package-details/nav-package-details.component';
import { PackageListComponent } from './package-list/package-list.component';
import { TourFilterComponent } from './tour-filter/tour-filter.component';
import { TourPageComponent } from './tour-page/tour-page.component';
import { ToursComponent } from './tours/tours.component';

// import { CommonModule } from '@angular/common'; 

const routes: Routes = [
  //  { path: '', component: PackagesListComponent },
  { path: '', component: HomeComponent },
  {
    path: 'products/:id',
    component: ProductDetailComponent,
    children: [
      { path: 'seller', component: SellerInfoComponent },
      { path: 'description', component: ProductDescriptionComponent },
      { path: '', redirectTo: 'description', pathMatch: 'full' }
    ]
  },
   
{ path: 'india/:slug', component: ToursComponent },
{ path: 'world-tour/:slug', component: NavPackageDetailsComponent },


  // Old package route (if still needed)
  { path: 'package/:slug', component: PackageDetailComponent },
   { path: 'packages/:slug', component: PackageDetailComponent },
    { path: '**', component: Error404Component }
];

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CarouselComponent,
    FooterComponent,
    NavbarComponent,
    ProductItemComponent,
    ProductDetailComponent,
    SearchComponent,
    StarsComponent,
    Error404Component,
    SellerInfoComponent,
    ProductDescriptionComponent,
    PackagesListComponent,
    PackageDetailComponent,
    MapComponent,
    StatsCounterComponent,
    NavPackageDetailsComponent,
    PackageListComponent,
    TourFilterComponent,
    TourPageComponent,
    ToursComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    FormsModule
  ],
  providers: [ProductService],
  bootstrap: [AppComponent]
})
export class AppModule { }
