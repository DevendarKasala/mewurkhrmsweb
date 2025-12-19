import { Page } from '@playwright/test';
import { KioskSetupPage } from '../../pages/kiosk/kioskSetupPage';
import { Logger } from '../../utils/logger';

export class KioskSetupActions {
  private kioskSetupPage: KioskSetupPage;
  private page: Page;

  constructor(page: Page) {
    this.page = page;
    this.kioskSetupPage = new KioskSetupPage(page);
  }

  async navigateToKioskSetup() {
    Logger.info('KioskSetupActions: Navigating to Kiosk Setup');
    await this.kioskSetupPage.navigateToKioskSetup();
  }

  async clickAddDevice() {
    Logger.info('KioskSetupActions: Clicking Add Device');
    await this.kioskSetupPage.clickAddDevice();
  }

  async fillDeviceName(deviceName: string) {
    Logger.info(`KioskSetupActions: Filling device name: ${deviceName}`);
    await this.kioskSetupPage.fillDeviceName(deviceName);
  }

  async selectDeviceType(deviceType: string) {
    Logger.info(`KioskSetupActions: Selecting device type: ${deviceType}`);
    await this.kioskSetupPage.selectDeviceType(deviceType);
  }

  async selectOffice(office: string) {
    Logger.info(`KioskSetupActions: Selecting office: ${office}`);
    await this.kioskSetupPage.selectOffice(office);
  }

  async addAdmin(employeeName: string) {
    Logger.info(`KioskSetupActions: Adding admin: ${employeeName}`);
    await this.kioskSetupPage.addAdmin(employeeName);
  }

  async submitDevice() {
    Logger.info('KioskSetupActions: Submitting device');
    await this.kioskSetupPage.submitDevice();
  }

  async generateCode() {
    Logger.info('KioskSetupActions: Generating code');
    await this.kioskSetupPage.generateCode();
  }

  async completeLater() {
    Logger.info('KioskSetupActions: Clicking Complete Later');
    await this.kioskSetupPage.completeLater();
  }

  async createDeviceWithAllDetails(
    deviceName: string,
    deviceType: string,
    office: string,
    adminName: string
  ) {
    Logger.info(`Creating device with details - Name: ${deviceName}, Type: ${deviceType}, Office: ${office}, Admin: ${adminName}`);
    
    await this.page.waitForTimeout(2000);
    Logger.debug('Waited 2 seconds for page stability');
    
    await this.clickAddDevice();
    await this.fillDeviceName(deviceName);
    await this.selectDeviceType(deviceType);
    await this.selectOffice(office);
    await this.addAdmin(adminName);
    await this.submitDevice();
    
    Logger.success(`Device created successfully - ${deviceName}`);
  }
}