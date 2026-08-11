const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "cucumber-report",
  reportPath: "cucumber-report/html",
  displayDuration: true,
  metadata: {
    browser: {
      name: "chrome",
    },
    device: "Local test machine",
    platform: {
      name: process.platform,
    },
  },
});
