/**
 * E2E tests for the Create Job flow, which loads hosts and users
 * from the Falcon APIs.
 */

import { test, expect } from '../src/fixtures';

test.describe('Scalable RTR Create Job', () => {
  test('should load users and hosts into the Create Job form', async ({
    page,
    scalableRTRHomePage,
    allJobsPage,
    createJobPage,
  }) => {
    await scalableRTRHomePage.navigateToInstalledApp();
    await scalableRTRHomePage.navigateToAllJobs();
    await allJobsPage.clickCreateJob();
    await createJobPage.waitForForm();

    // Users come from the user management API
    const notifyOptions = await createJobPage.openNotifyOptions();
    await expect(notifyOptions.first()).toBeVisible({ timeout: 15000 });
    await page.keyboard.press('Escape');

    await createJobPage.fillJobDetails(`e2e-lookup-${Date.now()}`);
    await createJobPage.fillFileQuery('C:\\Temp\\e2e-test.txt');
    await createJobPage.waitForTargetStep();

    // Hosts come from the device query and entities APIs
    await createJobPage.chooseIndividualHosts();
    await expect(createJobPage.hostSelect().locator('sl-option').first()).toBeAttached();
  });
});
