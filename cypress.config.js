// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// });
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // Register a task for logging messages to the terminal
      on("task", {
        log(message) {
          console.log(message); // Logs the message to the terminal
          return null; // Return null to indicate success
        },
      });

      return config; // Ensure the config is returned
    },
  },
});
