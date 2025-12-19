import { test, expect } from '../../fixtures/authFixture';
import { KioskSetupPage } from '../../pages/kiosk/kioskSetupPage';
import { KioskSetupActions } from  '../../actions/kiosk/createDeviceActions';
import { kioskDeviceTestData } from '../../testData/kioskDeviceTestData';
import { Logger } from '../../utils/logger';

test.describe('Add/Create Kiosk Device', () => {
  let kioskSetupPage: KioskSetupPage;
  let kioskSetupActions: KioskSetupActions;

  test.beforeEach(async ({ page, loginActions }) => {
    Logger.info('=== Test Setup Started ===');
    Logger.info('Performing login with credentials');
    await loginActions.loginWithValidCredentials('admin@gvk.com', 'Mewurk@1234');
    Logger.success('Login successful');
    
    kioskSetupPage = new KioskSetupPage(page);
    kioskSetupActions = new KioskSetupActions(page);
    Logger.info('Page and Action objects initialized');
    
    await kioskSetupPage.navigateToKioskSetup();
    Logger.success('=== Test Setup Completed ===');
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
});