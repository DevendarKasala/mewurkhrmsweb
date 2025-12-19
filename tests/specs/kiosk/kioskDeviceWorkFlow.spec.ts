import { test, expect } from '../../fixtures/authFixture';
import { KioskSetupPage } from '../../pages/kiosk/kioskSetupPage';
import { KioskSetupActions } from  '../../actions/kiosk/createDeviceActions';
import { KioskEditActions } from '../../actions/kiosk/editDeviceActions';
import { kioskDeviceTestData } from '../../testData/kioskDeviceTestData';
import { KioskDeleteActions } from '../../actions/kiosk/deleteDeviceActions';
import { Logger } from '../../utils/logger';

test.describe('Edit Kiosk Device', () => {
  let kioskSetupPage: KioskSetupPage;
  let kioskEditActions: KioskEditActions;
  let kioskDeleteActions: KioskDeleteActions;
  let kioskSetupActions: KioskSetupActions;

  test.beforeEach(async ({ page, loginActions }) => {
    Logger.info('=== Edit Kiosk Device Test Setup Started ===');
    Logger.info('Performing login with credentials');
    await loginActions.loginWithValidCredentials('admin@gvk.com', 'Mewurk@1234');
    Logger.success('Login successful');
    
    kioskSetupPage = new KioskSetupPage(page);
    kioskEditActions = new KioskEditActions(page);
    kioskDeleteActions = new KioskDeleteActions(page);
    kioskSetupActions = new KioskSetupActions(page);
    Logger.info('Edit Page and Action objects initialized');
    
    await kioskSetupPage.navigateToKioskSetup();
    Logger.success('=== Navigated to the KioskSetup page Successfully ===');
  });

  test('should add a new device', async () => {
      Logger.info('=== Test: Add a New Device Started ===');
      const device = kioskDeviceTestData.validDevice;
      Logger.debug(`Using test data: ${JSON.stringify(device)}`);
      
      await kioskSetupActions.createDeviceWithAllDetails(
        device.deviceName,
        device.deviceType,
        device.office,
        device.adminName
      );
      Logger.info('Device creation workflow completed');
      
      await kioskSetupPage.generateCode();
      await kioskSetupPage.completeLater();
      Logger.success('=== Test: Add a New Device Passed ===');
    });

  test('should edit device name successfully', async () => {
    Logger.info('=== Test: Edit Device Name Started ===');
    const editData = kioskDeviceTestData.editDeviceName;
    
    await kioskEditActions.editDeviceName(
      editData.currentDeviceName,
      editData.newDeviceName
    );
    await kioskEditActions.saveChanges();
    await expect(kioskSetupPage.page.getByText(`${editData.newDeviceName} updated successfully`)).toBeVisible();
    await expect(kioskSetupPage.page.getByText(editData.newDeviceName)).toBeVisible();
    Logger.success('=== Test: Edit Device Name Passed ===');
  });

  test('should delete device successfully', async () => {
    Logger.info('=== Test: Delete Device Started ===');
    const deviceName = kioskDeviceTestData.editDeviceName.newDeviceName;
    
    await kioskDeleteActions.deleteDeviceCompletely(deviceName);
    Logger.info('Device deletion workflow completed');
    
    await expect(kioskSetupPage.page.getByText(`${deviceName} deleted successfully`)).toBeVisible();
    Logger.success('=== Test: Delete Device Passed ===');
  });
});