const { Given, When, Then, Before, BeforeAll, After, AfterAll, setDefaultTimeout } = require("@cucumber/cucumber")

Given(/^I am at login page$/, async function () {
    await browser.url('https://www.testmuai.com/automation-demos/')
    await $('#username').waitForDisplayed()
});

Then(/^Enter the username and accesskey$/, async function () {
    const username = await $('#username')
    await username.setValue('lambda')
    const password = await $('#password')
    await password.setValue('lambda123')
});

Then(/^I perform action at Demo Page$/, async function () {
    const loginbutton = await $('#newapply button')
    await loginbutton.click()
    const displaypage = await $('#developer-name')
    await displaypage.waitForDisplayed()
    await displaypage.setValue('demo@lambdatest.com');
    const random= await $('#month')
    await random.click()
    const other = await $('#others')
    await other.click()
    const checkbox= await $('#tried-ecom')
    await checkbox.click()
    const textArea= await $('#comments')
    await textArea.setValue('Hi This is LambdaTest automation Demo')

});
