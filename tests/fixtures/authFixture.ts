import { test as base } from '@playwright/test';
import { LoginActions } from '../actions/LoginActions';

type AuthFixtures = {
  loginActions: LoginActions;
};

export const test = base.extend<AuthFixtures>({
  loginActions: async ({ page }, use) => {
    const loginActions = new LoginActions(page);
    await use(loginActions);
  },
});

export { expect } from '@playwright/test';