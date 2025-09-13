const { expect } = require('@wdio/globals')

describe('My Login application', () => {
    it('should show error for empty credentials', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
        const errorText = await $("android=new UiSelector().text(\"Username is required\")");
        await expect(errorText).toBeDisplayed();
        await expect(await errorText.getText()).toBe("Username is required");
    });

    it('should show error for only username provided', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        await usernameInput.setValue("standard_user");
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
        const errorText = await $("android=new UiSelector().text(\"Password is required\")");
        await expect(errorText).toBeDisplayed();
        await expect(await errorText.getText()).toBe("Password is required");
    });

    it('should show error for only password provided', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        await passwordInput.setValue("secret_sauce");
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
        const errorText = await $("android=new UiSelector().text(\"Username is required\")");
        await expect(errorText).toBeDisplayed();
        await expect(await errorText.getText()).toBe("Username is required");
    });

    it('should show error for valid username and invalid password', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        await usernameInput.setValue("standard_user");
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        await passwordInput.setValue("wrong_password");
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
    const errorText = await $("android=new UiSelector().text(\"Username and password do not match any user in this service.\")");
        await expect(errorText).toBeDisplayed();
    await expect(await errorText.getText()).toBe("Username and password do not match any user in this service.");
    });

    it('should show error for invalid username and valid password', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        await usernameInput.setValue("wrong_user");
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        await passwordInput.setValue("secret_sauce");
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
    const errorText = await $("android=new UiSelector().text(\"Username and password do not match any user in this service.\")");
        await expect(errorText).toBeDisplayed();
    await expect(await errorText.getText()).toBe("Username and password do not match any user in this service.");
    });

    it('should login successfully with valid credentials', async () => {
        const usernameInput = await $("~test-Username");
        await usernameInput.clearValue();
        await usernameInput.setValue("standard_user");
        const passwordInput = await $("~test-Password");
        await passwordInput.clearValue();
        await passwordInput.setValue("secret_sauce");
        const loginButton = await $("~test-LOGIN");
        await loginButton.click();
        const productScreen = await $("android=new UiSelector().text(\"PRODUCTS\")");
        await expect(productScreen).toBeDisplayed();
    });
});


