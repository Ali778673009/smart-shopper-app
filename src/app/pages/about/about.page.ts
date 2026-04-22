import { Component, OnInit } from '@angular/core';
import { SettingsService } from '../../services/settings.service';
import { ISettings, ISettingsRes } from '../../models/settings';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
})
export class AboutPage implements OnInit {
  settings = null;
  site_name = "";
  description = "";
  constructor(
    private settingsService:SettingsService
  ) { }

  ngOnInit() {
    this.getAboutUsData();
  }


  async getAboutUsData() {
    try {
      const settings : ISettingsRes = await this.settingsService.allSettings();
      this.settings = settings.data;
      this.site_name = settings.data.site_name;
      this.description = settings.data.description;
      console.log(settings.data);
    } catch (error) {
      console.error(error);
    }
  }

}
