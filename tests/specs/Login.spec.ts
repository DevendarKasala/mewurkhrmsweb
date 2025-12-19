import { test, expect } from '@playwright/test';
import { LoginActions } from '../actions/LoginActions';

test.describe('Login Tests', () => {
  let loginActions: LoginActions;

  test.beforeEach(async ({ page }) => {
    loginActions = new LoginActions(page);
    await loginActions.navigateToLoginPage();
  });

  test('should login with valid credentials', async () => {
    await loginActions.performLogin('admin@gvk.com', 'Mewurk@1234');
  });

  test('should show error with invalid credentials', async () => {
    await loginActions.performLogin('admin@gvk.com', 'wrongpass');
    const error = await loginActions.getLoginErrorMessage();
    expect(error).toContain('Incorrect credentials');
  });

  test('should show error when username is empty', async () => {
    await loginActions.performLogin('', 'password123');
    const error = await loginActions.getLoginErrorMessage();
    expect(error).toBeTruthy();
  });
});