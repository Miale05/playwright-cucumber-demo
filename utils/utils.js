const takeScreenshot = async (page) => {
    const currentDate = new Date();
    const timestamp = currentDate.toISOString().replace(/[-:.TZ]/g, '');
    await page.screenshot({ path: `./screenshots/screenshot_${timestamp}.png` });
};

module.exports = { takeScreenshot };