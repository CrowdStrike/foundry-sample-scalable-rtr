/**
 * E2E tests for the Create Job flow, which loads hosts and users
 * from the Falcon APIs and saves jobs through the Func_Jobs function.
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

  test('should save a draft job and list it in All Jobs and the Audit Log', async ({
    scalableRTRHomePage,
    allJobsPage,
    createJobPage,
  }) => {
    // A job that isn't run now or scheduled is saved as a draft: it's stored in the app's
    // collections and never provisions a workflow or runs on a host. Uninstalling the app removes it.
    const jobName = `e2e-draft-${Date.now()}`;

    await scalableRTRHomePage.navigateToInstalledApp();
    await scalableRTRHomePage.navigateToAllJobs();
    await allJobsPage.clickCreateJob();
    await createJobPage.waitForForm();

    await createJobPage.fillJobDetails(jobName);
    await createJobPage.fillFileQuery('C:\\Temp\\e2e-test.txt');
    await createJobPage.waitForTargetStep();
    await createJobPage.chooseIndividualHosts();
    await createJobPage.selectFirstHost();
    await createJobPage.next();
    await createJobPage.save();

    await expect(createJobPage.jobLink(jobName)).toBeVisible({ timeout: 30000 });

    await scalableRTRHomePage.navigateToAuditLog();
    await expect(createJobPage.jobLink(jobName).first()).toBeVisible({ timeout: 15000 });
  });
});
