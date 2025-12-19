import { Page } from '@playwright/test';
import { KioskSetupPage } from '../../pages/kiosk/kioskSetupPage';
import { Logger } from '../../utils/logger';

export class KioskEditActions {
  private kioskSetupPage: KioskSetupPage;
  private page: Page;

  constructor(page: Page) {
    this.page = page;
    this.kioskSetupPage = new KioskSetupPage(page);
  }

async searchDevice(deviceName: string) {
    Logger.info(`Searching for device: ${deviceName}`);
    await this.page.getByRole('row').filter({ hasText: deviceName }).getByText(deviceName).click();
    await this.page.waitForTimeout(2000); // Wait for any UI updates
    Logger.success(`Device clicked: ${deviceName}`);
}

//   async openDeviceEditModal(deviceName: string) {
//     Logger.info(`Opening edit modal for device: ${deviceName}`);
//     await this.page.getByRole('button', { name: `Edit ${deviceName}` }).click();
//     Logger.success(`Edit modal opened for: ${deviceName}`);
//   }

  async editDeviceName(currentDeviceName: string, newDeviceName: string) {
    Logger.info(`Editing device name from ${currentDeviceName} to ${newDeviceName}`);
    await this.searchDevice(currentDeviceName);
    await this.kioskSetupPage.deviceNameInput.clear();
    await this.kioskSetupPage.deviceNameInput.fill(newDeviceName);
    Logger.success(`Device name updated: ${newDeviceName}`);
  }

  async editDeviceOffice(deviceName: string, newOffice: string) {
    Logger.info(`Editing office for device: ${deviceName}`);
    await this.kioskSetupPage.selectOffice(newOffice);
    Logger.success(`Device office updated: ${newOffice}`);
  }

  async editDeviceAdmin(deviceName: string, currentAdmin: string, newAdmin: string) {
    Logger.info(`Editing admin for device: ${deviceName}`);
    await this.kioskSetupPage.addAdmin(newAdmin);
    await this.kioskSetupPage.employeeFilterInput.fill(currentAdmin);
    const currentAdminCheckbox = this.kioskSetupPage.getEmployeeCheckbox(currentAdmin);
    const isChecked = await currentAdminCheckbox.isChecked();
    await currentAdminCheckbox.uncheck();
    if (!isChecked) {
      Logger.debug(`Unchecked current admin: ${currentAdmin}`);
    Logger.success(`Device admin updated from ${currentAdmin} to ${newAdmin}`);
  }
}

async saveChanges() {
    Logger.info('Saving changes to device');
    await this.kioskSetupPage.saveButton.click();
    await this.kioskSetupPage.saveConfirmationButton.click();
    Logger.success('Clicked save changes confirmation');
}
}