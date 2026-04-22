import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { CallNumber } from '@ionic-native/call-number/ngx';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { FCM } from '@ionic-native/fcm/ngx';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { RoundNumberPipe } from './round-number.pipe';
import { IonicStorageModule } from '@ionic/storage';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AreasComponent } from './components/areas/areas.component';
import { RegisterPage } from './pages/auth/register/register.page';
import { LoginPage } from './pages/auth/login/login.page';
import { IconComponent } from './shared/icon/icon.component';
import { IconsModule } from './icons/icons.module';
import { Camera } from '@ionic-native/camera/ngx';
import { SocialSharing } from '@ionic-native/social-sharing/ngx';
import { UniqueDeviceID } from '@ionic-native/unique-device-id/ngx';
import { LocRegModule } from './loc-reg/loc-reg.module';
import { File } from '@ionic-native/file/ngx';

@NgModule({
  declarations: [
    AppComponent,
    // RegisterPage,
    LoginPage,
    AreasComponent,
  ],
  entryComponents: [
    // RegisterPage,
    LoginPage,
    AreasComponent
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    IonicStorageModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    IconsModule,
    LocRegModule,
  ],
  providers: [
    StatusBar,
    SplashScreen,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    Camera,
    File,
    SocialSharing,
    UniqueDeviceID,
    FCM,
    CallNumber
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
