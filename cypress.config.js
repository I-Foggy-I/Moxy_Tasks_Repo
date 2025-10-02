//const { defineConfig } = require("cypress");
import { defineConfig } from "cypress";

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter', // Specify the reporter
  e2e: {
    setupNodeEvents(on, config) {
      // Register the reporter plugin
      require('cypress-mochawesome-reporter/plugin')(on);
      // implement node event listeners here
      on("task", {
        log(args) {
          console.log(...args);
          return null;
        }
      });
    },
  },
});
