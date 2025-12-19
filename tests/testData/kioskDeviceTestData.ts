export const kioskDeviceTestData = {
  validDevice: {
    deviceName: 'playwrightDevice2',
    deviceType: 'Mace10',
    office: 'Bangalore North',
    adminName: 'Adan Rimes',
  },
  editDeviceName: {
    currentDeviceName: 'playwrightDevice2',
    newDeviceName: 'playwrightDevice2-Updated',
  },
  multipleDevices: [
    {
      deviceName: 'playwrightDevice1',
      deviceType: 'Mace10',
      office: 'Bangalore North',
      adminName: 'Adan Rimes',
    },
    {
      deviceName: 'playwrightDevice3',
      deviceType: 'Mace20',
      office: 'Bangalore South',
      adminName: 'John Doe',
    },
    {
      deviceName: 'playwrightDevice4',
      deviceType: 'Mace10',
      office: 'Pune',
      adminName: 'Jane Smith',
    },
  ],
  invalidDevice: {
    deviceName: '',
    deviceType: 'Mace10',
    office: 'Bangalore North',
    adminName: 'Adan Rimes',
  },
};

export const loginTestData = {
  validUser: {
    username: 'admin@gvk.com',
    password: 'Mewurk@1234',
  },
  invalidUser: {
    username: 'invalid@gvk.com',
    password: 'wrongpassword',
  },
};