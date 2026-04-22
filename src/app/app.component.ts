import { Component, OnInit } from '@angular/core';
import { SocialSharing } from '@ionic-native/social-sharing/ngx';
import { Platform, MenuController, ModalController } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { AuthService } from './services/auth.service';
import { Route, Router, NavigationStart } from '@angular/router';
import { CartService } from './services/cart.service';
import { RegisterPage } from './pages/auth/register/register.page';
import { LoginPage } from './pages/auth/login/login.page';
import { FavService } from './services/fav.service';
import { Observable } from 'rxjs';
import { SettingsService } from './services/settings.service';
import { ListService } from './services/list.service';
import { FirebaseService } from './services/firebase.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit {
  
  
  public selectedIndex = 0;
  public appPages = [];
  public appPages2 = [
    {
      title: 'الرئيسية',
      url: 'home',
      icon: 'home',
      auth : false
    },
    // {
    //   title: 'الأقسام',
    //   url: 'sections',
    //   icon: 'sections',
    //   auth : false
    // },
    {
      title: 'التخفيضات ',
      url: 'products/offers',
      icon: 'discounts',
      auth : false
    },
    {
      title: 'طلباتي',
      url: 'orders',
      icon: 'orders',
      auth : true
    },
    {
      title: 'المفضلة',
      url: 'favs',
      icon: 'fav',
      auth : true
    },
    {
      title: 'حسابي',
      url: 'account',
      icon: 'account',
      auth : true
    },
    {
      title: 'المقترحات والشكاوي',
      url: 'suggestion',
      icon: 'suggistion',
      auth : true
    },
    {
      title: 'البريد',
      url: 'mail',
      icon: 'mail',
      auth : true
    },
    {
      title: 'مناطق التغطية',
      url: 'locations',
      icon: 'account',
      auth : false
    
    },
    {
      title: 'المساعدة',
      url: 'help',
      icon: 'account',
      auth : false
    
    },
    {
      title: 'من نحن',
      url: 'about-app',
      icon: 'about',
      auth : false
    
    },
    {
      title: 'الشروط والاحكام',
      url: 'condations',
      icon: 'account',
      auth : false
    
    },
    {
      title: 'عن التطبيق',
      url: 'about',
      icon: 'about',
      auth : false
    }
  ];
  userLogedIn : any | Observable<{username : string}> = {};
  username = "";
  currentUrl = '/home';
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private authService: AuthService,
    private router: Router,
    private menuCtrl: MenuController,
    private cartService: CartService,
    private modalCtrl:ModalController,
    private favService:FavService,
    private settingsServices:SettingsService,
    private shareCtrl :SocialSharing,
    private firebaseService:FirebaseService,
    private platfrom :Platform,
      
  ) {
    this.initializeApp();
    this.userLogedIn = AuthService.logedIn;
    this.checkUserLogin();
    this.cartService.setData();
    this.getSettings();
    this.favService.setData();
    AuthService.logedIn.subscribe(res=>{
      // alert(res)
      if(res){
        console.log(res);
        this.username = res.name;
        // alert(res.access_token);
        this.favService.getFavFromServer({
          access_token : res.access_token
        });
      }
      this.appPages = this.appPages2.filter(page => {
          const des = res;
          console.log(page.title)
          if (!page.auth) {
            return true;
          } else {
            if (res) {
              // alert(true)
              return true;
            }
  
            return false;
          }
  
        });

    })

  }

  checkUserLogin(){
    this.authService.checkUserLogin();
  }
  async registerPage(){
    // await this.menuCtrl.close();
    // const modal = await this.modalCtrl.create({
    //   component : 'RegisterPage',
    
    // });
    // modal.present();
    this.router.navigateByUrl('register');


  }
  async share(){
    await this.menuCtrl.close();
    await this.platform.ready();
    await this.shareCtrl.share("Hisham" , "hi" , null , 'http:google.com')
  }
  async loginPage(){
    await this.menuCtrl.close();
    const modal = await this.modalCtrl.create({
      component : LoginPage,
    
    });
    modal.present();


  }
  
  ngAfterViewInit(){
    // this.platform.backButton.subscribe(res=>{
      
      // if(this.router.url==='/home'){
        // alert(this.menuCtrl.isOpen);
        // if(this.menuCtrl.isOpen()){
        //   this.menuCtrl.close();
        //   return ;
        // } else {
        //   navigator['app'].exitApp();
        //   return ;
        // }

      // }
      // return;
      
      // alert(this.router.url);

    // })
  }

  initializeApp() {
   
    // this.menuCtrl.isOpen();
    this.router.events.subscribe((event) => {
      try {
        if (event instanceof NavigationStart) {
          console.log(event.url);
          this.currentUrl = event.url;
          this.menuCtrl.close();

        }

      } catch (error) {

      }
    });
    this.platform.ready().then(() => {
      if(this.platform.is('cordova')){
        this.firebaseService.registerUserToken();
        this.statusBar.styleDefault();
        this.statusBar.backgroundColorByHexString('#f8f8f8');
        this.splashScreen.hide();
      }
    });
  }

  ngOnInit() {
    const path = window.location.pathname.split('folder/')[1];
    if (path !== undefined) {
      this.selectedIndex = this.appPages.findIndex(page => page.title.toLowerCase() === path.toLowerCase());
    }
  }

  async getSettings() {
    try {
      return this.settingsServices.setSettings();
      
    } catch (error) {
      return null;
    }
  }
  
}
