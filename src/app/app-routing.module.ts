import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { IphoneComponent } from './navigatingcomponent/iphone/iphone.component';
import { AndroidComponent } from './navigatingcomponent/android/android.component';
import { HelpComponent } from './navigatingcomponent/help/help.component';
import { CompanyComponent } from './navigatingcomponent/company/company.component';
import { SigninComponent } from './navigatingcomponent/signin/signin.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent

  },
  {path:'iphone',component:IphoneComponent},
  {path:'android',component:AndroidComponent},
  {path:'help',component:HelpComponent},
  {path:'company',component:CompanyComponent},
  {path:'signin',component:SigninComponent},

  
  {path:'**',component:PageNotFoundComponent

  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
