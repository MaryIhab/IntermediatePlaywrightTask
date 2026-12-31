import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/orangehrm/LoginPage';
import jsondata from '../TestData/orangehrm.json';
import { DashboardPage } from '../Pages/orangehrm/DashboardPage';
import { AdminPage } from '../Pages/orangehrm/AdminPage';
import { AddUserPage } from '../Pages/orangehrm/AddUser';


test('Task 501 ', async ({ page }) =>{
test.setTimeout(60000); 
const loginPage = new LoginPage(page);

await loginPage.goto();
await loginPage.login(jsondata.username, jsondata.password);

const dashboardPage = new DashboardPage(page);
const firstName = await dashboardPage.getFirstName();
//  console.log('Logged in user first name: ' + firstName);
  await page.waitForTimeout(3000); 

  await dashboardPage.openMenu('Admin');

    const adminPage = new AdminPage(page);
  const recordsBefore = await adminPage.getRecordsCount();
  //console.log('Records before: ' + recordsBefore);
  await page.waitForTimeout(3000); 

  await adminPage.clickAdd();
  const newUsername = jsondata.newUser.username + Date.now(); 
  
    const addUserPage = new AddUserPage(page);
  await addUserPage.fillForm(firstName, newUsername, jsondata.newUser.password);
  await page.waitForTimeout(3000); 
  await addUserPage.save();
  
  await page.waitForTimeout(3000); 


const recordsAfter = await adminPage.getRecordsCount();
expect(recordsAfter).toBeGreaterThan(recordsBefore);

});