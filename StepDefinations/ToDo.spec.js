const { Given, When, Then, Before, BeforeAll, After, AfterAll, setDefaultTimeout }= require("@cucumber/cucumber");
const { $, browser, expect } = require("@wdio/globals");

const remainingTasks = () => $('//p[contains(., "tasks remaining")]');

Given(/^I am at the ToDo Page$/, async function () {
    await browser.url("https://www.testmuai.com/selenium-playground/todo-app/");
});

Then(/^First Item selected$/, async function () {
    const firstItem= await $('ul > li:nth-child(1) > input');
    // The page is server-rendered, so it is visible before it reacts to clicks. The counter
    // only changes once the app is ready, so click until it does.
    const updated = async () => (await remainingTasks().getText()).includes('4 of 5');
    await browser.waitUntil(async () => {
        if (await updated()) return true;
        await firstItem.click();
        return updated();
    }, { timeout: 20000, timeoutMsg: 'ToDo app did not become interactive' });
});

Then(/^Second Item selected$/, async function () {
    const secondItem= await $('ul > li:nth-child(2) > input');
    await secondItem.click();

});

Given(/^Third item selected$/, async function () {
    const thirditem= await $('ul > li:nth-child(3) > input');
    await thirditem.click();


});

When(/^add the new Item$/, async function () {
    const addvalue= await $('#sampletodotext');
    await addvalue.setValue('Add new item');

});

Then(/^New Item added$/, async function () {
    const itemadded= await $('#addbutton');
    await itemadded.click();
    await expect($('//input[@name="li6"]/following-sibling::span')).toHaveText('Add new item');
    await expect(remainingTasks()).toHaveText(expect.stringContaining('3 of 6'));

});
