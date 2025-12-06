import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { NavbarComponent } from './commoncomponent/navbar/navbar.component';
import { IphoneComponent } from './navigatingcomponent/iphone/iphone.component';
import { AndroidComponent } from './navigatingcomponent/android/android.component';
import { HelpComponent } from './navigatingcomponent/help/help.component';
import { CompanyComponent } from './navigatingcomponent/company/company.component';
import { FooterComponent } from './commoncomponent/footer/footer.component';
import { SigninComponent } from './navigatingcomponent/signin/signin.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { AndroidUsersComponent } from './welcome/android-users/android-users.component';
import { MobileSecurityComponent } from './welcome/mobile-security/mobile-security.component';
import { SpywareComponent } from './welcome/spyware/spyware.component';
import { AboutComponent } from './welcome/about/about.component';
import { InsightsComponent } from './welcome/insights/insights.component';
import { SpyingComponent } from './welcome/spying/spying.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PageNotFoundComponent,
    NavbarComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    FooterComponent,
    SigninComponent,
    BannerComponent,
    AndroidUsersComponent,
    MobileSecurityComponent,
    SpywareComponent,
    AboutComponent,
    InsightsComponent,
    SpyingComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
