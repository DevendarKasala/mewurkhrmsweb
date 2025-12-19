import { Page } from '@playwright/test';
import { KioskSetupPage } from '../../pages/kiosk/kioskSetupPage';
import { Logger } from '../../utils/logger';

export class KioskDeleteActions {
  private kioskSetupPage: KioskSetupPage;
  private page: Page;

  constructor(page: Page) {
    this.page = page;
    this.kioskSetupPage = new KioskSetupPage(page);
  }

  async searchAndSelectDevice(deviceName: string) {
    Logger.info(`Searching and selecting device: ${deviceName}`);
    
    // Get the specific device row
    const deviceRow = this.kioskSetupPage.getDeviceRow(deviceName);
    Logger.debug(`Found device row for: ${deviceName}`);
    
    // Click the 3-dot menu button (dropdown) within that specific row
    // Using #dropdown-basic which is the ID of the menu button
    const menuButton = deviceRow.locator('#dropdown-basic');
    await menuButton.click();
    
    await this.page.waitForTimeout(1000);
    Logger.success(`Device menu opened for: ${deviceName}`);
  }

  async deleteDevice(deviceName: string) {
    Logger.info(`Starting delete process for device: ${deviceName}`);
    await this.searchAndSelectDevice(deviceName);
    Logger.debug(`Device search and menu opened for: ${deviceName}`);
    
    await this.kioskSetupPage.clickDeleteButton();
    Logger.debug(`Delete button clicked for: ${deviceName}`);
    
    Logger.success(`Delete modal opened for: ${deviceName}`);
  }

  async confirmDeviceDeletion() {
    Logger.info('Confirming device deletion');
    await this.kioskSetupPage.confirmDelete();
    Logger.success('Device deleted successfully');
  }

  async cancelDeviceDeletion() {
    Logger.info('Canceling device deletion');
    await this.kioskSetupPage.cancelDelete();
    Logger.success('Device deletion cancelled');
  }

  async deleteDeviceCompletely(deviceName: string) {
    Logger.info(`Deleting device completely: ${deviceName}`);
    await this.deleteDevice(deviceName);
    await this.confirmDeviceDeletion();
    Logger.success(`Device deleted completely: ${deviceName}`);
  }
}