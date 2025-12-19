import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../../utils/logger';
import { dot } from 'node:test/reporters';

export class KioskSetupPage {
  readonly page: Page;
  readonly addDeviceButton: Locator;
  readonly deviceNameInput: Locator;
  readonly deviceTypeButton: Locator;
  readonly officeButton: Locator;
  readonly addAdminButton: Locator;
  readonly employeeFilterInput: Locator;
  readonly generateCodeButton: Locator;
  readonly completeLaterbtn: Locator;
  readonly saveButton: Locator;
  readonly saveConfirmationButton: Locator;
  readonly deleteMenuButton: Locator;
  readonly deleteButton: Locator;
  readonly deleteConfirmButton: Locator;
  readonly deleteCancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addDeviceButton = page.getByRole('button', { name: 'Add Device' });
    this.deviceNameInput = page.getByRole('textbox', { name: 'Name with details of Office' });
    this.deviceTypeButton = page.getByRole('button', { name: 'Select device type ' });
    this.officeButton = page.getByRole('button', { name: 'Select office ' });
    this.addAdminButton = page.getByRole('button', { name: '+ Add Admin (max 3 users)' });
    this.employeeFilterInput = page.getByRole('textbox', { name: 'Employee Name Filter Input' });
    this.generateCodeButton = page.getByRole('button', { name: 'Generate Code' });
    this.completeLaterbtn = page.getByRole('button', { name: 'Complete Later' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.saveConfirmationButton = page.getByLabel('Save Changes For Device').getByRole('button', { name: 'Save' });
    this.deleteMenuButton = page.locator('#dropdown-basic');
    this.deleteButton = page.getByRole('button', { name: 'Delete' });
    this.deleteConfirmButton = page.getByRole('button', { name: 'Delete' });
    this.deleteCancelButton = page.getByRole('button', { name: 'Cancel' })
  }

  getEmployeeCheckbox(employeeName: string): Locator {
    Logger.debug(`Getting checkbox for employee: ${employeeName}`);
    return this.page
      .locator('div[role="row"]', { hasText: employeeName })
      .locator('input[type="checkbox"]');
  }

  async navigateToKioskSetup() {
    Logger.info('Navigating to Kiosk Setup page');
    await this.page.getByRole('link', { name: 'Settings' }).click();
    Logger.debug('Clicked on Settings');
    await this.page.getByRole('link', { name: 'Attendance' }).click();
    Logger.debug('Clicked on Attendance');
    await this.page.getByRole('link', { name: 'Kiosk Setup' }).click();
    Logger.success('Successfully navigated to Kiosk Setup');
  }

  async clickAddDevice() {
    Logger.info('Clicking on Add Device button');
    await this.addDeviceButton.click();
    Logger.success('Add Device button clicked');
  }

  async fillDeviceName(deviceName: string) {
    Logger.info(`Filling device name: ${deviceName}`);
    await this.deviceNameInput.click();
    await this.deviceNameInput.fill(deviceName);
    Logger.success(`Device name filled: ${deviceName}`);
  }

  async selectDeviceType(deviceType: string) {
    Logger.info(`Selecting device type: ${deviceType}`);
    await this.deviceTypeButton.click();
    await this.page.getByRole('button', { name: deviceType }).click();
    Logger.success(`Device type selected: ${deviceType}`);
  }

  async selectOffice(office: string) {
    Logger.info(`Selecting office: ${office}`);
    await this.officeButton.click();
    await this.page.getByRole('button', { name: office }).click();
    Logger.success(`Office selected: ${office}`);
  }

  async addAdmin(employeeName: string) {
    Logger.info(`Adding admin: ${employeeName}`);
    await this.addAdminButton.click();
    Logger.debug('Add Admin button clicked');
    
    await this.employeeFilterInput.click();
    Logger.debug('Employee filter input clicked');
    
    await this.employeeFilterInput.fill(employeeName);
    Logger.debug(`Filled employee filter with: ${employeeName}`);
    
    await this.page.waitForTimeout(1000);
    Logger.debug('Waited for filter results to load');

    const employeeCheckbox = this.getEmployeeCheckbox(employeeName);
    await expect(employeeCheckbox).toBeVisible();
    Logger.debug(`Employee checkbox is visible for: ${employeeName}`);
    
    await employeeCheckbox.check();
    Logger.debug(`Checkbox checked for: ${employeeName}`);
    
    await this.page.getByRole('dialog').getByRole('button', { name: 'Add' }).click();
    Logger.success(`Admin added: ${employeeName}`);
  }

  async submitDevice() {
    Logger.info('Submitting device');
    await this.page.getByRole('button', { name: 'Add', exact: true }).click();
    Logger.success('Device submitted');
  }

  async generateCode() {
    Logger.info('Generating code');
    await this.generateCodeButton.click();
    Logger.success('Code generated');
  }

  async completeLater() {
    Logger.info('Clicking Complete Later button');
    await this.completeLaterbtn.click();
    Logger.success('Completed Later');
  }

  getDeviceRow(deviceName: string): Locator {
    Logger.debug(`Getting row for device: ${deviceName}`);
    const threedotDropdown =  this.page.getByRole('row', { name: `${deviceName} Not`});  //to click on row based on the devicename
    return threedotDropdown;
  }


  async deleteMenu() {
    Logger.info('Clicking 3-dot menu button');
    await this.deleteMenuButton.click();
    Logger.success('3-dot menu button clicked');
  }

  async clickDeleteButton() {
    Logger.info('Clicking delete button on 3 dot menu');
    await this.deleteButton.click();
    Logger.success('Delete button clicked on 3 dot menu');
  }

  async confirmDelete() {
    Logger.info('Confirming device deletion');
    await this.deleteConfirmButton.click();
    Logger.debug('Delete confirmation clicked');
    await this.page.waitForTimeout(2000);
    Logger.success('Device deletion confirmed');
  }

  async cancelDelete() {
    Logger.info('Cancelling device deletion');
    await this.deleteCancelButton.click();
    Logger.debug('Delete cancellation clicked');
    await this.page.waitForTimeout(2000);
    Logger.success('Device deletion cancelled');
  }
}