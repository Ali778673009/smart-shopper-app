import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'sections',
    loadChildren: () => import('./pages/sections/sections.module').then( m => m.SectionsPageModule)
  },
  {
    path: 'sections/:id/sub-sections',
    loadChildren: () => import('./pages/sub-sections/sub-sections.module').then( m => m.SubSectionsPageModule)
  },
  {
    path: 'sections/:id/sub-sections/:eid/end-section',
    loadChildren: () => import('./pages/end-sections/end-sections.module').then( m => m.EndSectionsPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./pages/auth/register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/auth/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'forget-password',
    loadChildren: () => import('./pages/auth/forget-password/forget-password.module').then( m => m.ForgetPasswordPageModule)
  },
  {
    path: 'account',
    loadChildren: () => import('./pages/auth/account/account.module').then( m => m.AccountPageModule)
  },
  {
    path: 'product-details',
    loadChildren: () => import('./pages/product-details/product-details.module').then( m => m.ProductDetailsPageModule)
  },
  {
    path: 'condations',
    loadChildren: () => import('./pages/condations/condations.module').then( m => m.CondationsPageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then( m => m.CartPageModule)
  },
  {
    path: 'favs',
    loadChildren: () => import('./pages/favs/favs.module').then( m => m.FavsPageModule)
  },
  {
    path: 'about',
    loadChildren: () => import('./pages/about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'orders',
    loadChildren: () => import('./pages/orders/orders.module').then( m => m.OrdersPageModule)
  },
  {
    path: 'sub-sections',
    loadChildren: () => import('./pages/sub-sections/sub-sections.module').then( m => m.SubSectionsPageModule)
  },
  {
    path: 'end-sections',
    loadChildren: () => import('./pages/end-sections/end-sections.module').then( m => m.EndSectionsPageModule)
  },
  {
    path: 'products',
    loadChildren: () => import('./pages/products/products.module').then( m => m.ProductsPageModule)
  },
  {
    path: 'products/offers',
    loadChildren: () => import('./pages/products/products.module').then( m => m.ProductsPageModule),
    data : {
      offers : 1
    }
    
  },
  {
    path: 'search',
    loadChildren: () => import('./pages/search/search.module').then( m => m.SearchPageModule)
  },
  {
    path: 'suggestion',
    loadChildren: () => import('./pages/sugession/sugession.module').then( m => m.SugessionPageModule)
  },
  {
    path: 'mail',
    loadChildren: () => import('./pages/inbox/inbox.module').then( m => m.InboxPageModule)
  },
  {
    path: 'help',
    loadChildren: () => import('./pages/help/help.module').then( m => m.HelpPageModule)
  },
  {
    path: 'locations',
    loadChildren: () => import('./pages/locations/locations.module').then( m => m.LocationsPageModule)
  },
  {
    path: 'about-app',
    loadChildren: () => import('./pages/about-app/about-app.module').then( m => m.AboutAppPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
